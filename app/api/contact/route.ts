import { NextRequest, NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";
import { isValidEmail } from "@/lib/submissions";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const subject = String(body?.subject ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Name, email, subject, and message are required." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const now = new Date();
    const { contacts } = await getCollections();
    const result = await contacts.insertOne({
      name,
      email,
      phone,
      subject,
      message,
      status: "new",
      adminNote: "",
      createdAt: now,
      updatedAt: now,
    });

    return NextResponse.json(
      { ok: true, id: result.insertedId.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to save contact submission:", error);
    return NextResponse.json(
      {
        error:
          "Unable to save your message right now. Please verify MongoDB connection.",
      },
      { status: 500 }
    );
  }
}
