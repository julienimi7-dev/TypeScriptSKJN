import type { Transaction } from "../types/Transaction"

type Props = {
  transaction: Transaction
  onDelete: (id: number) => void
}

function TransactionItem({ transaction, onDelete }: Props) {
  return (
    <tr>
      <td>{transaction.title}</td>
      <td>{transaction.amount} €</td>
      <td>{transaction.type}</td>
      <td>{transaction.date}</td>
      <td>
        <button onClick={() => onDelete(transaction.id)}>
          Supprimer
        </button>
      </td>
    </tr>
  )
}

export default TransactionItem