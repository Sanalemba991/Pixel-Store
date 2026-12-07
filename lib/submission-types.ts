export type SubmissionStatus = "new" | "in-progress" | "resolved" | "archived";

export const VALID_STATUSES: SubmissionStatus[] = [
  "new",
  "in-progress",
  "resolved",
  "archived",
];

export interface SerializedContact {
  id: string;
  type: "contact";
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: SubmissionStatus;
  adminNote: string;
  createdAt: string;
  updatedAt: string;
}

export interface SerializedEnquiry {
  id: string;
  type: "enquiry";
  productId: string;
  productName: string;
  productSlug: string;
  categorySlug: string;
  categoryName: string;
  productImage: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: SubmissionStatus;
  adminNote: string;
  createdAt: string;
  updatedAt: string;
}

export type SerializedSubmission = SerializedContact | SerializedEnquiry;

export interface SubmissionsResponseData {
  contacts: SerializedContact[];
  enquiries: SerializedEnquiry[];
  stats: {
    total: number;
    contactCount: number;
    enquiryCount: number;
    newCount: number;
    inProgressCount: number;
    resolvedCount: number;
  };
}
