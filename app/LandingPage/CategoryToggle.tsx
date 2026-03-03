"use client"

import { useEffect } from "react"

export default function CategoryToggle() {
  useEffect(() => {
    const select = document.getElementById("categorySelect") as HTMLSelectElement
    const customInput = document.getElementById("customCategoryInput")

    if (!select || !customInput) return

    const handleChange = () => {
      if (select.value === "Custom") {
        customInput.classList.remove("hidden")
        customInput.setAttribute("required", "true")
      } else {
        customInput.classList.add("hidden")
        customInput.removeAttribute("required")
      }
    }

    select.addEventListener("change", handleChange)

    return () => select.removeEventListener("change", handleChange)
  }, [])

  return null
}