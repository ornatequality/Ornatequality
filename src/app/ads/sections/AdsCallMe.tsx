"use client";

import React, { useState } from "react";
import { parseApiResponse } from "@/lib/parseApiResponse";
import { pushGenerateLeadEvent } from "@/lib/analytics";
import styles from "@/styles/ads.module.css";

const SERVICES = [
  "BIS Certification",
  "ISI Mark Certification",
  "BIS CRS Registration",
  "WPC Approval",
  "TEC Certification",
  "LMPC Registration",
  "BEE Registration",
  "FMCS Certification",
  "Inspection",
  "Other / Not Sure",
] as const;

export default function AdsCallMe() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").replace(/\D/g, "");
    const service = String(data.get("service") || "").trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email: "callme@ornatequality.com",
          city: "Callback",
          service,
          message: `Call me request${service ? ` for ${service}` : ""}.`,
          source: "ads-call-me",
        }),
      });

      const result = await parseApiResponse(response);
      if (!response.ok || !result.success) {
        const firstError =
          result.errors && typeof result.errors === "object"
            ? Object.values(result.errors)[0]
            : result.message;
        throw new Error(
          typeof firstError === "string" ? firstError : "Could not submit. Please try again."
        );
      }

      form.reset();
      setStatus("success");
      pushGenerateLeadEvent({ page_type: "ads_landing" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section className={styles.callMe} aria-labelledby="ads-callme-heading">
      <div className={styles.callMeInner}>
        <div className={styles.callMeCopy}>
          <h2 id="ads-callme-heading">Not sure where to start?</h2>
          <p>
            Leave your number. A compliance expert calls you to map every approval for your
            product.
          </p>
        </div>

        <form className={styles.callMeForm} onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input name="name" type="text" required autoComplete="name" />
          </label>
          <label>
            Mobile
            <input
              name="phone"
              type="tel"
              inputMode="numeric"
              required
              autoComplete="tel"
              placeholder="10 digits"
              maxLength={10}
            />
          </label>
          <label>
            Service
            <select name="service" required defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              {SERVICES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending..." : "Call Me"}
          </button>
          {status === "success" ? (
            <p className={styles.callMeStatus}>Thanks. We will call you shortly.</p>
          ) : null}
          {status === "error" ? <p className={styles.callMeStatusError}>{error}</p> : null}
        </form>
      </div>
    </section>
  );
}
