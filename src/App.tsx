import { useMemo, useState } from "react";

type PulseRunResult = {
  ok?: boolean;
  status?: number;
  body?: unknown;
  error?: string;
};

export default function App(): JSX.Element {
  const defaultPulseId = useMemo(() => import.meta.env.VITE_PULSE_ID ?? "pls_demo", []);
  const [pulseId, setPulseId] = useState(defaultPulseId);
  const [message, setMessage] = useState("Hello from the pipeline test");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<PulseRunResult | null>(null);
  const [userResult, setUserResult] = useState<PulseRunResult | null>(null);

  const hasBridge = typeof window !== "undefined" && !!window.vibecodrBridge?.runPulse;

  const runPulse = async () => {
    setBusy(true);
    setResult(null);
    try {
      const payload = { message, requestedAt: new Date().toISOString() };
      if (window.vibecodrBridge?.runPulse) {
        const res = await window.vibecodrBridge.runPulse(pulseId, payload);
        setResult({ ...res, ok: res.ok ?? res.status === 200 });
        return;
      }

      const res = await fetch("/api/echo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => null);
      setResult({ ok: res.ok, status: res.status, body });
    } catch (err) {
      setResult({ ok: false, error: err instanceof Error ? err.message : "Pulse failed" });
    } finally {
      setBusy(false);
    }
  };

  const fetchUser = async () => {
    setBusy(true);
    setUserResult(null);
    try {
      const res = await fetch("/api/users/123");
      const body = await res.json().catch(() => null);
      setUserResult({ ok: res.ok, status: res.status, body });
    } catch (err) {
      setUserResult({ ok: false, error: err instanceof Error ? err.message : "Request failed" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page">
      <header className="card">
        <h1>Vibe Pipeline Test</h1>
        <p>
          This app exercises container builds, combo detection, pulse routing, and pulse delegation
          via the runtime bridge.
        </p>
      </header>

      <section className="card">
        <h2>Pulse Delegate</h2>
        <div className="row">
          <label htmlFor="pulseId">Pulse ID</label>
          <input
            id="pulseId"
            value={pulseId}
            onChange={(event) => setPulseId(event.target.value)}
            placeholder="pls_abc123"
          />
        </div>
        <div className="row">
          <label htmlFor="message">Payload message</label>
          <input
            id="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>
        <div className="row">
          <button onClick={runPulse} disabled={busy || !pulseId.trim()}>
            Run Pulse
          </button>
          <span className={hasBridge ? "pill ok" : "pill warn"}>
            {hasBridge ? "Bridge detected" : "Bridge not detected (fallback to /api/echo)"}
          </span>
        </div>
        <pre>{result ? JSON.stringify(result, null, 2) : "No result yet."}</pre>
      </section>

      <section className="card">
        <h2>Dynamic Pulse Route</h2>
        <p>Tests /api/users/:id routing (file: src/server/users/[id].ts).</p>
        <button onClick={fetchUser} disabled={busy}>
          Fetch /api/users/123
        </button>
        <pre>{userResult ? JSON.stringify(userResult, null, 2) : "No result yet."}</pre>
      </section>
    </div>
  );
}
