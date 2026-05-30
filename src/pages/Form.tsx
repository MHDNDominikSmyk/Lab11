import { useState, FormEvent } from 'react'
import './Form.css'

export default function Form() {
  const [autor, setAutor] = useState('')
  const [tytul, setTytul] = useState('')
  const [tresc, setTresc] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    console.log('Formularz kontaktowy:', { autor, tytul, tresc })
    setSent(true)
    setAutor('')
    setTytul('')
    setTresc('')
  }

  return (
    <div className="contact-form">
      <h2 className="contact-form__title">Wyślij e-mail do autora</h2>
      {sent && (
        <div className="contact-form__success">
          ✔ Wiadomość wysłana (dane w konsoli).
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <label className="form-label">
          Autor
          <input
            className="form-input"
            type="text"
            value={autor}
            onChange={e => setAutor(e.target.value)}
            required
            placeholder="Twoje imię lub e-mail"
          />
        </label>
        <label className="form-label">
          Tytuł
          <input
            className="form-input"
            type="text"
            value={tytul}
            onChange={e => setTytul(e.target.value)}
            required
            placeholder="Temat wiadomości"
          />
        </label>
        <label className="form-label">
          Treść
          <textarea
            className="form-input form-textarea"
            value={tresc}
            onChange={e => setTresc(e.target.value)}
            required
            rows={5}
            placeholder="Treść wiadomości..."
          />
        </label>
        <button type="submit" className="form-submit">Wyślij</button>
      </form>
    </div>
  )
}
