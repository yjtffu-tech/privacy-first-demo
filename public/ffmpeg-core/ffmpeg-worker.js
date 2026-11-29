// Same-origin module worker for @ffmpeg/ffmpeg.
// @ffmpeg/ffmpeg's bundled worker uses import(coreURL) with a dynamic URL,
// which Turbopack rewrites into its own module resolver and fails at runtime
// ("Cannot find module as expression is too dynamic"). This worker lives in
// public/ so it is served verbatim and uses the browser's native import().
const FFMessageType = {
  LOAD: "LOAD", MOUNT: "MOUNT", UNMOUNT: "UNMOUNT", EXEC: "EXEC",
  FFPROBE: "FFPROBE", WRITE_FILE: "WRITE_FILE", READ_FILE: "READ_FILE",
  DELETE_FILE: "DELETE_FILE", RENAME: "RENAME", CREATE_DIR: "CREATE_DIR",
  LIST_DIR: "LIST_DIR", DELETE_DIR: "DELETE_DIR", LOG: "LOG",
  PROGRESS: "PROGRESS", ERROR: "ERROR",
}
const ERROR_UNKNOWN_MESSAGE_TYPE = new Error("unknown message type")
const ERROR_NOT_LOADED = new Error("ffmpeg is not loaded, call `await ffmpeg.load()` first")
const ERROR_IMPORT_FAILURE = new Error("failed to import ffmpeg-core.js")

let ffmpeg

const load = async ({ coreURL, wasmURL, workerURL }) => {
  const first = !ffmpeg
  // Native dynamic import; coreURL/wasmURL are absolute same-origin URLs.
  self.createFFmpegCore = (await import(coreURL)).default
  if (!self.createFFmpegCore) throw ERROR_IMPORT_FAILURE
  ffmpeg = await self.createFFmpegCore({
    mainScriptUrlOrBlob: `${coreURL}#${btoa(JSON.stringify({ wasmURL, workerURL }))}`,
  })
  ffmpeg.setLogger((data) => self.postMessage({ type: FFMessageType.LOG, data }))
  ffmpeg.setProgress((data) => self.postMessage({ type: FFMessageType.PROGRESS, data }))
  return first
}

self.onmessage = async ({ data: { id, type, data: d } }) => {
  let result
  try {
    if (type !== FFMessageType.LOAD && !ffmpeg) throw ERROR_NOT_LOADED
    switch (type) {
      case FFMessageType.LOAD: result = await load(d); break
      case FFMessageType.EXEC: ffmpeg.setTimeout(d.timeout ?? -1); result = ffmpeg.exec(...d.args); ffmpeg.reset(); break
      case FFMessageType.FFPROBE: ffmpeg.setTimeout(d.timeout ?? -1); result = ffmpeg.ffprobe(...d.args); ffmpeg.reset(); break
      case FFMessageType.WRITE_FILE: ffmpeg.FS.writeFile(d.path, d.data); result = true; break
      case FFMessageType.READ_FILE: result = ffmpeg.FS.readFile(d.path, { encoding: d.encoding }); break
      case FFMessageType.DELETE_FILE: ffmpeg.FS.unlink(d.path); result = true; break
      case FFMessageType.RENAME: ffmpeg.FS.rename(d.path, d.newPath); result = true; break
      case FFMessageType.CREATE_DIR: ffmpeg.FS.mkdir(d.path); result = true; break
      case FFMessageType.LIST_DIR: result = ffmpeg.FS.readdir(d.path); break
      case FFMessageType.DELETE_DIR: ffmpeg.FS.rmdir(d.path); result = true; break
      case FFMessageType.MOUNT: result = ffmpeg.FS.mount(d.fsType, d.options, d.mountPoint); break
      case FFMessageType.UNMOUNT: ffmpeg.FS.unmount(d.mountPoint); result = true; break
      default: throw ERROR_UNKNOWN_MESSAGE_TYPE
    }
  } catch (e) {
    self.postMessage({ id, type: FFMessageType.ERROR, data: String(e) })
    return
  }
  const trans = result instanceof Uint8Array ? [result.buffer] : []
  self.postMessage({ id, type, data: result }, trans)
}
