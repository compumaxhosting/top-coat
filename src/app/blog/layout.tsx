import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.topcoat-llc.com"),

  title: "Blog | TopCoat Artistry LLC",

  description:
    "Expert tips, industry trends, and project showcases from TopCoat Artistry LLC. Learn about epoxy flooring, decorative concrete, and more.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://www.topcoat-llc.com/blog#collection",
    url: "https://www.topcoat-llc.com/blog",
    name: "TopCoat Artistry LLC Blog",
    description:
      "Expert flooring, concrete, restoration, and contractor guidance from TopCoat Artistry LLC.",
    isPartOf: {
      "@type": "WebSite",
      "@id": "https://www.topcoat-llc.com/#website",
      url: "https://www.topcoat-llc.com/",
      name: "TopCoat Artistry LLC",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {children}
    </>
  );
}
