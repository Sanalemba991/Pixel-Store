import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { fetchAllSubmissions } from "@/lib/submissions";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await fetchAllSubmissions();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to fetch admin submissions:", error);
    return NextResponse.json(
      {
        error:
          "Failed to connect to MongoDB. Check MONGODB_URI in .env.local and ensure MongoDB is running.",
      },
      { status: 500 }
    );
  }
}
