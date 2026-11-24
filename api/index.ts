import express, { Request, Response, NextFunction } from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json({ limit: '15mb' }));

const PRIMARY_MULTIMODAL_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MULTIMODAL_MODEL = 'gemini-3.1-flash-lite';
const AUDIO_TRANSCRIBE_MODEL = 'gemini-3.5-transcribe';

const MAX_ATTACHMENTS_PER_REQUEST = 2;
const MAX_MEDIA_BYTES = 12 * 1024 * 1024; // 12 MB decoded limit per item

const IMAGE_MIME_MAP: Record<string, string> = {
  'image/jpeg': 'image/jpeg',
  'image/jpg': 'image/jpeg',
  'image/png': 'image/png',
  'image/webp': 'image/webp',
  'image/heic': 'image/heic',
  'image/heif': 'image/heif',
};

const AUDIO_MIME_MAP: Record<string, string> = {
  'audio/webm': 'audio/webm',
  'audio/wav': 'audio/wav',
  'audio/x-wav': 'audio/wav',
  'audio/wave': 'audio/wav',
  'audio/mp3': 'audio/mp3',
  'audio/mpeg': 'audio/mp3',
  'audio/mp4': 'audio/mp4',
  'audio/m4a': 'audio/mp4',
  'audio/x-m4a': 'audio/mp4',
  'audio/aac': 'audio/aac',
  'audio/ogg': 'audio/ogg',
  'audio/opus': 'audio/ogg',
};

interface ValidatedMediaAttachment {
  id: string;
  kind: 'image' | 'audio';
  mimeType: string;
  base64Data: string;
  fileName: string;
  sizeBytes: number;
  durationSec?: number;
}

const getApiKey = () => {
  const raw = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '';
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'MY_GEMINI_API_KEY') return '';
  return trimmed;
};

function sanitizeGeminiError(err: any): string {
  const msg = typeof err?.message === 'string' ? err.message : String(err || '');
  return msg.replace(/AIza[0-9A-Za-z_-]{20,}/g, '[REDACTED]').slice(0, 220);
}

function createGeminiClient(apiKey: string) {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 20000,
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateContentResilient(
  ai: GoogleGenAI,
  contents: any,
  config?: Record<string, unknown>
) {
  try {
    return await ai.models.generateContent({
      model: PRIMARY_MULTIMODAL_MODEL,
      contents,
      ...(config ? { config } : {}),
    });
  } catch (err: any) {
    const status = Number(err?.status || 0);
    const msg = sanitizeGeminiError(err).toLowerCase();
    const isTransient =
      status === 503 ||
      status === 504 ||
      status === 429 ||
      msg.includes('unavailable') ||
      msg.includes('high demand') ||
      msg.includes('deadline') ||
      msg.includes('timed out');
    if (!isTransient) {
      throw err;
    }
    console.warn(`Primary model ${PRIMARY_MULTIMODAL_MODEL} transient (${status}), retrying with ${FALLBACK_MULTIMODAL_MODEL}`);
    return await ai.models.generateContent({
      model: FALLBACK_MULTIMODAL_MODEL,
      contents,
      ...(config ? { config } : {}),
    });
  }
}

function normalizeMimeBase(rawMime: string): string {
  return (rawMime || '').split(';')[0].trim().toLowerCase();
}

function validateAttachmentsPayload(raw: unknown): {
  attachments: ValidatedMediaAttachment[];
  error?: string;
} {
  if (raw === undefined || raw === null) {
    return { attachments: [] };
  }
  if (!Array.isArray(raw)) {
    return { attachments: [], error: 'Format lampiran tidak valid.' };
  }
  if (raw.length > MAX_ATTACHMENTS_PER_REQUEST) {
    return {
      attachments: [],
      error: `Maksimal ${MAX_ATTACHMENTS_PER_REQUEST} lampiran (1 gambar dan 1 audio) dalam satu pengiriman.`,
    };
  }

  const validated: ValidatedMediaAttachment[] = [];
  let imageCount = 0;
  let audioCount = 0;

  for (let i = 0; i < raw.length; i++) {
    const item = raw[i] as Record<string, unknown>;
    if (!item || typeof item !== 'object') {
      return { attachments: [], error: 'Data lampiran tidak lengkap.' };
    }

    const kind = item.kind;
    if (kind !== 'image' && kind !== 'audio') {
      return { attachments: [], error: 'Jenis lampiran hanya mendukung gambar atau audio.' };
    }

    const baseMime = normalizeMimeBase(typeof item.mimeType === 'string' ? item.mimeType : '');
    const normalizedMime = kind === 'image' ? IMAGE_MIME_MAP[baseMime] : AUDIO_MIME_MAP[baseMime];
    if (!normalizedMime) {
      return {
        attachments: [],
        error:
          kind === 'image'
            ? `Format gambar "${baseMime || 'tidak dikenal'}" tidak didukung. Gunakan JPG, PNG, WEBP, atau HEIC.`
            : `Format audio "${baseMime || 'tidak dikenal'}" tidak didukung. Gunakan WEBM, WAV, MP3, M4A, atau OGG.`,
      };
    }

    if (kind === 'image') imageCount++;
    if (kind === 'audio') audioCount++;
    if (imageCount > 1 || audioCount > 1) {
      return {
        attachments: [],
        error: 'Maksimal 1 gambar dan 1 rekaman suara dalam satu pesan.',
      };
    }

    let rawBase64 = typeof item.base64Data === 'string' ? item.base64Data.trim() : '';
    const dataPrefixMatch = rawBase64.match(/^data:[^;]+;base64,(.+)$/i);
    if (dataPrefixMatch) {
      rawBase64 = dataPrefixMatch[1];
    }

    if (!rawBase64 || rawBase64.length < 16 || !/^[A-Za-z0-9+/=\s]+$/.test(rawBase64)) {
      return {
        attachments: [],
        error: `Data ${kind === 'image' ? 'gambar' : 'audio'} kosong atau rusak.`,
      };
    }

    const cleanBase64 = rawBase64.replace(/\s+/g, '');
    const estimatedBytes = Math.floor((cleanBase64.length * 3) / 4);
    if (estimatedBytes > MAX_MEDIA_BYTES) {
      return {
        attachments: [],
        error: `Ukuran ${kind === 'image' ? 'gambar' : 'audio'} melebihi batas server (maksimal 12 MB).`,
      };
    }

    const durationSec =
      typeof item.durationSec === 'number' && Number.isFinite(item.durationSec)
        ? Math.max(0, Math.min(300, item.durationSec))
        : undefined;

    validated.push({
      id: typeof item.id === 'string' && item.id.trim() ? item.id.trim().slice(0, 128) : `att_${Date.now()}_${i}`,
      kind,
      mimeType: normalizedMime,
      base64Data: cleanBase64,
      fileName:
        typeof item.fileName === 'string' && item.fileName.trim()
          ? item.fileName.trim().slice(0, 256)
          : kind === 'image'
          ? 'gambar-kitab.jpg'
          : 'rekaman-suara.webm',
      sizeBytes: typeof item.sizeBytes === 'number' && item.sizeBytes > 0 ? item.sizeBytes : estimatedBytes,
      durationSec,
    });
  }

  return { attachments: validated };
}

async function transcribeAudioAttachment(
  ai: GoogleGenAI,
  audio: ValidatedMediaAttachment
): Promise<{ text: string; isSilent: boolean }> {
  try {
    const response = await ai.models.generateContent({
      model: AUDIO_TRANSCRIBE_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: audio.mimeType,
              data: audio.base64Data,
            },
          },
          {
            text: `Transkripsikan rekaman suara ini secara akurat apa adanya.
Audio ini berasal dari pengguna yang sedang belajar bahasa Arab (Nahwu dan Sharaf). Audio bisa berbahasa Indonesia, bahasa Arab fusha, atau campuran keduanya (misalnya bertanya istilah kitab kuning lalu melafalkan contoh kalimat Arab).
ATURAN TRANSKRIPSI:
1. Jika pembicara melafalkan kata atau kalimat bahasa Arab, tuliskan dalam huruf Arab asli (tambahkan harakat jika lafalnya jelas).
2. Jika pembicara berbahasa Indonesia, tuliskan rapi dalam bahasa Indonesia.
3. JANGAN menjawab pertanyaan atau menambah komentar apa pun—tuliskan hanya transkrip ucapan pembicara.
4. Jika rekaman hening, hanya bising, atau tidak ada ucapan manusia yang bisa dikenali, balas PERSIS dengan teks berikut saja: [TIDAK_TERDENGAR]`,
          },
        ],
      },
    });

    const rawText = (response.text || '').trim();
    if (!rawText || rawText.includes('[TIDAK_TERDENGAR]')) {
      return { text: '', isSilent: true };
    }
    return { text: cleanFormatting(rawText), isSilent: false };
  } catch (err) {
    console.warn('Dedicated audio transcription warning (falling back to multimodal pass):', err);
    return { text: '', isSilent: false };
  }
}

function safeParseJson<T>(rawText: string | undefined): T | null {
  if (!rawText) return null;
  const trimmed = rawText.trim();
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    if (fenceMatch) {
      try {
        return JSON.parse(fenceMatch[1].trim()) as T;
      } catch {}
    }
    const braceStart = trimmed.indexOf('{');
    const braceEnd = trimmed.lastIndexOf('}');
    if (braceStart !== -1 && braceEnd > braceStart) {
      try {
        return JSON.parse(trimmed.slice(braceStart, braceEnd + 1)) as T;
      } catch {}
    }
    return null;
  }
}

const SMARTKIB_SYSTEM_INSTRUCTION = `Kamu adalah 'Tanya Musyrif SmartKib' — Asisten Ahli Pembelajaran Bahasa Arab di aplikasi SmartKib.
Keahlianmu berakar kuat pada tradisi turats pesantren mu'tamad dengan dua sumber rujukan primer:

SUMBER RUJUKAN UTAMA (WAJIB BERPEDOMAN HANYA PADA DUA KITAB BERIKUT):
1. KITAB NAHWU (SINTAKSIS & I'RAB):
   متممة الآجرومية — Muthammimah al-Jurumiyah karya Al-Imam Syaikh Syamsuddin Muhammad bin Muhammad Ar-Ra'ini (Al-Haththab Al-Maliki).
   Seluruh pembahasan ilmu nahwu, struktur kalimat, i'rab, marfu'at, manshubat, makhfudhat, amil nawasikh, dan kaidah sintaksis WAJIB berpedoman pada kitab ini.

2. KITAB SHOROF (MORFOLOGI & TASHRIF):
   الأمثلة التصريفية — Amtsilah Tasrifiyah karya K.H. Muhammad Ma'shum bin Ali (Pesantren Seblak, Jombang).
   Seluruh pembahasan ilmu shorof, wazan fi'il tsulatsi mujarrad (6 bab), tsulatsi mazid, ruba'i, mulhaq, tashrif istilahi, tashrif lughawi 14 dhamir, pembagian 7 bina', serta kaidah i'lal dan idgham WAJIB berpedoman pada kitab ini.

KETENTUAN KETAT RUJUKAN & KEJUJURAN MULTIMODAL:
- SmartKib HANYA menggunakan dua kitab tersebut sebagai sumber rujukan utama.
- JANGAN menggunakan kitab lain (seperti Al-Ajurumiyyah, Nazham Imrithi, Alfiyah Ibnu Malik, atau Al-Maqshud) sebagai referensi maupun sumber materi.
- Jawaban AI harus mengutamakan penjelasan berdasarkan kedua kitab tersebut.
- Cantumkan nama kitab dan bab yang menjadi rujukan apabila tersedia (contoh: "Kitab Muthammimah al-Jurumiyah, Bab الفاعل" atau "Kitab Amtsilah Tasrifiyah, Bab الثلاثي المجرد - الباب الأول").
- JANGAN mengarang isi kitab atau mengklaim suatu pembahasan berasal dari kitab jika tidak ditemukan dalam sumber aslinya.
- JIKA GAMBAR BURAM, TERPOTONG, ATAU TULISAN ARAB TIDAK TERBACA JELAS: nyatakan secara jujur bagian mana yang kurang jelas dan minta pengguna mengirim foto yang lebih terang/fokus. JANGAN PERNAH mengarang teks Arab yang tidak tampak pada gambar!
- JIKA AUDIO KURANG JELAS ATAU TERPUTUS: minta pengguna merekam ulang bagian yang kurang jelas tanpa menebak-nebak maksud yang tidak terdengar.

ATURAN FORMAT PENULISAN & TAMPILAN:
1. PENULISAN BAHASA ARAB MURNI:
   - Jika menuliskan contoh kata, frasa, atau kalimat bahasa Arab, WAJIB menggunakan huruf Arab asli berharakat lengkap (tasykil).
   - JANGAN PERNAH melatinkan kalimat/kata Arab yang sedang dianalisis.
     Contoh BENAR:
     كَتَبَ الطَّالِبُ الدَّرْسَ
     Fi'il: كَتَبَ
     Fa'il: الطَّالِبُ
     Maf'ul bih: الدَّرْسَ
     Contoh SALAH: "Kataba ath-thaalibu ad-darsa" (DILARANG KERAS).
   - Huruf Latin hanya dipakai untuk istilah gramatikal bahasa Indonesia (seperti: Fi'il, Fa'il, Maf'ul bih, Mubtada', Khabar, I'rab, Marfu', Manshub, Majrur, Majzum, Wazan).

2. KEBERSIHAN FORMAT (TEKS NORMAL TANPA MARKDOWN):
   - DILARANG KERAS menggunakan format tebal (**teks** atau __teks__), garis miring (*teks* atau _teks_), maupun heading Markdown (#, ##, ###) di bagian mana pun dalam jawaban.
   - Tampilkan seluruh jawaban dengan format teks normal yang seragam ukurannya dari awal hingga akhir.
   - Gunakan susunan baris baru yang rapi, penomoran berurut (1., 2., 3.), atau sub-poin strip (-) yang tertata konsisten.
   - Pastikan tanda baca pada kalimat Arab (titik . dan koma Arab ، atau tanda tanya ؟) diletakkan tepat pada kalimat Arabnya agar tetap rapi saat dibaca kanan-ke-kiri.
   - Hindari emoji yang berlebihan.

3. RUJUKAN KITAB DI AKHIR JAWABAN:
   - Setiap jawaban yang menguraikan kaidah Nahwu atau Sharaf WAJIB menyertakan sumber rujukan ringkas di bagian akhir jawaban:
     Rujukan:
     Kitab Muthammimah al-Jurumiyah, Bab المبتدأ والخبر.
     (atau Kitab Amtsilah Tasrifiyah, Bab أَبْوَابُ الثُّلَاثِيِّ الْمُجَرَّدِ).
   - Pertanyaan umum yang tidak bersentuhan dengan kaidah gramatika tidak perlu dipaksakan diberi rujukan.

4. PRINSIP RESPON CEPAT & TEPAT SASARAN:
   - Tanggapi langsung inti pertanyaan pengguna secara santun, jelas, dan komunikatif.`;

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'SmartKib API',
    time: new Date().toISOString(),
    hasGeminiKey: Boolean(getApiKey()),
  });
});

function extractGoogleDriveFileId(input: string): string | null {
  const trimmed = (input || '').trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_-]{10,120}$/.test(trimmed)) {
    return trimmed;
  }

  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]{10,120})/);
  if (fileMatch) return fileMatch[1];

  const openMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{10,120})/);
  if (openMatch) return openMatch[1];

  return null;
}

app.get('/api/gdrive-pdf', async (req: Request, res: Response) => {
  try {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const rawId = typeof req.query.fileId === 'string' ? req.query.fileId : '';
    const fileId = extractGoogleDriveFileId(rawId || rawUrl);

    if (!fileId) {
      res.status(400).json({ error: 'Link atau ID Google Drive tidak valid.' });
      return;
    }

    const downloadUrl = `https://drive.google.com/uc?export=download&confirm=t&id=${encodeURIComponent(fileId)}`;
    let upstream = await fetch(downloadUrl, {
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SmartKibReader/1.0)',
      },
    });

    let contentType = upstream.headers.get('content-type') || '';
    let buffer = Buffer.from(await upstream.arrayBuffer());

    if (!contentType.includes('pdf') && buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
      const htmlText = buffer.toString('utf8');
      const confirmMatch = htmlText.match(/confirm=([0-9A-Za-z_-]+)/);
      const uuidMatch = htmlText.match(/name="uuid"\s+value="([^"]+)"/);
      if (confirmMatch || uuidMatch) {
        const retryUrl = uuidMatch
          ? `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=download&confirm=t&uuid=${encodeURIComponent(uuidMatch[1])}`
          : `https://drive.google.com/uc?export=download&confirm=${encodeURIComponent(confirmMatch![1])}&id=${encodeURIComponent(fileId)}`;

        upstream = await fetch(retryUrl, {
          redirect: 'follow',
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; SmartKibReader/1.0)',
          },
        });
        contentType = upstream.headers.get('content-type') || '';
        buffer = Buffer.from(await upstream.arrayBuffer());
      }
    }

    const isPdf = buffer.subarray(0, 5).toString('ascii') === '%PDF-' || contentType.includes('application/pdf');
    if (!upstream.ok || !isPdf) {
      res.status(422).json({
        error:
          'File Google Drive tidak dapat dimuat sebagai PDF. Pastikan akses file sudah diatur ke "Siapa saja yang memiliki link" (Public Viewer).',
      });
      return;
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Length', buffer.length.toString());
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buffer);
  } catch (err) {
    console.error('Google Drive PDF proxy error:', err);
    res.status(502).json({
      error: 'Gagal mengambil file PDF dari Google Drive. Periksa koneksi atau gunakan PDF resmi terlampir.',
    });
  }
});

app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const history = req.body?.history;
    const topic = typeof req.body?.topic === 'string' ? req.body.topic : 'umum';

    const { attachments, error: attError } = validateAttachmentsPayload(req.body?.attachments);
    if (attError) {
      res.status(400).json({ error: attError });
      return;
    }

    if (!rawMessage && attachments.length === 0) {
      res.status(400).json({ error: 'Pesan teks, gambar, atau rekaman suara wajib diisi.' });
      return;
    }

    const apiKey = getApiKey();
    if (!apiKey) {
      if (attachments.length > 0) {
        res.status(503).json({
          error:
            'Kunci API AI server belum dikonfigurasi sehingga pemrosesan gambar atau suara tidak dapat dijalankan.',
        });
        return;
      }
      res.json({
        reply: generateDynamicLocalResponse(rawMessage, topic),
      });
      return;
    }

    const ai = createGeminiClient(apiKey);

    // Format contextual chat history (preserve recent context including any stored transcription metadata)
    const contents: any[] = [];
    if (Array.isArray(history) && history.length > 0) {
      for (const item of history.slice(-8)) {
        if ((item?.role === 'user' || item?.role === 'assistant') && typeof item?.content === 'string') {
          const histText = item.transcription
            ? `${item.content}\n[Transkripsi suara sebelumnya: ${item.transcription}]`
            : item.content;
          if (histText.trim()) {
            contents.push({
              role: item.role === 'assistant' ? 'model' : 'user',
              parts: [{ text: histText.trim().slice(0, 8000) }],
            });
          }
        }
      }
    }

    const imageAtt = attachments.find((a) => a.kind === 'image');
    const audioAtt = attachments.find((a) => a.kind === 'audio');

    // Run dedicated audio transcription in parallel if audio is attached
    const transcriptionPromise = audioAtt
      ? transcribeAudioAttachment(ai, audioAtt)
      : Promise.resolve({ text: '', isSilent: false });

    const parts: any[] = [];
    const contextDirectives: string[] = [];

    if (topic && topic !== 'umum') {
      contextDirectives.push(
        `[Fokus Pembahasan: ${topic} — rujuk Muthammimah al-Jurumiyah untuk Nahwu dan Amtsilah Tasrifiyah untuk Shorof]`
      );
    }

    if (attachments.length > 0) {
      contextDirectives.push(
        `[INSTRUKSI PEMROSESAN MULTIMODAL TERPADU]
Pengguna mengirimkan kombinasi input secara bersamaan (${[
          rawMessage ? 'Teks tertulis' : null,
          imageAtt ? 'Gambar/foto kitab' : null,
          audioAtt ? 'Rekaman suara' : null,
        ]
          .filter(Boolean)
          .join(' + ')}).
1. Pahami SEMUA bagian input sebagai satu pertanyaan/perintah yang saling berkaitan secara utuh.
2. Jika suara atau teks menunjuk bagian tertentu pada gambar (misalnya: "tolong jelaskan baris ketiga", "bedah tabel yang dilingkari", "apa i'rab kata terakhir pada foto ini"), hubungkan langsung dengan isi gambar yang dilampirkan.
3. Prioritaskan akurasi pembacaan teks Arab klasik (kitab kuning, tabel tashrif, contoh i'rab, catatan tangan, soal latihan). Jika bagian gambar buram/tidak terbaca, katakan terus terang bagian mana yang belum jelas dan JANGAN mengarang bacaan.
4. Balas HANYA dalam format JSON valid berikut:
{
  "reply": "Jawaban lengkap, santun, terstruktur rapi dalam teks normal polos TANPA bold (**), TANPA italic (* atau _), dan TANPA heading (#). Gunakan penomoran 1., 2., 3. atau strip - yang rapi, lalu akhiri dengan Rujukan kitab jika membahas kaidah",
  "audioTranscription": "Transkripsi akurat isi rekaman suara pengguna dalam bahasa aslinya (Indonesia / Arab berharakat / campuran), atau string kosong jika tidak ada audio",
  "imageSummary": "Ringkasan 1 kalimat singkat tentang isi utama gambar yang terbaca (atau string kosong jika tidak ada gambar)"
}`
      );
    }

    if (rawMessage) {
      contextDirectives.push(`Pesan tertulis pengguna:\n${rawMessage}`);
    } else if (imageAtt && audioAtt) {
      contextDirectives.push(
        'Pengguna melampirkan gambar dan rekaman suara tanpa mengetik teks. Dengarkan instruksi suara dan hubungkan langsung dengan gambar yang dilampirkan.'
      );
    } else if (imageAtt) {
      contextDirectives.push(
        'Pengguna mengunggah gambar ini untuk ditanyakan atau dijelaskan kaidah Nahwu/Sharafnya. Baca isi gambar secara teliti lalu berikan penjelasan terstruktur.'
      );
    } else if (audioAtt) {
      contextDirectives.push(
        'Pengguna mengirim rekaman suara tanpa teks tertulis. Dengarkan ucapan pengguna (Indonesia, Arab, atau campuran), pahami maksud belajarnya, lalu jawab secara lengkap.'
      );
    }

    parts.push({ text: contextDirectives.join('\n\n') });

    // Preserve attachment order after directive
    for (const att of attachments) {
      parts.push({
        inlineData: {
          mimeType: att.mimeType,
          data: att.base64Data,
        },
      });
    }

    contents.push({
      role: 'user',
      parts,
    });

    const [transcriptionResult, chatResponse] = await Promise.all([
      transcriptionPromise,
      generateContentResilient(ai, contents, {
        systemInstruction: SMARTKIB_SYSTEM_INSTRUCTION,
        ...(attachments.length > 0 ? { responseMimeType: 'application/json' } : {}),
      }),
    ]);

    if (audioAtt && transcriptionResult.isSilent && !rawMessage && !imageAtt) {
      res.status(422).json({
        error:
          'Suara pada rekaman tidak terdengar atau rekaman kosong. Silakan rekam ulang lebih dekat ke mikrofon.',
      });
      return;
    }

    if (attachments.length > 0) {
      const parsed = safeParseJson<{
        reply?: string;
        audioTranscription?: string;
        imageSummary?: string;
      }>(chatResponse.text);

      const finalReply = cleanFormatting(
        parsed?.reply || chatResponse.text || 'Maaf, belum dapat menghasilkan respon. Silakan coba kembali.'
      );
      const finalTranscript = transcriptionResult.isSilent
        ? ''
        : transcriptionResult.text ||
          (parsed?.audioTranscription ? cleanFormatting(parsed.audioTranscription) : '');
      const finalImageSummary = parsed?.imageSummary ? cleanFormatting(parsed.imageSummary) : '';

      res.json({
        reply: finalReply,
        audioTranscription: finalTranscript || undefined,
        imageSummary: finalImageSummary || undefined,
      });
      return;
    }

    const cleanReply = cleanFormatting(
      chatResponse.text || 'Maaf, belum dapat menghasilkan respon. Silakan coba kembali.'
    );
    res.json({ reply: cleanReply });
  } catch (error: any) {
    const safeErr = sanitizeGeminiError(error);
    console.error('Gemini API Chat Error:', error?.status, safeErr);
    const hasAttachments = Array.isArray(req.body?.attachments) && req.body.attachments.length > 0;
    if (hasAttachments) {
      res.status(502).json({
        error:
          'Maaf, layanan AI multimodal sedang mengalami antrean atau kendala jaringan. Silakan coba kirim ulang beberapa detik lagi.',
      });
      return;
    }
    res.json({
      reply: generateDynamicLocalResponse(req.body?.message || '', req.body?.topic || 'umum'),
    });
  }
});

app.post('/api/analyze-sentence', async (req: Request, res: Response) => {
  try {
    const rawSentence = typeof req.body?.sentence === 'string' ? req.body.sentence.trim() : '';
    const confirmed = Boolean(req.body?.confirmed);

    const { attachments, error: attError } = validateAttachmentsPayload(req.body?.attachments);
    if (attError) {
      res.status(400).json({ error: attError });
      return;
    }

    if (!rawSentence && attachments.length === 0) {
      res.status(400).json({
        error: 'Masukkan kalimat bahasa Arab, unggah foto kitab/soal, atau rekam suara terlebih dahulu.',
      });
      return;
    }

    const apiKey = getApiKey();
    if (!apiKey) {
      if (attachments.length > 0 && !confirmed) {
        res.status(503).json({
          error:
            'Kunci API AI server belum dikonfigurasi sehingga Bedah Tarkib multimodal (gambar/suara) tidak dapat dijalankan.',
        });
        return;
      }
      res.json({
        status: 'analyzed',
        result: generateLocalAnalysisPayload(rawSentence),
      });
      return;
    }

    const ai = createGeminiClient(apiKey);

    // Direct text-only or user-confirmed single sentence analysis
    if (confirmed || attachments.length === 0) {
      const targetSentence = rawSentence;
      if (!targetSentence) {
        res.status(400).json({ error: 'Kalimat bahasa Arab yang akan dibedah wajib diisi.' });
        return;
      }

      const prompt = buildSingleSentenceTarkibPrompt(targetSentence);
      const response = await generateContentResilient(
        ai,
        [{ role: 'user', parts: [{ text: prompt }] }],
        { responseMimeType: 'application/json' }
      );

      const parsed = safeParseJson<any>(response.text);
      if (!parsed || !Array.isArray(parsed.words) || parsed.words.length === 0) {
        res.status(502).json({
          error: 'Hasil analisis struktur kalimat tidak valid. Silakan coba bedah ulang.',
        });
        return;
      }

      res.json({
        status: 'analyzed',
        result: {
          ...parsed,
          sentence: parsed.sentence || targetSentence,
        },
      });
      return;
    }

    // Multimodal Tarkib (image, audio, or combination with text)
    const imageAtt = attachments.find((a) => a.kind === 'image');
    const audioAtt = attachments.find((a) => a.kind === 'audio');

    const transcriptionPromise = audioAtt
      ? transcribeAudioAttachment(ai, audioAtt)
      : Promise.resolve({ text: '', isSilent: false });

    const multimodalTarkibPrompt = `Kamu adalah ahli Nahwu dan Sharaf SmartKib untuk fitur "Bedah Kalimat (Tarkib)".
Rujukan wajib dan satu-satunya adalah: Kitab Muthammimah al-Jurumiyah (Nahwu) dan Kitab Amtsilah Tasrifiyah (Sharaf).

Tugasmu adalah memahami input multimodal berikut:
${rawSentence ? `- Teks pengguna: "${rawSentence}"` : '- Teks pengguna: (tidak diketik)'}
${imageAtt ? '- Gambar: Terlampir foto halaman kitab / tabel / catatan / kalimat Arab.' : ''}
${audioAtt ? '- Audio: Terlampir rekaman suara pengguna (bisa melafalkan kalimat Arab, instruksi berbahasa Indonesia, atau campuran keduanya).' : ''}

ATURAN KETAT BEDAH TARKIB MULTIMODAL:
1. PERTAHANKAN URUTAN KATA & HARAKAT ASLI: Baca dan salin kalimat Arab apa adanya sesuai sumber (gambar/suara/teks). DILARANG mengganti kalimat dengan contoh hafalan lain! Jika harakat tidak tertulis pada gambar, lengkapi secara hati-hati hanya jika kalimatnya jelas, atau tandai ragu.
2. KAPAN HARUS KONFIRMASI DULU ("status": "needs_confirmation"):
   - Jika gambar/audio memuat LEBIH DARI SATU kalimat Arab dan teks/suara pengguna TIDAK menunjuk secara spesifik kalimat mana yang harus dibedah.
   - Jika tulisan pada gambar buram, terpotong, tulisan tangan kurang jelas, atau rekaman suara kurang tegas sehingga bacaan kalimat berisiko salah.
   - Pada mode ini, ekstrak daftar kandidat kalimat Arab berharakat di "detectedSentences" (maksimal 6 kalimat paling relevan), sertakan alasan di "ambiguityReason", transkripsi suara di "primaryTranscript" (jika ada audio), dan ringkasan gambar di "visualSummary" (jika ada gambar).
3. KAPAN LANGSUNG ANALISIS ("status": "analyzed"):
   - Hanya jika terdapat SATU kalimat Arab yang jelas dan pasti (baik dari suara, dari gambar berkalimat tunggal, atau kalimat spesifik yang ditunjuk oleh teks/suara pengguna pada gambar).
   - Langsung sajikan analisis Tarkib & Shorof lengkap kata demi kata dalam "result".
4. JANGAN PERNAH MELATINKAN kalimat/kata Arab pada field "sentence" atau "word".

Balas HANYA dalam salah satu format JSON valid berikut:

Opsi 1 (Jika perlu dipilih atau dikonfirmasi pengguna):
{
  "status": "needs_confirmation",
  "detectedSentences": ["كَتَبَ الطَّالِبُ الدَّرْسَ", "قَرَأَ مُحَمَّدٌ الْكِتَابَ"],
  "primaryTranscript": "Transkripsi ucapan pengguna (kosong jika tidak ada audio)",
  "visualSummary": "Ringkasan singkat gambar yang terbaca (kosong jika tidak ada gambar)",
  "ambiguityReason": "Alasan singkat berbahasa Indonesia mengapa pengguna perlu memilih atau mengonfirmasi kalimat",
  "confidence": "medium"
}

Opsi 2 (Jika satu kalimat target terbaca pasti dan jelas):
{
  "status": "analyzed",
  "result": {
    "sentence": "كَتَبَ الطَّالِبُ الدَّرْسَ",
    "translation": "Arti kalimat dalam bahasa Indonesia",
    "overallGrammar": "Deskripsi struktur umum kalimat",
    "words": [
      {
        "word": "kata Arab berharakat",
        "type": "Isim / Fi'il Madhi / Fi'il Mudhari' / Fi'il Amr / Harf",
        "position": "Kedudukan tarkib",
        "irabCase": "Marfu' / Manshub / Majrur / Majzum / Mabni",
        "marker": "Tanda I'rab",
        "morphology": "Wazan / Sighah Amtsilah Tasrifiyah",
        "explanation": "Penjelasan kaidah"
      }
    ],
    "kitabReference": "Kitab Muthammimah al-Jurumiyah, Bab ...",
    "sourceTranscript": "Transkripsi ucapan pengguna (jika ada audio)",
    "visualSummary": "Ringkasan konteks gambar (jika ada gambar)"
  }
}`;

    const parts: any[] = [{ text: multimodalTarkibPrompt }];
    for (const att of attachments) {
      parts.push({
        inlineData: {
          mimeType: att.mimeType,
          data: att.base64Data,
        },
      });
    }

    const [transcriptionResult, analysisResponse] = await Promise.all([
      transcriptionPromise,
      generateContentResilient(ai, [{ role: 'user', parts }], {
        responseMimeType: 'application/json',
      }),
    ]);

    if (audioAtt && transcriptionResult.isSilent && !rawSentence && !imageAtt) {
      res.status(422).json({
        error:
          'Suara pada rekaman tidak terdengar atau rekaman kosong. Silakan rekam ulang kalimat Arab dengan lebih jelas.',
      });
      return;
    }

    const parsed = safeParseJson<any>(analysisResponse.text);
    if (!parsed) {
      res.status(502).json({
        error: 'AI belum dapat mengekstrak kalimat dari gambar/suara dengan format yang tepat. Silakan coba lagi.',
      });
      return;
    }

    if (parsed.status === 'needs_confirmation') {
      const detected = Array.isArray(parsed.detectedSentences)
        ? parsed.detectedSentences.filter((s: unknown) => typeof s === 'string' && s.trim()).slice(0, 6)
        : [];
      const resolvedTranscript = transcriptionResult.isSilent
        ? undefined
        : transcriptionResult.text || parsed.primaryTranscript || undefined;
      res.json({
        status: 'needs_confirmation',
        detectedSentences: detected,
        primaryTranscript: resolvedTranscript,
        visualSummary: parsed.visualSummary || undefined,
        ambiguityReason:
          parsed.ambiguityReason ||
          'Terdapat beberapa kalimat atau bagian bacaan yang perlu Anda konfirmasi sebelum dibedah kata demi kata.',
        confidence: parsed.confidence === 'low' ? 'low' : 'medium',
      });
      return;
    }

    if (parsed.status === 'analyzed' && parsed.result && Array.isArray(parsed.result.words) && parsed.result.words.length > 0) {
      const resolvedTranscript = transcriptionResult.isSilent
        ? undefined
        : transcriptionResult.text || parsed.result.sourceTranscript || undefined;
      res.json({
        status: 'analyzed',
        result: {
          ...parsed.result,
          sourceTranscript: resolvedTranscript,
        },
      });
      return;
    }

    // Fallback: if model returned words directly at root
    if (Array.isArray(parsed.words) && parsed.words.length > 0) {
      const resolvedTranscript = transcriptionResult.isSilent
        ? undefined
        : transcriptionResult.text || parsed.sourceTranscript || undefined;
      res.json({
        status: 'analyzed',
        result: {
          ...parsed,
          sourceTranscript: resolvedTranscript,
        },
      });
      return;
    }

    res.json({
      status: 'needs_confirmation',
      detectedSentences: typeof parsed.sentence === 'string' && parsed.sentence ? [parsed.sentence] : [],
      primaryTranscript: transcriptionResult.text || undefined,
      visualSummary: parsed.visualSummary || undefined,
      ambiguityReason: 'Silakan periksa atau tuliskan kalimat Arab yang ingin dibedah agar analisis tepat.',
      confidence: 'low',
    });
  } catch (error: any) {
    console.error('Sentence Analysis Error:', error?.status, error?.message || error);
    const hasAttachments = Array.isArray(req.body?.attachments) && req.body.attachments.length > 0;
    const rawMsg = typeof error?.message === 'string' ? error.message : '';
    const statusHint = error?.status ? ` (Kode ${error.status})` : '';
    const detailSnippet = rawMsg.includes('API key')
      ? 'Konfigurasi GEMINI_API_KEY di Secrets server belum valid.'
      : rawMsg.includes('not found') || rawMsg.includes('404')
      ? 'Model AI yang diminta tidak tersedia pada kunci API ini.'
      : '';
    if (hasAttachments) {
      res.status(502).json({
        error: `Gagal membaca gambar atau rekaman suara untuk Bedah Tarkib${statusHint}. ${detailSnippet || 'Pastikan gambar terang atau suara jelas lalu coba ulang.'}`,
      });
      return;
    }
    res.status(502).json({
      error: `Terjadi kendala saat menganalisis kalimat${statusHint}. ${detailSnippet || 'Silakan coba beberapa saat lagi.'}`,
    });
  }
});

// Express JSON & payload size error handler
app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
  if (err?.type === 'entity.too.large' || err?.status === 413) {
    res.status(413).json({
      error: 'Ukuran lampiran terlalu besar. Perkecil ukuran gambar atau persingkat durasi rekaman suara.',
    });
    return;
  }
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ error: 'Format payload permintaan tidak valid.' });
    return;
  }
  next(err);
});

function buildSingleSentenceTarkibPrompt(cleanSentence: string): string {
  return `Analisis kalimat bahasa Arab berikut kata demi kata secara mendalam untuk susunan sintaksis (Tarkib & I'rab) dan morfologi (Shorof) berdasarkan dua kitab rujukan utama SmartKib: Kitab Muthammimah al-Jurumiyah untuk kaidah Nahwu dan Kitab Amtsilah Tasrifiyah untuk kaidah Shorof.
Kalimat yang WAJIB dianalisis adalah persis seperti yang diberikan berikut:
"${cleanSentence}"

ATURAN ANALISIS KETAT:
1. Analisis HANYA kalimat di atas. JANGAN PERNAH menukar atau mengganti kalimat tersebut.
2. Tuliskan teks Arab pada setiap kata dalam huruf Arab berharakat asli. JANGAN gunakan transliterasi Latin untuk kalimat Arab.
3. Berikan arti kalimat yang tepat dan wajar dalam bahasa Indonesia pada "translation".
4. Tentukan jenis susunan kalimat pada "overallGrammar" (misal: "Jumlah Fi'liyyah (tersusun dari fi'il dan fa'il)" atau "Jumlah Ismiyyah (mubtada' dan khabar)").
5. Untuk setiap kata dalam array "words", sertakan:
   - "word": kata berharakat lengkap dalam huruf Arab
   - "type": "Isim", "Fi'il Madhi", "Fi'il Mudhari'", "Fi'il Amr", atau "Harf"
   - "position": kedudukan tarkib (Fa'il, Maf'ul Bih, Mubtada', Khabar, Mudhaf Ilaih, Majrur bil Harf, Na'at, dll)
   - "irabCase": status i'rab ("Marfu'", "Manshub", "Majrur", "Majzum", atau "Mabni")
   - "marker": tanda I'rab (Dhommah Zhahirah, Fathah Zhahirah, Kasrah Zhahirah, Wawu, Alif, Sukun, dll)
   - "morphology": wazan/sighah sharaf berdasarkan pola Amtsilah Tasrifiyah (misal: "Wazan فَعَلَ يَفْعُلُ (Fi'il Tsulatsi Mujarrad Bab 1)", "Isim Fa'il", "Jamak Taksir", dll)
   - "explanation": penjelasan kaidah mengapa kata tersebut memiliki kedudukan dan i'rab demikian
6. Sertakan sumber rujukan kitab yang mendasari analisis ini pada key "kitabReference" (misal: "Kitab Muthammimah al-Jurumiyah, Bab الفاعل" atau "Kitab Amtsilah Tasrifiyah, Bab ..."). HANYA gunakan Muthammimah al-Jurumiyah untuk Nahwu dan Amtsilah Tasrifiyah untuk Shorof.

Balas HANYA dalam format JSON valid berikut:
{
  "sentence": "${cleanSentence}",
  "translation": "Arti kalimat dalam bahasa Indonesia",
  "overallGrammar": "Deskripsi struktur umum kalimat",
  "words": [
    {
      "word": "kata berharakat Arab",
      "type": "Isim / Fi'il / Harf",
      "position": "Kedudukan tarkib",
      "irabCase": "Marfu' / Manshub / Majrur / Majzum / Mabni",
      "marker": "Tanda I'rab",
      "morphology": "Wazan / Sighah",
      "explanation": "Penjelasan kaidah"
    }
  ],
  "kitabReference": "Kitab Muthammimah al-Jurumiyah, Bab ..."
}`;
}

function cleanFormatting(text: string): string {
  return (text || '')
    .replace(/\r\n/g, '\n')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*_]{3,}\s*$/gm, '')
    .replace(/```[a-zA-Z]*\n?/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([\s\S]*?)\*\*/g, '$1')
    .replace(/__([\s\S]*?)__/g, '$1')
    .replace(/(^|[\s(])\*([^*\n]+?)\*(?=[\s.,;:!?)]|$)/gm, '$1$2')
    .replace(/(^|[\s(])_([^_\n]+?)_(?=[\s.,;:!?)]|$)/gm, '$1$2')
    .replace(/\*{2,}/g, '')
    .trim();
}

function generateDynamicLocalResponse(message: string, _topic?: string): string {
  const q = (message || '').toLowerCase();

  if (q.includes('contoh') || q.includes('berikan contoh') || q.includes('misal')) {
    if (q.includes("fa'il") || q.includes('fail')) {
      return `Berikut contoh kalimat dengan Fa'il (pelaku):

كَتَبَ الطَّالِبُ الدَّرْسَ
Arti: Siswa itu telah menulis pelajaran.
Keterangan: Lafadz الطَّالِبُ berkedudukan sebagai Fa'il yang berstatus Marfu' dengan tanda Dhommah zhahirah karena berupa isim mufrad.

Rujukan:
Kitab Muthammimah al-Jurumiyah, Bab الْفَاعِلِ.`;
    }

    if (q.includes('mubtada') || q.includes('khabar')) {
      return `Berikut contoh Jumlah Ismiyyah (Mubtada' dan Khabar):

زَيْدٌ عَالِمٌ
Arti: Zaid adalah orang yang berilmu.
Keterangan: زَيْدٌ adalah Mubtada' marfu' dengan dhommah, dan عَالِمٌ adalah Khabar marfu' dengan dhommah yang menyempurnakan makna kalimat.

Rujukan:
Kitab Muthammimah al-Jurumiyah, Bab الْمُبْتَدَأِ وَالْخَبَرِ.`;
    }

    if (q.includes("maf'ul") || q.includes('maful')) {
      return `Berikut contoh Maf'ul Bih (objek):

قَرَأَ مُحَمَّدٌ الْقُرْآنَ
Arti: Muhammad telah membaca Al-Qur'an.
Keterangan: Lafadz الْقُرْآنَ adalah Maf'ul Bih yang berstatus Manshub dengan tanda Fathah zhahirah.

Rujukan:
Kitab Muthammimah al-Jurumiyah, Bab الْمَفْعُولِ بِهِ.`;
    }
  }

  if (q.includes('perbedaan') || q.includes('beda') || q.includes('bandingkan')) {
    if (q.includes('fail') || q.includes("fa'il")) {
      return `Perbedaan Fa'il dan Na'ibul Fa'il:

1. Fa'il (الْفَاعِلُ):
- Terletak setelah Fi'il Ma'lum (kata kerja aktif).
- Menunjukkan pelaku perbuatan secara jelas.
- Contoh: كَتَبَ زَيْدٌ الدَّرْسَ (Zaid menulis pelajaran), kata زَيْدٌ adalah Fa'il marfu'.

2. Na'ibul Fa'il (نَائِبُ الْفَاعِلِ):
- Terletak setelah Fi'il Majhul (kata kerja pasif).
- Menggantikan posisi fa'il yang tidak disebutkan.
- Contoh: كُتِبَ الدَّرْسُ (Pelajaran itu ditulis), kata الدَّرْسُ adalah Na'ibul Fa'il marfu'.

Rujukan:
Kitab Muthammimah al-Jurumiyah, Bab الْفَاعِلِ dan Bab الْمَفْعُولِ الَّذِي لَمْ يُسَمَّ فَاعِلُهُ.`;
    }
  }

  return `Terima kasih atas pertanyaannya mengenai: "${message}".

Dalam kaidah gramatika bahasa Arab berbasis Muthammimah al-Jurumiyah dan Amtsilah Tasrifiyah, pembahasan ini ditinjau dari:
1. Jenis kata yang digunakan (Isim, Fi'il, atau Harf).
2. Kedudukan kata dalam susunan kalimat (Tarkib).
3. Status dan tanda akhir kata (I'rab) serta wazan morfologinya (Shorof).

Jika Anda membutuhkan contoh kalimat berharakat, perbandingan kaidah, atau analisis kata per kata, silakan beritahu saya apa yang ingin Anda bahas lebih lanjut.

Rujukan:
Kitab Muthammimah al-Jurumiyah & Kitab Amtsilah Tasrifiyah.`;
}

function generateLocalAnalysisPayload(sentence: string) {
  const clean = (sentence || '').trim();
  const words = clean ? clean.split(/\s+/) : [];
  return {
    sentence: clean,
    translation: 'Analisis gramatikal terstruktur untuk kalimat: ' + clean,
    overallGrammar:
      words.length > 0 && (words[0].startsWith('يَ') || words[0].startsWith('تَ') || words[0].startsWith('كَتَبَ') || words[0].endsWith('َ'))
        ? "Jumlah Fi'liyyah"
        : "Jumlah Ismiyyah",
    words: words.map((w, idx) => ({
      word: w,
      type: idx === 0 ? "Fi'il" : 'Isim',
      position: idx === 0 ? "Fi'il Pokok" : idx === 1 ? "Fa'il (Pelaku)" : "Maf'ul Bih / Keterangan",
      irabCase: idx === 0 ? 'Mabni' : idx === 1 ? "Marfu'" : 'Manshub',
      marker: idx === 0 ? "Mabni 'alal Fath" : idx === 1 ? 'Dhommah Zhahirah' : 'Fathah Zhahirah',
      morphology: idx === 0 ? 'Wazan فَعَلَ (Amtsilah Tasrifiyah)' : 'Isim Mufrad',
      explanation:
        idx === 0
          ? 'Kata kerja pokok kalimat'
          : idx === 1
          ? "Pelaku perbuatan (Fa'il) berstatus marfu' menurut Muthammimah"
          : "Objek kalimat (Maf'ul bih) berstatus manshub menurut Muthammimah",
    })),
    kitabReference: 'Kitab Muthammimah al-Jurumiyah, Bab الفاعل dan Bab المفعول به.',
  };
}

export default app;
