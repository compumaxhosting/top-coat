import type { Metadata } from "next";

export const metadata: Metadata = {
	metadataBase: new URL("https://www.topcoat-llc.com"),
	title: "Contact TopCoat | Free Epoxy Flooring Estimate",
	description:
		"Request a free epoxy flooring, terrazzo, stamped concrete, or garage coating estimate in Wayne and North Jersey.",
	alternates: {
		canonical: "/contact",
	},
	robots: {
		index: true,
		follow: true,
	},
};

export default function ContactLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <>{children}</>;
}