import type { CSSProperties } from "react";
import { LandingMotion } from "@/components/LandingMotion";
import { HeaderNav } from "@/components/HeaderNav";
import { FacultySection } from "@/components/FacultySection";
import { ResearchSection } from "@/components/ResearchSection";
import { PublicationsSection } from "@/components/PublicationsSection";
import { PeopleCarousel } from "@/components/PeopleCarousel";
import { TeamDirectory } from "@/components/TeamDirectory";
import { NewsSection } from "@/components/NewsSection";
import {
  getFacultyProfile,
  getNewsItems,
  getPublications,
  getResearchAreas,
  getTeamMembers,
} from "@/lib/content";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://medinfolab.com";

export default async function LandingPage() {
  const [facultyProfile, researchAreas, publications, newsItems, teamMembers] =
    await Promise.all([
      getFacultyProfile(),
      getResearchAreas(),
      getPublications(),
      getNewsItems(),
      getTeamMembers(),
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
    </main>
        <ResearchSection initialResearch={researchAreas} />
        <FacultySection initialFaculty={facultyProfile} />
        <section className="sec obs" id="people">
          <div className="wrap">
            <h2 className="big2 rv">People</h2>
            <PeopleCarousel />
            <TeamDirectory initialTeam={teamMembers} />
          </div>
        </section>
        <PublicationsSection initialPublications={publications} />
        <NewsSection initialNews={newsItems} />
        <section className="sec" id="collaborations">
          <div className="wrap">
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
