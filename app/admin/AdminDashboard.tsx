"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  SerializedSubmission,
  SubmissionsResponseData,
  SubmissionStatus,
  VALID_STATUSES,
} from "@/lib/submission-types";

interface AdminDashboardProps {
  username: string;
  initialData: SubmissionsResponseData | null;
  initialError?: string;
}

type TypeFilter = "all" | "enquiry" | "contact";
type StatusFilter = "all" | SubmissionStatus;

const STATUS_LABELS: Record<SubmissionStatus, string> = {
  new: "New",
  "in-progress": "In Progress",
  resolved: "Resolved",
  archived: "Archived",
};

const STATUS_BADGE_STYLES: Record<SubmissionStatus, string> = {
  new: "bg-black text-white border-black",
  "in-progress": "bg-amber-100 text-amber-900 border-amber-300",
  resolved: "bg-emerald-100 text-emerald-900 border-emerald-300",
  archived: "bg-neutral-200 text-neutral-700 border-neutral-300",
};

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function escapeCsv(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

export default function AdminDashboard({
  username,
  initialData,
  initialError = "",
}: AdminDashboardProps) {
  const router = useRouter();
  const [data, setData] = useState<SubmissionsResponseData>(
    initialData ?? {
      contacts: [],
      enquiries: [],
      stats: {
        total: 0,
        contactCount: 0,
        enquiryCount: 0,
        newCount: 0,
        inProgressCount: 0,
        resolvedCount: 0,
      },
    }
  );
  const [dbError, setDbError] = useState(initialError);
  const [refreshing, setRefreshing] = useState(false);
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKey, setSelectedKey] = useState<string | null>(() => {
    const first =
      initialData?.enquiries[0] ?? initialData?.contacts[0] ?? null;
    return first ? `${first.type}:${first.id}` : null;
  });
  const [noteDraft, setNoteDraft] = useState(() => {
    const first =
      initialData?.enquiries[0] ?? initialData?.contacts[0] ?? null;
    return first?.adminNote ?? "";
  });
  const [savingId, setSavingId] = useState<string | null>(null);
  const [saveFeedback, setSaveFeedback] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const allItems = useMemo<SerializedSubmission[]>(() => {
    return [...data.enquiries, ...data.contacts].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [data]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      if (typeFilter !== "all" && item.type !== typeFilter) return false;
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;

      const targetText = [
        item.name,
        item.email,
        item.phone,
        item.message,
        item.type === "enquiry" ? item.productName : item.subject,
        item.type === "enquiry" ? item.categoryName : "",
      ]
        .join(" ")
        .toLowerCase();

      return targetText.includes(q);
    });
  }, [allItems, typeFilter, statusFilter, searchQuery]);

  const selectedItem = useMemo(() => {
    if (!selectedKey) return filteredItems[0] ?? null;
    return (
      allItems.find((item) => `${item.type}:${item.id}` === selectedKey) ??
      filteredItems[0] ??
      null
    );
  }, [allItems, filteredItems, selectedKey]);

  const handleSelectItem = (item: SerializedSubmission) => {
    setSelectedKey(`${item.type}:${item.id}`);
    setNoteDraft(item.adminNote || "");
    setSaveFeedback("");
  };

  const refreshSubmissions = async () => {
    setRefreshing(true);
    setDbError("");
    try {
      const res = await fetch("/api/admin/submissions", { cache: "no-store" });
      if (res.status === 401) {
        router.refresh();
        return;
      }
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload?.error || "Failed to load submissions.");
      }
      setData(payload);
    } catch (err) {
      setDbError(
        err instanceof Error ? err.message : "Failed to fetch MongoDB records."
      );
    } finally {
      setRefreshing(false);
    }
  };

  const updateLocalItem = (updated: SerializedSubmission) => {
    setData((prev) => {
      const contacts =
        updated.type === "contact"
          ? prev.contacts.map((c) => (c.id === updated.id ? updated : c))
          : prev.contacts;
      const enquiries =
        updated.type === "enquiry"
          ? prev.enquiries.map((e) => (e.id === updated.id ? updated : e))
          : prev.enquiries;
      const combined = [...contacts, ...enquiries];
      return {
        contacts,
        enquiries,
        stats: {
          total: combined.length,
          contactCount: contacts.length,
          enquiryCount: enquiries.length,
          newCount: combined.filter((i) => i.status === "new").length,
          inProgressCount: combined.filter((i) => i.status === "in-progress")
            .length,
          resolvedCount: combined.filter((i) => i.status === "resolved").length,
        },
      };
    });
  };

  const handleStatusChange = async (
    item: SerializedSubmission,
    nextStatus: SubmissionStatus
  ) => {
    setSavingId(item.id);
    setSaveFeedback("");
    try {
      const res = await fetch(`/api/admin/submissions/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: item.type, status: nextStatus }),
      });
      if (res.status === 401) {
        router.refresh();
        return;
      }
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload?.error || "Failed to update status.");
      }
      updateLocalItem(payload.item);
      setSaveFeedback(`Status updated to ${STATUS_LABELS[nextStatus]}.`);
    } catch (err) {
      setDbError(
        err instanceof Error ? err.message : "Failed to update status."
      );
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveNote = async (item: SerializedSubmission) => {
    setSavingId(item.id);
    setSaveFeedback("");
    try {
      const res = await fetch(`/api/admin/submissions/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: item.type, adminNote: noteDraft }),
      });
      if (res.status === 401) {
        router.refresh();
        return;
      }
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload?.error || "Failed to save note.");
      }
      updateLocalItem(payload.item);
      setSaveFeedback("Admin note saved.");
    } catch (err) {
      setDbError(err instanceof Error ? err.message : "Failed to save note.");
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (item: SerializedSubmission) => {
    const confirmed = window.confirm(
      `Delete this ${item.type === "enquiry" ? "product enquiry" : "contact message"} from ${item.name}?`
    );
    if (!confirmed) return;

    setDeletingId(item.id);
    try {
      const res = await fetch(
        `/api/admin/submissions/${item.id}?type=${item.type}`,
        { method: "DELETE" }
      );
      if (res.status === 401) {
        router.refresh();
        return;
      }
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload?.error || "Failed to delete submission.");
      }

      setData((prev) => {
        const contacts =
          item.type === "contact"
            ? prev.contacts.filter((c) => c.id !== item.id)
            : prev.contacts;
        const enquiries =
          item.type === "enquiry"
            ? prev.enquiries.filter((e) => e.id !== item.id)
            : prev.enquiries;
        const combined = [...contacts, ...enquiries];
        return {
          contacts,
          enquiries,
          stats: {
            total: combined.length,
            contactCount: contacts.length,
            enquiryCount: enquiries.length,
            newCount: combined.filter((i) => i.status === "new").length,
            inProgressCount: combined.filter((i) => i.status === "in-progress")
              .length,
            resolvedCount: combined.filter((i) => i.status === "resolved")
              .length,
          },
        };
      });
      setSelectedKey(null);
      setNoteDraft("");
    } catch (err) {
      setDbError(
        err instanceof Error ? err.message : "Failed to delete submission."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "Type",
      "Status",
      "Customer Name",
      "Email",
      "Phone",
      "Subject / Product",
      "Category",
      "Message",
      "Admin Note",
      "Created At",
    ];
    const rows = filteredItems.map((item) => [
      item.type,
      item.status,
      item.name,
      item.email,
      item.phone,
      item.type === "enquiry" ? item.productName : item.subject,
      item.type === "enquiry" ? item.categoryName : "General Contact",
      item.message,
      item.adminNote,
      item.createdAt,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCsv(String(cell ?? ""))).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pixelstore-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#f6f6f6] text-[#111111] font-sans selection:bg-black selection:text-white">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 bg-black text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <circle cx="12" cy="13" r="3" />
                </svg>
              </div>
              <span className="text-sm font-extrabold tracking-[0.2em] uppercase">
                PIXELSTORE
              </span>
            </Link>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono uppercase tracking-widest text-neutral-300">
              Admin Desk
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden md:inline-block text-xs font-mono text-neutral-400">
              Signed in as <strong className="text-white">{username}</strong>
            </span>
            <button
              type="button"
              onClick={refreshSubmissions}
              disabled={refreshing}
              className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
            >
              {refreshing ? "Syncing..." : "Refresh"}
            </button>
            <Link
              href="/"
              className="hidden sm:inline-block px-3 py-1.5 rounded-full border border-white/15 hover:bg-white/10 text-[11px] font-mono uppercase tracking-wider text-neutral-200 transition-colors"
            >
              Storefront
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="px-3.5 py-1.5 rounded-full bg-white text-black hover:bg-neutral-200 text-[11px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
            >
              {loggingOut ? "..." : "Logout"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-8 space-y-8">
        {/* Title & Export */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-500 font-semibold">
              MongoDB Live Operations // Contacts &amp; Enquiries
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-black tracking-tight uppercase">
              Inbox &amp; Enquiry Manager
            </h1>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredItems.length === 0}
            className="self-start sm:self-auto px-4 py-2 rounded-full bg-white border border-neutral-300 hover:border-black text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Export CSV ({filteredItems.length})
          </button>
        </div>

        {/* MongoDB Error Banner */}
        {dbError && (
          <div className="rounded-xl bg-red-50 border border-red-300 px-5 py-4 text-xs font-mono text-red-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <strong className="uppercase tracking-wider block mb-0.5">
                MongoDB Notice
              </strong>
              <span>{dbError}</span>
            </div>
            <button
              type="button"
              onClick={refreshSubmissions}
              className="self-start sm:self-auto px-3 py-1.5 rounded-lg bg-red-700 text-white uppercase tracking-wider hover:bg-red-800 cursor-pointer"
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { label: "Total Records", value: data.stats.total },
            { label: "Product Enquiries", value: data.stats.enquiryCount },
            { label: "Contact Messages", value: data.stats.contactCount },
            { label: "New / Unread", value: data.stats.newCount },
            { label: "Resolved", value: data.stats.resolvedCount },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-neutral-200 rounded-xl p-4 sm:p-5 shadow-xs"
            >
              <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-black tracking-tight">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filters & Search */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: "all", label: `All (${data.stats.total})` },
                {
                  key: "enquiry",
                  label: `Product Enquiries (${data.stats.enquiryCount})`,
                },
                {
                  key: "contact",
                  label: `Contact Forms (${data.stats.contactCount})`,
                },
              ] as { key: TypeFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setTypeFilter(tab.key)}
                className={`px-3.5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  typeFilter === tab.key
                    ? "bg-black text-white font-bold"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              aria-label="Filter by status"
              className="h-10 px-3.5 rounded-xl bg-neutral-100 border border-neutral-200 text-xs font-mono uppercase tracking-wider focus:outline-none focus:border-black"
            >
              <option value="all">All Statuses</option>
              {VALID_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {STATUS_LABELS[st]}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, email, product..."
              className="h-10 w-full sm:w-64 px-4 rounded-xl bg-neutral-100 border border-neutral-200 text-xs focus:outline-none focus:border-black"
            />
          </div>
        </div>

        {/* Main Split View: List + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Submission List */}
          <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-neutral-500">
              <span>Submissions</span>
              <span>{filteredItems.length} Shown</span>
            </div>

            {filteredItems.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-sm font-semibold text-neutral-800">
                  No matching submissions yet
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Submissions from the Contact page or Product Enquiry modal
                  will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-neutral-200 max-h-[680px] overflow-y-auto">
                {filteredItems.map((item) => {
                  const itemKey = `${item.type}:${item.id}`;
                  const isSelected =
                    selectedItem &&
                    `${selectedItem.type}:${selectedItem.id}` === itemKey;

                  return (
                    <button
                      key={itemKey}
                      type="button"
                      onClick={() => handleSelectItem(item)}
                      className={`w-full text-left p-5 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                        isSelected
                          ? "bg-neutral-100 border-l-4 border-l-black"
                          : "hover:bg-neutral-50"
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                              item.type === "enquiry"
                                ? "bg-neutral-900 text-white"
                                : "bg-neutral-200 text-neutral-800"
                            }`}
                          >
                            {item.type === "enquiry"
                              ? "Product Enquiry"
                              : "Contact"}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded border text-[10px] font-mono uppercase tracking-wider ${STATUS_BADGE_STYLES[item.status]}`}
                          >
                            {STATUS_LABELS[item.status]}
                          </span>
                        </div>

                        <p className="text-sm font-bold text-neutral-900 truncate">
                          {item.type === "enquiry"
                            ? item.productName
                            : item.subject}
                        </p>

                        <p className="text-xs text-neutral-600 truncate">
                          {item.name} • {item.email}
                        </p>

                        <p className="text-xs text-neutral-500 line-clamp-1">
                          {item.message}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <span className="text-[11px] font-mono text-neutral-400">
                          {formatDateTime(item.createdAt)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Detail Inspector */}
          <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-2xl p-6 shadow-xs lg:sticky lg:top-24">
            {selectedItem ? (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">
                      {selectedItem.type === "enquiry"
                        ? "Product Enquiry Record"
                        : "Contact Message Record"}
                    </span>
                    <h2 className="mt-1 text-xl font-bold tracking-tight">
                      {selectedItem.name}
                    </h2>
                    <p className="text-[11px] font-mono text-neutral-400 mt-0.5">
                      Received {formatDateTime(selectedItem.createdAt)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(selectedItem)}
                    disabled={deletingId === selectedItem.id}
                    className="px-3 py-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-[11px] font-mono uppercase tracking-wider cursor-pointer disabled:opacity-50"
                  >
                    {deletingId === selectedItem.id ? "Deleting..." : "Delete"}
                  </button>
                </div>

                {/* Product Card (if Product Enquiry) */}
                {selectedItem.type === "enquiry" && (
                  <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-neutral-50 border border-neutral-200">
                    {selectedItem.productImage && (
                      <div className="relative w-14 h-14 rounded-lg bg-white border border-neutral-200 overflow-hidden shrink-0">
                        <Image
                          src={selectedItem.productImage}
                          alt={selectedItem.productName}
                          fill
                          className="object-contain p-1"
                          sizes="56px"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                        {selectedItem.categoryName || "Product"}
                      </p>
                      <p className="text-sm font-bold truncate">
                        {selectedItem.productName}
                      </p>
                      {selectedItem.categorySlug && selectedItem.productSlug && (
                        <Link
                          href={`/products/${selectedItem.categorySlug}/${selectedItem.productSlug}`}
                          target="_blank"
                          className="text-[11px] font-mono underline text-neutral-700 hover:text-black"
                        >
                          View Product Page →
                        </Link>
                      )}
                    </div>
                  </div>
                )}

                {/* Contact Subject (if Contact) */}
                {selectedItem.type === "contact" && (
                  <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
                      Subject
                    </span>
                    <p className="text-sm font-bold mt-0.5">
                      {selectedItem.subject}
                    </p>
                  </div>
                )}

                {/* Customer Contact Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl border border-neutral-200">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
                      Email
                    </span>
                    <a
                      href={`mailto:${selectedItem.email}`}
                      className="font-semibold underline break-all hover:text-neutral-600"
                    >
                      {selectedItem.email}
                    </a>
                  </div>
                  <div className="p-3 rounded-xl border border-neutral-200">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
                      Phone / WhatsApp
                    </span>
                    {selectedItem.phone ? (
                      <a
                        href={`tel:${selectedItem.phone}`}
                        className="font-semibold underline hover:text-neutral-600"
                      >
                        {selectedItem.phone}
                      </a>
                    ) : (
                      <span className="text-neutral-400">Not provided</span>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-2">
                    Customer Message
                  </span>
                  <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-sm leading-relaxed text-neutral-800 whitespace-pre-wrap">
                    {selectedItem.message}
                  </div>
                </div>

                {/* Status Updater */}
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-2">
                    Workflow Status
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {VALID_STATUSES.map((statusOption) => {
                      const active = selectedItem.status === statusOption;
                      return (
                        <button
                          key={statusOption}
                          type="button"
                          disabled={savingId === selectedItem.id}
                          onClick={() =>
                            handleStatusChange(selectedItem, statusOption)
                          }
                          className={`py-2 px-2.5 rounded-lg border text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50 ${
                            active
                              ? "bg-black text-white border-black font-bold"
                              : "bg-white text-neutral-700 border-neutral-300 hover:border-black"
                          }`}
                        >
                          {STATUS_LABELS[statusOption]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Internal Admin Note */}
                <div>
                  <label
                    htmlFor="admin-note-input"
                    className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-2"
                  >
                    Internal Admin Note
                  </label>
                  <textarea
                    id="admin-note-input"
                    rows={3}
                    value={
                      selectedKey === `${selectedItem.type}:${selectedItem.id}`
                        ? noteDraft
                        : selectedItem.adminNote
                    }
                    onChange={(e) => {
                      setSelectedKey(
                        `${selectedItem.type}:${selectedItem.id}`
                      );
                      setNoteDraft(e.target.value);
                    }}
                    placeholder="Add internal follow-up notes, quote details, or call summary..."
                    className="w-full p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-xs focus:outline-none focus:border-black resize-none"
                  />
                  <div className="mt-2.5 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-emerald-700">
                      {saveFeedback}
                    </span>
                    <button
                      type="button"
                      disabled={savingId === selectedItem.id}
                      onClick={() => handleSaveNote(selectedItem)}
                      className="px-4 py-2 rounded-lg bg-black text-white hover:bg-neutral-800 text-[11px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {savingId === selectedItem.id ? "Saving..." : "Save Note"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-16 text-center text-xs font-mono text-neutral-500">
                Select a contact message or product enquiry from the list to
                inspect, update status, or add notes.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
