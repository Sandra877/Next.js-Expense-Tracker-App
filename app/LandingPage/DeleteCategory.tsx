"use client"

import { useRouter } from "next/navigation"

export default function DeleteCategory({ id }: { id: string }) {

  const router = useRouter()

  async function handleDelete() {

    await fetch(`/api/categories/${id}`, {
      method: "DELETE"
    })

    router.refresh()
  }

  return (
    <button
      onClick={handleDelete}
      className="text-red-500 text-sm"
    >
      Delete
    </button>
  )
}