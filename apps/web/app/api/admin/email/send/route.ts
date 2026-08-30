import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ configured: false, message: "Route scaffolded from source document; live implementation pending." }, { status: 501 });
}

export async function POST() {
  return NextResponse.json({ configured: false, message: "Route scaffolded from source document; live implementation pending." }, { status: 501 });
}

export async function PATCH() {
  return NextResponse.json({ configured: false, message: "Route scaffolded from source document; live implementation pending." }, { status: 501 });
}

export async function DELETE() {
  return NextResponse.json({ configured: false, message: "Route scaffolded from source document; live implementation pending." }, { status: 501 });
}
