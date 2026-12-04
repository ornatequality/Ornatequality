export const COMPLIANCE_SERVICES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://ornatequality.com/#org",
      name: "Ornate Quality Services",
      legalName: "Ornate Quality Services Pvt. Ltd.",
      url: "https://ornatequality.com/",
      foundingDate: "2013",
      telephone: "+91-9266877738",
      email: "marketing@ornatequality.com",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-8800013897",
        contactType: "customer service",
        areaServed: "IN",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Office No. 1726, Astralis Tower, Sector 94",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201301",
        addressCountry: "IN",
      },
      areaServed: { "@type": "Country", name: "India" },
      sameAs: [
        "https://www.linkedin.com/company/ornatequality/",
        "https://www.facebook.com/Ornatequalityservice",
        "https://www.instagram.com/ornatequalityservice/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://ornatequality.com/#website",
      url: "https://ornatequality.com/",
      name: "Ornate Quality Services",
      publisher: { "@id": "https://ornatequality.com/#org" },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://ornatequality.com/lp/compliance-services#webpage",
      url: "https://ornatequality.com/lp/compliance-services",
      name: "BIS, EPR & WPC Certification Services India | Ornate Quality",
      isPartOf: { "@id": "https://ornatequality.com/#website" },
      about: { "@id": "https://ornatequality.com/#org" },
      inLanguage: "en-IN",
    },
    {
      "@type": "Service",
      "@id": "https://ornatequality.com/lp/compliance-services#service",
      name: "Product certification, registration and inspection services",
      serviceType: "Compliance consulting",
      provider: { "@id": "https://ornatequality.com/#org" },
      areaServed: { "@type": "Country", name: "India" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Compliance services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "BIS ISI Mark Certification" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "BIS CRS Registration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "BIS FMCS Certification" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "EPR Registration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "WPC ETA Approval" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "BEE Star Label Registration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "LMPC Registration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "ISO Certification" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "CE Certification" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "PPI, DPI and FRI Inspection" } },
        ],
      },
    },
  ],
} as const;

export function complianceServicesJsonLdHtml(): string {
  return JSON.stringify(COMPLIANCE_SERVICES_JSON_LD, null, 2).replace(/</g, "\\u003c");
}
