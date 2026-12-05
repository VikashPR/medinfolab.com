import type { CSSProperties } from "react";
import Button from "@mui/material/Button";
import { LandingMotion } from "@/components/LandingMotion";

type HtmlStyle = CSSProperties & { [key: `--${string}`]: string | number };

function styleFromHtml(value: string): HtmlStyle {
  const declarations = value.split(";").flatMap((declaration) => {
    const separator = declaration.indexOf(":");
    if (separator < 0) return [];
    const property = declaration.slice(0, separator).trim();
    const name = property.startsWith("--")
      ? property
      : property.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
    return [[name, declaration.slice(separator + 1).trim()]];
  });
  return Object.fromEntries(declarations) as HtmlStyle;
}

export default function LandingPage() {
  return (
    <LandingMotion>
  {"\n  "}
  <svg width={"0"} height={"0"} style={styleFromHtml("position:absolute")} aria-hidden={"true"}>
    {"\n    "}
    <defs>
      {"\n      "}
      <filter id={"rough"} x={"-5%"} y={"-5%"} width={"110%"} height={"110%"}>
        {"\n        "}
        <feTurbulence type={"fractalNoise"} baseFrequency={".016"} numOctaves={"1"} seed={"7"} result={"n"} />
        {"\n        "}
        <feDisplacementMap in={"SourceGraphic"} in2={"n"} scale={"2.4"} />
        {"\n      "}
      </filter>
      {"\n      "}
      <linearGradient id={"wg"} x1={"0"} y1={"0"} x2={"1"} y2={"1"}>
        {"\n        "}
        <stop offset={"0"} stopColor={"#F7F9FA"} />
        {"\n        "}
        <stop offset={"1"} stopColor={"#E1E7EC"} />
        {"\n      "}
      </linearGradient>
      {"\n      "}
      <filter id={"soft"}>
        {"\n        "}
        <feGaussianBlur stdDeviation={"5"} />
        {"\n      "}
      </filter>
      {"\n      "}
      <pattern id={"hatch"} width={"5"} height={"5"} patternUnits={"userSpaceOnUse"} patternTransform={"rotate(45)"}>
        {"\n        "}
        <path d={"M0 0v5"} stroke={"#2B3440"} strokeWidth={".8"} opacity={".3"} />
        {"\n      "}
      </pattern>
      {"\n    "}
    </defs>
    {"\n  "}
  </svg>
  {"\n  "}
  <div className={"page"}>
    {"\n    "}
    <div className={"brandbar"}>
      {"\n      "}
      <div className={"wrap"}>
        {"\n        "}
        <a href={"https://iith.ac.in"} aria-label={"Indian Institute of Technology Hyderabad"}>
          <img className={"iith"} src={"/iith-logo.png"} alt={"Indian Institute of Technology Hyderabad"} />
        </a>
        {"\n        "}
        <a href={"#"} aria-label={"MINDH Lab home"}>
          <img className={"mindh"} src={"/mindh-logo.png"} alt={"MINDH, Medical Informatics and Digital Health Lab"} />
        </a>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n    "}
    <div className={"ann"} role={"region"} aria-label={"Announcements"}>
      {"\n      "}
      <div className={"ann-l"}>
        <svg viewBox={"0 0 20 20"} width={"16"} height={"16"} aria-hidden={"true"}>
          {"\n          "}
          <path d={"M3 8v4h3l6 4V4L6 8H3z"} fill={"currentColor"} />
          {"\n          "}
          <path d={"M14.5 7.5a3.5 3.5 0 0 1 0 5"} stroke={"currentColor"} fill={"none"} strokeWidth={"1.6"} strokeLinecap={"round"} />
          {"\n        "}
        </svg>
        <span>
          {"Updates"}
        </span>
      </div>
      {"\n      "}
      <div className={"ann-t"}>
        {"\n        "}
        <div className={"ann-m"}>
          <span>
            {"New papers on wearable sensing and camera-based vital signs — "}
            <a href={"#publications"}>
              {"View publications"}
            </a>
          </span>
          <span>
            {"Applications open for PhD and research positions\n            — "}
            <a href={"#join"}>
              {"Join the lab"}
            </a>
          </span>
          <span>
            {"Hosted the UGC short-term programme on Medical\n            Informatics and Digital Health, March 2025 — "}
            <a href={"#news"}>
              {"Read more"}
            </a>
          </span>
          <span>
            {"New papers on\n            wearable sensing and camera-based vital signs — "}
            <a tabIndex={-1} href={"#publications"}>
              {"View\n              publications"}
            </a>
          </span>
          <span>
            {"Applications open for PhD and research positions — "}
            <a tabIndex={-1} href={"#join"}>
              {"Join the lab"}
            </a>
          </span>
          <span>
            {"Hosted the UGC short-term programme on Medical Informatics and\n            Digital Health, March 2025 — "}
            <a tabIndex={-1} href={"#news"}>
              {"Read more"}
            </a>
          </span>
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n    "}
    <header className={"top"}>
      {"\n      "}
      <nav className={"wrap nav"} aria-label={"Primary"}>
        {"\n        "}
        <div className={"links"}>
          {"\n          "}
          <a href={"#"}>
            {"Home"}
          </a>
          <a href={"#research"}>
            {"Research"}
          </a>
          <a href={"#publications"}>
            {"Publications"}
          </a>
          <a href={"#people"}>
            {"People"}
          </a>
          <a href={"#news"}>
            {"News"}
          </a>
          <a href={"#join"}>
            {"Join"}
          </a>
          <a href={"#contact"}>
            {"Contact"}
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </nav>
      {"\n    "}
    </header>
    {"\n    "}
    <main className={"wrap stage"} id={"intro"}>
      {"\n      "}
      <div className={"lead"}>
        {"\n        "}
        <h1 aria-label={"AI that turns health data into care."}>
          {"\n          "}
          <span className={"w"} aria-hidden={"true"} style={styleFromHtml("--i:0")}>
            <span>
              {"AI"}
            </span>
          </span>
          {"\n          "}
          <span className={"w"} aria-hidden={"true"} style={styleFromHtml("--i:1")}>
            <span>
              {"that"}
            </span>
          </span>
          {"\n          "}
          <span className={"w"} aria-hidden={"true"} style={styleFromHtml("--i:2")}>
            <span>
              {"turns"}
            </span>
          </span>
          {"\n          "}
          <span className={"w"} aria-hidden={"true"} style={styleFromHtml("--i:3")}>
            <span>
              {"health"}
            </span>
          </span>
          {"\n          "}
          <span className={"w"} aria-hidden={"true"} style={styleFromHtml("--i:4")}>
            <span>
              {"data"}
            </span>
          </span>
          {"\n          "}
          <span className={"w"} aria-hidden={"true"} style={styleFromHtml("--i:5")}>
            <span className={"a"}>
              {"into"}
            </span>
          </span>
          {"\n          "}
          <span className={"w"} aria-hidden={"true"} style={styleFromHtml("--i:6")}>
            <span className={"a"}>
              {"care."}
            </span>
          </span>
          {"\n        "}
        </h1>
        {"\n        "}
        <p className={"lede rv"} style={styleFromHtml("--rd:.5s")}>
          {"The Medical Informatics and Digital Health Lab (MINDH) at IIT Hyderabad\n          develops sensing, machine learning and edge systems for wearables, cameras, medical images and clinical data.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n\n      "}
      <section className={"cols"} aria-label={"How the lab works"}>
        {"\n\n        "}
        <article className={"col"}>
          {"\n          "}
          <svg className={"art"} viewBox={"24 40 448 264"} role={"img"} aria-label={"A smart shirt with chest electrodes sends signals to a tablet showing live ECG, respiration and skin conductance traces"}>
            {"\n            "}
            <defs>
              {"\n              "}
              <clipPath id={"cs"}>
                {"\n                "}
                <rect x={"312"} y={"100"} width={"126"} height={"164"} />
                {"\n              "}
              </clipPath>
              {"\n              "}
              <clipPath id={"ch"}>
                {"\n                "}
                <rect x={"398"} y={"100"} width={"40"} height={"164"} />
                {"\n              "}
              </clipPath>
              {"\n            "}
            </defs>
            {"\n            "}
            <ellipse className={"sh"} cx={"140"} cy={"266"} rx={"64"} ry={"8"} />
            {"\n            "}
            <ellipse className={"sh"} cx={"375"} cy={"292"} rx={"70"} ry={"9"} />
            {"\n            "}
            <g className={"static"} filter={"url(#rough)"}>
              {"\n              "}
              <path className={"ink wash"} d={"M114 84C98 89 82 93 70 98L46 138 74 154C80 148 85 143 90 140L92 246Q140 254 188 246L190 140C195 143 200 148 206 154L234 138 210 98C198 93 182 89 166 84C158 100 122 100 114 84Z"} />
              {"\n              "}
              <path className={"ink"} d={"M114 84Q140 77 166 84M120 87C128 98 152 98 160 87M70 98C86 112 90 126 90 140M210 98C194 112 190 126 190 140M52 133l25 16M228 133l-25 16M95 238Q140 246 185 238"} />
              {"\n              "}
              <path className={"ink"} opacity={".45"} d={"M106 182q7 12 4 28M176 172q-7 14-4 30"} />
              {"\n              "}
              <circle className={"ink paper"} cx={"118"} cy={"150"} r={"9"} />
              {"\n              "}
              <circle className={"ink paper"} cx={"162"} cy={"150"} r={"9"} />
              {"\n              "}
              <path className={"ink"} d={"M118 159C118 184 128 198 130 214M162 159C162 184 152 198 150 214"} />
              {"\n              "}
              <rect className={"ink paper"} x={"122"} y={"214"} width={"36"} height={"20"} rx={"5"} />
              {"\n              "}
              <circle className={"dot"} cx={"150"} cy={"224"} r={"2.6"} />
              {"\n              "}
              <rect className={"ink wash"} x={"300"} y={"84"} width={"150"} height={"196"} rx={"12"} />
              {"\n\n              "}
              <rect className={"ink paper"} x={"312"} y={"98"} width={"126"} height={"168"} rx={"5"} />
              {"\n              "}
              <path className={"ink"} d={"M190 128c18-34 52-38 100-10"} opacity={"0"} />
              {"\n            "}
            </g>
            {"\n            "}
            <g className={"live"} filter={"url(#rough)"}>
              {"\n              "}
              <circle className={"dot"} cx={"162"} cy={"150"} r={"5.5"} />
              {"\n              "}
              <circle className={"ring"} cx={"162"} cy={"150"} r={"9"} />
              {"\n            "}
            </g>
            {"\n            "}
            <g className={"live"} id={"live1"} />
            {"\n            "}
            <g className={"static"} filter={"url(#rough)"}>
              {"\n              "}
              <path className={"tl ink"} d={"M242 116 C256 90 276 90 292 120"} />
              {"\n              "}
              <path className={"tl ink"} d={"M292 109 L292 120 L282.9 113.9"} />
              {"\n            "}
            </g>
            {"\n            "}
            <g className={"live"}>
              {"\n              "}
              <circle className={"dot"} r={"3.2"}>
                {"\n                "}
                <animateMotion dur={"2.6s"} begin={"2.8s"} repeatCount={"indefinite"} path={"M242 116 C256 90 276 90 292 120"} />
                {"\n                "}
                <animate attributeName={"opacity"} values={"0;1;1;0"} keyTimes={"0;.15;.85;1"} dur={"2.6s"} begin={"2.8s"} repeatCount={"indefinite"} />
                {"\n              "}
              </circle>
              {"\n              "}
              <circle className={"dot"} r={"3.2"}>
                {"\n                "}
                <animateMotion dur={"2.6s"} begin={"4.1s"} repeatCount={"indefinite"} path={"M242 116 C256 90 276 90 292 120"} />
                {"\n                "}
                <animate attributeName={"opacity"} values={"0;1;1;0"} keyTimes={"0;.15;.85;1"} dur={"2.6s"} begin={"4.1s"} repeatCount={"indefinite"} />
                {"\n              "}
              </circle>
              {"\n            "}
            </g>
            {"\n          "}
          </svg>
          {"\n          "}
          <div className={"cap rv"} style={styleFromHtml("--rd:.9s")}>
            <span>
              {"Body"}
            </span>
            <svg viewBox={"0 0 22 12"}>
              {"\n              "}
              <path d={"M1 6h19M15 1.5 20.5 6 15 10.5"} />
              {"\n            "}
            </svg>
            <span>
              {"Signal"}
            </span>
          </div>
          {"\n          "}
          <h2 className={"rv"} style={styleFromHtml("--rd:1s")}>
            <i>
              {"01"}
            </i>
            <a href={"#research"}>
              {"Sense"}
            </a>
          </h2>
          {"\n\n\n        "}
        </article>
        {"\n\n        "}
        <article className={"col"}>
          {"\n          "}
          <svg className={"art"} viewBox={"24 40 448 264"} role={"img"} aria-label={"A paper trace with a heartbeat feeding a decision network where a highlighted path pulses"}>
            {"\n            "}
            <ellipse className={"sh"} cx={"120"} cy={"284"} rx={"76"} ry={"8"} />
            {"\n            "}
            <ellipse className={"sh"} cx={"370"} cy={"296"} rx={"82"} ry={"9"} />
            {"\n            "}
            <g className={"static"} filter={"url(#rough)"}>
              {"\n              "}
              <rect className={"ink wash"} x={"34"} y={"82"} width={"148"} height={"188"} rx={"4"} transform={"rotate(-3 108 176)"} />
              {"\n              "}
              <rect className={"ink paper"} x={"46"} y={"70"} width={"148"} height={"188"} rx={"4"} transform={"rotate(2 120 164)"} />
              {"\n              "}
              <path className={"ink"} d={"M64 96h70M64 112h104M64 128h58M62 200h18l6-12 6 28 6-40 6 24h14l5-8 5 8h18M64 232h92"} />
              {"\n              "}
              <rect className={"ink paper"} x={"286"} y={"48"} width={"170"} height={"232"} rx={"4"} />
              {"\n\n              "}
              <path className={"ink"} d={"M371 92 331 150M371 92 411 150M331 150 311 208M331 150 351 208M411 150 391 208M411 150 431 208"} />
              {"\n              "}
              <circle className={"ink wash"} cx={"331"} cy={"150"} r={"10"} />
              {"\n              "}
              <circle className={"ink wash"} cx={"411"} cy={"150"} r={"10"} />
              {"\n              "}
              <rect className={"ink wash"} x={"298"} y={"208"} width={"26"} height={"18"} rx={"3"} />
              {"\n              "}
              <rect className={"ink wash"} x={"338"} y={"208"} width={"26"} height={"18"} rx={"3"} />
              {"\n              "}
              <rect className={"ink wash"} x={"378"} y={"208"} width={"26"} height={"18"} rx={"3"} />
              {"\n              "}
              <rect className={"ink wash"} x={"418"} y={"208"} width={"26"} height={"18"} rx={"3"} />
              {"\n              "}
              <path className={"ink"} d={"M308 250h126"} />
              {"\n              "}
              <path className={"tl"} d={"M92 176l6-40 6 28"} opacity={"0"} />
              {"\n            "}
            </g>
            {"\n            "}
            <g className={"live"} filter={"url(#rough)"}>
              {"\n              "}
              <path className={"lane"} d={"M371 92 331 150 311 208"} />
              {"\n              "}
              <path className={"run"} pathLength={"1"} d={"M371 92 331 150 311 208"} />
              {"\n              "}
              <circle className={"dot"} cx={"371"} cy={"92"} r={"11"} />
              {"\n              "}
              <circle className={"ring"} cx={"371"} cy={"92"} r={"11"} />
              {"\n              "}
              <rect className={"dot"} x={"298"} y={"208"} width={"26"} height={"18"} rx={"3"} opacity={".9"} />
              {"\n            "}
            </g>
            {"\n            "}
            <g className={"static"} filter={"url(#rough)"}>
              {"\n              "}
              <path className={"tl ink"} d={"M206 168 C228 130 250 118 278 120"} />
              {"\n              "}
              <path className={"tl ink"} d={"M268.7 114.2 L278 120 L267.9 124.5"} />
              {"\n            "}
            </g>
            {"\n            "}
            <g className={"live"}>
              {"\n              "}
              <circle className={"dot"} r={"3.2"}>
                {"\n                "}
                <animateMotion dur={"2.6s"} begin={"3s"} repeatCount={"indefinite"} path={"M206 168 C228 130 250 118 278 120"} />
                {"\n                "}
                <animate attributeName={"opacity"} values={"0;1;1;0"} keyTimes={"0;.15;.85;1"} dur={"2.6s"} begin={"3s"} repeatCount={"indefinite"} />
                {"\n              "}
              </circle>
              {"\n              "}
              <circle className={"dot"} r={"3.2"}>
                {"\n                "}
                <animateMotion dur={"2.6s"} begin={"4.3s"} repeatCount={"indefinite"} path={"M206 168 C228 130 250 118 278 120"} />
                {"\n                "}
                <animate attributeName={"opacity"} values={"0;1;1;0"} keyTimes={"0;.15;.85;1"} dur={"2.6s"} begin={"4.3s"} repeatCount={"indefinite"} />
                {"\n              "}
              </circle>
              {"\n            "}
            </g>
            {"\n          "}
          </svg>
          {"\n          "}
          <div className={"cap rv"} style={styleFromHtml("--rd:.9s")}>
            <span>
              {"Signal"}
            </span>
            <svg viewBox={"0 0 22 12"}>
              {"\n              "}
              <path d={"M1 6h19M15 1.5 20.5 6 15 10.5"} />
              {"\n            "}
            </svg>
            <span>
              {"Insight"}
            </span>
          </div>
          {"\n          "}
          <h2 className={"rv"} style={styleFromHtml("--rd:1s")}>
            <i>
              {"02"}
            </i>
            <a href={"#research"}>
              {"Interpret"}
            </a>
          </h2>
          {"\n\n\n        "}
        </article>
        {"\n\n        "}
        <article className={"col"}>
          {"\n          "}
          <svg className={"art"} viewBox={"24 40 448 264"} role={"img"} aria-label={"A smartwatch sends readings to a monitor whose health gauge needle moves"}>
            {"\n            "}
            <ellipse className={"sh"} cx={"116"} cy={"278"} rx={"60"} ry={"8"} />
            {"\n            "}
            <ellipse className={"sh"} cx={"372"} cy={"292"} rx={"76"} ry={"9"} />
            {"\n            "}
            <g className={"static"} filter={"url(#rough)"}>
              {"\n              "}
              <rect className={"ink wash"} x={"94"} y={"86"} width={"44"} height={"52"} rx={"8"} />
              {"\n              "}
              <rect className={"ink wash"} x={"94"} y={"218"} width={"44"} height={"52"} rx={"8"} />
              {"\n              "}
              <rect className={"ink wash"} x={"72"} y={"124"} width={"88"} height={"104"} rx={"24"} />
              {"\n              "}
              <rect className={"ink wash"} x={"160"} y={"158"} width={"7"} height={"14"} rx={"2"} />
              {"\n              "}
              <rect className={"ink paper"} x={"82"} y={"134"} width={"68"} height={"84"} rx={"16"} />
              {"\n              "}
              <path className={"ink"} d={"M92 188h12l5-14 7 32 6-24 4 6h16"} />
              {"\n              "}
              <rect className={"ink wash"} x={"290"} y={"70"} width={"170"} height={"124"} rx={"10"} />
              {"\n\n              "}
              <rect className={"ink paper"} x={"302"} y={"82"} width={"146"} height={"100"} rx={"4"} />
              {"\n              "}
              <path className={"ink"} d={"M328 160a47 47 0 0 1 94 0M333 134l5 4M375 110v7M417 134l-5 4"} />
              {"\n              "}
              <path className={"ink"} d={"M375 194v34M335 232h80"} />
              {"\n              "}
              <rect className={"ink wash"} x={"330"} y={"228"} width={"90"} height={"10"} rx={"3"} />
              {"\n            "}
            </g>
            {"\n            "}
            <g className={"live"} filter={"url(#rough)"}>
              {"\n              "}
              <circle className={"dot led"} cx={"140"} cy={"152"} r={"3.6"} />
              {"\n              "}
              <g className={"needle"}>
                {"\n                "}
                <path className={"tl"} d={"M375 160V122"} />
                {"\n              "}
              </g>
              {"\n              "}
              <circle className={"dot"} cx={"375"} cy={"160"} r={"5"} />
              {"\n            "}
            </g>
            {"\n            "}
            <g className={"live"}>
              {"\n              "}
              <rect className={"bar"} x={"316"} y={"170"} width={"34"} height={"5"} rx={"2.5"} />
              {"\n              "}
              <rect className={"bar"} x={"316"} y={"170"} width={"0"} height={"0"} />
              {"\n              "}
              <rect className={"bar"} style={styleFromHtml("animation-delay:-1.1s")} x={"400"} y={"170"} width={"34"} height={"5"} rx={"2.5"} />
              {"\n            "}
            </g>
            {"\n            "}
            <g className={"static"} filter={"url(#rough)"}>
              {"\n              "}
              <path className={"tl ink"} d={"M174 170 C204 138 246 98 282 112"} />
              {"\n              "}
              <path className={"tl ink"} d={"M274.8 103.7 L282 112 L271.1 113.3"} />
              {"\n            "}
            </g>
            {"\n            "}
            <g className={"live"}>
              {"\n              "}
              <circle className={"dot"} r={"3.2"}>
                {"\n                "}
                <animateMotion dur={"2.6s"} begin={"3.2s"} repeatCount={"indefinite"} path={"M174 170 C204 138 246 98 282 112"} />
                {"\n                "}
                <animate attributeName={"opacity"} values={"0;1;1;0"} keyTimes={"0;.15;.85;1"} dur={"2.6s"} begin={"3.2s"} repeatCount={"indefinite"} />
                {"\n              "}
              </circle>
              {"\n              "}
              <circle className={"dot"} r={"3.2"}>
                {"\n                "}
                <animateMotion dur={"2.6s"} begin={"4.5s"} repeatCount={"indefinite"} path={"M174 170 C204 138 246 98 282 112"} />
                {"\n                "}
                <animate attributeName={"opacity"} values={"0;1;1;0"} keyTimes={"0;.15;.85;1"} dur={"2.6s"} begin={"4.5s"} repeatCount={"indefinite"} />
                {"\n              "}
              </circle>
              {"\n            "}
            </g>
            {"\n          "}
          </svg>
          {"\n          "}
          <div className={"cap rv"} style={styleFromHtml("--rd:.9s")}>
            <span>
              {"Edge device"}
            </span>
            <svg viewBox={"0 0 22 12"}>
              {"\n              "}
              <path d={"M1 6h19M15 1.5 20.5 6 15 10.5"} />
              {"\n            "}
            </svg>
            <span>
              {"Clinic"}
            </span>
          </div>
          {"\n          "}
          <h2 className={"rv"} style={styleFromHtml("--rd:1s")}>
            <i>
              {"03"}
            </i>
            <a href={"#research"}>
              {"Deliver"}
            </a>
          </h2>
          {"\n\n\n        "}
        </article>
        {"\n\n      "}
      </section>
      {"\n    "}
    </main>
    {"\n\n    "}
    <section className={"sec obs"} id={"about"}>
      {"\n      "}
      <div className={"wrap about"}>
        {"\n        "}
        <div>
          {"\n          "}
          <p className={"big rv"}>
            {"We build AI for the body's signals and images: smart shirts and cameras that sense\n            physiology, models that interpret it, and systems that run at the edge, close to the person."}
          </p>
          {"\n          "}
          <p className={"sub rv"} style={styleFromHtml("--rd:.1s")}>
            {"The Medical Informatics and Digital Health Lab is part of the Department of\n            Biomedical Engineering at IIT Hyderabad, and works with researchers at the MIT Media Lab, TU Braunschweig\n            and Hannover Medical School."}
          </p>
          {"\n          "}
          <a className={"lnk rv"} style={styleFromHtml("--rd:.2s")} href={"#research"}>
            {"Explore our research "}
            <svg viewBox={"0 0 16 10"} width={"16"} height={"10"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              {"\n              "}
              <path d={"M1 5h13M10 1l4 4-4 4"} />
              {"\n            "}
            </svg>
          </a>
          {"\n        "}
        </div>
        {"\n        "}
        <div className={"pi rv"} style={styleFromHtml("--rd:.15s")}>
          {"\n          "}
          <figure className={"imgph portrait"}>
            <div className={"fb"} aria-hidden={"true"}>
              <span className={"ini"}>
                {"NG"}
              </span>
            </div>
            {"\n          "}
          </figure>
          {"\n          "}
          <h3>
            {"Dr. Nagarajan Ganapathy"}
          </h3>
          {"\n          "}
          <p>
            {"Associate Professor, Department of Biomedical Engineering, IIT Hyderabad"}
          </p>
          {"\n          "}
          <a className={"lnk sm"} href={"https://iith.ac.in/bme/gnagarajan"}>
            {"Faculty profile "}
            <svg viewBox={"0 0 16 10"} width={"16"} height={"10"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              {"\n              "}
              <path d={"M1 5h13M10 1l4 4-4 4"} />
              {"\n            "}
            </svg>
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
    {"\n\n    "}
    <section className={"sec"} id={"research"}>
      {"\n      "}
      <div className={"wrap"}>
        {"\n        "}
        <div className={"obs"}>
          {"\n          "}
          <h2 className={"big2 rv"}>
            {"Research"}
          </h2>
          {"\n          "}
          <p className={"lead2 rv"} style={styleFromHtml("--rd:.08s")}>
            {"Six areas, from sensors to systems."}
          </p>
          {"\n        "}
        </div>
        {"\n        "}
        <div className={"rgrid"}>
          <a className={"rc"} href={"#research"} style={styleFromHtml("--c:0")}>
            {"\n            "}
            <div className={"rc-fig"}>
              <svg className={"art"} viewBox={"0 0 480 300"} role={"img"} aria-label={"Textile electrodes on a garment sending an ECG trace to a tablet"}>
                {"\n                "}
                <ellipse className={"sh"} cx={"240"} cy={"284"} rx={"170"} ry={"8"} />
                {"\n                "}
                <g className={"static"} filter={"url(#rough)"}>
                  {"\n                  "}
                  <rect className={"ink wash"} x={"62"} y={"64"} width={"198"} height={"176"} rx={"20"} />
                  {"\n                  "}
                  <circle className={"ink paper"} cx={"108"} cy={"106"} r={"16"} />
                  {"\n                  "}
                  <circle className={"dot"} cx={"108"} cy={"106"} r={"6"} />
                  {"\n                  "}
                  <circle className={"ink paper"} cx={"108"} cy={"198"} r={"16"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M124 106H150V144H172M124 198H150V168H172"} />
                  {"\n                  "}
                  <rect className={"ink paper"} x={"172"} y={"130"} width={"62"} height={"52"} rx={"10"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M186 150h18M186 162h30"} />
                  {"\n                  "}
                  <circle className={"dot"} cx={"222"} cy={"142"} r={"2.8"} />
                  {"\n                  "}
                  <rect className={"ink paper"} x={"326"} y={"74"} width={"120"} height={"152"} rx={"12"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M338 128h14l5-10 5 24 6-40 6 28h14l4-6 4 6h24M338 184q10-14 20 0t20 0 20 0 20 0"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M270 136 C284 112 302 112 316 138"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M315.9 127 L316 138 L306.8 131.9"} />
                  {"\n                "}
                </g>
                {"\n              "}
              </svg>
            </div>
            {"\n            "}
            <h3>
              {"Wearable sensing"}
            </h3>
            {"\n            "}
            <p>
              {"Smart garments and textile electrodes that record heart, breath and skin signals in daily life."}
            </p>
            {"\n          "}
          </a>
          <a className={"rc"} href={"#research"} style={styleFromHtml("--c:1")}>
            {"\n            "}
            <div className={"rc-fig"}>
              <svg className={"art"} viewBox={"0 0 480 300"} role={"img"} aria-label={"A camera tracking regions of a face to extract a pulse waveform"}>
                {"\n                "}
                <ellipse className={"sh"} cx={"240"} cy={"284"} rx={"170"} ry={"8"} />
                {"\n                "}
                <g className={"static"} filter={"url(#rough)"}>
                  {"\n                  "}
                  <ellipse className={"ink wash"} cx={"150"} cy={"140"} rx={"62"} ry={"78"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M126 128q9-7 18 0M158 128q9-7 18 0M150 140v20q-6 5-12 2M132 182q18 12 36 0M120 210q-2 22-16 38M180 210q2 22 16 38"} />
                  {"\n                  "}
                  <rect className={"tl ink"} x={"122"} y={"92"} width={"56"} height={"18"} rx={"4"} />
                  {"\n                  "}
                  <rect className={"tl ink"} x={"98"} y={"146"} width={"30"} height={"24"} rx={"4"} />
                  {"\n                  "}
                  <rect className={"tl ink"} x={"172"} y={"146"} width={"30"} height={"24"} rx={"4"} />
                  {"\n                  "}
                  <rect className={"ink wash"} x={"316"} y={"76"} width={"112"} height={"70"} rx={"12"} />
                  {"\n                  "}
                  <circle className={"ink paper"} cx={"372"} cy={"112"} r={"24"} />
                  {"\n                  "}
                  <circle className={"ink"} cx={"372"} cy={"112"} r={"11"} />
                  {"\n                  "}
                  <rect className={"ink paper"} x={"328"} y={"86"} width={"18"} height={"9"} rx={"3"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M236 262h16l5-10 5 24 6-36 6 26h16l4-6 4 6h20l5-10 5 24 6-36 6 26h16"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M308 118 C280 104 252 104 222 124"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M232.9 122.9 L222 124 L227.2 114.3"} />
                  {"\n                "}
                </g>
                {"\n              "}
              </svg>
            </div>
            {"\n            "}
            <h3>
              {"Camera-based vital signs"}
            </h3>
            {"\n            "}
            <p>
              {"Heart rate and breathing from ordinary video, without touching the person."}
            </p>
            {"\n          "}
          </a>
          <a className={"rc"} href={"#research"} style={styleFromHtml("--c:2")}>
            {"\n            "}
            <div className={"rc-fig"}>
              <svg className={"art"} viewBox={"0 0 480 300"} role={"img"} aria-label={"Three physiological traces mapped onto an emotion plane"}>
                {"\n                "}
                <ellipse className={"sh"} cx={"240"} cy={"284"} rx={"170"} ry={"8"} />
                {"\n                "}
                <g className={"static"} filter={"url(#rough)"}>
                  {"\n                  "}
                  <rect className={"ink paper"} x={"46"} y={"48"} width={"124"} height={"56"} rx={"10"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M58 78h12l4-8 4 18 5-30 5 22h12l3-5 3 5h30"} />
                  {"\n                  "}
                  <rect className={"ink paper"} x={"46"} y={"116"} width={"124"} height={"56"} rx={"10"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M58 146c14-4 22-24 36-24s22 20 36 20 22-12 30-14"} />
                  {"\n                  "}
                  <rect className={"ink paper"} x={"46"} y={"184"} width={"124"} height={"56"} rx={"10"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M58 214q10-16 20 0t20 0 20 0 20 0"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M170 76H200M170 144H200M170 212H200M200 76V212"} />
                  {"\n                  "}
                  <circle className={"ink wash"} cx={"360"} cy={"150"} r={"88"} />
                  {"\n                  "}
                  <circle className={"ink"} cx={"360"} cy={"150"} r={"48"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M272 150h176M360 62v176"} />
                  {"\n                  "}
                  <circle className={"dot"} cx={"402"} cy={"112"} r={"10"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M204 144 C224 144 244 148 266 150"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M256.8 144 L266 150 L255.9 154.3"} />
                  {"\n                "}
                </g>
                {"\n              "}
              </svg>
            </div>
            {"\n            "}
            <h3>
              {"Affective computing"}
            </h3>
            {"\n            "}
            <p>
              {"Stress, emotion and attention estimated from physiological signals."}
            </p>
            {"\n          "}
          </a>
          <a className={"rc"} href={"#research"} style={styleFromHtml("--c:0")}>
            {"\n            "}
            <div className={"rc-fig"}>
              <svg className={"art"} viewBox={"0 0 480 300"} role={"img"} aria-label={"Sensors feeding an edge chip that sends results to a phone"}>
                {"\n                "}
                <ellipse className={"sh"} cx={"240"} cy={"284"} rx={"170"} ry={"8"} />
                {"\n                "}
                <g className={"static"} filter={"url(#rough)"}>
                  {"\n                  "}
                  <rect className={"ink wash"} x={"190"} y={"92"} width={"100"} height={"116"} rx={"14"} />
                  {"\n                  "}
                  <rect className={"ink paper"} x={"212"} y={"116"} width={"56"} height={"68"} rx={"8"} />
                  {"\n                  "}
                  <rect className={"dot"} x={"230"} y={"136"} width={"20"} height={"20"} rx={"4"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M174 114h16M174 150h16M174 186h16M290 114h16M290 150h16M290 186h16"} />
                  {"\n                  "}
                  <circle className={"ink paper"} cx={"78"} cy={"114"} r={"13"} />
                  {"\n                  "}
                  <circle className={"ink paper"} cx={"78"} cy={"150"} r={"13"} />
                  {"\n                  "}
                  <circle className={"ink paper"} cx={"78"} cy={"186"} r={"13"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M91 114H174M91 150H174M91 186H174"} />
                  {"\n                  "}
                  <rect className={"ink paper"} x={"356"} y={"76"} width={"84"} height={"148"} rx={"16"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M384 90h28M372 150h14l4-8 4 16 5-24 5 16h14"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M310 150 C322 134 336 134 350 152"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M348.1 141.2 L350 152 L340 147.5"} />
                  {"\n                "}
                </g>
                {"\n              "}
              </svg>
            </div>
            {"\n            "}
            <h3>
              {"Edge and IoMT systems"}
            </h3>
            {"\n            "}
            <p>
              {"Models that run on-device and at the network edge, in real time."}
            </p>
            {"\n          "}
          </a>
          <a className={"rc"} href={"#research"} style={styleFromHtml("--c:1")}>
            {"\n            "}
            <div className={"rc-fig"}>
              <svg className={"art"} viewBox={"0 0 480 300"} role={"img"} aria-label={"An eye image converted to a corneal map with a highlighted region"}>
                {"\n                "}
                <ellipse className={"sh"} cx={"240"} cy={"284"} rx={"170"} ry={"8"} />
                {"\n                "}
                <g className={"static"} filter={"url(#rough)"}>
                  {"\n                  "}
                  <path className={"ink wash"} d={"M40 150Q130 76 220 150Q130 224 40 150Z"} />
                  {"\n                  "}
                  <circle className={"ink paper"} cx={"130"} cy={"150"} r={"42"} />
                  {"\n                  "}
                  <circle className={"ink"} style={styleFromHtml("fill:#2B3440")} cx={"130"} cy={"150"} r={"17"} />
                  {"\n                  "}
                  <circle cx={"121"} cy={"141"} r={"4.5"} fill={"#fff"} />
                  {"\n                  "}
                  <circle className={"ink wash"} cx={"364"} cy={"150"} r={"88"} />
                  {"\n                  "}
                  <circle className={"ink"} cx={"364"} cy={"150"} r={"62"} />
                  {"\n                  "}
                  <circle className={"ink"} cx={"364"} cy={"150"} r={"38"} />
                  {"\n                  "}
                  <circle className={"ink"} cx={"364"} cy={"150"} r={"15"} />
                  {"\n                  "}
                  <ellipse className={"dot"} style={styleFromHtml("opacity:.75")} cx={"388"} cy={"170"} rx={"28"} ry={"20"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M232 132 C246 112 258 112 270 134"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M269.9 123 L270 134 L260.8 127.9"} />
                  {"\n                "}
                </g>
                {"\n              "}
              </svg>
            </div>
            {"\n            "}
            <h3>
              {"Medical image analysis"}
            </h3>
            {"\n            "}
            <p>
              {"Deep learning on clinical images, such as infrared imaging of the cornea."}
            </p>
            {"\n          "}
          </a>
          <a className={"rc"} href={"#research"} style={styleFromHtml("--c:2")}>
            {"\n            "}
            <div className={"rc-fig"}>
              <svg className={"art"} viewBox={"0 0 480 300"} role={"img"} aria-label={"Three institutions exchanging model updates with a central model"}>
                {"\n                "}
                <ellipse className={"sh"} cx={"240"} cy={"284"} rx={"170"} ry={"8"} />
                {"\n                "}
                <g className={"static"} filter={"url(#rough)"}>
                  {"\n                  "}
                  <circle className={"ink wash"} cx={"240"} cy={"86"} r={"42"} />
                  {"\n                  "}
                  <circle className={"dot"} cx={"240"} cy={"86"} r={"14"} />
                  {"\n                  "}
                  <rect className={"ink paper"} x={"62"} y={"192"} width={"64"} height={"84"} rx={"12"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M82 204h24"} />
                  {"\n                  "}
                  <rect className={"ink paper"} x={"206"} y={"196"} width={"68"} height={"46"} rx={"6"} />
                  {"\n                  "}
                  <path className={"ink"} d={"M194 252h92"} />
                  {"\n                  "}
                  <rect className={"ink paper"} x={"354"} y={"196"} width={"72"} height={"80"} rx={"6"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M390 220v28M376 234h28"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M100 188 C110 154 166 126 202 112"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M191.1 110.7 L202 112 L194.8 120.3"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M250 192 C250 170 244 152 242 132"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M237.8 142.2 L242 132 L248.1 141.2"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M380 188 C370 154 314 126 278 112"} />
                  {"\n                  "}
                  <path className={"tl ink"} d={"M285.2 120.3 L278 112 L288.9 110.7"} />
                  {"\n                "}
                </g>
                {"\n              "}
              </svg>
            </div>
            {"\n            "}
            <h3>
              {"Federated learning"}
            </h3>
            {"\n            "}
            <p>
              {"Training shared models across institutions without moving patient data."}
            </p>
            {"\n          "}
          </a>
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
    {"\n\n    "}
    <section className={"sec obs"} id={"publications"}>
      {"\n      "}
      <div className={"wrap"}>
        {"\n        "}
        <h2 className={"big2 rv"}>
          {"Selected publications"}
        </h2>
        {"\n        "}
        <div className={"pubs"}>
          {"\n          "}
          <div className={"pub rv"} style={styleFromHtml("--rd:0s")}>
            <span className={"y"}>
              {"2025"}
            </span>
            <span className={"t"}>
              {"Driver inattention detection\n              using multiple wearable devices"}
            </span>
            <span className={"v"}>
              {"IEEE Sensors Letters"}
            </span>
          </div>
          {"\n          "}
          <div className={"pub rv"} style={styleFromHtml("--rd:0.05s")}>
            <span className={"y"}>
              {"2024"}
            </span>
            <span className={"t"}>
              {"Stress assessment with\n              smart-shirt textile electrodes and cross-attention networks"}
            </span>
            <span className={"v"}>
              {"IEEE Sensors\n              Letters"}
            </span>
          </div>
          {"\n          "}
          <div className={"pub rv"} style={styleFromHtml("--rd:0.1s")}>
            <span className={"y"}>
              {"2022"}
            </span>
            <span className={"t"}>
              {"Continuous vital-sign\n              monitoring with cameras: a systematic review"}
            </span>
            <span className={"v"}>
              {"Sensors"}
            </span>
          </div>
          {"\n          "}
          <div className={"pub rv"} style={styleFromHtml("--rd:0.15s")}>
            <span className={"y"}>
              {"2021"}
            </span>
            <span className={"t"}>
              {"Emotion recognition from\n              electrodermal activity with a multiscale deep CNN"}
            </span>
            <span className={"v"}>
              {"Journal of Medical Systems"}
            </span>
            {"\n          "}
          </div>
          {"\n          "}
          <div className={"pub rv"} style={styleFromHtml("--rd:0.2s")}>
            <span className={"y"}>
              {"2021"}
            </span>
            <span className={"t"}>
              {"Real-time ECG analysis from\n              wearable textile sensors over 5G edge computing"}
            </span>
            <span className={"v"}>
              {"IEEE EMBC"}
            </span>
          </div>
          {"\n        "}
        </div>
        {"\n        "}
        <a className={"lnk rv"} href={"#publications"}>
          {"All publications "}
          <svg viewBox={"0 0 16 10"} width={"16"} height={"10"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            {"\n            "}
            <path d={"M1 5h13M10 1l4 4-4 4"} />
            {"\n          "}
          </svg>
        </a>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
    {"\n\n    "}
    <section className={"sec obs"} id={"news"}>
      {"\n      "}
      <div className={"wrap"}>
        {"\n        "}
        <h2 className={"big2 rv"}>
          {"News"}
        </h2>
        {"\n        "}
        <div className={"ngrid"}>
          <a className={"nc rv"} href={"#news"} style={styleFromHtml("--rd:0s")}>
            {"\n            "}
            <figure className={"imgph nimg"}>
              <div className={"fb"} aria-hidden={"true"}>
                <svg width={"44"} height={"44"} viewBox={"0 0 44 44"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  {"\n                  "}
                  <rect x={"6"} y={"9"} width={"32"} height={"26"} rx={"4"} />
                  {"\n                  "}
                  <circle cx={"16"} cy={"19"} r={"3"} />
                  {"\n                  "}
                  <path d={"M8 33l9-9 7 7 5-5 7 7"} />
                  {"\n                "}
                </svg>
              </div>
              {"\n            "}
            </figure>
            <span className={"d"}>
              {"March 2025"}
            </span>
            {"\n            "}
            <h3>
              {"UGC short-term programme on Medical Informatics and Digital Health"}
            </h3>
            {"\n            "}
            <p>
              {"The lab hosted a short-term programme at IIT Hyderabad on medical informatics and digital health."}
            </p>
            {"\n          "}
          </a>
          <a className={"nc rv"} href={"#news"} style={styleFromHtml("--rd:0.08s")}>
            {"\n            "}
            <figure className={"imgph nimg"}>
              <div className={"fb"} aria-hidden={"true"}>
                <svg width={"44"} height={"44"} viewBox={"0 0 44 44"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  {"\n                  "}
                  <rect x={"6"} y={"9"} width={"32"} height={"26"} rx={"4"} />
                  {"\n                  "}
                  <circle cx={"16"} cy={"19"} r={"3"} />
                  {"\n                  "}
                  <path d={"M8 33l9-9 7 7 5-5 7 7"} />
                  {"\n                "}
                </svg>
              </div>
              {"\n            "}
            </figure>
            <span className={"d"}>
              {"2024 and 2025"}
            </span>
            {"\n            "}
            <h3>
              {"Driver-monitoring papers in IEEE Sensors Letters"}
            </h3>
            {"\n            "}
            <p>
              {"New work on stress assessment with smart-shirt electrodes and on detecting inattention with multiple\n              wearables."}
            </p>
            {"\n          "}
          </a>
          <a className={"nc rv"} href={"#news"} style={styleFromHtml("--rd:0.16s")}>
            {"\n            "}
            <figure className={"imgph nimg"}>
              <div className={"fb"} aria-hidden={"true"}>
                <svg width={"44"} height={"44"} viewBox={"0 0 44 44"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  {"\n                  "}
                  <rect x={"6"} y={"9"} width={"32"} height={"26"} rx={"4"} />
                  {"\n                  "}
                  <circle cx={"16"} cy={"19"} r={"3"} />
                  {"\n                  "}
                  <path d={"M8 33l9-9 7 7 5-5 7 7"} />
                  {"\n                "}
                </svg>
              </div>
              {"\n            "}
            </figure>
            <span className={"d"}>
              {"Ongoing"}
            </span>
            {"\n            "}
            <h3>
              {"Open positions for students and researchers"}
            </h3>
            {"\n            "}
            <p>
              {"We are looking for motivated people interested in AI for health. Tell us what you want to build."}
            </p>
            {"\n          "}
          </a>
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
    {"\n\n    "}
    <section className={"sec obs"} id={"people"}>
      {"\n      "}
      <div className={"wrap"}>
        {"\n        "}
        <h2 className={"big2 rv"}>
          {"People"}
        </h2>
        {"\n        "}
        <div className={"rv"} style={styleFromHtml("--rd:.1s")}>
          {"\n          "}
          <figure className={"imgph group"}>
            <div className={"fb"} aria-hidden={"true"}>
              <svg width={"44"} height={"44"} viewBox={"0 0 44 44"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                {"\n                "}
                <rect x={"6"} y={"9"} width={"32"} height={"26"} rx={"4"} />
                {"\n                "}
                <circle cx={"16"} cy={"19"} r={"3"} />
                {"\n                "}
                <path d={"M8 33l9-9 7 7 5-5 7 7"} />
                {"\n              "}
              </svg>
            </div>
            {"\n          "}
          </figure>
          {"\n        "}
        </div>
        {"\n        "}
        <div className={"ppl rv"} style={styleFromHtml("--rd:.15s")}>
          {"\n          "}
          <p>
            {"Engineers, researchers and students working on AI for health."}
          </p>
          <a className={"lnk"} href={"#people"}>
            {"Meet the\n            group "}
            <svg viewBox={"0 0 16 10"} width={"16"} height={"10"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              {"\n              "}
              <path d={"M1 5h13M10 1l4 4-4 4"} />
              {"\n            "}
            </svg>
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
    {"\n\n    "}
    <section className={"join obs"} id={"join"}>
      {"\n      "}
      <div className={"wrap"}>
        {"\n        "}
        <h2 className={"rv"}>
          {"Join the lab."}
        </h2>
        {"\n        "}
        <p className={"rv"} style={styleFromHtml("--rd:.08s")}>
          {"We welcome PhD students, postdocs and project staff interested in AI for health.\n          Tell us what you want to build."}
        </p>
        {"\n        "}
        <Button className={"btn-w rv"} style={styleFromHtml("--rd:.16s")} href={"#contact"} component="a" color="primary" disableRipple>
          {"Get in touch"}
        </Button>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
    {"\n\n    "}
    <footer className={"foot"} id={"contact"}>
      {"\n      "}
      <div className={"wrap"}>
        {"\n        "}
        <div className={"fgrid"}>
          {"\n          "}
          <div className={"fbrand"}>
            {"\n            "}
            <div className={"flogos"}>
              <img alt={"Indian Institute of Technology Hyderabad"} src={"/iith-logo.png"} />
              <img alt={"MINDH Lab"} src={"/mindh-logo.png"} />
            </div>
            {"\n            "}
            <p>
              {"Department of Biomedical Engineering"}
              <br />
              {"Indian Institute of Technology Hyderabad"}
              <br />
              {"Kandi, Sangareddy,\n              Telangana, India"}
            </p>
            {"\n          "}
          </div>
          {"\n          "}
          <nav aria-label={"Lab"}>
            {"\n            "}
            <h4>
              {"Lab"}
            </h4>
            <a href={"#research"}>
              {"Research"}
            </a>
            <a href={"#publications"}>
              {"Publications"}
            </a>
            <a href={"#news"}>
              {"News"}
            </a>
            <a href={"#people"}>
              {"People"}
            </a>
            <a href={"#join"}>
              {"Join"}
            </a>
            {"\n          "}
          </nav>
          {"\n          "}
          <nav aria-label={"Institute"}>
            {"\n            "}
            <h4>
              {"Institute"}
            </h4>
            <a href={"https://iith.ac.in"}>
              {"IIT Hyderabad"}
            </a>
            <a href={"https://iith.ac.in/bme"}>
              {"Biomedical\n              Engineering"}
            </a>
            <a href={"https://iith.ac.in/bme/gnagarajan"}>
              {"Faculty profile"}
            </a>
            {"\n          "}
          </nav>
          {"\n        "}
        </div>
        {"\n        "}
        <div className={"fbase"}>
          <span>
            {"© 2026 MINDH Lab, IIT Hyderabad"}
          </span>
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </footer>
    {"\n  "}
  </div>
  {"\n  \n  \n"}
    </LandingMotion>
  );
}
