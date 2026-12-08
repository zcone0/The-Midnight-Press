export default function App() {
    return(
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", gap: "1.5rem", padding: "2rem" }}>
            {/* Font Block Test */}
        <div
            style={{
            background: "linear-gradient(145deg, var(--lead-light), var(--lead-dark))",
            color: "var(--lead-text)",
            padding: "1.5rem 2rem",
            border: "1px solid rgba(255,255,255,0.16)",
            boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.18), 0 12px 24px rgba(0,0,0,0.7)",
            maxWidth: "420px",
            }}
        >
            <h1 className="menu-titles" style={{ fontSize: "1.5rem", borderBottom: "2px solid #1c1917", paddingBottom: "0.35rem" }}>
                The Midnight Press
            </h1>
            <h1 className="broadsheet-headline" style={{ fontSize: "1.9rem", marginBottom: "0.5rem" }}>
                The Midnight Press
            </h1>
            <p className="scholar-body" style={{ fontStyle: "italic" }}>
                “Shall we speak in whispers while chains clank in the public square?”
            </p>
        </div>
        <div
            style={{
                background: "var(--parchment)",
                color: "var(--parchment-ink)",
                padding: "1.5rem 2rem",
                maxWidth: "420px",
                boxShadow: "0 12px 28px rgba(0,0,0,0.65)",
            }}
        >
            <h2 className="broadsheet-headline" style={{ fontSize: "1.5rem", borderBottom: "2px solid #1c1917", paddingBottom: "0.35rem" }}>
                Morning Broadsheet Proof
            </h2>
            <p className="scholar-body" style={{ marginTop: "0.5rem" }}>
                If this headline displays weathered 17th-century metal serifs and this body text looks crisp, your local Google Fonts are working!
            </p>
        </div>
        </main>
    );
}