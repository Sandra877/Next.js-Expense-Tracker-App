import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req: Request) {

  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({}, { status: 401 })
  }

  const form = await req.formData()

  const budget = Number(form.get("budget"))

  await prisma.user.update({
    where: { id: session.user.id },
    data: { monthlyBudget: budget }
  })

  return NextResponse.redirect(
    new URL("/LandingPage", req.url)
  )
}