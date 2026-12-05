import type { CSSProperties } from "react";
import { LandingMotion } from "@/components/LandingMotion";
import { HeaderNav } from "@/components/HeaderNav";
import { FacultySection } from "@/components/FacultySection";
import { PublicationsSection, type PublicationItem } from "@/components/PublicationsSection";
import { PeopleCarousel } from "@/components/PeopleCarousel";
import { TeamDirectory, type TeamMember } from "@/components/TeamDirectory";
import { NewsCardFigure } from "@/components/NewsCardImage";
import publicationsData from "@/data/publications.json";
import teamData from "@/data/team.json";
import facultyData from "@/data/faculty.json";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://medinfolab.com";

export default function LandingPage() {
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
          streetAddress: "Department of Biomedical Engineering, IIT Hyderabad",
          addressLocality: "Kandi, Sangareddy",
          addressRegion: "Telangana",
          postalCode: "502285",
          addressCountry: "IN",
        },
        email: "gnagarajan@bme.iith.ac.in",
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#faculty`,
        name: facultyData.name,
        jobTitle: facultyData.role,
        worksFor: { "@id": `${siteUrl}/#organization` },
        affiliation: {
          "@type": "EducationalOrganization",
          name: "Indian Institute of Technology Hyderabad",
        },
        description: facultyData.about,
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
        <h2>From physiological signals to healthcare intelligence.</h2>
      </div>
      <section aria-label="How the lab works" className="cols">
        <article className="col">
          <svg
            aria-label="A smart shirt with chest electrodes sends signals to a tablet showing live ECG, respiration and skin conductance traces"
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
              <rect className="ink wash" height="196" rx="12" width="150" x="300" y="84"></rect>
              <rect className="ink paper" height="168" rx="5" width="126" x="312" y="98"></rect>
              <path className="ink" d="M190 128c18-34 52-38 100-10" opacity="0"></path>
            </g>
            <g className="live" filter="url(#rough)">
              <circle className="dot" cx="162" cy="150" r="5.5"></circle>
              <circle className="ring" cx="162" cy="150" r="9"></circle>
            </g>
            <g className="live" id="live1"></g>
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
          </svg>
          <div className="cap rv" style={{"--rd": ".9s"} as CSSProperties}><span>Body</span><svg viewBox="0 0 22 12">
              <path d="M1 6h19M15 1.5 20.5 6 15 10.5"></path>
            </svg><span>Signal</span></div>
          <h2 className="rv" style={{"--rd": "1s"} as CSSProperties}><i>01</i><a href="#research">Sense</a></h2>
        </article>
        <article className="col">
          <svg aria-label="A paper trace with a heartbeat feeding a decision network where a highlighted path pulses"
            className="art" role="img" viewBox="24 40 448 264">
            <ellipse className="sh" cx="120" cy="284" rx="76" ry="8"></ellipse>
            <ellipse className="sh" cx="370" cy="296" rx="82" ry="9"></ellipse>
            <g className="static" filter="url(#rough)">
              <rect className="ink wash" height="188" rx="4" transform="rotate(-3 108 176)" width="148" x="34" y="82">
              </rect>
              <rect className="ink paper" height="188" rx="4" transform="rotate(2 120 164)" width="148" x="46" y="70">
              </rect>
              <path className="ink"
                d="M64 96h70M64 112h104M64 128h58M62 200h18l6-12 6 28 6-40 6 24h14l5-8 5 8h18M64 232h92"></path>
              <rect className="ink paper" height="232" rx="4" width="170" x="286" y="48"></rect>
              <path className="ink"
                d="M371 92 331 150M371 92 411 150M331 150 311 208M331 150 351 208M411 150 391 208M411 150 431 208">
              </path>
              <circle className="ink wash" cx="331" cy="150" r="10"></circle>
              <circle className="ink wash" cx="411" cy="150" r="10"></circle>
              <rect className="ink wash" height="18" rx="3" width="26" x="298" y="208"></rect>
              <rect className="ink wash" height="18" rx="3" width="26" x="338" y="208"></rect>
              <rect className="ink wash" height="18" rx="3" width="26" x="378" y="208"></rect>
              <rect className="ink wash" height="18" rx="3" width="26" x="418" y="208"></rect>
              <path className="ink" d="M308 250h126"></path>
              <path className="tl" d="M92 176l6-40 6 28" opacity="0"></path>
            </g>
            <g className="live" filter="url(#rough)">
              <path className="lane" d="M371 92 331 150 311 208"></path>
              <path className="run" d="M371 92 331 150 311 208" pathLength={1}></path>
              <circle className="dot" cx="371" cy="92" r="11"></circle>
              <circle className="ring" cx="371" cy="92" r="11"></circle>
              <rect className="dot" height="18" opacity=".9" rx="3" width="26" x="298" y="208"></rect>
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
          </svg>
          <div className="cap rv" style={{"--rd": ".9s"} as CSSProperties}><span>Signal</span><svg viewBox="0 0 22 12">
              <path d="M1 6h19M15 1.5 20.5 6 15 10.5"></path>
            </svg><span>Insight</span></div>
          <h2 className="rv" style={{"--rd": "1s"} as CSSProperties}><i>02</i><a href="#research">Interpret</a></h2>
        </article>
        <article className="col">
          <svg aria-label="A smartwatch sends readings to a monitor whose health gauge needle moves" className="art"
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
              <path className="ink" d="M328 160a47 47 0 0 1 94 0M333 134l5 4M375 110v7M417 134l-5 4"></path>
              <path className="ink" d="M375 194v34M335 232h80"></path>
              <rect className="ink wash" height="10" rx="3" width="90" x="330" y="228"></rect>
            </g>
            <g className="live" filter="url(#rough)">
              <circle className="dot led" cx="140" cy="152" r="3.6"></circle>
              <g className="needle">
                <path className="tl" d="M375 160V122"></path>
              </g>
              <circle className="dot" cx="375" cy="160" r="5"></circle>
            </g>
            <g className="live">
              <rect className="bar" height="5" rx="2.5" width="34" x="316" y="170"></rect>
              <rect className="bar" height="0" width="0" x="316" y="170"></rect>
              <rect className="bar" height="5" rx="2.5" style={{"animationDelay": "-1.1s"}} width="34" x="400" y="170"></rect>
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
          <div className="cap rv" style={{"--rd": ".9s"} as CSSProperties}><span>Edge device</span><svg viewBox="0 0 22 12">
              <path d="M1 6h19M15 1.5 20.5 6 15 10.5"></path>
            </svg><span>Clinic</span></div>
          <h2 className="rv" style={{"--rd": "1s"} as CSSProperties}><i>03</i><a href="#research">Deliver</a></h2>
        </article>
      </section>
      <section className="collab" aria-labelledby="collab-title">
        <div className="collab-head">
          <h2 id="collab-title">Collaborations</h2>
        </div>
        <div className="collab-window" tabIndex={0} aria-label="Collaborating institutions">
          <div className="collab-track">
            <div className="collab-set">
              <div className="collab-org"><img
                  src="/media/wizcore-inc-397a9fc780.webp"
                  alt="Wizcore Inc" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/honeywell-f44bae6150.svg"
                  alt="Honeywell" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/isro-4f80ecf2a1.webp"
                  alt="ISRO" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/wadhwani-foundation-6c0b68fafd.webp"
                  alt="Wadhwani Foundation" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/aiims-bibinagar-bca1002e5a.webp"
                  alt="AIIMS Bibinagar" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/aig-bcfc127268.svg"
                  alt="AIG" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/l-v-prasad-eye-institute-d8c6841f02.webp"
                  alt="L. V. Prasad Eye Institute" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/iit-madras-b94ce3688d.webp"
                  alt="IIT Madras" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/iit-bhu-6b9cb36f62.svg"
                  alt="IIT BHU" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/nit-trichy-077707be9a.png"
                  alt="NIT Trichy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/tu-braunschweig-43b7d12da6.svg"
                  alt="TU Braunschweig" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/rwth-aachen-university-06fb57639b.svg"
                  alt="RWTH Aachen University" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/kumamoto-university-29c731a96d.jpg"
                  alt="Kumamoto University" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/hokkaido-university-65ae1242dc.svg"
                  alt="Hokkaido University" decoding="async" /></div>
            </div>
            <div className="collab-set" aria-hidden="true">
              <div className="collab-org"><img
                  src="/media/wizcore-inc-397a9fc780.webp"
                  alt="Wizcore Inc" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/honeywell-f44bae6150.svg"
                  alt="Honeywell" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/isro-4f80ecf2a1.webp"
                  alt="ISRO" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/wadhwani-foundation-6c0b68fafd.webp"
                  alt="Wadhwani Foundation" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/aiims-bibinagar-bca1002e5a.webp"
                  alt="AIIMS Bibinagar" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/aig-bcfc127268.svg"
                  alt="AIG" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/l-v-prasad-eye-institute-d8c6841f02.webp"
                  alt="L. V. Prasad Eye Institute" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/iit-madras-b94ce3688d.webp"
                  alt="IIT Madras" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/iit-bhu-6b9cb36f62.svg"
                  alt="IIT BHU" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/nit-trichy-077707be9a.png"
                  alt="NIT Trichy" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/tu-braunschweig-43b7d12da6.svg"
                  alt="TU Braunschweig" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/rwth-aachen-university-06fb57639b.svg"
                  alt="RWTH Aachen University" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/kumamoto-university-29c731a96d.jpg"
                  alt="Kumamoto University" decoding="async" /></div>
              <div className="collab-org"><img
                  src="/media/hokkaido-university-65ae1242dc.svg"
                  alt="Hokkaido University" decoding="async" /></div>
            </div>
          </div>
        </div>
      </section>
    </main>
        <FacultySection />
        <section className="sec" id="research">
      <div className="wrap">
        <h2 className="big2 faculty-editorial-heading research-title">Research Areas</h2>
        <div className="rgrid"><a className="rc" href="#research" style={{"--c": "0"} as CSSProperties}>
            <div className="rc-fig"><svg className="art" viewBox="0 0 480 300" role="img"
                aria-label="Physiological waveform with temporal attribution and ranked model feature contributions"><text
                  x="35" y="37" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">Physiological signal</text>
                <rect x="34" y="48" width="245" height="115" rx="5" fill="#fff" stroke="#9DAAB5" strokeWidth="1.2" />
                <path d="M44 76H269" fill="none" stroke="#D9E0E5" strokeWidth="1" strokeLinecap="round"
                  strokeLinejoin="round" />
                <path d="M44 104H269" fill="none" stroke="#D9E0E5" strokeWidth="1" strokeLinecap="round"
                  strokeLinejoin="round" />
                <path d="M44 132H269" fill="none" stroke="#D9E0E5" strokeWidth="1" strokeLinecap="round"
                  strokeLinejoin="round" />
                <rect x="132" y="58" width="46" height="95" rx="3" fill="#F6E2E7" stroke="none" strokeWidth="1.2" />
                <path
                  d="M44 113h24l7 -8 8 8h14l7 -13 6 40 7 -65 8 38h22l7 -8 8 8h14l7 -13 6 40 7 -65 8 38h22l7 -8 8 8h16"
                  fill="none" stroke="#263746" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path className="enh-scan" d="M45 57v96" stroke="#BD1E3C" strokeWidth="1.6" style={{"--travel": "220px"} as CSSProperties} /><text
                  x="35" y="190" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">Temporal attribution</text>
                <rect x="36" y="259" width="12" height="7" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <rect x="53" y="254" width="12" height="12" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <rect x="70" y="257" width="12" height="9" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <rect x="87" y="250" width="12" height="16" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <rect x="104" y="241" width="12" height="25" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <rect x="121" y="217" width="12" height="49" rx="2" fill="#BD1E3C" stroke="none" strokeWidth="1.2" />
                <rect x="138" y="201" width="12" height="65" rx="2" fill="#BD1E3C" stroke="none" strokeWidth="1.2" />
                <rect x="155" y="223" width="12" height="43" rx="2" fill="#BD1E3C" stroke="none" strokeWidth="1.2" />
                <rect x="172" y="246" width="12" height="20" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <rect x="189" y="253" width="12" height="13" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <rect x="206" y="258" width="12" height="8" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <rect x="223" y="251" width="12" height="15" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <rect x="240" y="257" width="12" height="9" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <rect x="257" y="261" width="12" height="5" rx="2" fill="#B9C5CD" stroke="none" strokeWidth="1.2" />
                <path d="M291 108h22m-7 -6 7 6 -7 6" fill="none" stroke="#BD1E3C" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" /><text x="327" y="37" fill="#263746" fontSize="10"
                  fontFamily="system-ui,sans-serif" fontWeight="500">Feature contribution</text><text x="327" y="65"
                  fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif" fontWeight="500">Heart rate</text>
                <rect x="327" y="74" width="112" height="10" rx="2" fill="#E3E8EC" stroke="none" strokeWidth="1.2" />
                <rect x="327" y="74" width="104" height="10" rx="2" fill="#BD1E3C" stroke="none" strokeWidth="1.2" />
                <text x="327" y="114" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">HR variability</text>
                <rect x="327" y="123" width="112" height="10" rx="2" fill="#E3E8EC" stroke="none" strokeWidth="1.2" />
                <rect x="327" y="123" width="77" height="10" rx="2" fill="#82929F" stroke="none" strokeWidth="1.2" />
                <text x="327" y="163" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">Wave morphology</text>
                <rect x="327" y="172" width="112" height="10" rx="2" fill="#E3E8EC" stroke="none" strokeWidth="1.2" />
                <rect x="327" y="172" width="48" height="10" rx="2" fill="#82929F" stroke="none" strokeWidth="1.2" />
                <text x="327" y="212" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">Baseline</text>
                <rect x="327" y="221" width="112" height="10" rx="2" fill="#E3E8EC" stroke="none" strokeWidth="1.2" />
                <rect x="327" y="221" width="25" height="10" rx="2" fill="#82929F" stroke="none" strokeWidth="1.2" />
              </svg></div>
            <h3>Explainable AI for healthcare</h3>
            <p>Machine learning and pattern recognition for digital health, designed so its decisions can be explained.
            </p>
          </a><a className="rc" href="#research" style={{"--c": "1"} as CSSProperties}>
            <div className="rc-fig"><svg className="art" viewBox="0 0 480 300" role="img"
                aria-label="ECG, skin conductance and respiration mapped into a valence-arousal space"><text x="32"
                  y="37" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif" fontWeight="500">Multimodal
                  physiology</text><text x="32" y="65" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">ECG</text>
                <rect x="32" y="74" width="205" height="45" rx="5" fill="#fff" stroke="#9DAAB5" strokeWidth="1.2" />
                <path
                  d="M42.0 96.0 L43.9 99.1 L45.7 101.9 L47.5 104.1 L49.4 105.5 L51.2 106.0 L53.1 105.5 L55.0 104.1 L56.8 101.9 L58.6 99.1 L60.5 96.0 L62.4 92.9 L64.2 90.1 L66.0 87.9 L67.9 86.5 L69.8 86.0 L71.6 86.5 L73.5 87.9 L75.3 90.1 L77.2 92.9 L79.0 96.0 L80.8 99.1 L82.7 101.9 L84.5 104.1 L86.4 105.5 L88.2 106.0 L90.1 105.5 L92.0 104.1 L93.8 101.9 L95.7 99.1 L97.5 96.0 L99.3 92.9 L101.2 90.1 L103.0 87.9 L104.9 86.5 L106.8 86.0 L108.6 86.5 L110.5 87.9 L112.3 90.1 L114.2 92.9 L116.0 96.0 L117.8 99.1 L119.7 101.9 L121.5 104.1 L123.4 105.5 L125.2 106.0 L127.1 105.5 L128.9 104.1 L130.8 101.9 L132.7 99.1 L134.5 96.0 L136.3 92.9 L138.2 90.1 L140.1 87.9 L141.9 86.5 L143.8 86.0 L145.6 86.5 L147.4 87.9 L149.3 90.1 L151.2 92.9 L153.0 96.0 L154.8 99.1 L156.7 101.9 L158.6 104.1 L160.4 105.5 L162.2 106.0 L164.1 105.5 L165.9 104.1 L167.8 101.9 L169.7 99.1 L171.5 96.0 L173.3 92.9 L175.2 90.1 L177.1 87.9 L178.9 86.5 L180.8 86.0 L182.6 86.5 L184.4 87.9 L186.3 90.1 L188.2 92.9 L190.0 96.0 L191.8 99.1 L193.7 101.9 L195.6 104.1 L197.4 105.5 L199.2 106.0 L201.1 105.5 L202.9 104.1 L204.8 101.9 L206.7 99.1 L208.5 96.0 L210.3 92.9 L212.2 90.1 L214.1 87.9 L215.9 86.5 L217.8 86.0 L219.6 86.5 L221.4 87.9 L223.3 90.1 L225.2 92.9 L227.0 96.0"
                  fill="none" stroke="#263746" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <path className="enh-scan" d="M42 77v39" stroke="#BD1E3C" strokeWidth="1.6" style={{"--travel": "185px"} as CSSProperties} /><text
                  x="32" y="137" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">EDA</text>
                <rect x="32" y="146" width="205" height="45" rx="5" fill="#fff" stroke="#9DAAB5" strokeWidth="1.2" />
                <path
                  d="M42.0 168.0 L43.9 168.7 L45.7 169.3 L47.5 169.9 L49.4 170.6 L51.2 171.2 L53.1 171.8 L55.0 172.3 L56.8 172.9 L58.6 173.4 L60.5 173.8 L62.4 174.3 L64.2 174.6 L66.0 175.0 L67.9 175.3 L69.8 175.5 L71.6 175.7 L73.5 175.9 L75.3 176.0 L77.2 176.0 L79.0 176.0 L80.8 175.9 L82.7 175.8 L84.5 175.6 L86.4 175.4 L88.2 175.1 L90.1 174.8 L92.0 174.4 L93.8 174.0 L95.7 173.6 L97.5 173.1 L99.3 172.6 L101.2 172.0 L103.0 171.5 L104.9 170.9 L106.8 170.2 L108.6 169.6 L110.5 169.0 L112.3 168.3 L114.2 167.6 L116.0 167.0 L117.8 166.4 L119.7 165.7 L121.5 165.1 L123.4 164.5 L125.2 163.9 L127.1 163.4 L128.9 162.9 L130.8 162.4 L132.7 161.9 L134.5 161.5 L136.3 161.2 L138.2 160.8 L140.1 160.6 L141.9 160.4 L143.8 160.2 L145.6 160.1 L147.4 160.0 L149.3 160.0 L151.2 160.0 L153.0 160.1 L154.8 160.3 L156.7 160.5 L158.6 160.7 L160.4 161.0 L162.2 161.4 L164.1 161.8 L165.9 162.2 L167.8 162.7 L169.7 163.2 L171.5 163.7 L173.3 164.3 L175.2 164.9 L177.1 165.5 L178.9 166.1 L180.8 166.7 L182.6 167.4 L184.4 168.1 L186.3 168.7 L188.2 169.4 L190.0 170.0 L191.8 170.6 L193.7 171.2 L195.6 171.8 L197.4 172.4 L199.2 172.9 L201.1 173.4 L202.9 173.9 L204.8 174.3 L206.7 174.7 L208.5 175.0 L210.3 175.3 L212.2 175.5 L214.1 175.7 L215.9 175.9 L217.8 176.0 L219.6 176.0 L221.4 176.0 L223.3 175.9 L225.2 175.8 L227.0 175.6"
                  fill="none" stroke="#BD1E3C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <path className="enh-scan" d="M42 149v39" stroke="#BD1E3C" strokeWidth="1.6" style={{"--travel": "185px"} as CSSProperties} /><text
                  x="32" y="209" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">Respiration</text>
                <rect x="32" y="218" width="205" height="45" rx="5" fill="#fff" stroke="#9DAAB5" strokeWidth="1.2" />
                <path
                  d="M42.0 240.0 L43.9 241.5 L45.7 243.0 L47.5 244.4 L49.4 245.8 L51.2 247.1 L53.1 248.2 L55.0 249.2 L56.8 250.1 L58.6 250.9 L60.5 251.4 L62.4 251.8 L64.2 252.0 L66.0 252.0 L67.9 251.8 L69.8 251.4 L71.6 250.9 L73.5 250.1 L75.3 249.2 L77.2 248.2 L79.0 247.1 L80.8 245.8 L82.7 244.4 L84.5 243.0 L86.4 241.5 L88.2 240.0 L90.1 238.5 L92.0 237.0 L93.8 235.6 L95.7 234.2 L97.5 232.9 L99.3 231.8 L101.2 230.8 L103.0 229.9 L104.9 229.1 L106.8 228.6 L108.6 228.2 L110.5 228.0 L112.3 228.0 L114.2 228.2 L116.0 228.6 L117.8 229.1 L119.7 229.9 L121.5 230.8 L123.4 231.8 L125.2 232.9 L127.1 234.2 L128.9 235.6 L130.8 237.0 L132.7 238.5 L134.5 240.0 L136.3 241.5 L138.2 243.0 L140.1 244.4 L141.9 245.8 L143.8 247.1 L145.6 248.2 L147.4 249.2 L149.3 250.1 L151.2 250.9 L153.0 251.4 L154.8 251.8 L156.7 252.0 L158.6 252.0 L160.4 251.8 L162.2 251.4 L164.1 250.9 L165.9 250.1 L167.8 249.2 L169.7 248.2 L171.5 247.1 L173.3 245.8 L175.2 244.4 L177.1 243.0 L178.9 241.5 L180.8 240.0 L182.6 238.5 L184.4 237.0 L186.3 235.6 L188.2 234.2 L190.0 232.9 L191.8 231.8 L193.7 230.8 L195.6 229.9 L197.4 229.1 L199.2 228.6 L201.1 228.2 L202.9 228.0 L204.8 228.0 L206.7 228.2 L208.5 228.6 L210.3 229.1 L212.2 229.9 L214.1 230.8 L215.9 231.8 L217.8 232.9 L219.6 234.2 L221.4 235.6 L223.3 237.0 L225.2 238.5 L227.0 240.0"
                  fill="none" stroke="#263746" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <path className="enh-scan" d="M42 221v39" stroke="#BD1E3C" strokeWidth="1.6" style={{"--travel": "185px"} as CSSProperties} />
                <path d="M249 151h29m-7 -6 7 6 -7 6" fill="none" stroke="#BD1E3C" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" /><text x="293" y="37" fill="#263746" fontSize="10"
                  fontFamily="system-ui,sans-serif" fontWeight="500">Affective state</text>
                <rect x="290" y="49" width="155" height="205" rx="5" fill="#fff" stroke="#9DAAB5" strokeWidth="1.2" />
                <path d="M307 151H430M368 65V235" fill="none" stroke="#9DAAB5" strokeWidth="1.2" strokeLinecap="round"
                  strokeLinejoin="round" /><text x="373" y="78" fill="#263746" fontSize="10"
                  fontFamily="system-ui,sans-serif" fontWeight="500">Arousal</text><text x="390" y="166"
                  fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif" fontWeight="500">Valence</text>
                <circle cx="335" cy="179" r="3" fill="#A9B7C1" stroke="none" />
                <circle cx="345" cy="169" r="3" fill="#A9B7C1" stroke="none" />
                <circle cx="355" cy="155" r="3" fill="#A9B7C1" stroke="none" />
                <circle cx="369" cy="143" r="3" fill="#A9B7C1" stroke="none" />
                <circle cx="380" cy="127" r="3" fill="#A9B7C1" stroke="none" />
                <circle cx="396" cy="111" r="3" fill="#A9B7C1" stroke="none" />
                <path d="M335 179L345 169 355 155 369 143 380 127 396 111" fill="none" stroke="#BD1E3C"
                  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="396" cy="111" r="5" fill="#BD1E3C" stroke="none" />
                <circle className="enh-pulse" cx="396" cy="111" r="9" fill="none" stroke="#BD1E3C" strokeWidth="1.5" />
              </svg></div>
            <h3>Affective computing</h3>
            <p>Stress, emotion, mental health and wellbeing estimated from physiological signals and behaviour.</p>
          </a><a className="rc" href="#research" style={{"--c": "2"} as CSSProperties}>
            <div className="rc-fig"><svg className="art" viewBox="0 0 480 300" role="img"
                aria-label="Ambient sensing of human movement across a room, with activity trajectories and a temporal activity raster">
                <defs>
                  <marker id="ba-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0 0L6 3L0 6" fill="#BD1E3C" />
                  </marker>
                </defs>
                <g fill="none" stroke="#9DAAB5" strokeWidth="1.2" strokeLinejoin="round">
                  <path d="M32 142L194 61L333 130L171 211Z" fill="#F0F3F5" />
                  <path d="M32 142V76L194 0V61M194 0L333 69V130" opacity=".55" transform="translate(0 18)" />
                  <path d="M72 122L211 191M112 102L251 171M153 82L292 151M67 159L229 78M102 177L264 95M136 194L298 112"
                    opacity=".45" />
                  <path d="M49 112L93 90L130 108L86 130Z" fill="#DDE4E8" />
                  <path d="M49 112V130L86 148L130 126V108M86 130V148" />
                  <path d="M225 82L273 106L249 118L201 94Z" fill="#DDE4E8" />
                  <path d="M201 94V115L249 139L273 127V106M249 118V139" />
                </g>
                <g stroke="#BD1E3C" fill="none">
                  <path d="M64 151C89 170 110 177 135 162S170 119 199 137S224 170 278 143" strokeWidth="2.5"
                    strokeDasharray="5 5" markerEnd="url(#ba-arrow)">
                    <animate attributeName="stroke-dashoffset" from="20" to="0" dur="2s" repeatCount="indefinite" />
                  </path>
                  <ellipse cx="174" cy="145" rx="26" ry="13" opacity=".25" />
                  <ellipse cx="174" cy="145" rx="18" ry="9" opacity=".55" />
                </g>
                <g stroke="#263746" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <circle cx="174" cy="89" r="9" fill="#F7F9FA" strokeWidth="1.8" />
                  <path d="M174 100L172 125L160 144M172 125L186 143M174 106L157 119M174 106L191 115" />
                </g>
                <g fill="#BD1E3C">
                  <circle cx="174" cy="106" r="3" />
                  <circle cx="172" cy="125" r="3" />
                  <circle cx="157" cy="119" r="2.5" />
                  <circle cx="191" cy="115" r="2.5" />
                </g>
                <g transform="translate(306 39)">
                  <path d="M0 0h20v12H0zM20 3l9-4v14l-9-4" fill="#F7F9FA" stroke="#263746" strokeWidth="1.6"
                    strokeLinejoin="round" />
                  <path d="M7 15L-103 95L-29 114Z" fill="#BD1E3C" opacity=".055" />
                  <path d="M7 15L-103 95M7 15L-29 114" stroke="#BD1E3C" strokeWidth="1" strokeDasharray="4 4"
                    opacity=".6" />
                </g>
                <g transform="translate(32 230)">
                  <path d="M0 0H416M0 21H416M0 42H416" stroke="#D9E0E5" fill="none" />
                  <g fill="#82929F">
                    <rect x="5" y="5" width="48" height="8" rx="2" />
                    <rect x="128" y="5" width="70" height="8" rx="2" />
                    <rect x="289" y="5" width="75" height="8" rx="2" />
                    <rect x="56" y="26" width="69" height="8" rx="2" />
                    <rect x="201" y="26" width="85" height="8" rx="2" />
                    <rect x="367" y="26" width="44" height="8" rx="2" />
                  </g>
                  <g fill="#BD1E3C">
                    <rect x="93" y="5" width="23" height="8" rx="2" />
                    <rect x="242" y="5" width="30" height="8" rx="2" />
                    <rect x="150" y="26" width="34" height="8" rx="2" />
                  </g>
                  <path d="M0 -4V45" stroke="#BD1E3C" strokeWidth="1.5" opacity=".8">
                    <animateTransform attributeName="transform" type="translate" from="0 0" to="416 0" dur="9s"
                      repeatCount="indefinite" />
                  </path>
                </g>
              </svg></div>
            <h3>Behaviour analytics</h3>
            <p>Attention and daily behaviour understood from cameras and ambient sensors, including in vehicles.</p>
          </a><a className="rc" href="#research" style={{"--c": "0"} as CSSProperties}>
            <div className="rc-fig"><svg className="art" viewBox="0 0 480 300" role="img"
                aria-label="Body-worn biomedical sensors and smart textile electrodes transmitting physiological signals">
                
                <g stroke="#263746" strokeWidth="1.7" strokeLinejoin="round" fill="none">
                  <path
                    d="M106 35 Q124 25 142 35 L158 48 198 61 225 112 190 130 176 102 176 252 72 252 72 102 58 130 23 112 50 61 90 48Z"
                    fill="#eef2f4" />
                  <path d="M90 48Q124 85 158 48M72 102L65 72M176 102L183 72M78 242H170" stroke="#a4b0ba" />
                  <path d="M83 105Q124 92 165 105L165 145Q124 132 83 145Z" fill="#dce4e9" stroke="#9daab5" />
                  <path d="M91 125H157M124 125V178H153" stroke="#BD1E3C" strokeDasharray="4 4" />
                  <rect x="144" y="166" width="25" height="24" rx="5" fill="white" />
                  <circle cx="156" cy="178" r="4" fill="#BD1E3C" stroke="none" />
                  <circle cx="95" cy="125" r="8" fill="white" />
                  <circle cx="153" cy="125" r="8" fill="white" />
                  <circle cx="95" cy="125" r="3" fill="#BD1E3C" stroke="none" />
                  <circle cx="153" cy="125" r="3" fill="#BD1E3C" stroke="none" />
                  <path d="M188 171Q208 150 231 150" stroke="#BD1E3C" strokeDasharray="4 5" />
                  <rect x="244" y="46" width="204" height="210" rx="9" fill="white" stroke="#a4b0ba" />
                  <path d="M260 116H432M260 183H432" stroke="#d9e0e5" />
                  <path
                    d="M260 91H278L283 85 289 96 296 65 302 105 309 91H335L341 85 347 96 354 65 360 105 367 91H392L398 85 404 96 411 65 417 105 424 91H432"
                    stroke="#BD1E3C" />
                  <path d="M260 156Q272 135 284 156T308 156T332 156T356 156T380 156T404 156T428 156" stroke="#263746" />
                  <path
                    d="M260 222L272 215 285 228 299 210 313 220 327 204 341 225 355 218 369 230 383 210 397 222 411 207 432 220"
                    stroke="#263746" />
                </g>
                <g fontFamily="system-ui,sans-serif" fontSize="11" fill="#4A5B6B"><text x="124" y="275"
                    textAnchor="middle">Smart textile electrodes</text><text x="260" y="64">Cardiac
                    activity</text><text x="260" y="132">Respiration</text><text x="260" y="199">Motion</text></g>
                <g className="new-motion">
                  <circle r="3" fill="#BD1E3C">
                    <animateMotion dur="2s" repeatCount="indefinite" path="M188 171Q208 150 231 150" />
                  </circle>
                  <circle cx="156" cy="178" r="7" fill="none" stroke="#BD1E3C">
                    <animate attributeName="r" values="7;17" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values=".8;0" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <path d="M265 70V240" stroke="#BD1E3C" opacity=".35">
                    <animateTransform attributeName="transform" type="translate" from="0 0" to="163 0" dur="5s"
                      repeatCount="indefinite" />
                  </path>
                </g>
              </svg></div>
            <h3>Wearables and sensors</h3>
            <p>Biomedical devices, smart garments and sensors that capture signals in everyday settings.</p>
          </a><a className="rc" href="#research" style={{"--c": "1"} as CSSProperties}>
            <div className="rc-fig"><svg className="art" viewBox="0 0 480 300" role="img"
                aria-label="Biomedical waveform feature extraction and axial brain MRI segmentation">
                
                <g fontFamily="system-ui,sans-serif" fontSize="10" fill="#4A5B6B" fontWeight="500"><text x="28"
                    y="30">Physiological signal</text><text x="276" y="30">Medical image</text></g>
                <path d="M240 24V270" stroke="#D9E0E5" strokeDasharray="3 5" />
                <g fill="none" stroke="#D9E0E5" strokeWidth=".8">
                  <path
                    d="M28 52H212M28 76H212M28 100H212M28 124H212M28 148H212M28 52V148M74 52V148M120 52V148M166 52V148M212 52V148" />
                </g>
                <path
                  d="M28 112L39 112Q45 99 51 112L59 112 64 119 70 65 76 130 82 112 91 112Q104 89 115 112L127 112Q133 99 139 112L147 112 152 119 158 65 164 130 170 112 179 112Q192 89 203 112H212"
                  fill="none" stroke="#263746" strokeWidth="1.8" strokeLinejoin="round" />
                <g fill="#BD1E3C">
                  <circle cx="70" cy="65" r="3" />
                  <circle cx="158" cy="65" r="3" />
                </g>
                <path d="M70 59V45H158V59" fill="none" stroke="#BD1E3C" strokeWidth="1.2" /><text x="114" y="41"
                  textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#BD1E3C">R–R interval</text>
                <path className="sa-scan" d="M35 52V148" stroke="#BD1E3C" strokeWidth="1.5" />
                <path d="M120 160V177m-4 -5 4 5 4 -5" fill="none" stroke="#82929F" strokeWidth="1.3" />
                <g fill="none" stroke="#D9E0E5">
                  <path d="M28 192V247H212" />
                  <path d="M28 220H212" strokeDasharray="3 4" />
                </g>
                <path
                  d="M30 235C44 235 47 205 58 205S75 236 89 230 108 195 120 201 139 237 152 229 173 208 183 212 199 235 212 224"
                  fill="none" stroke="#BD1E3C" strokeWidth="2" /><text x="120" y="267" textAnchor="middle"
                  fontFamily="system-ui" fontSize="10" fill="#4A5B6B">Extracted temporal features</text>
                <g transform="translate(266 44)">
                  <path d="M84 2C43 -1 9 27 5 72C0 117 28 157 75 164C121 173 164 142 168 96C173 48 143 5 101 2Z"
                    fill="#E4E9ED" stroke="#82929F" strokeWidth="1.5" />
                  <path
                    d="M85 13C47 5 19 35 17 76C13 113 39 146 76 151C82 152 85 145 85 136V13M91 13C129 5 157 35 159 76C163 113 137 146 100 151C94 152 91 145 91 136Z"
                    fill="#B5C0C9" stroke="#82929F" />
                  <g fill="none" stroke="#F7F9FA" strokeWidth="3" strokeLinecap="round">
                    <path
                      d="M66 25Q36 30 39 54T28 87M76 41Q52 48 60 72T42 112M73 88Q50 105 64 133M110 25Q140 30 137 54T148 87M100 41Q124 48 116 72T134 112M103 88Q126 105 112 133" />
                  </g>
                  <path d="M85 58Q69 46 66 65L77 84 85 78 91 78 99 84 110 65Q107 46 91 58Z" fill="#647585" />
                  <path d="M115 91Q128 83 140 96Q148 112 133 123Q116 130 107 115Q101 102 115 91Z" fill="#BD1E3C"
                    fillOpacity=".16" stroke="#BD1E3C" strokeWidth="2" className="sa-contour" />
                  <path d="M139 108H175" stroke="#BD1E3C" strokeWidth="1.2" />
                  <circle cx="139" cy="108" r="2.5" fill="#BD1E3C" />
                </g>
                <g fontFamily="system-ui" fontSize="10" fill="#4A5B6B">
                  <rect x="286" y="232" width="10" height="10" rx="2" fill="#BD1E3C" fillOpacity=".2"
                    stroke="#BD1E3C" /><text x="303" y="241">Segmented region</text><text x="354" y="267"
                    textAnchor="middle">Spatial feature extraction</text>
                </g>
              </svg></div>
            <h3>Signal and image analysis</h3>
            <p>Methods for biomedical signals such as ECG and PPG, and for medical and infrared images.</p>
          </a><a className="rc" href="#research" style={{"--c": "2"} as CSSProperties}>
            <div className="rc-fig"><svg className="art" viewBox="0 0 480 300" role="img"
                aria-label="Connected patient room with ambient sensors, bedside monitoring and secure medical gateway">
                
                <g stroke="#263746" strokeWidth="1.6" strokeLinejoin="round" fill="none">
                  <path d="M25 198L165 270 312 195 172 123Z" fill="#edf1f3" stroke="#a4b0ba" />
                  <path d="M25 198V86L172 16V123M172 16L312 86V195" fill="#f7f9fa" stroke="#a4b0ba" />
                  <path d="M45 90L95 66V113L45 137Z" fill="#e0e7eb" stroke="#a4b0ba" />
                  <path d="M70 78V125M45 113L95 89" stroke="#a4b0ba" />
                  <path d="M75 180L146 144 231 187 160 224Z" fill="#dbe3e8" />
                  <path d="M75 180V194L160 238 231 201V187M160 224V238M85 199V214M220 207V221" />
                  <path d="M80 174L145 141 226 182 160 216Z" fill="white" />
                  <path d="M87 173L112 160 138 173 113 186Z" fill="#e0e7eb" />
                  <ellipse cx="118" cy="173" rx="10" ry="7" fill="#cbd5dc" />
                  <path d="M126 178L150 177 199 201 177 212 132 190Z" fill="#dbe3e8" />
                  <path d="M241 149V210M230 210H252" />
                  <rect x="223" y="111" width="38" height="32" rx="4" fill="white" />
                  <path d="M228 128H235L239 119 244 136 249 128H256" stroke="#BD1E3C" />
                  <rect x="151" y="40" width="30" height="13" rx="4" fill="white" />
                  <circle cx="166" cy="46" r="3" fill="#BD1E3C" stroke="none" />
                  <path d="M155 54L110 145 208 145 177 54Z" fill="#BD1E3C" fillOpacity=".045" stroke="#BD1E3C"
                    strokeOpacity=".35" strokeDasharray="4 5" />
                  <rect x="49" y="148" width="14" height="20" rx="3" fill="white" />
                  <circle cx="56" cy="154" r="2" fill="#BD1E3C" stroke="none" />
                  <path d="M181 46Q282 38 344 108M261 126L344 126M63 157Q175 279 344 144" stroke="#BD1E3C"
                    strokeDasharray="4 5" opacity=".65" />
                  <rect x="344" y="96" width="105" height="65" rx="8" fill="white" />
                  <path d="M358 112H435M358 124H435M358 136H435" stroke="#a4b0ba" />
                  <circle cx="428" cy="112" r="3" fill="#BD1E3C" stroke="none" />
                  <path d="M396 161V192" stroke="#BD1E3C" />
                  <path d="M396 192L416 200V217Q416 232 396 241Q376 232 376 217V200Z" fill="#f0f3f5" />
                  <path d="M387 216L393 222 405 209" stroke="#BD1E3C" strokeWidth="2.5" />
                </g>
                <g fontFamily="system-ui,sans-serif" fontSize="11" fill="#4A5B6B"><text x="166" y="289"
                    textAnchor="middle">Ambient patient monitoring</text><text x="396" y="86"
                    textAnchor="middle">Medical gateway</text><text x="396" y="258" textAnchor="middle">Secure
                    data</text></g>
                <g className="new-motion" fill="#BD1E3C">
                  <circle r="3">
                    <animateMotion path="M181 46Q282 38 344 108" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <circle r="3">
                    <animateMotion path="M261 126L344 126" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle r="3">
                    <animateMotion path="M63 157Q175 279 344 144" dur="4s" repeatCount="indefinite" />
                  </circle>
                  <circle r="3">
                    <animateMotion path="M396 161V192" dur="1.6s" repeatCount="indefinite" />
                  </circle>
                </g>
              </svg></div>
            <h3>IoMT and smart spaces</h3>
            <p>Connected devices and smart environments, with privacy, ethics, regulation and medical standards in view.
            </p>
          </a></div>
      </div>
    </section>
        <PublicationsSection publications={publicationsData as PublicationItem[]} />
        <section className="sec obs" id="news">
      <div className="wrap">
        <h2 className="big2 rv">News</h2>
        <div className="ngrid"><a className="nc rv" href="#news" style={{"--rd": "0s"} as CSSProperties}>
            <NewsCardFigure src="news-1.jpg" alt="News image" className="imgph nimg" loading="lazy"><svg aria-hidden="true" fill="none" height="44" stroke="currentColor"
                  strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 44 44" width="44">
                  <rect height="26" rx="4" width="32" x="6" y="9"></rect>
                  <circle cx="16" cy="19" r="3"></circle>
                  <path d="M8 33l9-9 7 7 5-5 7 7"></path>
                </svg></NewsCardFigure><span className="d">March 2025</span>
            <h3>UGC short-term programme on Medical Informatics and Digital Health</h3>
            <p>The lab hosted a short-term programme at IIT Hyderabad on medical informatics and digital health.</p>
          </a><a className="nc rv" href="#news" style={{"--rd": "0.08s"} as CSSProperties}>
            <NewsCardFigure src="news-2.jpg" alt="News image" className="imgph nimg" loading="lazy"><svg aria-hidden="true" fill="none" height="44" stroke="currentColor"
                  strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 44 44" width="44">
                  <rect height="26" rx="4" width="32" x="6" y="9"></rect>
                  <circle cx="16" cy="19" r="3"></circle>
                  <path d="M8 33l9-9 7 7 5-5 7 7"></path>
                </svg></NewsCardFigure><span className="d">2024 and 2025</span>
            <h3>Driver-monitoring papers in IEEE Sensors Letters</h3>
            <p>New work on stress assessment with smart-shirt electrodes and on detecting inattention with multiple
              wearables.</p>
          </a><a className="nc rv" href="#news" style={{"--rd": "0.16s"} as CSSProperties}>
            <NewsCardFigure src="news-3.jpg" alt="News image" className="imgph nimg" loading="lazy"><svg aria-hidden="true" fill="none" height="44" stroke="currentColor"
                  strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 44 44" width="44">
                  <rect height="26" rx="4" width="32" x="6" y="9"></rect>
                  <circle cx="16" cy="19" r="3"></circle>
                  <path d="M8 33l9-9 7 7 5-5 7 7"></path>
                </svg></NewsCardFigure><span className="d">Ongoing</span>
            <h3>Open positions for students and researchers</h3>
            <p>We are looking for motivated people interested in AI for health. Tell us what you want to build.</p>
          </a></div>
      </div>
    </section>
        <section className="sec obs" id="people">
          <div className="wrap">
            <h2 className="big2 rv">People</h2>
            <PeopleCarousel />
            <TeamDirectory team={teamData as TeamMember[]} />
          </div>
        </section>
        <section className="join obs" id="join">
      <div className="wrap">
        <h2 className="rv">Join the lab.</h2>
        <p className="rv" style={{"--rd": ".08s"} as CSSProperties}>We welcome PhD students, postdocs and project staff interested in AI for health.
          Tell us what you want to build.</p>
        <a className="btn-w rv" href="#contact" style={{"--rd": ".16s"} as CSSProperties}>Get in touch</a>
      </div>
    </section>
        <footer className="foot" id="contact">
      <div className="wrap">
        <div className="fgrid">
          <div className="fbrand">
            <div className="flogos"><img alt="Indian Institute of Technology Hyderabad"
                src="/media/indian-institute-of-technology-hyderabad-56a8392e25.png" /><img
                alt="MINDH Lab"
                src="/media/mindh-medical-informatics-and-digital-health-lab-93f93b4145.png" />
            </div>
            <p>Department of Biomedical Engineering<br />Indian Institute of Technology Hyderabad<br />Kandi,
              Sangareddy, Telangana, India</p>
          </div>
          <nav aria-label="Lab">
            <h4>Lab</h4><a href="#research">Research</a><a href="#publications">Publications</a><a
              href="#news">News</a><a href="#people">People</a><a href="#join">Join</a>
          </nav>
          <nav aria-label="Institute">
            <h4>Institute</h4><a href="https://iith.ac.in">IIT Hyderabad</a><a href="https://iith.ac.in/bme">Biomedical
              Engineering</a><a href="https://iith.ac.in/bme/gnagarajan">Faculty profile</a>
          </nav>
        </div>
        <div className="fbase"><span>© 2026 MINDH Lab, IIT Hyderabad</span></div>
      </div>
    </footer>
      </div>
    </LandingMotion>
  );
}
