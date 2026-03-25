import { NextResponse } from "next/server";
import { seed } from "@/db/seed";

export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Seed is disabled in production" },
      { status: 403 }
    );
  }

  try {
    await seed();
    return NextResponse.json({ success: true, message: "Database seeded" });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed database" },
      { status: 500 }
    );
  }
}
