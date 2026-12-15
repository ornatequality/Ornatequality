export const BEE_LP_JSON_LD = {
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
      "@id": "https://ornatequality.com/lp/bee-registration#webpage",
      url: "https://ornatequality.com/lp/bee-registration",
      name: "BEE Star Rating Registration for Appliances | Ornate Quality",
      isPartOf: { "@id": "https://ornatequality.com/#website" },
      about: { "@id": "https://ornatequality.com/#org" },
      inLanguage: "en-IN",
    },
    {
      "@type": "Service",
      "@id": "https://ornatequality.com/lp/bee-registration#service",
      name: "BEE Star Rating Registration",
      serviceType: "Bureau of Energy Efficiency Standards and Labelling registration",
      provider: { "@id": "https://ornatequality.com/#org" },
      areaServed: { "@type": "Country", name: "India" },
      description:
        "BEE star label registration for ACs, refrigerators, fans, LEDs and more: product testing, documents and portal filing for manufacturers and importers.",
    },
  ],
} as const;

export function beeLpJsonLdHtml(): string {
  return JSON.stringify(BEE_LP_JSON_LD, null, 2).replace(/</g, "\\u003c");
}
