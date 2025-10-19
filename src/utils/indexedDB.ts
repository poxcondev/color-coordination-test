import type { ExamResult, Grade } from '../types';

const DB_NAME = 'ColorExamDB';
const DB_VERSION = 1;
const STORE_NAME = 'examResults';

/**
 * IndexedDBを開く
 */
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // オブジェクトストアを作成（既に存在する場合は何もしない）
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const objectStore = db.createObjectStore(STORE_NAME, { keyPath: 'sessionId' });

        // インデックスを作成
        objectStore.createIndex('grade', 'grade', { unique: false });
        objectStore.createIndex('completedAt', 'completedAt', { unique: false });
        objectStore.createIndex('isPassed', 'isPassed', { unique: false });
      }
    };
  });
}

/**
 * 試験結果を保存
 */
export async function saveExamResultToDB(result: ExamResult): Promise<void> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const objectStore = transaction.objectStore(STORE_NAME);
    const request = objectStore.put(result);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * セッションIDで試験結果を取得
 */
export async function getExamResultFromDB(sessionId: string): Promise<ExamResult | null> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const objectStore = transaction.objectStore(STORE_NAME);
    const request = objectStore.get(sessionId);

    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

/**
 * 全ての試験結果を取得（完了日時の降順）
 */
export async function getAllExamResults(): Promise<ExamResult[]> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const objectStore = transaction.objectStore(STORE_NAME);
    const request = objectStore.getAll();

    request.onsuccess = () => {
      const results = request.result || [];
      // 完了日時の降順でソート（最新が先頭）
      results.sort((a, b) => b.completedAt - a.completedAt);
      resolve(results);
    };
    request.onerror = () => reject(request.error);
  });
}

/**
 * 指定された級の試験結果を取得（完了日時の降順）
 */
export async function getExamResultsByGrade(grade: Grade): Promise<ExamResult[]> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const objectStore = transaction.objectStore(STORE_NAME);
    const index = objectStore.index('grade');
    const request = index.getAll(grade);

    request.onsuccess = () => {
      const results = request.result || [];
      // 完了日時の降順でソート（最新が先頭）
      results.sort((a, b) => b.completedAt - a.completedAt);
      resolve(results);
    };
    request.onerror = () => reject(request.error);
  });
}

/**
 * 試験結果を削除
 */
export async function deleteExamResult(sessionId: string): Promise<void> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const objectStore = transaction.objectStore(STORE_NAME);
    const request = objectStore.delete(sessionId);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * 全ての試験結果を削除
 */
export async function clearAllExamResults(): Promise<void> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const objectStore = transaction.objectStore(STORE_NAME);
    const request = objectStore.clear();

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * localStorageからIndexedDBへのデータ移行
 * 既存のlocalStorageデータがあればIndexedDBに移行する
 */
export async function migrateFromLocalStorage(): Promise<void> {
  const historyKey = 'exam_results_history';
  const history = localStorage.getItem(historyKey);

  if (!history) {
    return; // 移行するデータがない
  }

  const sessionIds: string[] = JSON.parse(history);

  for (const sessionId of sessionIds) {
    const key = `exam_result_${sessionId}`;
    const data = localStorage.getItem(key);

    if (data) {
      try {
        const result: ExamResult = JSON.parse(data);
        await saveExamResultToDB(result);
        // 移行後、localStorageから削除
        localStorage.removeItem(key);
      } catch (error) {
        console.error(`Failed to migrate result ${sessionId}:`, error);
      }
    }
  }

  // 履歴キーも削除
  localStorage.removeItem(historyKey);
}
