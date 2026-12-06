import { getDb } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const { phone, password } = body ?? {};
    if (typeof phone !== "string" || !phone || typeof password !== "string" || !password) {
      return NextResponse.json({ message: "Введите телефон и пароль" }, { status: 400 });
    }

    const db = await getDb();

    const user = await db.collection("users").findOne({
      phone,
    });

    if (!user) {
      return NextResponse.json(
        { message: "Неверный телефон или пароль" },
        { status: 401 },
      );
    }

    const bcrypt = await import("bcrypt");
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json({ message: "Неверный телефон или пароль" }, { status: 401 });
    }

    const responseData = {
      success: true,
      user: {
        _id: user._id,
        phone: user.phone,
        surname: user.surname,
        name: user.name,
        email: user.email,
      },
    };

    return NextResponse.json(responseData);
  } catch (error) {
    console.error("Ошибка авторизации:", error);
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}
