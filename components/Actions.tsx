"use client";
import { useState, useRef } from "react";

export function Enquiry({ address }: { address: string }) {
  const enabled = process.env.NEXT_PUBLIC_LEAD_INTAKE === "1";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState("");
  const ref = useRef("");
  if (receipt)
    return (
      <div role="status" className="profile-block">
        <h3>Enquiry received</h3>
        <p>Keep this reference for follow-up.</p>
        <code style={{ overflowWrap: "anywhere" }}>{receipt}</code>
        <p>
          Our team will review your message. Receipt does not imply acceptance.
        </p>
        <button
          className="button"
          onClick={() => {
            ref.current = "";
            setReceipt("");
          }}
        >
          Start another enquiry
        </button>
      </div>
    );
  return (
    <form
      className="enquiry"
      onChange={() => {
        ref.current = "";
        setError("");
      }}
      onSubmit={async (event) => {
        event.preventDefault();
        if (busy) return;
        const data = new FormData(event.currentTarget);
        const body = [
          data.get("name"),
          data.get("email"),
          "",
          data.get("message"),
        ].join("\n");
        if (!enabled) {
          location.href =
            "mailto:" +
            address +
            "?subject=Corporate%20enquiry&body=" +
            encodeURIComponent(body);
          return;
        }
        setBusy(true);
        setError("");
        try {
          const id = (ref.current ||= crypto.randomUUID());
          const res = await fetch("/api/enquiries/", {
            method: "POST",
            credentials: "omit",
            redirect: "error",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...Object.fromEntries(data),
              consent: data.has("consent"),
              id,
            }),
            signal: AbortSignal.timeout(12000),
          });
          if (res.status === 201) setReceipt(id);
          else
            setError(
              res.status === 429
                ? "Too many submissions. Try again in an hour."
                : res.status === 400
                  ? "Check your name, email address and message."
                  : "We could not confirm receipt. Retry or contact us by email.",
            );
        } catch {
          setError(
            "Receipt unconfirmed. Retry without editing to reuse your reference.",
          );
        } finally {
          setBusy(false);
        }
      }}
    >
      <fieldset
        disabled={busy}
        style={{
          border: 0,
          margin: 0,
          padding: 0,
          minWidth: 0,
          display: "grid",
          gap: "1rem",
        }}
      >
        {enabled && (
          <label>
            Enquiry type
            <select name="category" style={{ minHeight: 44, font: "inherit" }}>
              {["General", "Partnership", "Investment", "Technology"].map(
                (x) => (
                  <option key={x}>{x}</option>
                ),
              )}
            </select>
          </label>
        )}
        <label>
          Name
          <input name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={120}
          />
        </label>
        <label>
          Enquiry
          <textarea name="message" rows={4} required maxLength={600} />
        </label>
        {enabled && (
          <>
            <a
              href="/site-information/"
              target="_blank"
              rel="noopener"
              className="text-link"
            >
              Read the privacy notice
            </a>
            <label style={{ display: "flex", alignItems: "center" }}>
              <input
                style={{ width: 22, height: 22, flexShrink: 0 }}
                type="checkbox"
                name="consent"
                required
              />
              I agree to TNG GROUP BD storing my details to review and respond
              to this enquiry.
            </label>
          </>
        )}
        <button className="button">
          {busy ? "Sending…" : enabled ? "Send enquiry" : "Review in email app"}
        </button>
      </fieldset>
      {error && <p role="alert">{error}</p>}
      {enabled ? (
        <a className="text-link" href={"mailto:" + address}>
          Email {address} instead
        </a>
      ) : (
        <small>
          Send from your email app. This site does not store your draft.
        </small>
      )}
    </form>
  );
}

export function Downloads({ src }: { src: string }) {
  const [error, setError] = useState(false);
  async function png() {
    try {
      const img = new Image();
      img.src = src;
      await img.decode();
      const canvas = document.createElement("canvas");
      const scale = src.endsWith(".svg") ? 3 : 1;
      canvas.width = img.naturalWidth * scale;
      canvas.height = img.naturalHeight * scale;
      canvas
        .getContext("2d")!
        .drawImage(img, 0, 0, canvas.width, canvas.height);
      const link = document.createElement("a");
      link.download = src.split("/").pop()!.split(".")[0] + ".png";
      link.href = canvas.toDataURL();
      link.click();
    } catch {
      setError(true);
    }
  }
  return (
    <details>
      <summary>More formats</summary>
      <button className="button" onClick={png}>
        Download PNG
      </button>
      {error && (
        <p role="alert">PNG export unavailable. Download the original above.</p>
      )}
      {src.endsWith(".svg") &&
        ["compact", "stacked", "mono", "dark", "icon", "emblem"].map((v) => (
          <a
            key={v}
            className="text-link"
            download
            href={src.replace(".svg", "-" + v + ".svg")}
          >
            {v} SVG
          </a>
        ))}
    </details>
  );
}
