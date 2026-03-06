import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import DeleteButton from "./DeleteButton"
import LogoutButton from "./LogoutButton"
import AddCategory from "./AddCategory"
import Link from "next/link"

export default async function LandingPage() {

  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const userId = session.user.id

  const expenses = await prisma.expense.findMany({
    where: { userId },
    orderBy: { date: "desc" }
  })

  const categories = await prisma.category.findMany({
    where: { userId },
    orderBy: { name: "asc" }
  })


  /* GREETING */

  const hour = new Date().getHours()

  let greeting = "Hello"

  if (hour < 12) greeting = "Good Morning"
  else if (hour < 18) greeting = "Good Afternoon"
  else greeting = "Good Evening"

  const firstName = (session.user as any).firstName ?? ""
  const lastName = (session.user as any).lastName ?? ""


  /* DASHBOARD STATS */

  const totalSpent = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  )

  const expenseCount = expenses.length

  const thisMonth = new Date().getMonth()

  const monthlyTotal = expenses
    .filter(e => new Date(e.date).getMonth() === thisMonth)
    .reduce((sum, e) => sum + Number(e.amount), 0)


  /* CATEGORY BREAKDOWN */

  const categoryTotals: Record<string, number> = {}

  expenses.forEach(exp => {
    const cat = exp.category
    const amount = Number(exp.amount)

    categoryTotals[cat] = (categoryTotals[cat] || 0) + amount
  })


  return (
    <main className="min-h-screen bg-purple-50 px-10 py-10">

      <div className="max-w-7xl mx-auto space-y-10">

        {/* HEADER */}

        <div className="flex justify-between items-center">

          <div>
            <h1 className="text-4xl font-bold text-purple-600">
              Expense Dashboard
            </h1>

            <p className="text-lg text-gray-700">
              {greeting},{" "}
              <span className="font-bold text-purple-700">
                {firstName} {lastName}
              </span> 👋
            </p>
          </div>

          <div className="flex gap-4 items-center">

            <Link
              href="/categories"
              className="border border-purple-600 text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition"
            >
              Manage Categories
            </Link>

            <Link
              href="/ContactUs"
              className="border border-purple-600 text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition"
            >
              Contact Support
            </Link>

            <LogoutButton />

          </div>

        </div>



        {/* DASHBOARD CARDS */}

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500 text-sm">Total Expenses</p>
            <p className="text-3xl font-bold text-purple-600">
              {expenseCount}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500 text-sm">Total Spent</p>
            <p className="text-3xl font-bold text-purple-600">
              ${totalSpent}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500 text-sm">This Month</p>
            <p className="text-3xl font-bold text-purple-600">
              ${monthlyTotal}
            </p>
          </div>

        </div>



        {/* TWO COLUMN DASHBOARD */}

        <div className="grid grid-cols-2 gap-10">


          {/* ADD EXPENSE */}

          <div className="bg-white p-6 rounded-xl shadow space-y-4">

            <h2 className="text-xl font-semibold text-purple-600">
              Add Expense
            </h2>

            <form action="/api/expenses" method="POST" className="space-y-4">

              <input
                name="amount"
                placeholder="Amount"
                className="w-full border border-purple-300 p-2 rounded-lg"
                required
              />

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
                className="w-full bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700 transition"
              >
                Add Expense
              </button>

            </form>

          </div>



          {/* CATEGORY BREAKDOWN */}

          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-xl font-semibold text-purple-600 mb-4">
              Spending by Category
            </h2>

            <ul className="space-y-3">

              {Object.entries(categoryTotals).map(([category, total]) => (

                <li
                  key={category}
                  className="flex justify-between border-b pb-2"
                >
                  <span>{category}</span>

                  <span className="font-semibold text-purple-600">
                    ${total}
                  </span>

                </li>

              ))}

            </ul>

          </div>

        </div>



        {/* EXPENSE LIST */}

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

                  <div className="flex gap-3">

                    <Link
                      href={`/expenses/edit/${expense.id}`}
                      className="text-blue-500 text-sm"
                    >
                      Edit
                    </Link>

                    <DeleteButton id={expense.id} />

                  </div>

                </li>

              ))}

            </ul>

          )}

        </div>


      </div>

    </main>
  )
}