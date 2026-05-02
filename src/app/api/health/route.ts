import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Di sini Anda bisa menambahkan logika pengecekan database di masa depan
    // contoh: await db.query("SELECT 1");

    return NextResponse.json(
      {
        status: "ok",
        message: "API is running smoothly!",
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}
