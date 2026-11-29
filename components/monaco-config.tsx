'use client'

// Monaco editor assets are served from this origin (/monaco/vs) so that the
// site makes no third-party requests. @monaco-editor/loader reads this config
// on first mount of any <Editor /> / <DiffEditor />.
import { loader } from '@monaco-editor/react'

loader.config({ paths: { vs: '/monaco/vs' } })

export function MonacoConfig() {
  return null
}
