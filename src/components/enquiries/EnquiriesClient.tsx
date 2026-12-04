"use client";

import { useCallback, useEffect, useState } from "react";
import { manrope, playfair } from "@/lib/fonts";
import { parseApiResponse } from "@/lib/parseApiResponse";
import styles from "../../styles/admin.module.css";

type Lead = {
  _id: string;
  formType: string;
  source: string;
  service: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  message: string;
  createdAt: string;
};

const IST = "Asia/Kolkata";

function formatDay(iso: string) {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    timeZone: IST,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function formatTime(iso: string) {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleTimeString("en-IN", {
    timeZone: IST,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

export default function EnquiriesClient() {
  const [authed, setAuthed] = useState(false);
  const [ready, setReady] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  const loadLeads = useCallback(async () => {
    const res = await fetch("/api/enquiries");
    if (res.status === 401) {
      setAuthed(false);
      setLeads([]);
      return false;
    }
    const json = await parseApiResponse(res);
    if (!res.ok) {
      setLoadError(json.error || "Could not load enquiries.");
      return false;
    }
    setLeads(json.leads || []);
    setLoadError("");
    setAuthed(true);
    return true;
  }, []);

  useEffect(() => {
    void loadLeads().finally(() => setReady(true));
  }, [loadLeads]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/enquiries/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: password.trim() }),
      });
      const json = await parseApiResponse(res);
      if (!res.ok) throw new Error(json.error || "Sign in failed");
      setPassword("");
      setAuthed(true);
      await loadLeads();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await fetch("/api/enquiries/logout", { method: "POST" });
    setAuthed(false);
    setLeads([]);
  };

  if (!ready) {
    return (
      <div className={`${styles.loginPage} ${manrope.className}`}>
        <p className={styles.loginHint}>Loading…</p>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className={`${styles.loginPage} ${manrope.className}`}>
        <form className={styles.loginCard} onSubmit={submit}>
          <p className={styles.loginEyebrow}>Ornate Quality</p>
          <h1 className={`${styles.loginTitle} ${playfair.className}`}>Enquiries</h1>
          <p className={styles.loginHint}>Password required. This page is not linked from the public site.</p>
          <label className={styles.label}>
            Password
            <input
              className={styles.input}
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          {error ? (
            <p className={styles.error} style={{ marginTop: 12 }}>
              {error}
            </p>
          ) : null}
          <button className={styles.btn} type="submit" disabled={loading} style={{ marginTop: 18, width: "100%" }}>
            {loading ? "Signing in…" : "Open enquiries"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className={`${styles.shell} ${manrope.className}`} style={{ gridTemplateColumns: "1fr" }}>
      <div className={styles.content}>
        <div className={styles.pageHead}>
          <div>
            <h1 className={playfair.className}>Website enquiries</h1>
            <p>
              {leads.length} record{leads.length === 1 ? "" : "s"} from MongoDB
              (popup, call, and contact). Newest first.
            </p>
          </div>
          <div className={styles.actions}>
            <a className={styles.btn} href="/api/enquiries/export">
              Download Excel
            </a>
            <button type="button" className={styles.btnGhost} onClick={() => void logout()}>
              Log out
            </button>
          </div>
        </div>

        {loadError ? <p className={styles.error}>{loadError}</p> : null}

        {leads.length === 0 && !loadError ? (
          <div className={styles.panel}>
            <p style={{ margin: 0, color: "#5b6578" }}>No enquiries yet.</p>
          </div>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Type</th>
                  <th>Source</th>
                  <th>Service</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>City</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead._id}>
                    <td>{formatDay(lead.createdAt)}</td>
                    <td>{formatTime(lead.createdAt)}</td>
                    <td>{lead.formType}</td>
                    <td>{lead.source || "—"}</td>
                    <td>{lead.service || "—"}</td>
                    <td>{lead.name}</td>
                    <td>{lead.email || "—"}</td>
                    <td>{lead.phone}</td>
                    <td>{lead.city || "—"}</td>
                    <td>{lead.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
