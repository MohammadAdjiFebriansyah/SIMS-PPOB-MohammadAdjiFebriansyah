import formatCurrency from '../utils/formatCurrency'

function TransactionCard({ item }) {
  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3>{item.description}</h3>

      <p>{formatCurrency(item.total_amount)}</p>

      <p>{item.created_on}</p>
    </div>
  )
}

export default TransactionCard