import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";

type RegisterBody = {
  name?: unknown;
  email?: unknown;
  password?: unknown;
};

function getPrismaErrorCode(error: unknown) {
  if (typeof error === "object" && error && "code" in error) {
    return error.code;
  }

  return null;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as RegisterBody | null;

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email =
    typeof body?.email === "string" ? body.email.toLowerCase().trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { message: "Email and password are required." },
      { status: 400 },
    );
  }

  if (password.length < 8) {
    return NextResponse.json(
      { message: "Password must be at least 8 characters." },
      { status: 400 },
    );
  }

  const passwordHash = await hashPassword(password);

  try {
    const user = await prisma.user.create({
      data: {
        email,
        name: name || null,
        password: passwordHash,
      },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });

    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    if (getPrismaErrorCode(error) === "P2002") {
      return NextResponse.json(
        { message: "This email is already registered." },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { message: "Unable to create account." },
      { status: 500 },
    );
  }
}
