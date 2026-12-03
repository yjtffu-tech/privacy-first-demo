"use client";

import { useCallback, useEffect, useState } from "react";

type FFmpegInstance = import("@ffmpeg/ffmpeg").FFmpeg;
export type EngineState = "idle" | "loading" | "ready" | "error";

// Served from the same origin so video tools make no third-party requests.
// The engine runs inside a blob module worker, where a root-relative path
// cannot be resolved by import(); use an absolute origin URL instead.
const CORE_BASE = typeof window !== "undefined"
  ? `${window.location.origin}/ffmpeg-core`
  : "/ffmpeg-core";
/** Approximate core download size, for the progress caption before headers arrive. */
const ENGINE_SIZE = 31 * 1024 * 1024;

// The FFmpeg core is heavy (~31 MB). Load it once and share the instance across
// every video tool for the whole session — the browser also caches the
// same-origin /ffmpeg-core assets, so even a fresh instance re-loads instantly.
let singleton: FFmpegInstance | null = null;
let loadPromise: Promise<FFmpegInstance> | null = null;
// The active hook instance forwards engine events to its React state.
type ProgressListener = (p: number) => void
const runListeners = new Set<ProgressListener>()
const loadListeners = new Set<ProgressListener>()
function emitRun(p: number) { runListeners.forEach((fn) => fn(p)) }
function emitLoad(p: number) { loadListeners.forEach((fn) => fn(p)) }

async function createEngine(): Promise<FFmpegInstance> {
  const { FFmpeg } = await import("@ffmpeg/ffmpeg");
  const ff = new FFmpeg();
  ff.on("progress", ({ progress }) => {
    const p = Math.max(0, Math.min(1, progress));
    emitRun(Math.round(p * 100));
  });
  // The core is same-origin, so load it directly. toBlobURL() would make the
  // worker import a blob: script, which the site CSP intentionally blocks.
  // classWorkerURL points at a self-hosted module worker served verbatim from
  // public/, so the browser's native import(coreURL) is used instead of the
  // bundler-rewritten dynamic import that fails at runtime.
  const coreURL = `${CORE_BASE}/ffmpeg-core.js`;
  const wasmURL = `${CORE_BASE}/ffmpeg-core.wasm`;
  const classWorkerURL = `${CORE_BASE}/ffmpeg-worker.js`;
  emitLoad(50);
  await ff.load({ classWorkerURL, coreURL, wasmURL });
  return ff;
}

export function useFfmpeg() {
  const [state, setState] = useState<EngineState>(singleton ? "ready" : "idle");
  const [loadPercent, setLoadPercent] = useState(singleton ? 100 : 0);
  const [runPercent, setRunPercent] = useState(0);

  useEffect(() => {
    runListeners.add(setRunPercent);
    loadListeners.add(setLoadPercent);
    return () => {
      runListeners.delete(setRunPercent);
      loadListeners.delete(setLoadPercent);
    };
  }, []);

  const ensureLoaded = useCallback(async (): Promise<FFmpegInstance> => {
    if (singleton) {
      setState("ready");
      setLoadPercent(100);
      return singleton;
    }
    if (!loadPromise) {
      setState("loading");
      setLoadPercent(0);
      loadPromise = createEngine();
      loadPromise
        .then((ff) => {
          singleton = ff;
          setState("ready");
          setLoadPercent(100);
        })
        .catch(() => {
          loadPromise = null;
          setState("error");
        });
    } else {
      setState("loading");
    }
    return loadPromise;
  }, []);

  return { state, loadPercent, runPercent, setRunPercent, ensureLoaded };
}
