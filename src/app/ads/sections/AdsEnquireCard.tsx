import React from "react";
import BisLpForm from "@/components/lp/bis/BisLpForm";
import type { AnalyticsPageType } from "@/lib/analytics";
import lpStyles from "@/styles/lpBis.module.css";
import adsStyles from "@/styles/ads.module.css";

type AdsEnquireCardProps = {
  lead: string;
  source: string;
  serviceLabel: string;
  serviceOptions: readonly string[];
  defaultService?: string;
  successText: string;
  analyticsPageType: AnalyticsPageType;
};

export default function AdsEnquireCard({
  lead,
  source,
  serviceLabel,
  serviceOptions,
  defaultService = "Not sure",
  successText,
  analyticsPageType,
}: AdsEnquireCardProps) {
  return (
    <div className={`${lpStyles.formCard} ${adsStyles.heroEnquireCard}`}>
      <h2 className={lpStyles.formTitle}>Enquire now</h2>
      <p className={lpStyles.formLead}>{lead}</p>
      <BisLpForm
        scheme={defaultService}
        source={source}
        serviceLabel={serviceLabel}
        serviceOptions={serviceOptions}
        successText={successText}
        analyticsPageType={analyticsPageType}
      />
    </div>
  );
}
