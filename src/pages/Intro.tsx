import { Link } from 'react-router-dom'
import './Intro.css'

export default function Intro() {
  return (
    <div className="intro">
      <div className="intro-hero">
        <span className="intro-hero__icon">🧱</span>
        <h1 className="intro-hero__title">Brick Lister</h1>
        <p className="intro-hero__subtitle">
          Przeglądaj zestawy LEGO, zarządzaj listami części i wyliczaj koszty budowy.
        </p>
      </div>

      <div className="intro-cards">
        <Link to="/sets" className="intro-card">
          <span className="intro-card__icon">📦</span>
          <h2>Zestawy (Sets)</h2>
          <p>Przeglądaj skompletowane zestawy LEGO z obrazkami i listami części.</p>
        </Link>

        <Link to="/parts" className="intro-card">
          <span className="intro-card__icon">🔩</span>
          <h2>Części (Parts)</h2>
          <p>Przeglądaj i edytuj listę części wybranego zestawu. Pobieraj jako CSV.</p>
        </Link>

        <Link to="/help" className="intro-card">
          <span className="intro-card__icon">❓</span>
          <h2>Pomoc (Help)</h2>
          <p>Odpowiedzi na najczęstsze pytania oraz formularz kontaktowy.</p>
        </Link>
      </div>
    </div>
  )
}
