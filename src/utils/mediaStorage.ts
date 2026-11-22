const DB_NAME = 'smartkib_multimodal_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'media_blobs';

interface StoredMediaRecord {
  key: string;
  userId: string;
  attachmentId: string;
  mimeType: string;
  blob: Blob;
  savedAt: number;
}

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB tidak tersedia di peramban ini.'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Gagal membuka IndexedDB.'));
  });
}

function buildKey(userId: string, attachmentId: string): string {
  return `${userId || 'guest'}::${attachmentId}`;
}

export async function saveLocalMediaBlob(
  userId: string,
  attachmentId: string,
  blob: Blob,
  mimeType: string
): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const record: StoredMediaRecord = {
        key: buildKey(userId, attachmentId),
        userId: userId || 'guest',
        attachmentId,
        mimeType,
        blob,
        savedAt: Date.now(),
      };
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch (err) {
    console.warn('Could not save local media blob to IndexedDB:', err);
  }
}

export async function getLocalMediaBlob(
  userId: string,
  attachmentId: string
): Promise<Blob | null> {
  try {
    const db = await openMediaDb();
    const record = await new Promise<StoredMediaRecord | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(buildKey(userId, attachmentId));
      req.onsuccess = () => resolve(req.result as StoredMediaRecord | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return record?.blob || null;
  } catch (err) {
    console.warn('Could not load local media blob from IndexedDB:', err);
    return null;
  }
}
