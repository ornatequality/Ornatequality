export const BIS_LP_JSON_LD = {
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
      "@id": "https://ornatequality.com/lp/bis-certification#webpage",
      url: "https://ornatequality.com/lp/bis-certification",
      name: "BIS Certification: ISI Mark, CRS & FMCS | Ornate Quality",
      isPartOf: { "@id": "https://ornatequality.com/#website" },
      about: { "@id": "https://ornatequality.com/#org" },
      inLanguage: "en-IN",
    },
    {
      "@type": "Service",
      "@id": "https://ornatequality.com/lp/bis-certification#service",
      name: "BIS Certification",
      serviceType: "BIS ISI Mark, CRS and FMCS certification",
      provider: { "@id": "https://ornatequality.com/#org" },
      areaServed: { "@type": "Country", name: "India" },
      description:
        "BIS CRS registration, ISI Mark licence and FMCS certification support from Noida: IS standard check, lab testing, documents and filing till grant.",
    },
  ],
} as const;

export function bisLpJsonLdHtml(): string {
  return JSON.stringify(BIS_LP_JSON_LD, null, 2).replace(/</g, "\\u003c");
}
