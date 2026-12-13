import type { CSSProperties } from "react";
import { LandingMotion } from "@/components/LandingMotion";
import { HeaderNav } from "@/components/HeaderNav";
import { LabFooter } from "@/components/LabFooter";
import { SectionHeading } from "@/components/SectionHeading";
import { FacultySection } from "@/components/FacultySection";
import { PeopleCarousel } from "@/components/PeopleCarousel";
import { ResearchSection } from "@/components/ResearchSection";
import { PublicationsSection } from "@/components/PublicationsSection";
import { NewsSection } from "@/components/NewsSection";
import { ContactSection } from "@/components/ContactSection";
import {
  getFacultyProfile,
  getNewsItems,
  getResearchAreas,
  getPublications,
} from "@/lib/content";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://medinfolab.com";

export default async function LandingPage() {
  const [
    facultyProfile,
    publications,
    newsItems,
    researchAreas,
  ] = await Promise.all([
    getFacultyProfile(),
    getPublications(),
    getNewsItems(),
    getResearchAreas(),
  ]);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ResearchOrganization",
        "@id": `${siteUrl}/#organization`,
        name: "MInDH Lab — Medical Informatics and Digital Health Laboratory",
        alternateName: "MInDH Lab",
        url: siteUrl,
        logo: `${siteUrl}/media/mindh-medical-informatics-and-digital-health-lab-93f93b4145.png`,
        image: `${siteUrl}/media/members-of-the-medical-informatics-and-digital-health-l-00912ff33d.jpg`,
        description:
          "Wearable and camera-based AI that tracks stress, emotion and attention from heart, breath and skin signals at IIT Hyderabad.",
        parentOrganization: {
          "@type": "EducationalOrganization",
          name: "Indian Institute of Technology Hyderabad",
          url: "https://iith.ac.in",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "BM112, Biomedical & Biotech (BTBM) Building, IITH Road, Near NH-65",
          addressLocality: "Sangareddy, Kandi",
          addressRegion: "Telangana",
          postalCode: "502285",
          addressCountry: "IN",
        },
        email: "medinfolab@bme.iith.ac.in",
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#faculty`,
        name: facultyProfile.name,
        jobTitle: facultyProfile.role,
        worksFor: { "@id": `${siteUrl}/#organization` },
        affiliation: {
          "@type": "EducationalOrganization",
          name: facultyProfile.institution || "Indian Institute of Technology Hyderabad",
        },
        description: facultyProfile.about,
        image: `${siteUrl}/media/nagarajan-ganapathy-portrait.jpg`,
      },
    ],
  };

  return (
    <LandingMotion>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <svg aria-hidden="true" height="0" style={{"position": "absolute"}} width="0">
    <defs>
      <filter height="110%" id="rough" width="110%" x="-5%" y="-5%">
        <feTurbulence baseFrequency=".016" numOctaves="1" result="n" seed="7" type="fractalNoise"></feTurbulence>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"></feDisplacementMap>
      </filter>
      <linearGradient id="wg" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#F7F9FA"></stop>
        <stop offset="1" stopColor="#E1E7EC"></stop>
      </linearGradient>
      <filter id="soft">
        <feGaussianBlur stdDeviation="5"></feGaussianBlur>
      </filter>
      <pattern height="5" id="hatch" patternTransform="rotate(45)" patternUnits="userSpaceOnUse" width="5">
        <path d="M0 0v5" opacity=".3" stroke="#2B3440" strokeWidth=".8"></path>
      </pattern>
    </defs>
  </svg>
      <div className="page">
        <HeaderNav />
        <main className="wrap stage" id="intro">
      <div className="lead">
        <div className="hero-copy">
          <p className="welcome">Welcome to the</p>
          <h1>Medical Informatics and <span>Digital Health</span> Lab</h1>
          <p className="lede">We build AI that turns health data from wearables, cameras, medical images and clinical
            records into care.</p>
          <div className="hero-links"><a className="btn primary" href="#research">Explore our research</a><a className="btn ghost"
              href="#join">Join the lab</a></div>
        </div>
        <figure className="hero-photo imgph ok"><img alt="Members of the Medical Informatics and Digital Health Laboratory"
            fetchPriority="high"
            decoding="async"
            src="/media/members-of-the-medical-informatics-and-digital-health-l-00912ff33d.jpg" />
          <div className="fb">Laboratory group photograph<br />Image pending</div>
        </figure>
      </div>
      <aside aria-label="Lab updates" className="updates-strip">
        <div>
          <p className="eyebrow">Opportunities</p><a href="#join">Research and doctoral opportunities ↗</a>
        </div>
        <div>
          <p className="eyebrow">News &amp; events</p><a href="#news">Laboratory news and academic programmes ↗</a>
        </div>
      </aside>
      <div className="approach-head">
        <p className="eyebrow">Our research approach</p>
        <h2>From multimodal data to healthcare intelligence.</h2>
      </div>
      <section aria-label="How the lab works" className="cols">
        <article className="col">
          <svg
            aria-label="A smart garment and multimodal health data including an ECG, schematic axial brain MRI and structured observations"
            className="art" role="img" viewBox="24 40 448 264">
            <defs>
              <clipPath id="cs">
                <rect height="164" width="126" x="312" y="100"></rect>
              </clipPath>
              <clipPath id="ch">
                <rect height="164" width="40" x="398" y="100"></rect>
              </clipPath>
            </defs>
            <ellipse className="sh" cx="140" cy="266" rx="64" ry="8"></ellipse>
            <ellipse className="sh" cx="375" cy="292" rx="70" ry="9"></ellipse>
            <g className="static" filter="url(#rough)">
              <g transform="translate(22 3) scale(.82)">
                <path className="ink wash"
                  d="M114 84C98 89 82 93 70 98L46 138 74 154C80 148 85 143 90 140L92 246Q140 254 188 246L190 140C195 143 200 148 206 154L234 138 210 98C198 93 182 89 166 84C158 100 122 100 114 84Z">
                </path>
                <path className="ink"
                  d="M114 84Q140 77 166 84M120 87C128 98 152 98 160 87M70 98C86 112 90 126 90 140M210 98C194 112 190 126 190 140M52 133l25 16M228 133l-25 16M95 238Q140 246 185 238">
                </path>
                <path className="ink" d="M106 182q7 12 4 28M176 172q-7 14-4 30" opacity=".45"></path>
                <circle className="ink paper" cx="118" cy="150" r="9"></circle>
                <circle className="ink paper" cx="162" cy="150" r="9"></circle>
                <path className="ink" d="M118 159C118 184 128 198 130 214M162 159C162 184 152 198 150 214"></path>
                <rect className="ink paper" height="20" rx="5" width="36" x="122" y="214"></rect>
                <circle className="dot" cx="150" cy="224" r="2.6"></circle>
              </g>
              <rect className="ink wash" height="196" rx="12" width="150" x="300" y="84"></rect>
              <rect className="ink paper" height="168" rx="5" width="126" x="312" y="98"></rect>
              <path className="ink" d="M190 128c18-34 52-38 100-10" opacity="0"></path>
            </g>
            <g className="live" filter="url(#rough)">
              <circle className="dot" cx="154.84" cy="126" r="5.5"></circle>
              <circle className="ring" cx="154.84" cy="126" r="9"></circle>
            </g>
            <g className="live" id="live1"></g>
            <g transform="translate(322 165)">
              <rect width="66" height="83" rx="3" fill="#303b45" />
              <g transform="translate(0 1)">
                <path d="M33 5C17 4 6 16 5 35C3 52 12 72 26 76Q33 79 40 76C55 72 63 53 61 35C60 16 49 4 33 5Z" fill="#aab4bc" />
                <path d="M33 8C18 7 9 19 8 36C6 52 15 69 27 73Q33 76 39 73C51 69 60 52 58 36C57 19 48 7 33 8Z" fill="#414d57" />
                <path d="M31 11C25 8 18 13 15 18C10 23 10 30 11 34C7 41 11 48 13 53C14 62 22 69 29 70Q32 68 31 62L30 48Q25 43 29 36L31 29Z" fill="#c7cfd4" />
                <path d="M35 11C41 8 48 13 51 18C56 23 56 30 55 34C59 41 55 48 53 53C52 62 44 69 37 70Q34 68 35 62L36 48Q41 43 37 36L35 29Z" fill="#c7cfd4" />
                <g fill="#e2e6e9">
                  <path d="M28 19C19 17 15 27 17 35C13 44 18 57 26 61L27 48Q21 42 25 33Z" />
                  <path d="M38 19C47 17 51 27 49 35C53 44 48 57 40 61L39 48Q45 42 41 33Z" />
                </g>
                <g fill="none" stroke="#77848e" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M22 12q-3 7 4 9M15 19q8 2 4 9t-7 4M12 38q8-5 10 2t-7 10M16 56q7-6 9 2t-1 9M29 25q-8 4-4 10M44 12q3 7-4 9M51 19q-8 2-4 9t7 4M54 38q-8-5-10 2t7 10M50 56q-7-6-9 2t1 9M37 25q8 4 4 10" />
                </g>
                <path d="M27 32Q23 35 26 40L31 44L33 40L35 44L40 40Q43 35 39 32L35 36L33 34L31 36Z" fill="#4b5964" />
                <path d="M33 12V29M33 48V69" stroke="#4b5964" strokeWidth="1.2" />
                <path d="M44 47q5-3 8 2l-2 7q-5 4-8-1Z" fill="#bd1e3c" opacity=".42" />
              </g>
            </g>
            <g stroke="#687580" strokeWidth="1.5" strokeLinecap="round">
              <path d="M398 174h29M398 184h22M398 202h29M398 212h17M398 230h29M398 240h23" />
              <path d="M398 202h13" stroke="#BD1E3C" />
            </g>
            <g className="static" filter="url(#rough)">
              <path className="tl ink" d="M242 116 C256 90 276 90 292 120"></path>
              <path className="tl ink" d="M292 109 L292 120 L282.9 113.9"></path>
            </g>
            <g className="live">
              <circle className="dot" r="3.2">
                <animateMotion begin="2.8s" dur="2.6s" path="M242 116 C256 90 276 90 292 120" repeatCount="indefinite">
                </animateMotion>
                <animate attributeName="opacity" begin="2.8s" dur="2.6s" keyTimes="0;.15;.85;1" repeatCount="indefinite"
                  values="0;1;1;0"></animate>
              </circle>
              <circle className="dot" r="3.2">
                <animateMotion begin="4.1s" dur="2.6s" path="M242 116 C256 90 276 90 292 120" repeatCount="indefinite">
                </animateMotion>
                <animate attributeName="opacity" begin="4.1s" dur="2.6s" keyTimes="0;.15;.85;1" repeatCount="indefinite"
                  values="0;1;1;0"></animate>
              </circle>
            </g>
            <g className="static" filter="url(#rough)">
              <rect className="ink wash" x="89" y="225" width="98" height="34" rx="7" />
              <circle className="ink paper" cx="108" cy="242" r="10" />
              <circle className="ink paper" cx="168" cy="242" r="10" />
              <circle fill="#0755a1" cx="108" cy="242" r="4" />
              <circle className="dot" cx="168" cy="242" r="4" />
              <path className="ink" d="M138 259v10m-20 0h40" />
              <path className="tl ink" d="M195 242 C235 242 256 214 292 214 M282 208L292 214 282 220" />
            </g>
            <circle className="dot live" r="3">
              <animateMotion dur="3.4s" path="M195 242 C235 242 256 214 292 214" repeatCount="indefinite" />
            </circle>
          </svg>
          <div className="cap rv" style={{"--rd": ".9s"} as CSSProperties}><span>Multimodal sensing</span><svg viewBox="0 0 22 12">
              <path d="M1 6h19M15 1.5 20.5 6 15 10.5"></path>
            </svg><span>Health data</span></div>
          <h2 className="rv" style={{"--rd": "1s"} as CSSProperties}><i>01</i><a href="/research">Sense</a></h2>
        </article>
        <article className="col">
          <svg aria-label="Multimodal biomedical observations feeding a crimson and blue neural network inspired by the MInDH logo"
            className="art" role="img" viewBox="24 40 448 264">
            <ellipse className="sh" cx="120" cy="284" rx="76" ry="8"></ellipse>
            <ellipse className="sh" cx="370" cy="296" rx="82" ry="9"></ellipse>
            <g className="static" filter="url(#rough)">
              <rect className="ink wash" height="188" rx="4" transform="rotate(-3 108 176)" width="148" x="34" y="82">
              </rect>
              <rect className="ink paper" height="188" rx="4" transform="rotate(2 120 164)" width="148" x="46" y="70">
              </rect>
              <path className="ink" d="M64 96h70M64 112h104M64 128h58M64 232h92"></path>
              <g transform="translate(64 145) scale(.83)">
                <g transform="translate(0 0)">
                  <rect width="66" height="83" rx="3" fill="#303b45" />
                  <g transform="translate(0 1)">
                    <path d="M33 5C17 4 6 16 5 35C3 52 12 72 26 76Q33 79 40 76C55 72 63 53 61 35C60 16 49 4 33 5Z" fill="#aab4bc" />
                    <path d="M33 8C18 7 9 19 8 36C6 52 15 69 27 73Q33 76 39 73C51 69 60 52 58 36C57 19 48 7 33 8Z" fill="#414d57" />
                    <path d="M31 11C25 8 18 13 15 18C10 23 10 30 11 34C7 41 11 48 13 53C14 62 22 69 29 70Q32 68 31 62L30 48Q25 43 29 36L31 29Z" fill="#c7cfd4" />
                    <path d="M35 11C41 8 48 13 51 18C56 23 56 30 55 34C59 41 55 48 53 53C52 62 44 69 37 70Q34 68 35 62L36 48Q41 43 37 36L35 29Z" fill="#c7cfd4" />
                    <g fill="#e2e6e9">
                      <path d="M28 19C19 17 15 27 17 35C13 44 18 57 26 61L27 48Q21 42 25 33Z" />
                      <path d="M38 19C47 17 51 27 49 35C53 44 48 57 40 61L39 48Q45 42 41 33Z" />
                    </g>
                    <g fill="none" stroke="#77848e" strokeWidth="1.4" strokeLinecap="round">
                      <path d="M22 12q-3 7 4 9M15 19q8 2 4 9t-7 4M12 38q8-5 10 2t-7 10M16 56q7-6 9 2t-1 9M29 25q-8 4-4 10M44 12q3 7-4 9M51 19q-8 2-4 9t7 4M54 38q-8-5-10 2t7 10M50 56q-7-6-9 2t1 9M37 25q8 4 4 10" />
                    </g>
                    <path d="M27 32Q23 35 26 40L31 44L33 40L35 44L40 40Q43 35 39 32L35 36L33 34L31 36Z" fill="#4b5964" />
                    <path d="M33 12V29M33 48V69" stroke="#4b5964" strokeWidth="1.2" />
                    <path d="M44 47q5-3 8 2l-2 7q-5 4-8-1Z" fill="#bd1e3c" opacity=".42" />
                  </g>
                </g>
              </g>
              <path className="ink" d="M126 151h42M126 162h32M126 177h8l4-7 4 14 4-20 4 13h18M126 204h42M126 215h28" />
              <rect className="ink paper" height="232" rx="4" width="170" x="286" y="48"></rect>
              <g stroke="#687580" strokeWidth="1.6" fill="none" opacity=".7">
                <path d="M310 102L350 85" /><path d="M310 102L350 130" />
                <path d="M310 153L350 130" /><path d="M310 153L350 175" />
                <path d="M310 204L350 175" /><path d="M310 204L350 220" />
                <path d="M350 85L392 102" /><path d="M350 130L392 102" />
                <path d="M350 130L392 153" /><path d="M350 175L392 153" />
                <path d="M350 175L392 204" /><path d="M350 220L392 204" />
                <path d="M392 102L432 130" /><path d="M392 153L432 130" />
                <path d="M392 153L432 175" /><path d="M392 204L432 175" />
              </g>
              <path d="M310 102L350 130L392 153L432 130M310 153L350 130M310 204L350 175L392 153" fill="none" stroke="#BD1E3C" strokeWidth="2.3" />
              <circle cx="310" cy="102" r="8" fill="#fff" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="310" cy="153" r="8" fill="#0755a1" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="310" cy="204" r="8" fill="#fff" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="350" cy="85" r="8" fill="#fff" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="350" cy="130" r="8" fill="#BD1E3C" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="350" cy="175" r="8" fill="#0755a1" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="350" cy="220" r="8" fill="#fff" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="392" cy="102" r="8" fill="#0755a1" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="392" cy="153" r="8" fill="#BD1E3C" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="392" cy="204" r="8" fill="#fff" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="432" cy="130" r="8" fill="#BD1E3C" stroke="#BD1E3C" strokeWidth="2" />
              <circle cx="432" cy="175" r="8" fill="#fff" stroke="#BD1E3C" strokeWidth="2" />
              <path className="ink" d="M308 250h126"></path>
            </g>
            <g className="live">
              <circle r="3.2" fill="#fff" stroke="#BD1E3C" strokeWidth="1.5">
                <animateMotion path="M310 102L350 130L392 153L432 130" dur="2.8s" repeatCount="indefinite" />
              </circle>
              <circle r="3" fill="#0755a1">
                <animateMotion path="M310 204L350 175L392 153L432 130" dur="2.8s" begin=".7s" repeatCount="indefinite" />
              </circle>
            </g>
            <g className="static" filter="url(#rough)">
              <path className="tl ink" d="M206 168 C228 130 250 118 278 120"></path>
              <path className="tl ink" d="M268.7 114.2 L278 120 L267.9 124.5"></path>
            </g>
            <g className="live">
              <circle className="dot" r="3.2">
                <animateMotion begin="3s" dur="2.6s" path="M206 168 C228 130 250 118 278 120" repeatCount="indefinite">
                </animateMotion>
                <animate attributeName="opacity" begin="3s" dur="2.6s" keyTimes="0;.15;.85;1" repeatCount="indefinite"
                  values="0;1;1;0"></animate>
              </circle>
              <circle className="dot" r="3.2">
                <animateMotion begin="4.3s" dur="2.6s" path="M206 168 C228 130 250 118 278 120"
                  repeatCount="indefinite"></animateMotion>
                <animate attributeName="opacity" begin="4.3s" dur="2.6s" keyTimes="0;.15;.85;1" repeatCount="indefinite"
                  values="0;1;1;0"></animate>
              </circle>
            </g>
            <circle className="live" fill="#BD1E3C" r="3">
              <animateMotion begin="1.4s" dur="2.8s" path="M310 153L350 130L392 153L432 130" repeatCount="indefinite" />
            </circle>
          </svg>
          <div className="cap rv" style={{"--rd": ".9s"} as CSSProperties}><span>Multimodal data</span><svg viewBox="0 0 22 12">
              <path d="M1 6h19M15 1.5 20.5 6 15 10.5"></path>
            </svg><span>Explainable insights</span></div>
          <h2 className="rv" style={{"--rd": "1s"} as CSSProperties}><i>02</i><a href="/research">Interpret</a></h2>
        </article>
        <article className="col">
          <svg aria-label="A wearable device connects to an integrated health assessment display" className="art"
            role="img" viewBox="24 40 448 264">
            <ellipse className="sh" cx="116" cy="278" rx="60" ry="8"></ellipse>
            <ellipse className="sh" cx="372" cy="292" rx="76" ry="9"></ellipse>
            <g className="static" filter="url(#rough)">
              <rect className="ink wash" height="52" rx="8" width="44" x="94" y="86"></rect>
              <rect className="ink wash" height="52" rx="8" width="44" x="94" y="218"></rect>
              <rect className="ink wash" height="104" rx="24" width="88" x="72" y="124"></rect>
              <rect className="ink wash" height="14" rx="2" width="7" x="160" y="158"></rect>
              <rect className="ink paper" height="84" rx="16" width="68" x="82" y="134"></rect>
              <path className="ink" d="M92 188h12l5-14 7 32 6-24 4 6h16"></path>
              <rect className="ink wash" height="124" rx="10" width="170" x="290" y="70"></rect>
              <rect className="ink paper" height="100" rx="4" width="146" x="302" y="82"></rect>
              <g fill="none" stroke="#687580" strokeWidth="1.4" strokeLinecap="round">
                <path d="M314 103h122" opacity=".35" />
                <path d="M314 120h15l5-7 5 14 6-23 6 16h12l5-5 5 5h63" />
                <path d="M314 134h122" opacity=".35" />
                <rect x="314" y="143" width="48" height="29" rx="3" fill="#e7ebef" />
                <path d="M320 164l9-9 8 4 9-10 10 5" stroke="#0755a1" />
                <path d="M374 146h60M374 157h60M374 168h60" opacity=".25" />
                <path d="M374 146h43M374 157h30M374 168h51" stroke="#BD1E3C" strokeWidth="3" />
              </g>
              <text x="314" y="97" fontSize="8" fill="#53616f" fontFamily="Arial,sans-serif">Health assessment</text>
              <path className="ink" d="M375 194v34M335 232h80"></path>
              <rect className="ink wash" height="10" rx="3" width="90" x="330" y="228"></rect>
            </g>
            <g className="live" filter="url(#rough)">
              <circle className="dot led" cx="140" cy="152" r="3.6"></circle>
            </g>
            <g className="static" filter="url(#rough)">
              <path className="tl ink" d="M174 170 C204 138 246 98 282 112"></path>
              <path className="tl ink" d="M274.8 103.7 L282 112 L271.1 113.3"></path>
            </g>
            <g className="live">
              <circle className="dot" r="3.2">
                <animateMotion begin="3.2s" dur="2.6s" path="M174 170 C204 138 246 98 282 112" repeatCount="indefinite">
                </animateMotion>
                <animate attributeName="opacity" begin="3.2s" dur="2.6s" keyTimes="0;.15;.85;1" repeatCount="indefinite"
                  values="0;1;1;0"></animate>
              </circle>
              <circle className="dot" r="3.2">
                <animateMotion begin="4.5s" dur="2.6s" path="M174 170 C204 138 246 98 282 112" repeatCount="indefinite">
                </animateMotion>
                <animate attributeName="opacity" begin="4.5s" dur="2.6s" keyTimes="0;.15;.85;1" repeatCount="indefinite"
                  values="0;1;1;0"></animate>
              </circle>
            </g>
          </svg>
          <div className="cap rv" style={{"--rd": ".9s"} as CSSProperties}><span>Intelligence</span><svg viewBox="0 0 22 12">
              <path d="M1 6h19M15 1.5 20.5 6 15 10.5"></path>
            </svg><span>Health &amp; wellbeing</span></div>
          <h2 className="rv" style={{"--rd": "1s"} as CSSProperties}><i>03</i><a href="/research">Deliver</a></h2>
        </article>
      </section>
    </main>
        <ResearchSection initialResearch={researchAreas} />
        <section className="sec" id="collaborations">
          <div className="wrap">
      <section className="collab" aria-labelledby="collab-title">
        <div className="collab-head">
          <SectionHeading id="collab-title">Collaborations</SectionHeading>
        </div>
        <div className="collab-window" tabIndex={0} aria-label="Collaborating institutions">
          <div className="collab-track">
            <div className="collab-set">
              <div className="collab-org"><img
                  src="/media/wizcore-inc-397a9fc780.webp"
                  alt="Wizcore Inc" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/honeywell-f44bae6150.svg"
                  alt="Honeywell" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/isro-4f80ecf2a1.webp"
                  alt="ISRO" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/wadhwani-foundation-6c0b68fafd.webp"
                  alt="Wadhwani Foundation" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/aiims-bibinagar-bca1002e5a.webp"
                  alt="AIIMS Bibinagar" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/aig-bcfc127268.svg"
                  alt="AIG" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/l-v-prasad-eye-institute-d8c6841f02.webp"
                  alt="L. V. Prasad Eye Institute" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/iit-madras-b94ce3688d.webp"
                  alt="IIT Madras" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/iit-bhu-6b9cb36f62.svg"
                  alt="IIT BHU" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/nit-trichy-077707be9a.png"
                  alt="NIT Trichy" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/tu-braunschweig-43b7d12da6.svg"
                  alt="TU Braunschweig" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/rwth-aachen-university-06fb57639b.svg"
                  alt="RWTH Aachen University" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/kumamoto-university-29c731a96d.jpg"
                  alt="Kumamoto University" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/hokkaido-university-65ae1242dc.svg"
                  alt="Hokkaido University" loading="lazy" decoding="async" /></div>
            </div>
            <div className="collab-set" aria-hidden="true">
              <div className="collab-org"><img
                  src="/media/wizcore-inc-397a9fc780.webp"
                  alt="Wizcore Inc" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/honeywell-f44bae6150.svg"
                  alt="Honeywell" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/isro-4f80ecf2a1.webp"
                  alt="ISRO" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/wadhwani-foundation-6c0b68fafd.webp"
                  alt="Wadhwani Foundation" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/aiims-bibinagar-bca1002e5a.webp"
                  alt="AIIMS Bibinagar" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/aig-bcfc127268.svg"
                  alt="AIG" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/l-v-prasad-eye-institute-d8c6841f02.webp"
                  alt="L. V. Prasad Eye Institute" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/iit-madras-b94ce3688d.webp"
                  alt="IIT Madras" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/iit-bhu-6b9cb36f62.svg"
                  alt="IIT BHU" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/nit-trichy-077707be9a.png"
                  alt="NIT Trichy" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/tu-braunschweig-43b7d12da6.svg"
                  alt="TU Braunschweig" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/rwth-aachen-university-06fb57639b.svg"
                  alt="RWTH Aachen University" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/kumamoto-university-29c731a96d.jpg"
                  alt="Kumamoto University" loading="lazy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/hokkaido-university-65ae1242dc.svg"
                  alt="Hokkaido University" loading="lazy" decoding="async" /></div>
            </div>
          </div>
        </div>
      </section>
          </div>
        </section>
        <FacultySection initialFaculty={facultyProfile} />
        <div className="wrap">
          <PeopleCarousel />
        </div>
        <PublicationsSection initialPublications={publications} />
        <NewsSection initialNews={newsItems} />
        <ContactSection />
        <LabFooter />
      </div>
    </LandingMotion>
  );
}
