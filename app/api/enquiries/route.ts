import { NextRequest, NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";
import { isValidEmail } from "@/lib/submissions";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const productId = String(body?.productId ?? "").trim();
    const productName = String(body?.productName ?? "").trim();
    const productSlug = String(body?.productSlug ?? "").trim();
    const categorySlug = String(body?.categorySlug ?? "").trim();
    const categoryName = String(body?.categoryName ?? "").trim();
    const productImage = String(body?.productImage ?? "").trim();

    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!productName || !name || !email) {
      return NextResponse.json(
        { error: "Product name, full name, and email are required." },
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
    const { enquiries } = await getCollections();
    const result = await enquiries.insertOne({
      productId,
      productName,
      productSlug,
      categorySlug,
      categoryName,
      productImage,
      name,
      email,
      phone,
      message: message || `Enquiry regarding ${productName}`,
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
    console.error("Failed to save product enquiry:", error);
    return NextResponse.json(
      {
        error:
          "Unable to submit product enquiry right now. Please verify MongoDB connection.",
      },
      { status: 500 }
    );
  }
}
