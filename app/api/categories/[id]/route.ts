import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  const { id } = await params

  await prisma.category.delete({
    where: {
      id: id
    }
  })

  return NextResponse.json({ success: true })
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  const { id } = await params
  const formData = await req.formData()

  const name = formData.get("name") as string

  await prisma.category.update({
    where: { id },
    data: { name }
  })

  return NextResponse.redirect(new URL("/categories", req.url))
}