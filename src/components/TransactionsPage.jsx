// src/pages/TransactionsPage.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getTransactions } from "../services/transactionService";
import { useNavigate } from "react-router-dom";

export default function TransactionsPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    const { data, error } = await getTransactions(user.id);
    if (!error) setTransactions(data || []);
  };

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  return (
    <div className="text-gray-500">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-white px-3 py-1 rounded shadow text-gray-600"
      >
        ← Back
      </button>

      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        Transactions
      </h2>

      {transactions.length === 0 ? (
        <p className="text-gray-400">No transactions found</p>
      ) : (
        <div className="space-y-2">
          {transactions.map((t, i) => (
            <div
              key={i}
              className="bg-white/60 backdrop-blur-md p-3 rounded-lg shadow flex justify-between items-center"
            >
              <div>
                <p className="text-[20px] text-gray-700">
                  {t.category || "General"}
                </p>
                <p className="text-[16px] text-gray-400">{t.type}</p>
              </div>

              <p
                className={`font-semibold ${
                  t.type === "income"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {t.type === "income" ? "+" : "-"}₹{t.amount}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}