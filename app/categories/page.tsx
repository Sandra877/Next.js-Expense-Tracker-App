import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import DeleteCategory from "../LandingPage/DeleteCategory"

export default async function CategoriesPage() {

  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const categories = await prisma.category.findMany({
    where: { userId: session.user.id },
    orderBy: { name: "asc" }
  })

  return (
    <main className="min-h-screen bg-purple-50 px-8 py-10">

      <div className="max-w-6xl mx-auto space-y-8">

        <h1 className="text-3xl font-bold text-purple-600">
          Manage Categories
        </h1>

        <div className="bg-white p-6 rounded-xl shadow">

          {categories.map((category) => (

            <div
              key={category.id}
              className="flex justify-between items-center border-b py-2"
            >

              <span>{category.name}</span>

              <div className="flex gap-4">

                <Link
                  href={`/categories/edit/${category.id}`}
                  className="text-blue-500 text-sm"
                >
                  Edit
                </Link>

                <DeleteCategory id={category.id} />

              </div>

            </div>

          ))}

        </div>

      </div>

    </main>
  )
}