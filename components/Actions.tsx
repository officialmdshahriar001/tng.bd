"use client";
import { useState } from "react";

export function Enquiry({ address }: { address: string }) {
  return <form className="enquiry" onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [data.get("name"), data.get("email"), "", data.get("message")].join("\n");
    location.href = "mailto:" + address + "?subject=Corporate%20enquiry&body=" + encodeURIComponent(body);
  }}>
    <label>Name<input name="name" autoComplete="name" required maxLength={80}/></label>
    <label>Email<input name="email" type="email" autoComplete="email" required maxLength={120}/></label>
    <label>Enquiry<textarea name="message" rows={4} required maxLength={600}/></label>
    <button className="button">Review in email app</button>
    <small>Send from your email app. This site does not store your draft.</small>
  </form>;
}

export function Downloads({src}: {src:string}) {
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
      canvas.getContext("2d")!.drawImage(img,0,0,canvas.width,canvas.height);
      const link = document.createElement("a");
      link.download = src.split("/").pop()!.split(".")[0]+".png";
      link.href = canvas.toDataURL();
      link.click();
    } catch { setError(true); }
  }
  return <details><summary>More formats</summary>
    <button className="button" onClick={png}>Download PNG</button>
    {error && <p role="alert">PNG export unavailable. Download the original above.</p>}
    {src.endsWith(".svg") && ["compact","stacked","mono","dark","icon","emblem"].map(v =>
      <a key={v} className="text-link" download href={src.replace(".svg","-"+v+".svg")}>{v} SVG</a>)}
  </details>;
}
