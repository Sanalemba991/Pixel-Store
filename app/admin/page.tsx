import React, { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  fetchAllSubmissions,
  SubmissionsResponseData,
} from "@/lib/submissions";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Portal | PixelStore",
  description: "Manage customer contacts and product enquiries.",
};

function AdminLoading() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center font-mono text-xs uppercase tracking-widest">
      Loading Admin Console...
    </div>
  );
}

async function AdminGate() {
  await connection();
  const session = await getAdminSession();
  if (!session) {
    return <AdminLogin />;
  }

  let initialData: SubmissionsResponseData | null = null;
  let initialError = "";

  try {
    initialData = await fetchAllSubmissions();
  } catch (error) {
    initialError =
      error instanceof Error
        ? error.message
        : "Unable to connect to MongoDB. Check MONGODB_URI in .env.local.";
  }

  return (
    <AdminDashboard
      username={session.username}
      initialData={initialData}
      initialError={initialError}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminGate />
    </Suspense>
  );
}
