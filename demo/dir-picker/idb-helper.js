/**
 * Shared helpers for the FS Access probe.
 * Usable from popup (window), offscreen document (window), and service worker.
 * FileSystemDirectoryHandle is structured-cloneable and can be stored in IndexedDB.
 */

const DB_NAME = "fs-probe-db";
const STORE = "handles";
const KEY = "dir";

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveHandle(handle) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(handle, KEY);
    tx.oncomplete = () => { db.close(); resolve(true); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

async function getHandle() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).get(KEY);
    req.onsuccess = () => { db.close(); resolve(req.result || null); };
    req.onerror = () => { db.close(); reject(req.error); };
  });
}

async function clearHandle() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(KEY);
    tx.oncomplete = () => { db.close(); resolve(true); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

async function queryPerm(handle) {
  if (!handle || !handle.queryPermission) return "no-handle";
  return await handle.queryPermission({ mode: "readwrite" });
}

async function requestPerm(handle) {
  if (!handle || !handle.requestPermission) return "no-handle";
  return await handle.requestPermission({ mode: "readwrite" });
}

/**
 * Write a probe file into the granted directory.
 * Exercises getDirectoryHandle -> getFileHandle -> createWritable -> write -> close.
 */
async function writeTestFile(handle, filename) {
  if (!handle) throw new Error("no directory handle");
  const sub = await handle.getDirectoryHandle("fs-probe", { create: true });
  const file = await sub.getFileHandle(filename, { create: true });
  const writable = await file.createWritable();
  let ctx = "unknown";
  try { ctx = typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope ? "service-worker" : "window"; }
  catch (_) { ctx = typeof window === "undefined" ? "worker-like" : "window"; }
  const body = [
    "FS Access probe file",
    "written at: " + new Date().toISOString(),
    "context: " + ctx,
  ].join("\n");
  await writable.write(body);
  await writable.close();
  return nameOf(handle) + "/fs-probe/" + filename;
}

function nameOf(handle) {
  return handle && handle.name ? handle.name : "(unknown)";
}

// Expose on both window and service worker global scope.
const FsProbe = {
  openDB, saveHandle, getHandle, clearHandle,
  queryPerm, requestPerm, writeTestFile, nameOf,
};
if (typeof self !== "undefined") self.FsProbe = FsProbe;
