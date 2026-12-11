"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Button, Input, Tag } from "antd";
import { FiInbox } from "react-icons/fi";
import Table from "@/components/Table";
import FilterChips from "@/components/common/Filters/FilterChips";
import EmptyState from "@/components/common/EmptyState";
import ErrorMsg from "@/components/common/Messages/ErrorMsg";
import CenterModal from "@/components/common/Modals/CenterModal";
import { GET_API } from "@/api/request";
import { endpoints } from "@/api/constants";
import { getHeaderIcon } from "@/layouts/helper";
import { useComponentStore } from "@/store/useComponenetStore";
import { formatDisplayDate } from "@/utils/moment";

type Tab = "scheduled" | "instant" | "wingtime" | "emails";

interface TrackerItem {
  id: string;
  kind: string;
  origin?: string;
  title?: string | null;
  status?: string | null;
  when?: string | null;
  posted_at?: string | null;
  volunteer?: string | null;
  learner?: string | null;
  recipient?: string | null;
  details?: Record<string, unknown>;
}

interface TrackerPage {
  items: TrackerItem[];
  total: number;
}

const TABS: { key: Tab; label: string }[] = [
  { key: "scheduled", label: "Scheduled Sessions" },
  { key: "instant", label: "Instant Sessions" },
  { key: "wingtime", label: "WingTime" },
  { key: "emails", label: "Emails Sent" },
];

const STATUS_FILTERS: Record<Tab, { key: string; label: string }[]> = {
  scheduled: [
    { key: "", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "accepted", label: "Accepted" },
    { key: "rejected", label: "Declined" },
    { key: "cancelled", label: "Cancelled" },
    { key: "completed", label: "Completed" },
  ],
  instant: [
    { key: "", label: "All" },
    { key: "unclaimed", label: "Unclaimed" },
    { key: "claimed", label: "Claimed" },
    { key: "expired", label: "Expired" },
  ],
  wingtime: [
    { key: "", label: "All" },
    { key: "pending_approval", label: "Pending" },
    { key: "approved", label: "Approved" },
    { key: "completed", label: "Completed" },
    { key: "cancelled", label: "Cancelled" },
    { key: "rejected", label: "Rejected" },
  ],
  emails: [
    { key: "", label: "All" },
    { key: "sent", label: "Sent" },
    { key: "failed", label: "Failed" },
    { key: "captured", label: "Captured (test)" },
  ],
};

const STATUS_COLOR: Record<string, string> = {
  pending: "gold",
  unclaimed: "gold",
  pending_approval: "gold",
  accepted: "green",
  claimed: "green",
  approved: "green",
  completed: "blue",
  sent: "green",
  failed: "red",
  rejected: "red",
  cancelled: "default",
  expired: "default",
  captured: "default",
};

const label = (s?: string | null) => (s ? s.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()) : "-");

export default function TrackerPage() {
  const { setHeaderOptions } = useComponentStore();
  const pathname = usePathname();
  const [tab, setTab] = useState<Tab>("scheduled");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selected, setSelected] = useState<TrackerItem | null>(null);

  useEffect(() => {
    setHeaderOptions({ title: "Session Tracker", titleIcon: getHeaderIcon(pathname), showSearch: false });
  }, [pathname, setHeaderOptions]);

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: ["tracker", tab, status, query, page, pageSize],
    staleTime: 0,
    queryFn: async (): Promise<TrackerPage> => {
      const res: any = await GET_API(endpoints.tracker(tab, status, query, page, pageSize));
      // The API wraps the page in {success, data}, and the axios response wraps that body in .data.
      return res?.data?.data ?? { items: [], total: 0 };
    },
  });

  const columns = useMemo(() => {
    const statusCol = {
      title: "Status",
      key: "status",
      width: 120,
      render: (_: unknown, r: TrackerItem) => <Tag color={STATUS_COLOR[r.status ?? ""] ?? "default"}>{label(r.status)}</Tag>,
    };
    const posted = {
      title: "Posted",
      key: "posted_at",
      width: 130,
      render: (_: unknown, r: TrackerItem) => (r.posted_at ? formatDisplayDate(r.posted_at) : "-"),
    };
    const detailsBtn = {
      title: "Details",
      key: "details",
      width: 100,
      align: "right" as const,
      render: (_: unknown, r: TrackerItem) => (
        <Button size="small" onClick={() => setSelected(r)}>
          View
        </Button>
      ),
    };
    if (tab === "emails") {
      return [
        { title: "Subject", key: "title", render: (_: unknown, r: TrackerItem) => r.title || "-" },
        { title: "Sent to", key: "recipient", width: 200, render: (_: unknown, r: TrackerItem) => r.recipient || "-" },
        statusCol,
        { ...posted, title: "Sent at" },
      ];
    }
    return [
      {
        title: tab === "wingtime" ? "Topic" : "Session",
        key: "title",
        width: 240,
        render: (_: unknown, r: TrackerItem) => (
          <div>
            <div className="!font-semibold break-words">{r.title || "-"}</div>
            {r.origin && <div className="text-xs text-gray-medium">{r.origin}</div>}
          </div>
        ),
      },
      { title: "When", key: "when", width: 170, render: (_: unknown, r: TrackerItem) => r.when || "-" },
      { title: "Volunteer", key: "volunteer", width: 150, ellipsis: true, render: (_: unknown, r: TrackerItem) => r.volunteer || "-" },
      ...(tab === "wingtime"
        ? []
        : [{ title: "Learner", key: "learner", width: 150, ellipsis: true, render: (_: unknown, r: TrackerItem) => r.learner || "-" }]),
      statusCol,
      posted,
      detailsBtn,
    ];
  }, [tab]);

  const rows = data?.items ?? [];

  return (
    <div className="flex flex-col gap-4">
      <CenterModal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.title || "Details"} width={560} hideFooter>
        {selected && (
          <dl className="grid grid-cols-[150px_1fr] gap-x-4 gap-y-2 text-sm text-gray-dark">
            <dt className="text-gray-medium">Status</dt>
            <dd>{label(selected.status)}</dd>
            {selected.origin && (
              <>
                <dt className="text-gray-medium">Posted by</dt>
                <dd>{selected.origin.replace("Posted by ", "")}</dd>
              </>
            )}
            <dt className="text-gray-medium">When</dt>
            <dd>{selected.when || "-"}</dd>
            <dt className="text-gray-medium">Volunteer</dt>
            <dd>{selected.volunteer || "-"}</dd>
            {selected.kind !== "wingtime" && (
              <>
                <dt className="text-gray-medium">Learner</dt>
                <dd>{selected.learner || "-"}</dd>
              </>
            )}
            {Object.entries(selected.details ?? {}).map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-gray-medium">{label(k)}</dt>
                <dd className="break-words">
                  {typeof v === "string" && /^https:\/\//.test(v) ? (
                    <a href={v} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                      {v}
                    </a>
                  ) : (
                    String(v)
                  )}
                </dd>
              </div>
            ))}
            <dt className="text-gray-medium">ID</dt>
            <dd className="break-all text-xs">{selected.id}</dd>
          </dl>
        )}
      </CenterModal>

      <h2 className="sr-only">Session Tracker</h2>
      <FilterChips
        ariaLabel="Tracker section"
        items={TABS}
        value={tab}
        onChange={(key) => {
          setTab(key);
          setStatus("");
          setPage(1);
        }}
      />
      <div className="flex flex-wrap items-center gap-3">
        <FilterChips
          ariaLabel="Status"
          items={STATUS_FILTERS[tab]}
          value={status}
          onChange={(key) => {
            setStatus(key);
            setPage(1);
          }}
        />
        <Input.Search
          allowClear
          className="max-w-xs"
          placeholder={tab === "emails" ? "Search subject or recipient" : "Search title or ID"}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onSearch={(v) => {
            setQuery(v.trim());
            setPage(1);
          }}
        />
      </div>
      {isError ? (
        <ErrorMsg message="Couldn't load the tracker." onRetry={() => refetch()} retrying={isFetching} />
      ) : !isLoading && !isFetching && rows.length === 0 ? (
        <div className="rounded-2xl border border-stroke bg-white">
          <EmptyState icon={<FiInbox />} title="Nothing here yet" />
        </div>
      ) : (
        <Table
          key={`tracker-${tab}`}
          data={rows}
          columns={columns}
          rowKey={(r: TrackerItem) => r.id}
          loading={isLoading || isFetching}
          pagination={{ current: page, pageSize, total: data?.total ?? 0, showSizeChanger: true }}
          onChange={(p: any) => {
            setPage(p.current ?? 1);
            setPageSize(p.pageSize ?? 20);
          }}
        />
      )}
    </div>
  );
}
