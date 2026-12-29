/**
 * ノートに付けた写真の置き場所。写真は大きいので、文（localStorage）とは別に、
 * 端末の中の IndexedDB に置く。どこにも送らない。
 * ブラウザの中だけで動く（画面の側から呼ぶ）。
 */

const DB_NAME = 'nest-note-photos';
const STORE = 'photos';
/** 保存する写真の長い辺の上限。診察券の字が読める大きさで、1枚 200KB ほどに収まる */
const MAX_SIDE = 1400;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function run<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(STORE, mode);
        const req = work(tx.objectStore(STORE));
        tx.oncomplete = () => { db.close(); resolve(req.result); };
        tx.onerror = () => { db.close(); reject(tx.error); };
        tx.onabort = () => { db.close(); reject(tx.error); };
      }),
  );
}

export function putPhoto(id: string, blob: Blob): Promise<unknown> {
  return run('readwrite', (s) => s.put(blob, id));
}

export async function getPhoto(id: string): Promise<Blob | null> {
  try {
    const found = await run<unknown>('readonly', (s) => s.get(id));
    return found instanceof Blob ? found : null;
  } catch {
    return null;
  }
}

export async function deletePhotos(ids: string[]): Promise<void> {
  for (const id of ids) {
    try { await run('readwrite', (s) => s.delete(id)); } catch { /* 消せなくても、ノートからは外れている */ }
  }
}

export function newPhotoId(bookId: string): string {
  return `${bookId}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function loadImage(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('画像を読めませんでした')); };
    img.src = url;
  });
}

/** 写真を絵として読む（冊子に描く時にも使う）。img 要素で読むので、撮った向きのまま正しく出る */
export const readImage = loadImage;

/** 撮った写真を、保存用に小さくする（長い辺 MAX_SIDE まで、JPEG） */
export async function shrinkPhoto(file: Blob): Promise<Blob> {
  const img = await loadImage(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('画像を作れませんでした'))), 'image/jpeg', 0.82));
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  return (await fetch(dataUrl)).blob();
}
