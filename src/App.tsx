import { useEffect, useState } from "react"
import type { Transaction } from "./types/Transaction"

import TransactionList from "./components/TransactionList"
import Balance from "./components/Balance"
import Filter from "./components/Filter"

// Type pour le filtre
type FilterType = "all" | "income" | "expense"

function App() {
  // 🧠 State principal
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [filter, setFilter] = useState<FilterType>("all")

  // 📦 Charger depuis localStorage au démarrage
  useEffect(() => {
    const saved = localStorage.getItem("transactions")
    if (saved) {
      setTransactions(JSON.parse(saved))
    }
  }, [])

  // 💾 Sauvegarder à chaque modification
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions))
  }, [transactions])

  // 🗑️ Supprimer une transaction
  const deleteTransaction = (id: number) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  // 🔎 Filtrer les transactions
  const filteredTransactions = transactions.filter((t) => {
    if (filter === "all") return true
    return t.type === filter
  })

  return (
    <div style={{ padding: "20px" }}>
      <h1>💰 Budget Tracker</h1>

      {/* 💰 Balance */}
      <Balance transactions={transactions} />

      {/* 🔎 Filtre */}
      <Filter setFilter={setFilter} />

      {/* 📋 Liste */}
      <TransactionList
        transactions={filteredTransactions}
        onDelete={deleteTransaction}
      />
    </div>
  )
}

export default App