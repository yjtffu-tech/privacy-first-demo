# THIRD PARTY NOTICES

This file contains verbatim copies of the MIT license texts from the upstream
repositories from which this project is derived. The texts below are copied
byte-for-byte from each repository's LICENSE file and must not be retyped.

---

## Privacy-First Toolbox — MIT

Source repository: https://github.com/varundeva/privacy-first

MIT License

Copyright (c) 2026 Varun Deva

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## OmniTools / FreeTools — MIT

Source repository: https://github.com/firstlinkai/omnitools

MIT License

Copyright (c) 2026 FirstLink AI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## FFmpeg.wasm core — GPL-2.0-or-later

Video tools serve `@ffmpeg/core@0.12.10` from this site at `/ffmpeg-core/`. The
JavaScript bindings (`@ffmpeg/ffmpeg` 0.12.15, `@ffmpeg/util` 0.12.2) are MIT;
the WebAssembly core binary is **GPL-2.0-or-later**. Its complete source is not
contained in the npm package (four compiled files only) and is not in the
ffmpeg.wasm release assets. In line with GPL section 3, the corresponding
source is made available through the written offer below.

**Upstream and build provenance**

| Component | Version / ref | Source |
|---|---|---|
| ffmpeg.wasm glue + build scripts | tag `v0.12.10` | https://github.com/ffmpegwasm/ffmpeg.wasm/tree/v0.12.10 |
| FFmpeg | `n5.1.4` (from `Dockerfile` at that tag) | https://github.com/FFmpeg/FFmpeg/tree/n5.1.4 |
| x264 | ffmpeg.wasm fork, branch `4-cores` | https://github.com/ffmpegwasm/x264 |
| x265 | ffmpeg.wasm fork, tag `3.4` | https://github.com/ffmpegwasm/x265 |
| Emscripten SDK | as pinned by that `Dockerfile` | https://github.com/emscripten-core/emsdk |
| Compiled core | `@ffmpeg/core@0.12.10` from npm | https://unpkg.com/@ffmpeg/core@0.12.10/ |

**Written offer (GPL-2.0 section 3(b)/3(c))**

For three years from the date this site serves the binary, we will provide any
third party who contacts us with a complete, machine-readable copy of the
corresponding source for the exact core binary distributed, including the
FFmpeg source at `n5.1.4` and the x264/x265 sources at the refs above, plus the
build scripts needed to reproduce it. Contact: `tool@leyunke.com`. A reasonable
charge for media and shipping may apply where electronic delivery is not
possible.

Direct source archive (complete corresponding source):

  https://github.com/yjtffu-tech/privacy-first-demo/releases/download/gpl-ffmpeg-core-0.12.10-source/ffmpeg-core-0.12.10-corresponding-source.tar.gz

  SHA256: `72f63e18741dad88ab34f85bcc3d60d63e2db90f4ed137996c1e98e69ebe963c`

  Archive assembled 2026-11-29; offer valid through 2029-11-29.

The full GPL-2.0 text is served at `/licenses/gpl-2.0.txt`.
