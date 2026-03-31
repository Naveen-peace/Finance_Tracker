export default function Dashboard({ transactions, user }) {

  const safeNumber = (val) => Number(val) || 0;

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((a, b) => a + safeNumber(b.amount), 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((a, b) => a + safeNumber(b.amount), 0);

  const balance = income - expense;

  const savingsRate = income === 0 ? 0 :
    ((balance / income) * 100).toFixed(1);

  const healthScore = income === 0 ? 0 :
    Math.round((balance / income) * 100);

  const getCategory = (score) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Healthy";
    if (score >= 40) return "Moderate";
    return "At Risk";
  };

  const categories = {};
  transactions.forEach(t => {
    if (!categories[t.category]) categories[t.category] = 0;
    categories[t.category] += safeNumber(t.amount);
  });

  const name = user?.email?.slice(0, 3).toUpperCase();

  return (
    <div className="flex gap-6">

      {/* LEFT PANEL */}
      <div className="flex-1 bg-white/40 backdrop-blur-md p-6 rounded-xl shadow">

        <h2 className="text-xl font-semibold mb-4">
          Hey there, {name} 👋
        </h2>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-gradient-to-r from-purple-400 to-blue-400 text-white">
            <p>Income</p>
            <h3>₹{income}</h3>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-r from-blue-400 to-purple-400 text-white">
            <p>Expense</p>
            <h3>₹{expense}</h3>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-r from-green-400 to-blue-400 text-white">
            <p>Savings</p>
            <h3>₹{balance}</h3>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-r from-pink-400 to-purple-400 text-white">
            <p>Savings Rate</p>
            <h3>{savingsRate}%</h3>
          </div>
        </div>

        {/* TRANSACTIONS */}
        <h3 className="mb-2 font-semibold">Recent Transactions</h3>

        {transactions.length === 0 ? (
          <p className="text-gray-500">No transactions found</p>
        ) : (
          <div className="space-y-2 max-h-[250px] overflow-y-auto">
            {transactions.map((t, i) => (
              <div key={i} className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm">
                <div>
                  <p className="text-[20px] text-gray-700">{t.category || "General"}</p>
                  <p className="text-[16px] text-gray-400">{t.type}</p>
                </div>

                <p className={t.type === "income" ? "text-green-500" : "text-red-500"}>
                   {t.type === "income" ? "+" : "-"}₹{t.amount}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* RIGHT PANEL */}
      <div className="w-[300px] bg-white/40 backdrop-blur-md p-6 rounded-xl shadow">

        <h3 className="font-semibold mb-3">Financial Health</h3>

        <div className="text-center">
          <h2 className="text-3xl font-bold">{healthScore}</h2>
          <p className="text-gray-600">{getCategory(healthScore)}</p>
        </div>

        <ul className="mt-4 text-sm space-y-2 text-gray-600">
          <li>✔ Save more money</li>
          <li>✔ Reduce expenses</li>
          <li>✔ Invest regularly</li>
        </ul>

        {/* CATEGORY */}
        <h4 className="mt-6 font-semibold  text-gray-700">Categories</h4>

        <div className="mt-2 space-y-1 text-sm">
          {Object.entries(categories).map(([key, val]) => (
            <div key={key} className="flex justify-between">
              <span className="text-gray-500">{key}</span>
              <span className="text-gray-500">₹{val}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}