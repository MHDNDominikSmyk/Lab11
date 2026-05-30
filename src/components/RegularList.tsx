import { ReactNode } from 'react'

interface Part {
  id: string
  name: string
  number: string
  color: string
  image: string
  quantity: number
  price: number
}

interface RegularListProps {
  items: Part[]
  resourceName: string
  itemComponent: (props: { item: Part; onQuantityChange: (id: string, qty: number) => void }) => ReactNode
  onQuantityChange: (id: string, qty: number) => void
}

export default function RegularList({ items, itemComponent: ItemComponent, onQuantityChange }: RegularListProps) {
  return (
    <table className="parts-table">
      <thead>
        <tr>
          <th>Obraz</th>
          <th>Nazwa / Numer</th>
          <th>Ilość</th>
          <th>Cena</th>
          <th>Wartość</th>
        </tr>
      </thead>
      <tbody>
        {items.map(item => (
          <ItemComponent key={item.id + item.color} item={item} onQuantityChange={onQuantityChange} />
        ))}
      </tbody>
    </table>
  )
}
