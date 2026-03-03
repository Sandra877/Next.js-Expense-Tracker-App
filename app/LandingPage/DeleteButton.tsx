"use client"

import { useRouter } from "next/navigation"

export default function DeleteButton({ id }: { id: string }) {
  const router = useRouter()

  const handleDelete = async () => {
    await fetch(`/api/expenses/${id}`, {
      method: "DELETE"
    })

    router.refresh()
  }

  return (
    <button
      onClick={handleDelete}
      className="text-red-500 hover:underline text-sm"
    >
      Delete
    </button>
  )
}