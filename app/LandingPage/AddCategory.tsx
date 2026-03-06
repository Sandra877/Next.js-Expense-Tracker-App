"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AddCategory() {

  const [show, setShow] = useState(false)
  const [name, setName] = useState("")
  const router = useRouter()

  async function addCategory() {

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
    <div>

      <button
        type="button"
        onClick={() => setShow(!show)}
        className="text-purple-600 text-sm"
      >
        + Add Category
      </button>

      {show && (
        <div className="flex gap-2 mt-2">

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New category"
            className="border border-purple-300 p-2 rounded-lg w-full"
          />

          <button
            type="button"
            onClick={addCategory}
            className="bg-purple-600 text-white px-3 rounded-lg"
          >
            Add
          </button>

        </div>
      )}

    </div>
  )
}