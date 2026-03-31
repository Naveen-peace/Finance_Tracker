// TransactionForm.jsx
import { useState } from 'react'
import { addTransaction } from '../services/transactionService'

export default function TransactionForm({ user, onAdd }) {
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('income');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!amount) return alert("Enter amount");

        setLoading(true);

        const { error } = await addTransaction({
            user_id: user.id,
            amount: Number(amount),
            type,
            category: "General",
            created_at: new Date().toISOString(),
        })
        console.log({
            user_id: user.id,
            amount,
            type
        });
        if (error) {
            alert(error.message);
            setLoading(false);
            return;
        }

        setAmount("");
        setType("income");

        if (onAdd) onAdd();

        setLoading(false);
    };

    return (
        <div className="bg-white/40 backdrop-blur-md p-4 rounded-xl shadow mb-6 w-full max-w-md">

            <h3 className="text-lg font-semibold mb-3">Add Transaction</h3>

            <form onSubmit={handleSubmit} className="space-y-3">

                {/* Amount */}
               <div className="flex gap-4">
                 <input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full p-2 rounded border outline-none text-gray-500 focus:ring-2 focus:ring-purple-300"
                />

                {/* Type */}
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full p-2 rounded border text-gray-500 outline-none focus:ring-2 focus:ring-purple-300"
                >
                    <option className='text-black' value="income">Income</option>
                    <option className='text-black' value="expense">Expense</option>
                </select>

               </div>
                {/* Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded transition"
                >
                    {loading ? "Adding..." : "Add Transaction"}
                </button>

            </form>
        </div>
    )
}