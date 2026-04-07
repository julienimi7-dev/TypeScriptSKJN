type Props = {
  setFilter: (value: "all" | "income" | "expense") => void
}

function Filter({ setFilter }: Props) {
  return (
    <div>
      <button onClick={() => setFilter("all")}>Tous</button>
      <button onClick={() => setFilter("income")}>Revenus</button>
      <button onClick={() => setFilter("expense")}>Dépenses</button>
    </div>
  )
}

export default Filter