interface Part {
  id: string
  name: string
  number: string
  color: string
  image: string
  quantity: number
  price: number
}

interface ListItemProps {
  item: Part
  onQuantityChange: (id: string, qty: number) => void
}

export default function ListItem({ item, onQuantityChange }: ListItemProps) {
  const value = (item.quantity * item.price).toFixed(2)

  return (
    <tr className="list-item">
      <td className="list-item__image">
        <img
          src={item.image}
          alt={item.name}
          width={48}
          height={48}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/48x48?text=?'
          }}
        />
      </td>
      <td className="list-item__info">
        <span className="list-item__name">{item.name}</span>
        <span className="list-item__number">{item.number} · {item.color}</span>
      </td>
      <td className="list-item__qty">
        <div className="qty-control">
          <button
            className="qty-btn"
            onClick={() => onQuantityChange(item.id + item.color, Math.max(0, item.quantity - 1))}
          >
            −
          </button>
          <span className="qty-value">{item.quantity}</span>
          <button
            className="qty-btn"
            onClick={() => onQuantityChange(item.id + item.color, item.quantity + 1)}
          >
            +
          </button>
        </div>
      </td>
      <td className="list-item__price">{item.price.toFixed(2)} PLN</td>
      <td className="list-item__value">{value} PLN</td>
    </tr>
  )
}
