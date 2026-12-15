import type { Metadata } from "next";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import BackToTop from "@/components/Layout/BackToTop";
import BlogBreadcrumbs from "@/components/Blog/BlogBreadcrumbs";
import BlogPostHero from "@/components/Blog/Is-Epoxy-Flooring-NJ/BlogPostHero";
import BlogPostContent from "@/components/Blog/Is-Epoxy-Flooring-NJ/BlogPostContent";

export const metadata: Metadata = {
  title: "Epoxy Flooring NJ: Benefits, Costs & Best Applications | TopCoat Artistry LLC",
  description:
    "Discover epoxy flooring NJ benefits, installation costs, durability, and the best garage, residential, and commercial flooring solutions in New Jersey.",
  keywords: [
    "epoxy flooring NJ",
    "epoxy flooring New Jersey",
    "benefits of epoxy flooring in NJ",
    "epoxy flooring cost New Jersey",
    "residential epoxy flooring NJ",
    "commercial epoxy flooring NJ",
    "garage epoxy flooring NJ",
    "epoxy floor installation",
    "professional epoxy flooring contractors NJ",
    "Wayne NJ epoxy flooring",
  ],
  authors: [{ name: "TopCoat Artistry LLC" }],
  alternates: {
    canonical:
      "https://www.topcoat-llc.com/blog/is-epoxy-flooring-worth-it-new-jersey/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "article",
    title:
      "Is Epoxy Flooring Worth It in New Jersey? Benefits, Costs & Applications",
    description:
      "Explore epoxy flooring NJ benefits, costs, durability, and the best applications for residential garages, basements, and commercial properties.",
    url:
      "https://www.topcoat-llc.com/blog/is-epoxy-flooring-worth-it-new-jersey/",
    siteName: "TopCoat Artistry LLC",
    images: [
      {
        url: "https://www.topcoat-llc.com/Images/epoxy-flooring2.webp",
        alt: "Professional decorative epoxy flooring installation in New Jersey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Epoxy Flooring NJ: Benefits, Costs & Best Applications",
    description:
      "Is epoxy flooring worth it in New Jersey? Explore costs, benefits, installation, and residential and commercial applications.",
    images: ["https://www.topcoat-llc.com/Images/epoxy-flooring2.webp"],
  },
};

const epoxyFlooringJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "TopCoat Artistry LLC",
  url: "https://www.topcoat-llc.com/",
  description:
    "TopCoat Artistry LLC provides epoxy flooring and decorative concrete flooring solutions for residential and commercial properties in New Jersey.",
  areaServed: {
    "@type": "State",
    name: "New Jersey",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Epoxy Flooring Services",
    itemListElement: [
      { "@type": "OfferCatalog", name: "Residential Epoxy Flooring" },
      { "@type": "OfferCatalog", name: "Garage Epoxy Flooring" },
      { "@type": "OfferCatalog", name: "Commercial Epoxy Flooring" },
      { "@type": "OfferCatalog", name: "Decorative Concrete Flooring" },
    ],
  },
};

export default function EpoxyFlooringWorthItNJPage() {
  return (
    <div className="bg-[#17191E]">
      <Navbar />
      <BlogBreadcrumbs
        title="Is Epoxy Flooring Worth It in New Jersey? Benefits, Costs, and Best Applications"
      />
      <main>
        <BlogPostHero />
        <BlogPostContent />
      </main>
      <Footer />
      <BackToTop />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(epoxyFlooringJsonLd) }}
      />
    </div>
  );
}
