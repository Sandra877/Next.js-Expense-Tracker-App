import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import DeleteButton from "./DeleteButton"
import AddCategory from "./AddCategory"

export default async function LandingPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const expenses = await prisma.expense.findMany({
    where: { userId: session.user.id },
    orderBy: { date: "desc" }
  })

  const categories = await prisma.category.findMany({
    where: { userId: session.user.id }
  })

  return (
    <main className="min-h-screen bg-purple-50 p-8">
      <div className="max-w-2xl mx-auto space-y-8">

        <h1 className="text-3xl font-bold text-purple-600 text-center">
          Expense Dashboard
        </h1>

        <form
          action="/api/expenses"
          method="POST"
          className="bg-white p-6 rounded-xl shadow space-y-4"
        >
          <input
            name="amount"
            placeholder="Amount"
            className="w-full border border-purple-300 p-2 rounded-lg"
            required
          />

          {/* Dynamic Dropdown */}
          <select
            name="category"
            className="w-full border border-purple-300 p-2 rounded-lg"
            required
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Add Category Button Outside Dropdown */}
          <AddCategory />

          <input
            name="note"
            placeholder="Note"
            className="w-full border border-purple-300 p-2 rounded-lg"
          />

          <input
            type="date"
            name="date"
            className="w-full border border-purple-300 p-2 rounded-lg"
            required
          />

          <button
            type="submit"
            className="w-full bg-purple-600 text-white p-2 rounded-lg"
          >
            Add Expense
          </button>
        </form>

        {/* Expense List */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold text-purple-600 mb-4">
            Your Expenses
          </h2>

          {expenses.length === 0 ? (
            <p className="text-gray-500">No expenses yet.</p>
          ) : (
            <ul className="space-y-3">
              {expenses.map((expense) => (
                <li
                  key={expense.id}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <div>
                    <p className="font-medium">
                      {expense.category} - $
                      {expense.amount.toString()}
                    </p>
                    <p className="text-sm text-gray-500">
                      {expense.note}
                    </p>
                  </div>

                  <DeleteButton id={expense.id} />
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </main>
  )
}