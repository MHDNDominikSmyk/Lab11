import { Link } from 'react-router-dom'
import { scanMediaSets } from '../utils/mediaScanner'
import type { SetMedia } from '../utils/mediaScanner'
import './Sets.css'

export default function Sets() {
  const mediaSets: SetMedia[] = scanMediaSets()

  if (mediaSets.length === 0) {
    return (
      <div className="sets-page">
        <h1 className="sets-page__title">Zestawy LEGO</h1>
        <p className="sets-empty">
          Brak plików w katalogu <code>src/media/</code>. Dodaj pliki według konwencji:<br />
          <code>&#123;numer&#125;_preview.jpg</code>, <code>&#123;numer&#125;_parts.csv</code>,{' '}
          <code>&#123;numer&#125;_instructions.pdf</code>
        </p>
      </div>
    )
  }

  return (
    <div className="sets-page">
      <h1 className="sets-page__title">Zestawy</h1>
      <div className="sets-grid">
        {mediaSets.map(set => (
          <div key={set.id} className="set-tile">
            <div className="set-tile__image-wrap">
              {set.imageUrl ? (
                <img
                  src={set.imageUrl}
                  alt={`LEGO ${set.id}`}
                  className="set-tile__image"
                />
              ) : (
                <div className="set-tile__no-image">📦</div>
              )}
            </div>

            <div className="set-tile__body">
              <div className="set-tile__number">{set.id}</div>

              <div className="set-tile__badges">
                {set.imageUrl && <span className="badge badge--img" title="Obraz dostępny">IMG</span>}
                {set.csvRaw && <span className="badge badge--csv" title="Lista części dostępna">CSV</span>}
                {set.pdfUrl && <span className="badge badge--pdf" title="Instrukcja dostępna">PDF</span>}
              </div>

              <div className="set-tile__actions">
                {set.csvRaw ? (
                  <Link to={`/parts/${set.id}`} className="set-tile__btn set-tile__btn--parts">
                    Lista części
                  </Link>
                ) : (
                  <span className="set-tile__btn set-tile__btn--parts set-tile__btn--disabled">
                    Brak CSV
                  </span>
                )}

                {set.pdfUrl ? (
                  <a
                    href={set.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="set-tile__btn set-tile__btn--instr"
                  >
                    Instrukcja (PDF)
                  </a>
                ) : (
                  <span className="set-tile__btn set-tile__btn--instr set-tile__btn--disabled">
                    Brak instrukcji
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
