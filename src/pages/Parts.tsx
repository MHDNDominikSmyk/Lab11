import { useState, useEffect, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import Papa from 'papaparse'
import CsvDownloader from 'react-csv-downloader'
import { scanMediaSets, getSetMedia } from '../utils/mediaScanner'
import RegularList from '../components/RegularList'
import ListItem from '../components/ListItem'
import './Parts.css'

interface Part {
  id: string
  name: string
  number: string
  color: string
  colorId: string
  image: string
  quantity: number
  price: number
}

interface CsvRow {
  number: string
  name: string
  color: string
  quantity: string
  price: string
}

function parseCsv(raw: string): Part[] {
  const result = Papa.parse<CsvRow>(raw.trim(), {
    header: true,
    skipEmptyLines: true,
  })
  return result.data.map((row, i) => ({
    id: row.number ?? String(i),
    name: row.name ?? '',
    number: row.number ?? '',
    color: row.color ?? '',
    colorId: '',
    image: `https://img.bricklink.com/ItemImage/PN/0/${row.number}.png`,
    quantity: parseInt(row.quantity, 10) || 1,
    price: parseFloat(row.price) || 0,
  }))
}

const STORAGE_PREFIX = 'bricklister_parts_'

export default function Parts() {
  const { setId } = useParams<{ setId?: string }>()

  const mediaSets = useMemo(() => scanMediaSets().filter(s => s.csvRaw), [])
  const activeSetId = setId ?? mediaSets[0]?.id ?? ''

  const setMedia = useMemo(() => getSetMedia(activeSetId), [activeSetId])

  const storageKey = STORAGE_PREFIX + activeSetId

  const getInitialParts = (): Part[] => {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      try { return JSON.parse(saved) } catch { /* ignore */ }
    }
    return setMedia?.csvRaw ? parseCsv(setMedia.csvRaw) : []
  }

  const [parts, setParts] = useState<Part[]>(getInitialParts)

  useEffect(() => {
    setParts(getInitialParts())
  }, [activeSetId])

  useEffect(() => {
    if (parts.length > 0) {
      localStorage.setItem(storageKey, JSON.stringify(parts))
    }
  }, [parts, storageKey])

  const handleQuantityChange = (key: string, qty: number) => {
    setParts(prev =>
      prev.map(p => (p.id + p.color === key ? { ...p, quantity: qty } : p))
    )
  }

  const totalValue = parts.reduce((sum, p) => sum + p.quantity * p.price, 0)

  const csvColumns = [
    { id: 'number', displayName: 'Numer' },
    { id: 'name', displayName: 'Nazwa' },
    { id: 'color', displayName: 'Kolor' },
    { id: 'quantity', displayName: 'Ilość' },
    { id: 'price', displayName: 'Cena (PLN)' },
  ]

  const csvData = parts.map(p => ({
    number: p.number,
    name: p.name,
    color: p.color,
    quantity: String(p.quantity),
    price: p.price.toFixed(2),
  }))

  return (
    <div className="parts-page">
      <div className="parts-header">
        <div className="parts-header__left">
          <h1 className="parts-header__title">Lista części</h1>
          {activeSetId && (
            <div className="parts-header__set">
              Zestaw: <strong>{activeSetId}</strong>
              {setMedia?.pdfUrl && (
                <a
                  href={setMedia.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="parts-instr-link"
                >
                  📄 Instrukcja PDF
                </a>
              )}
            </div>
          )}
          <div className="parts-header__sets">
            {mediaSets.map(s => (
              <Link
                key={s.id}
                to={`/parts/${s.id}`}
                className={`parts-set-tab ${s.id === activeSetId ? 'parts-set-tab--active' : ''}`}
              >
                {s.id}
              </Link>
            ))}
          </div>
        </div>

        <div className="parts-header__actions">
          <CsvDownloader
            datas={csvData}
            columns={csvColumns}
            filename={`zestaw_${activeSetId}_czesci`}
            separator=";"
          >
            <button className="parts-btn parts-btn--csv">⬇ Pobierz CSV</button>
          </CsvDownloader>
        </div>
      </div>

      {parts.length === 0 ? (
        <div className="parts-empty">
          {activeSetId
            ? `Brak pliku CSV dla zestawu ${activeSetId} w katalogu media/.`
            : 'Brak zestawów z plikami CSV. Dodaj pliki do src/media/.'}
          {' '}<Link to="/sets">Wróć do zestawów.</Link>
        </div>
      ) : (
        <>
          <RegularList
            items={parts}
            resourceName="part"
            itemComponent={ListItem}
            onQuantityChange={handleQuantityChange}
          />
          <div className="parts-total">
            Łączna wartość: <strong>{totalValue.toFixed(2)} PLN</strong>
          </div>
        </>
      )}
    </div>
  )
}
