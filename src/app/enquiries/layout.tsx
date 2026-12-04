import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enquiries",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function EnquiriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
