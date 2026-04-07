import type { Transaction } from "../types/Transaction"

type Props = {
  transactions: Transaction[]
}

function Balance({ transactions }: Props) {

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0)

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0)

  const total = income - expense

  return (
    <div>
      <h2>Balance</h2>
      <p>Revenus : {income} €</p>
      <p>Dépenses : {expense} €</p>
      <p>Solde : {total} €</p>
    </div>
  )
}

export default Balance