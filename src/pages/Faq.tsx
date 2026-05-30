import { useState } from 'react'
import data from '../data/data.json'
import './Faq.css'

export default function Faq() {
  const [openId, setOpenId] = useState<number | null>(null)

  return (
    <div className="faq">
      <h2 className="faq__title">Tematy pomocy</h2>
      <ol className="faq__list">
        {data.faq.map(item => (
          <li key={item.id}>
            <button
              className={`faq__question ${openId === item.id ? 'faq__question--open' : ''}`}
              onClick={() => setOpenId(openId === item.id ? null : item.id)}
            >
              {item.question}
              <span className="faq__arrow">{openId === item.id ? '▲' : '▼'}</span>
            </button>
            {openId === item.id && (
              <div className="faq__answer">{item.answer}</div>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
