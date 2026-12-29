import Tabs from "../components/Tabs.jsx";

const ITEMS = [
  { label: "Overview", content: <p>Overview panel. Use ← → to switch tabs.</p> },
  { label: "Specs", content: <p>Specs panel with some details.</p> },
  { label: "Reviews", content: <p>Reviews panel — the third one.</p> },
];

export default function TabsPage() {
  return (
    <div className="page">
      <h1>Tabs</h1>
      <p className="muted">
        One active panel at a time, proper <code>role=tablist/tab/tabpanel</code>,
        <code> aria-selected</code>, and ArrowLeft/ArrowRight navigation.
      </p>
      <Tabs items={ITEMS} />
    </div>
  );
}
