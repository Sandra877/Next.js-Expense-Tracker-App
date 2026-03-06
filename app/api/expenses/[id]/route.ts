import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {

  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({}, { status: 401 })
  }

  const { id } = await context.params

  await prisma.expense.delete({
    where: { id }
  })

  return NextResponse.json({ success: true })
}


export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {

  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({}, { status: 401 })
  }

  const { id } = await context.params

  const formData = await req.formData()

  const amount = formData.get("amount") as string
  const category = formData.get("category") as string
  const note = formData.get("note") as string

  await prisma.expense.update({
    where: { id },
    data: {
      amount: parseFloat(amount),
      category,
      note
    }
  })

  return NextResponse.redirect(new URL("/LandingPage", req.url))
}