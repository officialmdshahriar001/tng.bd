"use client";
import { useState } from "react";
import Link from "next/link";
import { Identity } from "./Identity";
import { brands, portfolioPath, statuses, type Status } from "@/lib/content";

export function StatusLabel({ status }: { status: Status }) {
  return (
    <span className={"status status-" + statuses.indexOf(status)}>
      <i aria-hidden="true" />
      {status.toLowerCase()}
    </span>
  );
}
export default function Portfolio() {
  const [filter, setFilter] = useState<"All" | Status>("All");
  const visible = brands.filter((b) => filter === "All" || b.status === filter);
  return (
    <div className="directory">
      <div
        className="filters"
        role="group"
        aria-label="Filter portfolio by status"
      >
        {(["All", ...statuses] as const).map((s) => (
          <button
            type="button"
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
            key={s}
          >
            {s === "All" ? "All entities" : s.toLowerCase()}
          </button>
        ))}
      </div>
      <span className="sr" aria-live="polite">
        {visible.length} {visible.length === 1 ? "entity" : "entities"}
      </span>
      <div className="records">
        {visible.map((b) => (
          <Link href={portfolioPath(b.slug)} className="record" data-brand={b.slug} key={b.slug}>
            <div className="record-head">
              {b.logo ? (
                <Identity
                  artwork={b.logo}
                  alt=""
                  className="record-logo"
                  compact
                  lazy
                />
              ) : (
                <span className="asset-placeholder">
                  Logo
                  <br />
                  pending
                </span>
              )}
              <StatusLabel status={b.status} />
            </div>
            <span className="record-sector">{b.sector}</span>
            <strong>{b.name}</strong>
            <span className="record-role">{b.role}</span>
            <span className="record-desc">{b.description}</span>
            <span className="open-label">Explore entity</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
