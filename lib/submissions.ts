import {
  ContactDocument,
  ProductEnquiryDocument,
  getCollections,
} from "./mongodb";
import type {
  SerializedContact,
  SerializedEnquiry,
  SubmissionsResponseData,
} from "./submission-types";

export * from "./submission-types";

export function serializeContact(doc: ContactDocument): SerializedContact {
  return {
    id: doc._id ? doc._id.toString() : "",
    type: "contact",
    name: doc.name,
    email: doc.email,
    phone: doc.phone || "",
    subject: doc.subject,
    message: doc.message,
    status: doc.status || "new",
    adminNote: doc.adminNote || "",
    createdAt:
      doc.createdAt instanceof Date
        ? doc.createdAt.toISOString()
        : new Date(doc.createdAt).toISOString(),
    updatedAt:
      doc.updatedAt instanceof Date
        ? doc.updatedAt.toISOString()
        : new Date(doc.updatedAt).toISOString(),
  };
}

export function serializeEnquiry(
  doc: ProductEnquiryDocument
): SerializedEnquiry {
  return {
    id: doc._id ? doc._id.toString() : "",
    type: "enquiry",
    productId: doc.productId || "",
    productName: doc.productName,
    productSlug: doc.productSlug || "",
    categorySlug: doc.categorySlug || "",
    categoryName: doc.categoryName || "",
    productImage: doc.productImage || "",
    name: doc.name,
    email: doc.email,
    phone: doc.phone || "",
    message: doc.message,
    status: doc.status || "new",
    adminNote: doc.adminNote || "",
    createdAt:
      doc.createdAt instanceof Date
        ? doc.createdAt.toISOString()
        : new Date(doc.createdAt).toISOString(),
    updatedAt:
      doc.updatedAt instanceof Date
        ? doc.updatedAt.toISOString()
        : new Date(doc.updatedAt).toISOString(),
  };
}

export async function fetchAllSubmissions(): Promise<SubmissionsResponseData> {
  const { contacts, enquiries } = await getCollections();

  const [contactDocs, enquiryDocs] = await Promise.all([
    contacts.find({}).sort({ createdAt: -1 }).toArray(),
    enquiries.find({}).sort({ createdAt: -1 }).toArray(),
  ]);

  const serializedContacts = contactDocs.map(serializeContact);
  const serializedEnquiries = enquiryDocs.map(serializeEnquiry);
  const all = [...serializedContacts, ...serializedEnquiries];

  return {
    contacts: serializedContacts,
    enquiries: serializedEnquiries,
    stats: {
      total: all.length,
      contactCount: serializedContacts.length,
      enquiryCount: serializedEnquiries.length,
      newCount: all.filter((item) => item.status === "new").length,
      inProgressCount: all.filter((item) => item.status === "in-progress")
        .length,
      resolvedCount: all.filter((item) => item.status === "resolved").length,
    },
  };
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
