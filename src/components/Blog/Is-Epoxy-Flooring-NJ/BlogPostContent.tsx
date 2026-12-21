"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const faqs = [
  {
    question: "Is epoxy flooring worth it in New Jersey?",
    answer:
      "Yes. Epoxy flooring can be a worthwhile investment for New Jersey properties because it helps protect concrete against everyday wear, stains, and certain chemical exposures. Its value depends on choosing the right coating system, preparing the concrete properly, and maintaining the finished surface.",
  },
  {
    question: "How much does epoxy flooring cost in New Jersey?",
    answer:
      "Costs vary according to square footage, concrete condition, coating type, decorative finishes, and preparation requirements. Residential garage coatings, metallic finishes, and industrial-grade systems have significantly different prices. The most reliable approach is to request an itemized estimate after the concrete is assessed.",
  },
  {
    question: "How long does epoxy flooring last?",
    answer:
      "Lifespan depends on the product, installation quality, traffic, environment, and maintenance. A properly installed residential system can provide many years of service. Commercial and industrial floors experience different levels of wear, so their expected service life varies.",
  },
  {
    question: "Is epoxy flooring good for New Jersey garages?",
    answer:
      "Yes. Garage epoxy flooring protects concrete against oil stains, dirt, vehicle traffic, and road salt exposure. A suitable topcoat can provide additional protection against abrasion and hot-tire pickup.",
  },
  {
    question: "Can epoxy flooring be installed in basements?",
    answer:
      "Yes, epoxy can be installed in suitable concrete basements. Moisture evaluation is especially important because below-grade concrete can transmit moisture. Water intrusion or moisture problems should be addressed before installation.",
  },
  {
    question: "Is epoxy flooring slippery when wet?",
    answer:
      "Smooth, glossy epoxy surfaces can become slippery. Contractors can incorporate anti-slip additives or textured finishes into suitable coating systems.",
  },
  {
    question: "How long does epoxy floor installation take?",
    answer:
      "Installation time depends on floor size, condition, preparation, coating system, and environmental conditions. Residential projects may take several days, with additional time needed for repairs and curing.",
  },
  {
    question: "How do I choose an epoxy flooring contractor in NJ?",
    answer:
      "Look for clear explanations of surface preparation, moisture evaluation, coating specifications, and topcoat options. Request an itemized written estimate and compare proposed methods and materials rather than relying on the lowest initial price.",
  },
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 font-sans text-xs uppercase tracking-[0.2em] text-primary">
      {children}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 font-serif text-3xl leading-tight text-secondary-foreground md:text-4xl">
      {children}
    </h2>
  );
}

export default function BlogPostContent() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  const tocItems = [
    ["What Is Epoxy Flooring?", "what-is-epoxy"],
    ["How Does Epoxy Floor Installation Work?", "installation"],
    ["Benefits of Epoxy Flooring in NJ", "benefits"],
    ["Best Applications in New Jersey", "applications"],
    ["Epoxy Flooring Cost in New Jersey", "cost"],
    ["Common Epoxy Flooring Problems", "problems"],
    ["Why Hire Professional Epoxy Flooring Contractors?", "contractors"],
    ["How to Maintain an Epoxy Floor", "maintenance"],
    ["Frequently Asked Questions", "faq"],
    ["Why Choose TopCoat Artistry LLC?", "why-choose"],
    ["Conclusion", "conclusion"],
  ];

  return (
    <article className="min-h-screen bg-charcoal text-secondary-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-4">
        <section className="border-b border-charcoal-lighter pb-12 pt-10">
          <p className="font-sans text-base leading-relaxed text-secondary-foreground/90 md:text-lg">
            Epoxy flooring is worth considering for New Jersey homeowners and business owners looking for a durable, attractive, and low-maintenance concrete flooring solution. It protects properly prepared concrete against everyday wear, stains, and moisture exposure while offering customizable finishes. Whether you are upgrading a garage, basement, workshop, or commercial property,{" "}
            <Link href="/services/epoxy-flooring-wayne-new-jersey" className="font-medium text-primary hover:underline">
              epoxy flooring NJ
            </Link>{" "}
            solutions can provide long-term practical and aesthetic value.
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <div className="relative h-72 w-full md:h-[450px]">
              <Image
                src="/Images/epoxy-flooring2.webp"
                alt="Professional epoxy flooring installation in New Jersey"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 80vw"
              />
            </div>
          </div>
        </section>

        <section className="py-10">
          <div className="rounded-2xl border border-[#282c33] bg-[#0d0f12] p-6 md:p-8">
            <h2 className="mb-6 font-serif text-2xl font-bold text-white/90 md:text-3xl">
              Table of Contents
            </h2>
            <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {tocItems.map(([title, id], index) => (
                <li key={id}>
                  <a href={`#${id}`} className="group text-white/70 transition-colors hover:text-primary">
                    <span className="mr-2 font-mono text-primary/90">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <span className="group-hover:underline">{title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="what-is-epoxy" className="scroll-mt-24 border-b border-charcoal-lighter py-12">
          <Label>Overview</Label>
          <SectionHeading>What Is Epoxy Flooring?</SectionHeading>
          <div className="max-w-4xl space-y-5 font-sans text-base leading-relaxed text-secondary-foreground/80 md:text-lg">
            <p>Epoxy flooring is a protective surface system created by combining epoxy resin with a hardener. The chemical reaction forms a hard, durable coating that bonds to properly prepared concrete.</p>
            <p>Unlike ordinary floor paint, professional epoxy systems are designed for stronger adhesion, improved surface protection, and greater resistance to everyday wear.</p>
            <p>Depending on the application, epoxy floors can feature solid colors, decorative flakes, metallic effects, or textured finishes.</p>
          </div>
        </section>

        <section id="installation" className="scroll-mt-24 border-b border-charcoal-lighter py-12">
          <Label>Process</Label>
          <SectionHeading>How Does Epoxy Floor Installation Work?</SectionHeading>
          <p className="mb-6 max-w-4xl font-sans text-base leading-relaxed text-secondary-foreground/80 md:text-lg">
            A successful epoxy floor installation depends heavily on preparation and proper application. The typical process includes:
          </p>
          <ol className="max-w-4xl space-y-3 font-sans text-base leading-relaxed text-secondary-foreground/80">
            {[
              ["Surface preparation", "Existing coatings, dirt, grease, and contaminants are removed, and the concrete is mechanically ground for bonding."],
              ["Concrete repairs", "Cracks, chips, and damaged areas are repaired where necessary."],
              ["Moisture evaluation", "The slab is assessed for moisture conditions that could affect adhesion."],
              ["Primer application", "A compatible primer may be applied to improve bonding."],
              ["Epoxy application", "The selected epoxy system is installed according to manufacturer specifications."],
              ["Decorative finishing", "Color flakes, metallic effects, or other design elements are incorporated when specified."],
              ["Protective topcoat", "A compatible topcoat may improve abrasion, chemical, and UV resistance."],
            ].map(([title, description]) => (
              <li key={title} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span><strong className="text-white">{title}:</strong> {description}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="benefits" className="scroll-mt-24 border-b border-charcoal-lighter py-12">
          <Label>Advantages</Label>
          <SectionHeading>Benefits of Epoxy Flooring in NJ</SectionHeading>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ["Durability and wear resistance", "Epoxy creates a hard surface that withstands foot traffic, vehicles, and equipment when the correct system is selected."],
              ["Stain and chemical resistance", "Many systems resist oil, grease, and common household or industrial chemicals."],
              ["Easy cleaning", "The seamless surface collects less dirt and debris than many traditional flooring materials."],
              ["Custom finishes", "Choose solid colors, decorative flakes, metallic finishes, and other design options."],
              ["Concrete protection", "Epoxy helps protect prepared concrete from surface wear, staining, and certain chemical exposures."],
              ["Long-term value", "Professional installation requires an upfront investment, but a suitable system can provide years of service."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="mb-2 font-serif text-xl text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-secondary-foreground/70 md:text-base">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="applications" className="scroll-mt-24 border-b border-charcoal-lighter py-12">
          <Label>Applications</Label>
          <SectionHeading>Best Applications for Epoxy Flooring in New Jersey</SectionHeading>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 font-serif text-2xl text-white">Residential Epoxy Flooring</h3>
              <p className="mb-4 text-secondary-foreground/80">Homeowners commonly choose epoxy for garages, basements, workshops, utility rooms, and storage areas.</p>
              <h3 className="mb-3 font-serif text-2xl text-white">Garage Epoxy Flooring</h3>
              <p className="text-secondary-foreground/80">Garage floors encounter vehicle tires, oil, road salt, dirt, and moisture. Choose a system with resistance to hot-tire pickup and seasonal moisture.</p>
            </div>
            <div>
              <h3 className="mb-3 font-serif text-2xl text-white">Commercial Epoxy Flooring</h3>
              <p className="mb-4 text-secondary-foreground/80">Epoxy is used in retail stores, offices, automotive facilities, warehouses, workshops, and certain food-service environments.</p>
              <p className="text-secondary-foreground/80">Commercial systems should match traffic, cleaning requirements, chemical exposure, and safety needs. Some demanding environments require polyurethane or urethane cement instead of standard epoxy.</p>
            </div>
          </div>
        </section>

        <section id="cost" className="scroll-mt-24 border-b border-charcoal-lighter py-12">
          <Label>Budget</Label>
          <SectionHeading>Epoxy Flooring Cost in New Jersey</SectionHeading>
          <p className="mb-5 max-w-4xl font-sans text-base leading-relaxed text-secondary-foreground/80 md:text-lg">
            Cost depends on floor size, concrete condition, coating system, decorative finish, and preparation requirements. There is no single price for every project.
          </p>
          <ul className="max-w-4xl space-y-3 text-secondary-foreground/80">
            {[
              ["Square footage", "Larger projects generally require more material and labor."],
              ["Concrete condition", "Cracks, damage, and existing coatings may require additional preparation."],
              ["Coating selection", "Solid, flake, metallic, and industrial systems have different requirements."],
              ["Moisture treatment", "Moisture problems may require testing or mitigation products."],
              ["Installation complexity", "Edges, stairs, repairs, and difficult access can affect estimates."],
            ].map(([title, description]) => (
              <li key={title}><strong className="text-white">{title}:</strong> {description}</li>
            ))}
          </ul>
          <p className="mt-6 max-w-4xl text-secondary-foreground/80">
            Compare itemized estimates carefully. A lower price may omit preparation, coating thickness, or a protective topcoat.
          </p>
        </section>

        <section id="problems" className="scroll-mt-24 border-b border-charcoal-lighter py-12">
          <Label>Performance</Label>
          <SectionHeading>Common Epoxy Flooring Problems</SectionHeading>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["Peeling", "Often related to inadequate preparation, contamination, or moisture problems."],
              ["Bubbling", "Can occur when moisture or trapped air interferes with the coating."],
              ["Discoloration", "Some epoxy formulations change color with prolonged UV exposure."],
              ["Slippery surfaces", "Smooth finishes may become slippery when wet; anti-slip additives or texture can help."],
              ["Premature wear", "An unsuitable system or insufficient coating thickness may not handle the space."],
            ].map(([title, description]) => (
              <div key={title} className="border-l-2 border-primary/60 pl-4">
                <h3 className="font-serif text-xl text-white">{title}</h3>
                <p className="mt-1 text-secondary-foreground/70">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contractors" className="scroll-mt-24 border-b border-charcoal-lighter py-12">
          <Label>Hiring</Label>
          <SectionHeading>Why Hire Professional Epoxy Flooring Contractors NJ?</SectionHeading>
          <p className="mb-5 max-w-4xl text-secondary-foreground/80 md:text-lg">
            Professional installation is especially important when concrete has damage, moisture concerns, or demanding performance requirements.
          </p>
          <ul className="grid gap-3 max-w-4xl md:grid-cols-2 text-secondary-foreground/80">
            {["Concrete grinding and preparation", "Moisture testing and mitigation", "Recommended coating thickness", "Product and topcoat specifications", "Slip-resistance considerations", "Curing time and maintenance", "Written estimates and project scope"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="maintenance" className="scroll-mt-24 border-b border-charcoal-lighter py-12">
          <Label>Care</Label>
          <SectionHeading>How to Maintain an Epoxy Floor</SectionHeading>
          <ul className="max-w-4xl space-y-3 text-secondary-foreground/80">
            {["Sweep or dust-mop regularly.", "Clean spills promptly.", "Use a mild, manufacturer-approved cleaning solution.", "Avoid abrasive cleaning tools.", "Place protective pads beneath heavy equipment.", "Follow all maintenance procedures for the installed coating system."].map((item) => (
              <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />{item}</li>
            ))}
          </ul>
        </section>

        <section id="faq" className="scroll-mt-24 border-b border-charcoal-lighter py-16">
          <Label>FAQ</Label>
          <SectionHeading>Frequently Asked Questions About Epoxy Flooring in NJ</SectionHeading>
          <div className="mt-8">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="border-b border-charcoal-lighter">
                <button
                  type="button"
                  onClick={() => setOpenFAQIndex(openFAQIndex === index ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={openFAQIndex === index}
                >
                  <span className="font-serif text-base leading-relaxed text-secondary-foreground/90 md:text-lg">{faq.question}</span>
                  <span className={`shrink-0 text-xl text-primary ${openFAQIndex === index ? "rotate-45" : ""}`}>+</span>
                </button>
                {openFAQIndex === index && (
                  <div className="pb-6 text-sm leading-relaxed text-secondary-foreground/70 md:text-base">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="why-choose" className="scroll-mt-24 border-b border-charcoal-lighter py-12">
          <Label>TopCoat Artistry LLC</Label>
          <SectionHeading>Why Choose TopCoat Artistry LLC for Epoxy Flooring in NJ?</SectionHeading>
          <div className="max-w-4xl space-y-5 text-secondary-foreground/80 md:text-lg">
            <p>Choosing the right flooring contractor makes a difference in the appearance and performance of the finished floor. TopCoat Artistry LLC provides epoxy flooring and decorative concrete solutions for residential and commercial properties throughout New Jersey.</p>
            <p>From garage floor coatings to commercial flooring systems and custom decorative finishes, the team helps match each solution to the property&apos;s requirements and intended use.</p>
            <Link href="/services/epoxy-flooring-wayne-new-jersey" className="inline-block font-medium text-primary hover:underline">
              Explore epoxy flooring services in Wayne, New Jersey
            </Link>
          </div>
        </section>

        <section id="conclusion" className="scroll-mt-24 py-12">
          <Label>Conclusion</Label>
          <SectionHeading>Is Epoxy Flooring Worth It in New Jersey?</SectionHeading>
          <div className="max-w-4xl space-y-5 text-secondary-foreground/80 md:text-lg">
            <p>Epoxy flooring is a practical investment for many New Jersey properties, offering concrete protection, attractive finishes, and relatively easy maintenance. From residential garages and basements to commercial facilities, the right coating system can improve both functionality and appearance.</p>
            <p>Long-term performance depends on proper surface preparation, moisture evaluation, product selection, and professional installation.</p>
            <p>
              <Link href="/services/epoxy-flooring-wayne-new-jersey" className="font-medium text-primary hover:underline">
                Contact TopCoat Artistry LLC
              </Link>{" "}
              to discuss your concrete floor and compare suitable epoxy flooring options.
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
