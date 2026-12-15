export const EPR_LP_JSON_LD = {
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
      address: {
        "@type": "PostalAddress",
        streetAddress: "Office No. 1726, Astralis Tower, Sector 94",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201301",
        addressCountry: "IN",
      },
      areaServed: { "@type": "Country", name: "India" },
    },
    {
      "@type": "WebPage",
      "@id": "https://ornatequality.com/lp/epr-registration#webpage",
      url: "https://ornatequality.com/lp/epr-registration",
      name: "EPR Registration: Plastic, E-Waste & Battery | Ornate",
      isPartOf: { "@id": "https://ornatequality.com/#website" },
      about: { "@id": "https://ornatequality.com/#org" },
      inLanguage: "en-IN",
    },
    {
      "@type": "Service",
      "@id": "https://ornatequality.com/lp/epr-registration#service",
      name: "EPR Registration",
      serviceType: "Extended Producer Responsibility registration",
      provider: { "@id": "https://ornatequality.com/#org" },
      areaServed: { "@type": "Country", name: "India" },
      description:
        "CPCB EPR registration for plastic packaging, e-waste and battery producers, importers and brand owners: documents, portal filing and annual returns.",
    },
  ],
} as const;

export function eprLpJsonLdHtml(): string {
  return JSON.stringify(EPR_LP_JSON_LD, null, 2).replace(/</g, "\\u003c");
}
