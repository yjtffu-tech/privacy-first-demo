'use client'

// Monaco editor assets are served from this origin (/monaco/vs) so that the
// site makes no third-party requests. @monaco-editor/loader reads this config
// on first mount of any <Editor /> / <DiffEditor />. paths.vs must be absolute:
// language workers run in a blob Worker whose fetch() cannot resolve a
// root-relative URL such as /monaco/vs/language/json/jsonWorker.js.
//
// Configure at module scope (client bundle evaluation, before React effects)
// because this component's effect would run after child editors' effects.
import { loader } from '@monaco-editor/react'

if (typeof window !== 'undefined') {
  loader.config({ paths: { vs: `${window.location.origin}/monaco/vs` } })
}

export function MonacoConfig() {
  return null
}
