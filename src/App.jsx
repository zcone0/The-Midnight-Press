import { NIGHT_ONE_BLOCKS } from "./data/blocks";
import LeadTypeBlock from "./components/LeadTypeBlock";
import CellarDust from "./components/CellarDust";

export default function App() {
    return(
      <main
        style={{
            minHeight: "100vh",
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
        }}
      >
        <CellarDust />

        <header>
            <h1 className="broadsheet-headline" style={{ fontSize: "2rem", color: "var(--candle-amber)" }}>
                Night 1 - Hanover Square Cellar (Sept. 21, 1776)
            </h1>
            <p className="scholar-body" style={{ opacity: 0.8 }}>
                Click "Soften Tone" on any cast-lead block to watch its grid dimensions and veracity shift.
            </p>
        </header>

        <section style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem", alignItems: "flex-start"}}>
            {NIGHT_ONE_BLOCKS.map((block) => (
                <LeadTypeBlock key={block.id} block={block} />
            ))}
        </section>
      </main>
    );
}