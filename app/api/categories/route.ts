import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {

  await prisma.category.delete({
    where: { id: params.id }
  })

  return NextResponse.json({ success: true })
}

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {

  const formData = await req.formData()
  const name = formData.get("name") as string

  await prisma.category.update({
    where: { id: params.id },
    data: { name }
  })

  return NextResponse.redirect(new URL("/categories", req.url))
}