import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json([], { status: 401 })

  const expenses = await prisma.expense.findMany({
    where: { userId: session.user.id },
    orderBy: { date: "desc" }
  })

  return NextResponse.json(expenses)
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({}, { status: 401 })

  const formData = await req.formData()

  const amount = formData.get("amount") as string
  const category = formData.get("category") as string
  const customCategory = formData.get("customCategory") as string

  const finalCategory =
    customCategory && customCategory.length > 0
      ? customCategory
      : category
  const note = formData.get("note") as string
  const date = formData.get("date") as string

  await prisma.expense.create({
    data: {
      amount: parseFloat(amount),
      category: finalCategory,
      note,
      date: new Date(date),
      userId: session.user.id
    }
  })

  return NextResponse.redirect(new URL("/LandingPage", req.url))
}