"use client";

// Last-resort boundary: renders outside the layout, so it can't rely on app styles.
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100dvh", display: "grid", placeItems: "center", background: "#262624", color: "#f4f3ef", fontFamily: "system-ui, sans-serif", textAlign: "center" }}>
        <div>
          <h1 style={{ fontSize: 32, margin: 0 }}>LabTrans hit a problem</h1>
          <p style={{ color: "#a5a39b" }}>Reload the page to continue.</p>
          <button onClick={reset} style={{ marginTop: 12, padding: "10px 22px", borderRadius: 999, border: 0, background: "#fff", color: "#262624", fontWeight: 600, cursor: "pointer" }}>
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
