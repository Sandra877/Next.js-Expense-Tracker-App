import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"

export default async function EditCategory(
  { params }: { params: Promise<{ id: string }> }
) {

  const { id } = await params

  const category = await prisma.category.findUnique({
    where: { id }
  })

  if (!category) {
    redirect("/categories")
  }

  return (
    <main className="min-h-screen bg-purple-50 p-8">

      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow space-y-4">

        <h1 className="text-2xl font-bold text-purple-600">
          Edit Category
        </h1>

        <form
          action={`/api/categories/${category.id}`}
          method="POST"
          className="space-y-4"
        >

          <input
            name="name"
            defaultValue={category.name}
            className="w-full border border-purple-300 p-2 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-purple-600 text-white p-2 rounded-lg"
          >
            Update Category
          </button>

        </form>

      </div>

    </main>
  )
}