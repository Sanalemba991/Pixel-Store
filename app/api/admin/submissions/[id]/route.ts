import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { getCollections, SubmissionStatus } from "@/lib/mongodb";
import {
  VALID_STATUSES,
  serializeContact,
  serializeEnquiry,
} from "@/lib/submissions";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid record ID." }, { status: 400 });
    }

    const body = await request.json();
    const type = body?.type;
    if (type !== "contact" && type !== "enquiry") {
      return NextResponse.json(
        { error: "Submission type must be 'contact' or 'enquiry'." },
        { status: 400 }
      );
    }

    const updates: {
      status?: SubmissionStatus;
      adminNote?: string;
      updatedAt: Date;
    } = { updatedAt: new Date() };

    if (body?.status !== undefined) {
      if (!VALID_STATUSES.includes(body.status)) {
        return NextResponse.json(
          { error: "Invalid status value." },
          { status: 400 }
        );
      }
      updates.status = body.status;
    }

    if (body?.adminNote !== undefined) {
      updates.adminNote = String(body.adminNote);
    }

    const objectId = new ObjectId(id);
    const { contacts, enquiries } = await getCollections();

    if (type === "contact") {
      const updated = await contacts.findOneAndUpdate(
        { _id: objectId },
        { $set: updates },
        { returnDocument: "after" }
      );
      if (!updated) {
        return NextResponse.json(
          { error: "Contact submission not found." },
          { status: 404 }
        );
      }
      return NextResponse.json({ ok: true, item: serializeContact(updated) });
    }

    const updated = await enquiries.findOneAndUpdate(
      { _id: objectId },
      { $set: updates },
      { returnDocument: "after" }
    );
    if (!updated) {
      return NextResponse.json(
        { error: "Product enquiry not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, item: serializeEnquiry(updated) });
  } catch (error) {
    console.error("Failed to update submission:", error);
    return NextResponse.json(
      { error: "Failed to update submission in MongoDB." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid record ID." }, { status: 400 });
    }

    const type = request.nextUrl.searchParams.get("type");
    if (type !== "contact" && type !== "enquiry") {
      return NextResponse.json(
        { error: "Query parameter 'type' must be 'contact' or 'enquiry'." },
        { status: 400 }
      );
    }

    const objectId = new ObjectId(id);
    const { contacts, enquiries } = await getCollections();

    const result =
      type === "contact"
        ? await contacts.deleteOne({ _id: objectId })
        : await enquiries.deleteOne({ _id: objectId });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: "Submission not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    console.error("Failed to delete submission:", error);
    return NextResponse.json(
      { error: "Failed to delete submission from MongoDB." },
      { status: 500 }
    );
  }
}
