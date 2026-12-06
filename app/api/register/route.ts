import { getDb } from "@/lib/mongodb";
import { isValidISODate } from "@/lib/server/validation";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const {
      phone,
      surname,
      name,
      password,
      birthday,
      region,
      location,
      gender,
      card,
      email,
      hasCard,
    } = await request.json();

    const db = await getDb();

    const existingUser = await db.collection("users").findOne({
        phone,
    })

    if(existingUser) {
         return Response.json(
        { error: "Пользователь с таким номером телефона уже существует" },
        { status: 400 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (!isValidISODate(birthday)) {
      return Response.json(
        { error: "Некорректная дата рождения" },
        { status: 400 },
      );
    }

    const result = await db.collection("users").insertOne({
      phone,
      surname,
      name,
      password: hashedPassword,
      birthday,
      region,
      location,
      gender,
      card,
      email,
      hasCard,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    return NextResponse.json({
        success: true,
        userId: result.insertedId,
        user: {
            phone,
            surname,
            name,
            email
        },
    }, {status: 201})

  } catch (error) {
    console.error("Ошибка регистрации:", error);
    return NextResponse.json(
        {error: "Ошибка сервера"},
        {status:500}
    )
    
  }
}
