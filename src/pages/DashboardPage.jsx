// src/pages/DashboardPage.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getTransactions } from "../services/transactionService";
import Dashboard from "../components/Dashboard";
import TransactionForm from "../components/TransactionForm";

export default function DashboardPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);

  const fetchData = async () => {
    const { data } = await getTransactions(user.id);
    setTransactions(data || []);
  };

 useEffect(() => {
  if (!user) return;

  fetchData(); // ✅ always refetch when user changes
}, [user]);

  return (
    <div>
      <TransactionForm user={user} onAdd={fetchData} />
      <Dashboard transactions={transactions} user={user} />
    </div>
  );
}