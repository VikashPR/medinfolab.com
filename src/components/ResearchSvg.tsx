import type { CSSProperties } from "react";

const accent = "#BD1E3C";

function SignalSweep({ d, travel }: { d: string; travel: number }) {
  return (
    <path
      className="signal-sweep"
      style={{ "--travel": `${travel}px` } as CSSProperties}
      d={d}
      stroke={accent}
      strokeWidth="2"
      fill="none"
    />
  );
}

function SignalPanel({ y, label, trace }: { y: number; label: string; trace: string }) {
  return (
    <g transform={`translate(267 ${y})`}>
      <text fill="#4A5B6B" stroke="none" fontSize="11">{label}</text>
      <rect y="12" width="182" height="72" rx="5" fill="white" stroke="#9DAAB5" />
      <path d="M9 35H173M9 60H173M50 19V77M91 19V77M132 19V77" stroke="#E4E9ED" />
      <path d={trace} stroke={accent} strokeWidth="2" />
      <SignalSweep d="M10 20V76" travel={162} />
    </g>
  );
}

function Diagram({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg className="art" viewBox="0 0 480 300" role="img" aria-label={label}
      fill="none" stroke="#263746" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      fontFamily="system-ui, sans-serif" fontSize="11">
      {children}
    </svg>
  );
}

export function ResearchSvg({ slug }: { slug: string }) {
  if (slug === "explainable-ai-for-healthcare") {
    return (
      <svg className="art" viewBox="0 0 480 300" role="img"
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
                <SignalSweep d="M44 58V153" travel={225} />
                <rect x="132" y="58" width="46" height="95" rx="3" fill="#F6E2E7" stroke="none" strokeWidth="1.2" />
                <path
                  d="M44 113h24l7 -8 8 8h14l7 -13 6 40 7 -65 8 38h22l7 -8 8 8h14l7 -13 6 40 7 -65 8 38h22l7 -8 8 8h16"
                  fill="none" stroke="#263746" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <text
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
              </svg>
    );
  }
  if (slug === "affective-computing") {
    return (
      <svg className="art" viewBox="0 0 480 300" role="img"
                aria-label="ECG, skin conductance and respiration mapped into a valence-arousal space"><text x="32"
                  y="37" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif" fontWeight="500">Multimodal
                  physiology</text><text x="32" y="65" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">ECG</text>
                <rect x="32" y="74" width="205" height="45" rx="5" fill="#fff" stroke="#9DAAB5" strokeWidth="1.2" />
                <path
                  d="M42.0 96.0 L43.9 99.1 L45.7 101.9 L47.5 104.1 L49.4 105.5 L51.2 106.0 L53.1 105.5 L55.0 104.1 L56.8 101.9 L58.6 99.1 L60.5 96.0 L62.4 92.9 L64.2 90.1 L66.0 87.9 L67.9 86.5 L69.8 86.0 L71.6 86.5 L73.5 87.9 L75.3 90.1 L77.2 92.9 L79.0 96.0 L80.8 99.1 L82.7 101.9 L84.5 104.1 L86.4 105.5 L88.2 106.0 L90.1 105.5 L92.0 104.1 L93.8 101.9 L95.7 99.1 L97.5 96.0 L99.3 92.9 L101.2 90.1 L103.0 87.9 L104.9 86.5 L106.8 86.0 L108.6 86.5 L110.5 87.9 L112.3 90.1 L114.2 92.9 L116.0 96.0 L117.8 99.1 L119.7 101.9 L121.5 104.1 L123.4 105.5 L125.2 106.0 L127.1 105.5 L128.9 104.1 L130.8 101.9 L132.7 99.1 L134.5 96.0 L136.3 92.9 L138.2 90.1 L140.1 87.9 L141.9 86.5 L143.8 86.0 L145.6 86.5 L147.4 87.9 L149.3 90.1 L151.2 92.9 L153.0 96.0 L154.8 99.1 L156.7 101.9 L158.6 104.1 L160.4 105.5 L162.2 106.0 L164.1 105.5 L165.9 104.1 L167.8 101.9 L169.7 99.1 L171.5 96.0 L173.3 92.9 L175.2 90.1 L177.1 87.9 L178.9 86.5 L180.8 86.0 L182.6 86.5 L184.4 87.9 L186.3 90.1 L188.2 92.9 L190.0 96.0 L191.8 99.1 L193.7 101.9 L195.6 104.1 L197.4 105.5 L199.2 106.0 L201.1 105.5 L202.9 104.1 L204.8 101.9 L206.7 99.1 L208.5 96.0 L210.3 92.9 L212.2 90.1 L214.1 87.9 L215.9 86.5 L217.8 86.0 L219.6 86.5 L221.4 87.9 L223.3 90.1 L225.2 92.9 L227.0 96.0"
                  fill="none" stroke="#263746" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <text
                  x="32" y="137" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">EDA</text>
                <rect x="32" y="146" width="205" height="45" rx="5" fill="#fff" stroke="#9DAAB5" strokeWidth="1.2" />
                <path
                  d="M42.0 168.0 L43.9 168.7 L45.7 169.3 L47.5 169.9 L49.4 170.6 L51.2 171.2 L53.1 171.8 L55.0 172.3 L56.8 172.9 L58.6 173.4 L60.5 173.8 L62.4 174.3 L64.2 174.6 L66.0 175.0 L67.9 175.3 L69.8 175.5 L71.6 175.7 L73.5 175.9 L75.3 176.0 L77.2 176.0 L79.0 176.0 L80.8 175.9 L82.7 175.8 L84.5 175.6 L86.4 175.4 L88.2 175.1 L90.1 174.8 L92.0 174.4 L93.8 174.0 L95.7 173.6 L97.5 173.1 L99.3 172.6 L101.2 172.0 L103.0 171.5 L104.9 170.9 L106.8 170.2 L108.6 169.6 L110.5 169.0 L112.3 168.3 L114.2 167.6 L116.0 167.0 L117.8 166.4 L119.7 165.7 L121.5 165.1 L123.4 164.5 L125.2 163.9 L127.1 163.4 L128.9 162.9 L130.8 162.4 L132.7 161.9 L134.5 161.5 L136.3 161.2 L138.2 160.8 L140.1 160.6 L141.9 160.4 L143.8 160.2 L145.6 160.1 L147.4 160.0 L149.3 160.0 L151.2 160.0 L153.0 160.1 L154.8 160.3 L156.7 160.5 L158.6 160.7 L160.4 161.0 L162.2 161.4 L164.1 161.8 L165.9 162.2 L167.8 162.7 L169.7 163.2 L171.5 163.7 L173.3 164.3 L175.2 164.9 L177.1 165.5 L178.9 166.1 L180.8 166.7 L182.6 167.4 L184.4 168.1 L186.3 168.7 L188.2 169.4 L190.0 170.0 L191.8 170.6 L193.7 171.2 L195.6 171.8 L197.4 172.4 L199.2 172.9 L201.1 173.4 L202.9 173.9 L204.8 174.3 L206.7 174.7 L208.5 175.0 L210.3 175.3 L212.2 175.5 L214.1 175.7 L215.9 175.9 L217.8 176.0 L219.6 176.0 L221.4 176.0 L223.3 175.9 L225.2 175.8 L227.0 175.6"
                  fill="none" stroke="#BD1E3C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <text
                  x="32" y="209" fill="#263746" fontSize="10" fontFamily="system-ui,sans-serif"
                  fontWeight="500">Respiration</text>
                <rect x="32" y="218" width="205" height="45" rx="5" fill="#fff" stroke="#9DAAB5" strokeWidth="1.2" />
                <path
                  d="M42.0 240.0 L43.9 241.5 L45.7 243.0 L47.5 244.4 L49.4 245.8 L51.2 247.1 L53.1 248.2 L55.0 249.2 L56.8 250.1 L58.6 250.9 L60.5 251.4 L62.4 251.8 L64.2 252.0 L66.0 252.0 L67.9 251.8 L69.8 251.4 L71.6 250.9 L73.5 250.1 L75.3 249.2 L77.2 248.2 L79.0 247.1 L80.8 245.8 L82.7 244.4 L84.5 243.0 L86.4 241.5 L88.2 240.0 L90.1 238.5 L92.0 237.0 L93.8 235.6 L95.7 234.2 L97.5 232.9 L99.3 231.8 L101.2 230.8 L103.0 229.9 L104.9 229.1 L106.8 228.6 L108.6 228.2 L110.5 228.0 L112.3 228.0 L114.2 228.2 L116.0 228.6 L117.8 229.1 L119.7 229.9 L121.5 230.8 L123.4 231.8 L125.2 232.9 L127.1 234.2 L128.9 235.6 L130.8 237.0 L132.7 238.5 L134.5 240.0 L136.3 241.5 L138.2 243.0 L140.1 244.4 L141.9 245.8 L143.8 247.1 L145.6 248.2 L147.4 249.2 L149.3 250.1 L151.2 250.9 L153.0 251.4 L154.8 251.8 L156.7 252.0 L158.6 252.0 L160.4 251.8 L162.2 251.4 L164.1 250.9 L165.9 250.1 L167.8 249.2 L169.7 248.2 L171.5 247.1 L173.3 245.8 L175.2 244.4 L177.1 243.0 L178.9 241.5 L180.8 240.0 L182.6 238.5 L184.4 237.0 L186.3 235.6 L188.2 234.2 L190.0 232.9 L191.8 231.8 L193.7 230.8 L195.6 229.9 L197.4 229.1 L199.2 228.6 L201.1 228.2 L202.9 228.0 L204.8 228.0 L206.7 228.2 L208.5 228.6 L210.3 229.1 L212.2 229.9 L214.1 230.8 L215.9 231.8 L217.8 232.9 L219.6 234.2 L221.4 235.6 L223.3 237.0 L225.2 238.5 L227.0 240.0"
                  fill="none" stroke="#263746" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />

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
                <SignalSweep d="M42 77V116M42 149V188M42 221V260" travel={185} />
                <circle cx="396" cy="111" r="9" fill="none" stroke="#BD1E3C" strokeWidth="1.5" />
              </svg>
    );
  }
  if (slug === "behaviour-analytics") {
    return (
      <svg className="art" viewBox="0 0 480 300" role="img"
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
                    strokeDasharray="5 5" markerEnd="url(#ba-arrow)" />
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
                  <SignalSweep d="M0 -4V45" travel={416} />
                </g>
              </svg>
    );
  }
  if (slug === "wearables-and-sensors") {
    return (
      <svg className="art" viewBox="0 0 480 300" role="img"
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
                  <path className="signal-flow" d="M188 171Q208 150 231 150" stroke="#BD1E3C" strokeDasharray="4 5" />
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
              </svg>
    );
  }
  if (slug === "signal-and-image-analysis") {
    return (
      <svg className="art" viewBox="0 0 480 300" role="img"
                aria-label="ECG beat intervals, temporal features and frequency spectrum">

                <g fontFamily="system-ui,sans-serif" fontSize="10" fill="#4A5B6B" fontWeight="500"><text x="28"
                    y="30">Physiological signal</text><text x="276" y="30">Frequency spectrum</text></g>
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

                <SignalSweep d="M28 52V148" travel={184} />
                <path d="M120 160V177m-4 -5 4 5 4 -5" fill="none" stroke="#82929F" strokeWidth="1.3" />
                <g fill="none" stroke="#D9E0E5">
                  <path d="M28 192V247H212" />
                  <path d="M28 220H212" strokeDasharray="3 4" />
                </g>
                <path
                  d="M30 235C44 235 47 205 58 205S75 236 89 230 108 195 120 201 139 237 152 229 173 208 183 212 199 235 212 224"
                  fill="none" stroke="#BD1E3C" strokeWidth="2" /><text x="120" y="267" textAnchor="middle"
                  fontFamily="system-ui" fontSize="10" fill="#4A5B6B">Extracted temporal features</text>
                <g transform="translate(269 48)">
                  <path d="M0 0V199H182M0 50H182M0 100H182M0 150H182" stroke="#D9E0E5" fill="none" />
                  {[12,24,18,37,64,152,180,126,53,32,26,41,28,19,37,76,103,59,27,19,13,21,14,10,7,12].map((height, i) => (
                    <rect key={i} x={4+i*7} y={198-height} width="5" height={height} rx="1"
                      fill={i >= 4 && i <= 8 ? accent : "#9DAAB5"} />
                  ))}
                  <text x="91" y="219" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#4A5B6B">Frequency (Hz)</text>
                </g>
              </svg>
    );
  }
  if (slug === "iomt-and-smart-spaces") {
    return (
      <svg className="art" viewBox="0 0 480 300" role="img"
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
                  <path className="signal-flow" d="M181 46Q282 38 344 108M261 126L344 126M63 157Q175 279 344 144" stroke="#BD1E3C"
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
              </svg>
    );
  }
  if (slug === "medical-image-processing-in-ai") {
    return (
      <Diagram label="An axial brain scan with a magnified segmentation contour">
        <rect x="29" y="32" width="218" height="215" rx="7" stroke="#9DAAB5" />
        <path d="M42 58V45H55M221 45H234V58M42 221V234H55M221 234H234V221" stroke="#82929F" />
        <g transform="translate(42 46) scale(1.12)" stroke="none">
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
          <path className="signal-highlight" d="M115 91Q128 83 140 96Q148 112 133 123Q116 130 107 115Q101 102 115 91Z" fill="#BD1E3C"
            fillOpacity=".16" stroke="#BD1E3C" strokeWidth="2" />
        </g>
        <g stroke={accent} strokeDasharray="5 5">
          <path d="M178 132L334 68M178 193L334 213" />
        </g>
        <circle cx="367" cy="140" r="81" fill="#EEF1F3" stroke="#82929F" />
        <path d="M294 137Q323 135 333 107T383 65M315 199Q301 169 334 161T408 107L414 83M372 219Q355 199 390 187T446 140"
          stroke="#CBD5DC" strokeWidth="12" />
        <path className="signal-highlight" d="M338 112Q365 88 394 115Q419 148 386 169Q351 190 328 157Q316 131 338 112Z"
          fill={accent} fillOpacity=".14" stroke={accent} strokeWidth="2" />
        {[[338,112],[394,115],[386,169],[328,157]].map(([x,y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="white" stroke={accent} />
        ))}
        <g fill="#4A5B6B" stroke="none" textAnchor="middle">
          <text x="138" y="269">Axial MRI</text>
          <text x="367" y="269">Region segmentation</text>
        </g>
      </Diagram>
    );
  }

  if (slug === "multimodal-sensor-fusion") {
    return (
      <Diagram label="Wearable, camera and environmental data feeding a shared sensor fusion model">
        <g fill="#EEF1F3">
          <path d="M52 42V26H78V42M52 75V91H78V75" />
          <rect x="45" y="40" width="40" height="38" rx="9" fill="white" />
          <rect x="32" y="130" width="66" height="40" rx="7" />
          <circle cx="65" cy="150" r="14" fill="white" />
          <circle cx="65" cy="150" r="8" fill="#9DAAB5" />
          <rect x="41" y="222" width="48" height="42" rx="6" />
        </g>
        <path d="M50 60H57L61 52L66 68L71 59H80M54 239Q65 228 76 239M59 244Q65 238 71 244" stroke={accent} strokeWidth="2" />
        <circle cx="65" cy="250" r="2" fill={accent} stroke="none" />
        <path className="signal-flow" d="M108 59H189Q217 59 232 98L252 150M108 150H252M108 243H189Q217 243 232 202L252 150M284 150H342"
          stroke="#9DAAB5" strokeDasharray="4 5" />
        <path d="M115 59H124L131 44L139 72L146 59H159L165 50L172 59H188M115 150L133 137L146 153L161 146L174 161L188 150M115 243Q133 220 151 243T188 243"
          stroke={accent} strokeWidth="2" />
        <g fill="white">
          <circle cx="252" cy="150" r="32" />
          <circle cx="252" cy="150" r="22" stroke={accent} />
          <path d="M242 150H262M252 140V160" stroke={accent} strokeWidth="2" />
          <rect x="342" y="65" width="107" height="170" rx="7" stroke="#82929F" />
        </g>
        {[3,5,2,6,4,7,3,5].map((n,i) => (
          <rect key={i} x="357" y={186-n*13} width="7" height={n*13} rx="2" stroke="none" fill={n>5 ? accent : "#9DAAB5"} transform={`translate(${i*10} 0)`} />
        ))}
        <path d="M355 193H436" stroke="#82929F" />
        <g fill="#4A5B6B" stroke="none" textAnchor="middle">
          <text x="252" y="203">Fusion</text>
          <text x="395" y="216">Joint features</text>
        </g>
      </Diagram>
    );
  }

  if (slug === "neurotechnology") {
    return (
      <Diagram label="Top view of EEG electrode placement and four channels of brain activity">
        <path d="M113 58L135 33L157 58M43 126C21 102 22 173 44 168M227 126C249 102 248 173 226 168" fill="#EEF1F3" />
        <ellipse cx="135" cy="147" rx="94" ry="99" fill="#F7F9FA" />
        <g stroke="#B5C0C9" strokeWidth="1.2">
          <ellipse cx="135" cy="147" rx="60" ry="95" />
          <path d="M135 48V246M41 147H229M53 99Q135 115 217 99M53 195Q135 179 217 195" />
        </g>
        {[[103,76],[167,76],[63,101],[84,104],[135,107],[186,104],[207,101],[56,147],[75,147],[135,147],[195,147],[214,147],[63,193],[84,190],[135,187],[186,190],[207,193],[103,218],[167,218]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="5.5" stroke={i%4===3 ? accent : "#82929F"} fill={i%4===3 ? accent : "white"} />
        ))}
        <rect x="262" y="48" width="191" height="198" rx="6" stroke="#9DAAB5" />
        <SignalSweep d="M299 56V238" travel={144} />
        {["Fp1","F3","C3","P3"].map((label,i) => (
          <g key={label} transform={`translate(272 ${76+i*47})`}>
            <text y="4" fill="#4A5B6B" stroke="none">{label}</text>
            <path d="M27 0H171" stroke="#D9E0E5" />
            <polyline stroke={i===1 ? accent : "#263746"} points={Array.from({length: 73},(_,j) => {
              const t = j+i*19;
              return `${27+j*2},${Math.round(8*Math.sin(t*.64)+5*Math.sin(t*1.9)+4*Math.cos(t*.27+i))}`;
            }).join(" ")} />
          </g>
        ))}
        <g fill="#4A5B6B" stroke="none" textAnchor="middle">
          <text x="135" y="270">Electrode map</text>
          <text x="357" y="270">EEG signals</text>
        </g>
      </Diagram>
    );
  }

  if (slug === "contactless-physiological-assessment") {
    return (
      <Diagram label="A camera sampling facial skin to measure pulse and respiration remotely">
        <path d="M45 247Q48 224 87 212L94 185H146L153 212Q192 224 195 247Z" fill="#E4E9ED" />
        <path d="M64 115C43 94 52 150 69 146M176 115C197 94 188 150 171 146" fill="#EEF1F3" />
        <path d="M63 109Q60 43 120 43Q180 43 177 109L169 155Q166 175 135 195Q120 204 105 195Q74 175 71 155Z" fill="white" />
        <path d="M64 112Q49 36 120 36Q191 36 176 112L162 89Q133 89 96 67L77 83Z" fill="#CBD5DC" />
        <path d="M80 109Q91 103 104 109M136 109Q149 103 160 109M85 119Q93 114 101 119M139 119Q147 114 155 119M120 122L115 143H124M105 163Q120 169 135 163" />
        <g stroke={accent}>
          <rect x="80" y="128" width="23" height="16" rx="3" fill={accent} fillOpacity=".15" />
          <rect x="137" y="128" width="23" height="16" rx="3" fill={accent} fillOpacity=".15" />
          <path d="M36 85V62H59M181 62H204V85M36 170V193H59M181 193H204V170" strokeWidth="2" />
          <path d="M160 136H223L254 90M223 136L254 211" strokeDasharray="4 4" />
          <circle cx="223" cy="136" r="3" fill={accent} />
        </g>
        <SignalPanel y={44} label="Pulse" trace="M9 62C21 62 19 27 27 27S35 51 41 46S51 62 61 62S72 27 80 27S88 51 94 46S104 62 114 62S125 27 133 27S141 51 147 46S157 62 173 62" />
        <SignalPanel y={163} label="Respiration" trace="M9 48Q29 8 50 48T91 48T132 48T173 48" />
      </Diagram>
    );
  }

  return null;
}
