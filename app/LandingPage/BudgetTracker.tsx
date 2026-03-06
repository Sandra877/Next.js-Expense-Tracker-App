export default function BudgetTracker({
  spent,
  budget
}: {
  spent: number
  budget: number
}) {

  const percentage = Math.min((spent / budget) * 100, 100)
  const remaining = budget - spent

  return (

    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-xl font-semibold text-purple-600 mb-4">
        Monthly Budget
      </h2>

      <div className="space-y-2 text-gray-700">

        <p>
          Budget: <span className="font-bold">${budget}</span>
        </p>

        <p>
          Spent: <span className="font-bold text-purple-600">${spent}</span>
        </p>

        <p>
          Remaining:{" "}
          <span className="font-bold">
            ${remaining > 0 ? remaining : 0}
          </span>
        </p>

      </div>

      {/* Progress Bar */}

      <div className="mt-4">

        <div className="w-full bg-gray-200 rounded-full h-4">

          <div
            className="bg-purple-600 h-4 rounded-full transition-all"
            style={{ width: `${percentage}%` }}
          />

        </div>

        <p className="text-sm text-gray-600 mt-2">
          {percentage.toFixed(0)}% of budget used
        </p>

      </div>

    </div>
  )
}