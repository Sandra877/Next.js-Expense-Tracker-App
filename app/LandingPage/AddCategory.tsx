"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AddCategory() {
  const [show, setShow] = useState(false)
  const [name, setName] = useState("")
  const router = useRouter()

  const handleAdd = async () => {
    if (!name) return

    await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    })

    setName("")
    setShow(false)
    router.refresh()
  }

  return (
    <div className="space-y-2">
      {!show ? (
        <button
          type="button"
          onClick={() => setShow(true)}
          className="text-sm text-purple-600 hover:underline"
        >
          + Add Category
        </button>
      ) : (
        <div className="flex gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New category"
            className="border border-purple-300 p-2 rounded-lg flex-1"
          />
          <button
            type="button"
            onClick={handleAdd}
            className="bg-purple-600 text-white px-3 rounded-lg"
          >
            Save
          </button>
        </div>
      )}
    </div>
  )
}