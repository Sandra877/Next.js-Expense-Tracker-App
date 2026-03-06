import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"

export default async function EditExpense(
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params

  const expense = await prisma.expense.findUnique({
    where: { id }
  })

  if (!expense) {
    redirect("/LandingPage")
  }

  return (
    <main className="min-h-screen bg-purple-50 flex items-center justify-center p-8">

      <form
        action={`/api/expenses/${expense.id}`}
        method="POST"
        className="bg-white p-6 rounded-xl shadow space-y-4 w-[420px]"
      >

        <h1 className="text-xl font-bold text-purple-600">
          Edit Expense
        </h1>

        <input
          name="amount"
          defaultValue={expense.amount.toString()}
          placeholder="Amount"
          className="w-full border border-purple-300 p-2 rounded-lg"
          required
        />

        <input
          name="category"
          defaultValue={expense.category}
          placeholder="Category"
          className="w-full border border-purple-300 p-2 rounded-lg"
          required
        />

        <input
          name="note"
          defaultValue={expense.note ?? ""}
          placeholder="Note"
          className="w-full border border-purple-300 p-2 rounded-lg"
        />

        <button
          type="submit"
          className="w-full bg-purple-600 text-white p-2 rounded-lg"
        >
          Update Expense
        </button>

      </form>

    </main>
  )
}