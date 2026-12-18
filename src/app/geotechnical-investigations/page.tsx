import { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import QuoteCta from "@/components/forms/QuoteCta";
import GoogleReviews from "@/components/ui/GoogleReviews";
import Reveal from "@/components/ui/Reveal";
import PhotoFrame from "@/components/ui/PhotoFrame";
import SectionNav from "@/components/ui/SectionNav";
import CloseBand from "@/components/ui/CloseBand";
import { pageMeta } from "@/lib/seo";
import QuietFaq from "@/components/sections/QuietFaq";
import FilmPlayer from "@/components/ui/FilmPlayer";
import { FILM_LENGTH, FILM_TITLE } from "@/lib/film";
import RatingFact from "@/components/ui/RatingFact";
import { linkPhrase, type PhraseLink } from "@/components/ui/linkPhrase";

// The quote pop-up's copy for this page: its own promise, never another service's turnaround.
const PAGE_QUOTE = {
  "eyebrow": "Geotechnical investigation",
  "subheading": "Send the address and the plans. Free site visit. A fixed fee in writing within one business day."
};

// Rebuilt hourly from the stored Google rating and reviews (src/lib/googleReviews.ts).
export const revalidate = 3600;

export const metadata: Metadata = pageMeta(
  "Geotechnical Investigations & Reports Sydney | SFGEO",
  "Geotechnical reports and investigations to AS 1726 for Sydney DAs, CDCs, basements and footings. Principal-led. Fixed fee in writing within one business day.",
  "/geotechnical-investigations",
);

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

// `link` turns words already in a card into a quiet link to the matching case study.
const SCOPES: { title: string; desc: string; link?: PhraseLink | PhraseLink[] }[] = [
  {
    title: "DA & CDC Reports",
    desc: "Geotechnical reports written to answer the questions your council, certifier or structural engineer will actually ask, prepared with the approval pathway in mind from the first borehole."
  },
  {
    title: "Footing & Slab Design Input",
    desc: "Investigation depths, bearing parameters and founding recommendations your structural engineer can design from directly, without a second round of questions."
  },
  {
    title: "Basements, Excavations & Retaining",
    desc: "Subsurface profiles, groundwater observations and lateral parameters for basements, cut batters and retaining structures on Sydney’s stepped and sloping blocks.",
    link: { text: "stepped and sloping blocks", href: "/projects#kenthurst" }
  },
  {
    title: "Drilling, DCP & Lab Testing",
    desc: "Borehole drilling with our 4WD-mounted rig and motorised hand augers for tight access, dynamic cone penetrometer testing, and NATA-accredited laboratory testing where the design calls for it.",
    link: [{ text: "Borehole drilling", href: "/borehole-drilling" }, { text: "4WD-mounted rig", href: "/drilling" }]
  },
];

const REGIONS: { title: string; desc: string; href?: string; link?: PhraseLink }[] = [
  { title: "Inner West", href: "/geotechnical-engineer-inner-west", desc: "Ashfield Shale country: residual clays over weathered shale, often moderately to highly reactive. Investigations here focus on clay depth and shale weathering, because the difference decides the footing system. Class M and H1 outcomes are common." },
  { title: "North Shore", href: "/geotechnical-engineer-north-shore", desc: "Hawkesbury Sandstone, with outcomes hinging on how much weathered soil sits above the rock. Shallow rock founds beautifully. Bored piers to sandstone carry most of the harbour’s basements. Deeper profiles behave like clay and need proper investigation." },
  { title: "Western Sydney", desc: "Bringelly Shale, the most reactive common profile in metropolitan Sydney. Across the Cumberland Plain, H1 and H2 outcomes are frequent, and movement estimates need boreholes deep enough to see the whole active zone." },
  { title: "South West Corridor", href: "/geotechnical-engineer-south-west-sydney", desc: "Legacy fill, alluvial soils and reactive clays. Uncontrolled fill left under the footings or slab can make a site Class P under AS 2870. Where the fill is stripped, the class is set by the natural ground beneath. The investigation’s first job is finding where the fill stops and natural ground begins." },
  { title: "Eastern Suburbs & Coast", href: "/geotechnical-engineer-eastern-suburbs", desc: "Dune sands over sandstone, steep marine slopes and tight streets. Sand profiles found well but cave in open excavations; the rock surface dips sharply block to block. Investigations here earn their keep on access and depth-to-rock.", link: { text: "steep marine slopes", href: "/projects#coogee" } },
];

const NAV = [
  { id: "scope", label: "Scope" },
  { id: "fieldwork", label: "Fieldwork" },
  { id: "sydney-ground", label: "Sydney Ground" },
  { id: "why-early", label: "Why Early" },
];

// Rendered visibly below and mirrored into the FAQPage schema: the two must stay in step.
const FAQS = [
  {
    q: "How much does a geotechnical investigation cost in Sydney?",
    a: "Every investigation is a fixed fee, confirmed in writing within one business day of receiving the address. There is no published starting figure. The fee is set against the number and depth of boreholes, rig access and the laboratory programme the design calls for, and the Principal reviews the block and plans before quoting. What moves a quote is on the geotechnical report cost guide.",
    link: { text: "geotechnical report cost guide", href: "/geotechnical-report-cost-sydney" },
  },
  {
    q: "How deep are the boreholes?",
    a: "Residential boreholes are sized to the base of the proposed excavation plus one to two metres, so a basement or deep piers call for deeper holes than a slab on grade. Target depths are set from your plans at the desktop review. The 4WD-mounted rig drills where it can reach and motorised hand augers cover the rest; the engineer checks every log.",
  },
  {
    q: "How long does a geotechnical investigation take?",
    a: "Typically 8 to 12 business days from fieldwork when NATA-accredited laboratory testing is included, with interim findings available where the programme needs them. The turnaround is confirmed in the written quote. The laboratory schedule is the main variable, and testing is added only when the site warrants it. Urgent DA, CDC and construction deadlines are taken on regularly. Send the date with the address and you will have a yes or no before any fee is agreed.",
  },
  {
    q: "What is in a geotechnical investigation report?",
    a: "The report sets out the subsurface profile, layer by layer, with groundwater observations. Each borehole is logged, engineer-checked and plotted on a plan. Penetrometer and laboratory results, where tested, sit behind the allowable bearing pressures and founding recommendations for the footing types on your plans. Lateral parameters cover basements, cut batters and retaining structures. It is written to your certifier’s requirements and signed by the engineer who led the fieldwork.",
  },
  {
    q: "Do I need a geotechnical investigation for a DA or a CDC?",
    a: "It depends on the pathway and the block. For a DA, the council can require one, in its DCP or after lodgement. For a CDC, the certifier who issues it asks. A standard house or pool on a level block typically needs only an AS 2870 site classification. Basements, boundary excavation, retaining walls, sloping or landslip-mapped land, fill or a Class P result usually trigger a full investigation.",
  },
];

export default function GeotechnicalInvestigationsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "item": { "@id": "https://sfgeo.com.au/", "name": "Home" } },
      { "@type": "ListItem", "position": 2, "item": { "@id": "https://sfgeo.com.au/geotechnical", "name": "Geotechnical" } },
      { "@type": "ListItem", "position": 3, "item": { "@id": "https://sfgeo.com.au/geotechnical-investigations", "name": "Geotechnical Investigations" } }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Geotechnical Investigation",
    "serviceType": "Geotechnical Investigation",
    "description": "Geotechnical investigations and reports for Sydney development applications, complying development, footing and basement design, and retaining structures. Borehole drilling, DCP testing and NATA lab-backed reporting, led by the Principal Engineer.",
    "url": "https://sfgeo.com.au/geotechnical-investigations",
    "provider": { "@id": "https://sfgeo.com.au/#organization" },
    "areaServed": { "@type": "City", "name": "Sydney, New South Wales, Australia" }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };

  return (
    <div className="bg-white text-slate-950 font-inter selection:bg-forest-green selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="pt-36 pb-20 px-6 lg:px-12 max-w-7xl mx-auto">
        {/* On phones the buttons sit above the paragraph, so they show without scrolling. */}
        <div className="max-w-[52rem] flex flex-col sm:block">
          <p className="hero-line -order-1 sm:order-none text-sm uppercase tracking-[0.2em] text-forest-green mb-6 font-semibold">
            Geotechnical Investigations &middot; Principal-Led &middot; Sydney
          </p>
          <h1 className="-order-1 sm:order-none text-[min(2.25rem,8.2vw)] sm:text-6xl font-montserrat font-light tracking-tight leading-[1.08] mb-8">
            <span className="hero-mask"><span className="mask-line mask-d1"><span>Geotechnical Investigations.</span></span></span>{" "}
            <span className="hero-mask"><span className="mask-line mask-d2"><span className="font-semibold h-bold">Engineered Properly.</span></span></span>
          </h1>
          <div className="hero-line hero-d2 -order-1 sm:order-none w-[96px] h-[3px] bg-forest-green mb-8" />
          <p className="hero-line hero-d2 text-lg sm:text-xl text-gray-600 font-light leading-relaxed sm:mb-10">
            Boreholes, penetrometers and NATA-backed laboratory data, turned into reports your certifier, council and structural engineer can act on, for DAs, complying development, footings, basements and retaining structures across Sydney. The engineer who stands on your ground is the engineer who signs your report.
          </p>
          <div className="hero-line hero-d3 -order-1 sm:order-none mb-8 sm:mb-0 flex flex-col sm:flex-row items-start gap-4">
            <Link
              href="tel:+61423483555"
              data-cta="geotechnical-investigations hero call"
              className="flex items-center justify-center px-8 py-2.5 bg-gradient-to-b from-[#346b43] to-forest-green text-white rounded-full shadow-[0_8px_20px_-6px_rgba(45,90,58,0.4)] hover:shadow-[0_12px_24px_-8px_rgba(45,90,58,0.6)] hover:brightness-105 transition hover:-translate-y-0.5 w-full sm:w-auto h-[46px] text-xs font-semibold tracking-wide"
            >
              Call The Principal Engineer
            </Link>
            <QuoteCta {...PAGE_QUOTE}
              source="geotechnical-investigations hero"
              label="Request A Quote"
              className="flex items-center justify-center px-8 py-2.5 bg-white text-forest-green rounded-full shadow-[inset_0_0_0_1px_rgba(45,90,58,0.25),0_4px_10px_-4px_rgba(0,0,0,0.05)] hover:bg-forest-green/5 hover:shadow-[inset_0_0_0_1px_rgba(45,90,58,0.4),0_6px_14px_-4px_rgba(0,0,0,0.1)] transition hover:-translate-y-0.5 w-full sm:w-auto h-[46px] text-xs font-semibold tracking-wide"
            />
          </div>
          <p className="hero-line hero-d3 mt-5 text-xs text-gray-500 font-light tracking-wide">Boreholes to AS 1726, quoted per site &middot; Fixed fee in writing within one business day &middot; Reports with laboratory testing typically 8 to 12 business days from fieldwork</p>
          <p className="hero-line hero-d3 mt-1.5 text-xs text-gray-500 font-light tracking-wide">Free site visit &middot; Same-day site visits across Metro Sydney</p>
          <RatingFact lineClassName="hero-line hero-d3 mt-1.5 text-xs text-gray-500 font-light tracking-wide" />
        </div>
      </section>

      <SectionNav items={NAV} />

      {/* 01 — What the investigation covers */}
      <section id="scope" className="py-20 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto border-t border-gray-100 scroll-mt-[136px]">
        <Reveal variant="group" className="mb-14">
          <p data-fx="rise" className="text-sm uppercase tracking-[0.2em] text-forest-green mb-4 font-semibold">01 &middot; Scope</p>
          <h2 data-fx="rise" style={d(80)} className="text-3xl sm:text-4xl font-montserrat font-light tracking-tight">
            What The Investigation <span className="font-semibold h-bold">Covers.</span>
          </h2>
          <div data-fx="line" style={d(200)} className="mt-5 h-px bg-forest-green w-12" />
        </Reveal>
        <Reveal variant="group">
          <div data-stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SCOPES.map((scope) => (
              <div key={scope.title} className="card-lift p-8 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <h3 className="text-lg font-montserrat font-semibold text-slate-950 mb-3">{scope.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed text-[15px]">{linkPhrase(scope.desc, scope.link)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 02 — Fieldwork imagery band */}
      <section id="fieldwork" className="py-20 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto border-t border-gray-100 scroll-mt-[136px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-center">
          <Reveal variant="group">
            <p data-fx="rise" className="text-sm uppercase tracking-[0.2em] text-forest-green mb-4 font-semibold">02 &middot; Fieldwork</p>
            <h2 data-fx="rise" style={d(80)} className="text-3xl sm:text-4xl font-montserrat font-light tracking-tight text-slate-950 mb-5">
              Led By <span className="font-semibold h-bold">The Engineer.</span>
            </h2>
            <div data-fx="line" style={d(200)} className="h-px bg-forest-green w-12 mb-7" />
            <p data-fx="rise" style={d(160)} className="text-gray-600 font-light leading-relaxed">
              No drive-by inspections. The Principal Engineer leads the drilling, reads the profile as it comes out of the ground, and cross-checks it with in-situ testing on the spot, so by the time the report is written, the ground has already been read twice.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <PhotoFrame
              src="/sfgeo-night-works-crew-at-rig-v2.jpg"
              alt="SFGEO engineers working the rig at a borehole during night works on a Sydney street"
              caption="Fieldwork"
              aspect="aspect-[3/4]"
              sizes="(max-width: 1024px) 50vw, 30vw"
              className="shadow-[0_20px_50px_-20px_rgba(5,10,7,0.35)]"
              delay={0}
            />
            <PhotoFrame
              src="/sfgeo-spt-sample-logged-on-site.jpg"
              alt="Soil sample opened beside the field board at BH01, 0.50 to 0.95 m"
              caption="Logged On Site"
              aspect="aspect-[3/4]"
              sizes="(max-width: 1024px) 50vw, 30vw"
              className="shadow-[0_20px_50px_-20px_rgba(5,10,7,0.35)]"
              wrapperClassName="lg:mt-10"
              delay={120}
            />
          </div>
        </div>
      </section>

      {/* 03 — Sydney ground by region */}
      <section id="sydney-ground" className="py-20 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto border-t border-gray-100 scroll-mt-[136px]">
        <Reveal variant="group" className="mb-14 max-w-3xl">
          <p data-fx="rise" className="text-sm uppercase tracking-[0.2em] text-forest-green mb-4 font-semibold">03 &middot; Sydney Ground</p>
          <h2 data-fx="rise" style={d(80)} className="text-3xl sm:text-4xl font-montserrat font-light tracking-tight text-slate-950 mb-5">
            The Ground Changes <span className="font-semibold h-bold">By Suburb.</span>
          </h2>
          <div data-fx="line" style={d(200)} className="h-px bg-forest-green w-12 mb-7" />
          <p data-fx="rise" style={d(160)} className="text-gray-600 font-light leading-relaxed">
            Sydney sits on a handful of very different geologies, and the investigation is scoped to the one under your block, not a city-wide average. Two doors down from a stable site, your land can behave completely differently.
          </p>
        </Reveal>
        <PhotoFrame
          src="/sfgeo-rock-core-bh2-trays.jpg"
          alt="Four runs of rock core in a tray at BH2, coring from 4.1 metres, laid out and labelled for logging"
          caption={<>Rock Core &middot; BH2 From 4.1 m</>}
          aspect="aspect-[16/9] sm:aspect-[7/2]"
          sizes="(max-width: 1024px) 100vw, 1216px"
          position="object-center"
          wrapperClassName="mb-10 lg:mb-12"
        />
        <Reveal variant="group">
          <div data-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REGIONS.map((r) => (
              <div key={r.title} className="card-lift p-8 bg-white border border-gray-100 rounded-2xl shadow-sm h-full">
                <h3 className="text-lg font-montserrat font-semibold text-slate-950 mb-3">{r.href ? <Link href={r.href} className="hover:text-forest-green transition-colors">{r.title}</Link> : r.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed text-[15px]">{linkPhrase(r.desc, r.link)}</p>
              </div>
            ))}
            <div className="card-lift p-8 bg-[#050A07] text-white rounded-2xl h-full flex flex-col justify-between relative overflow-hidden grain">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_-20%,rgba(45,90,58,0.35),transparent_60%)] pointer-events-none" />
              <p className="relative z-10 text-lg font-montserrat font-light leading-snug mb-6">
                Not sure which one you&rsquo;re on? Send the address. The desktop geology is checked before we even quote.
              </p>
              <QuoteCta {...PAGE_QUOTE}
                source="geotechnical-investigations regions"
                label="Check My Block"
                className="relative z-10 inline-flex items-center justify-center px-6 py-2.5 bg-gradient-to-b from-[#346b43] to-forest-green text-white rounded-full shadow-[0_8px_20px_-6px_rgba(45,90,58,0.4)] hover:brightness-105 transition hover:-translate-y-0.5 h-[44px] text-xs font-semibold tracking-wide w-fit"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* 04 — Found late costs most */}
      <section id="why-early" className="py-20 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto border-t border-gray-100 scroll-mt-[136px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal variant="group" className="lg:col-span-7 max-w-3xl">
            <p data-fx="rise" className="text-sm uppercase tracking-[0.2em] text-forest-green mb-4 font-semibold">04 &middot; Why Early</p>
            <h2 data-fx="rise" style={d(80)} className="text-3xl sm:text-4xl font-montserrat font-light tracking-tight text-slate-950 mb-5">
              Ground Found Late <span className="font-semibold h-bold">Costs The Most.</span>
            </h2>
            <div data-fx="line" style={d(200)} className="h-px bg-forest-green w-12 mb-7" />
            <p data-fx="rise" style={d(160)} className="text-gray-600 font-light leading-relaxed mb-6">
              Unexpected rock, fill, or reactive clay discovered after contracts are signed becomes a variation, priced by whoever has the upper hand at that moment. An investigation done properly, and done early, converts those unknowns into design parameters while every option is still open and competitively priced.
            </p>
            <p data-fx="rise" style={d(220)} className="text-gray-600 font-light leading-relaxed mb-6">
              Turnaround is scoped at first contact, and urgent DA, CC and settlement timelines can be accommodated. Call the Principal directly to arrange priority scheduling. And where standard rigs stop at the kerb, our 4WD rig and motorised hand augers keep going. See <Link href="/tight-access-drilling" className="text-forest-green underline underline-offset-4 decoration-forest-green/40 hover:decoration-forest-green font-medium">tight-access drilling</Link>.
            </p>
            <p data-fx="rise" style={d(280)} className="text-gray-600 font-light leading-relaxed">
              Investigations are quoted fixed-fee against the number and depth of boreholes, access and the laboratory programme. Most fall under our Complex Projects tier (basements, multi-storey, retaining walls, sloping or restricted-access blocks), and the fee is confirmed in writing within one business day. What moves the figure is set out in the <Link href="/geotechnical-report-cost-sydney" className="text-forest-green underline underline-offset-4 decoration-forest-green/40 hover:decoration-forest-green font-medium">geotechnical report cost guide</Link>. When the excavation is open we inspect the footings and piers before the pour and put the record in writing. See <Link href="/construction-phase-support" className="text-forest-green underline underline-offset-4 decoration-forest-green/40 hover:decoration-forest-green font-medium">construction phase support</Link>.
            </p>
          </Reveal>
          <Reveal variant="group" className="lg:col-span-5 lg:justify-self-end w-full max-w-[30rem] mx-auto lg:mx-0">
            <figure>
              <FilmPlayer poster="/sfgeo-who-is-sfgeo-film-poster-logging-the-sample-tray.jpg" />
              <figcaption data-fx="rise" style={d(240)} className="mt-5 text-[11px] uppercase tracking-[0.25em] text-gray-500 font-semibold text-center">
                {FILM_TITLE}{` · ${FILM_LENGTH}`}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto border-t border-gray-100">
        <GoogleReviews />
      </section>

      <QuietFaq intro={<>An AS 1726 geotechnical investigation provides the ground data for Sydney DAs, CDCs, footings, basements and retaining structures. Boreholes, penetrometers and NATA-accredited laboratory data become a report your certifier, council and structural engineer can act on. Fees are fixed and quoted per site. Reports with laboratory testing typically take 8 to 12 business days from fieldwork, confirmed in the written quote, with interim findings available where the programme needs them. The geotechnical engineer who stands on your ground has spent 15 years in construction, from labouring to engineering, and signs your report.</>} faqs={FAQS} />

      <CloseBand
        quote={PAGE_QUOTE}
        source="geotechnical-investigations close"
        heading={<>Start With <span className="font-semibold h-bold">The Ground.</span></>}
        sub={
          <>
            Every SFGEO engagement begins with the Principal Engineer reading your block and your plans, and standing on your ground on the day. Detailed answers to common questions are on <Link href="/faq" className="text-white underline hover:text-white/80 transition-colors">the full FAQ</Link>.
          </>
        }
      />
    </div>
  );
}
