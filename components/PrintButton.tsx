"use client";
import { track } from "@/lib/analytics";
export function PrintButton() {
  return (
    <button
      type="button"
      className="button accent print-action"
      onClick={() => {
        track("corporate_download");
        window.print();
      }}
    >
      Print / Save as PDF
    </button>
  );
}
