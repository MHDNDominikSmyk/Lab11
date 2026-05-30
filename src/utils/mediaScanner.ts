/**
 * Skanuje katalog src/media/ przy użyciu Vite import.meta.glob.
 * Rozpoznaje pliki według konwencji nazewniczej:
 *   {setId}_preview.{jpg|png|svg}  → obraz zestawu
 *   {setId}_parts.csv              → lista części
 *   {setId}_instructions.pdf       → instrukcja budowy
 *
 * Łączy pliki tego samego zestawu w jeden obiekt SetMedia.
 */

const imageModules = import.meta.glob<string>(
  '../media/*.{jpg,png,JPG,PNG}',
  { query: '?url', import: 'default', eager: true }
)

const csvModules = import.meta.glob<string>(
  '../media/*.csv',
  { query: '?raw', import: 'default', eager: true }
)

const pdfModules = import.meta.glob<string>(
  '../media/*.pdf',
  { query: '?url', import: 'default', eager: true }
)

export interface SetMedia {
  id: string
  imageUrl?: string
  csvRaw?: string
  pdfUrl?: string
}

function basename(path: string): string {
  return path.split('/').pop() ?? ''
}

export function scanMediaSets(): SetMedia[] {
  const sets: Record<string, SetMedia> = {}

  for (const [path, url] of Object.entries(imageModules)) {
    const file = basename(path)
    const m = file.match(/^(\d+)_preview\.(jpg|png|JPG|PNG)$/i)
    if (m) {
      const id = m[1]
      sets[id] = sets[id] ?? { id }
      sets[id].imageUrl = url
    }
  }

  for (const [path, raw] of Object.entries(csvModules)) {
    const file = basename(path)
    const m = file.match(/^(\d+)_parts\.csv$/i)
    if (m) {
      const id = m[1]
      sets[id] = sets[id] ?? { id }
      sets[id].csvRaw = raw
    }
  }

  for (const [path, url] of Object.entries(pdfModules)) {
    const file = basename(path)
    const m = file.match(/^(\d+)_instructions\.pdf$/i)
    if (m) {
      const id = m[1]
      sets[id] = sets[id] ?? { id }
      sets[id].pdfUrl = url
    }
  }

  return Object.values(sets).sort((a, b) => Number(a.id) - Number(b.id))
}

export function getSetMedia(setId: string): SetMedia | undefined {
  return scanMediaSets().find(s => s.id === setId)
}
