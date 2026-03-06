import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"

import DeleteButton from "./DeleteButton"
import LogoutButton from "./LogoutButton"
import AddCategory from "./AddCategory"

import MonthlyChart from "./MonthlyChart"

import Link from "next/link"

export default async function LandingPage() {

  const session = await getServerSession(authOptions)

  if (!session) redirect("/login")

  const userId = session.user.id

  /* USER DATA */

  const user = await prisma.user.findUnique({
    where: { id: userId }
  })

  const currency = user?.currency ?? "KES"

  const monthlyBudget = user?.monthlyBudget ?? 0


  /* EXPENSES */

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


  /* STATS */

  const totalExpenses = expenses.length

  const totalSpent = expenses.reduce(
    (sum, exp) => sum + Number(exp.amount),
    0
  )


  const now = new Date()

  const spentThisMonth = expenses
    .filter(exp => {
      const d = new Date(exp.date)

      return (
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear()
      )
    })
    .reduce((sum, exp) => sum + Number(exp.amount), 0)


  /* CATEGORY TOTALS */

  const categoryTotals: Record<string, number> = {}

  expenses.forEach(exp => {

    const cat = exp.category

    const amount = Number(exp.amount)

    categoryTotals[cat] = (categoryTotals[cat] || 0) + amount

  })

  const categoryData = Object.entries(categoryTotals).map(
    ([category, total]) => ({
      category,
      total
    })
  )


  /* MONTHLY CHART */

  const monthlyMap: Record<string, number> = {}

  expenses.forEach(exp => {

    const date = new Date(exp.date)

    const month = date.toLocaleString("default", { month: "short" })

    const amount = Number(exp.amount)

    monthlyMap[month] = (monthlyMap[month] || 0) + amount

  })


  const monthlyData = Object.entries(monthlyMap).map(
    ([month, total]) => ({
      month,
      total
    })
  )


  /* BUDGET LOGIC */

  const percentage =
    monthlyBudget > 0
      ? (spentThisMonth / monthlyBudget) * 100
      : 0

  const remaining = monthlyBudget - spentThisMonth


  return (
    <main className="min-h-screen bg-purple-50 p-10">

      <div className="max-w-7xl mx-auto space-y-10">


        {/* HEADER */}

        <div className="flex justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold text-purple-600">
              Expense Dashboard
            </h1>

            <p className="text-lg text-gray-700">
              {greeting},{" "}
              <span className="font-semibold text-purple-700">
                {firstName} {lastName}
              </span>{" "}
              👋
            </p>

          </div>

          <div className="flex gap-4">

            <Link
              href="/categories"
              className="border border-purple-600 text-purple-600 px-4 py-2 rounded-lg"
            >
              Manage Categories
            </Link>

            <Link
              href="/ContactUs"
              className="border border-purple-600 text-purple-600 px-4 py-2 rounded-lg"
            >
              Contact Support
            </Link>

            <LogoutButton />

          </div>

        </div>



        {/* STATS */}

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">

            <p className="text-gray-500">Total Expenses</p>

            <p className="text-3xl font-bold text-purple-600">
              {totalExpenses}
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow">

            <p className="text-gray-500">Total Spent</p>

            <p className="text-3xl font-bold text-purple-600">
              {currency} {totalSpent.toLocaleString()}
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow">

            <p className="text-gray-500">This Month</p>

            <p className="text-3xl font-bold text-purple-600">
              {currency} {spentThisMonth.toLocaleString()}
            </p>

          </div>

        </div>



        {/* TWO COLUMN DASHBOARD */}

        <div className="grid grid-cols-2 gap-8">


          {/* ADD EXPENSE */}

          <form
            action="/api/expenses"
            method="POST"
            className="bg-white p-6 rounded-xl shadow space-y-4"
          >

            <h2 className="text-xl font-semibold text-purple-600">
              Add Expense
            </h2>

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

              {categories.map(cat => (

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
              className="w-full bg-purple-600 text-white p-2 rounded-lg"
            >
              Add Expense
            </button>

          </form>



          {/* RIGHT SIDE */}

          <div className="space-y-6">

            <MonthlyChart data={monthlyData} />



            {/* BUDGET CARD */}

            <div className="bg-white p-6 rounded-xl shadow space-y-4">

              <h2 className="text-xl font-semibold text-purple-600">
                Monthly Budget
              </h2>


              {/* SET BUDGET */}

              <form
                action="/api/budget"
                method="POST"
                className="flex gap-3"
              >

                <input
                  name="budget"
                  placeholder="Set monthly budget"
                  className="border border-purple-300 p-2 rounded-lg"
                />

                <button className="bg-purple-600 text-white px-4 rounded-lg">
                  Save
                </button>

              </form>



              {/* BUDGET INFO */}

              {monthlyBudget > 0 && (

                <div className="space-y-2">

                  <p>
                    Budget: {currency} {monthlyBudget.toLocaleString()}
                  </p>

                  <p>
                    Spent: {currency} {spentThisMonth.toLocaleString()}
                  </p>


                  {remaining >= 0 ? (

                    <p>
                      Remaining: {currency} {remaining.toLocaleString()}
                    </p>

                  ) : (

                    <p className="text-red-500 font-semibold">
                      Over Budget: {currency} {Math.abs(remaining).toLocaleString()}
                    </p>

                  )}


                  {/* PROGRESS BAR */}

                  <div className="w-full bg-gray-200 rounded-full h-4">

                    <div
                      className="bg-purple-600 h-4 rounded-full"
                      style={{
                        width: `${Math.min(percentage, 100)}%`
                      }}
                    />

                  </div>

                  <p className="text-sm text-gray-600">
                    {percentage.toFixed(0)}% used
                  </p>

                </div>

              )}

            </div>

          </div>

        </div>



        {/* CATEGORY BREAKDOWN */}

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-xl font-semibold text-purple-600 mb-4">
            Spending by Category
          </h2>

          <ul className="space-y-2">

            {categoryData.map(item => (

              <li
                key={item.category}
                className="flex justify-between border-b pb-2"
              >

                <span>{item.category}</span>

                <span className="text-purple-600 font-semibold">
                  {currency} {item.total.toLocaleString()}
                </span>

              </li>

            ))}

          </ul>

        </div>



        {/* EXPENSE LIST */}

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-xl font-semibold text-purple-600 mb-4">
            Your Expenses
          </h2>

          <ul className="space-y-3">

            {expenses.map(exp => (

              <li
                key={exp.id}
                className="flex justify-between items-center border-b pb-2"
              >

                <div>

                  <p className="font-medium">
                    {exp.category} - {currency} {Number(exp.amount).toLocaleString()}
                  </p>

                  <p className="text-sm text-gray-500">
                    {exp.note}
                  </p>

                </div>

                <div className="flex gap-3">

                  <Link
                    href={`/expenses/edit/${exp.id}`}
                    className="text-blue-500 text-sm"
                  >
                    Edit
                  </Link>

                  <DeleteButton id={exp.id} />

                </div>

              </li>

            ))}

          </ul>

        </div>

      </div>

    </main>
  )
}