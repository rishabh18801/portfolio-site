/* Hand-drawn SVG previews of each project's interface — one per project, in the
   site palette. Swap any of these for a real screenshot by replacing the
   component with <Image src="/shots/<name>.png" ... />. */

const W = 420;
const H = 236;
const A = "#2d4ad0";
const G = "#0f7a5a";
const AM = "#b4700c";
const INK = "#10151c";
const MUT = "#8d97a5";
const LINE = "#dfe4ec";
const FILL = "#f3f5f9";
const FILL2 = "#e8ecf4";
const MONO = "JetBrains Mono, monospace";

function Frame({ label, children }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${label} — interface preview`} className="block h-auto w-full">
      <rect width={W} height={H} fill="#fbfcfe" />
      <rect x="0" y="0" width={W} height="26" fill="#f2f4f8" />
      <line x1="0" y1="26" x2={W} y2="26" stroke={LINE} />
      <circle cx="16" cy="13" r="3.5" fill="#cfd6e2" />
      <circle cx="28" cy="13" r="3.5" fill="#cfd6e2" />
      <circle cx="40" cy="13" r="3.5" fill="#cfd6e2" />
      <rect x="56" y="6.5" width="168" height="13" rx="6.5" fill="#ffffff" stroke={LINE} />
      <text x="64" y="16.5" fontFamily={MONO} fontSize="7.5" fill={MUT}>{label}</text>
      {children}
    </svg>
  );
}

const bars = (x, y, vals, w, gap, max, color) =>
  vals.map((v, i) => (
    <rect
      key={i}
      x={x + i * (w + gap)}
      y={y + (max - (v / 100) * max)}
      width={w}
      height={(v / 100) * max}
      rx="2"
      fill={color}
      opacity={0.25 + 0.6 * (v / 100)}
    />
  ));

export const SHOTS = {
  crm: () => (
    <Frame label="crm.agf.local/assistant">
      <rect x="10" y="36" width="62" height="190" rx="8" fill={FILL} stroke={LINE} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="18" y={48 + i * 18} width={i === 1 ? 44 : 36} height="7" rx="3.5" fill={i === 1 ? A : "#c3cad8"} />
      ))}
      {[["Leads", "142"], ["Converted", "38"], ["Follow-ups", "61"]].map(([t, v], i) => (
        <g key={t}>
          <rect x={82 + i * 110} y="36" width="100" height="44" rx="8" fill="#fff" stroke={LINE} />
          <text x={92 + i * 110} y="54" fontFamily={MONO} fontSize="7.5" fill={MUT}>{t}</text>
          <text x={92 + i * 110} y="71" fontFamily="Bricolage Grotesque, sans-serif" fontSize="15" fontWeight="700" fill={INK}>{v}</text>
        </g>
      ))}
      <rect x="82" y="88" width="210" height="138" rx="8" fill="#fff" stroke={LINE} />
      {bars(94, 112, [40, 72, 55, 88, 63, 96, 48], 20, 8, 90, A)}
      <text x="94" y="216" fontFamily={MONO} fontSize="7" fill={MUT}>leads / day · last 7 days</text>
      <rect x="300" y="88" width="110" height="138" rx="8" fill={FILL} stroke={LINE} />
      <circle cx="313" cy="102" r="5" fill={A} />
      <rect x="324" y="98" width="52" height="6" rx="3" fill="#aeb7c6" />
      <rect x="308" y="114" width="94" height="5" rx="2.5" fill="#d3d9e4" />
      <rect x="308" y="124" width="76" height="5" rx="2.5" fill="#d3d9e4" />
      <circle cx="313" cy="146" r="5" fill={G} />
      <rect x="324" y="142" width="40" height="6" rx="3" fill={G} opacity=".55" />
      <rect x="308" y="158" width="88" height="5" rx="2.5" fill="#d3d9e4" />
      <rect x="308" y="168" width="60" height="5" rx="2.5" fill="#d3d9e4" />
      <rect x="308" y="204" width="94" height="14" rx="7" fill="#fff" stroke={LINE} />
      <text x="315" y="213.5" fontFamily={MONO} fontSize="7" fill={MUT}>ask the assistant…</text>
    </Frame>
  ),

  router: () => (
    <Frame label="ai_request_router.py">
      <rect x="18" y="98" width="92" height="40" rx="9" fill="#fff" stroke={LINE} />
      <text x="32" y="114" fontFamily={MONO} fontSize="8" fill={INK}>incoming</text>
      <text x="32" y="127" fontFamily={MONO} fontSize="8" fill={MUT}>request</text>
      <path d="M110 118 H150" stroke="#c3cad8" strokeWidth="1.5" />
      <circle cx="160" cy="118" r="11" fill={FILL} stroke={A} strokeWidth="1.4" />
      <text x="156.5" y="121.5" fontFamily={MONO} fontSize="9" fill={A}>?</text>
      <path d="M171 112 C200 98 210 80 236 72" stroke={G} strokeWidth="1.5" fill="none" />
      <path d="M171 124 C200 138 210 158 236 166" stroke={A} strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
      <rect x="240" y="48" width="162" height="48" rx="9" fill="#fff" stroke={G} strokeOpacity=".5" />
      <text x="254" y="68" fontFamily={MONO} fontSize="8.5" fill={G}>PostgreSQL · direct</text>
      <text x="254" y="82" fontFamily={MONO} fontSize="7.5" fill={MUT}>routine operational queries</text>
      <rect x="240" y="142" width="162" height="48" rx="9" fill="#fff" stroke={A} strokeOpacity=".5" />
      <text x="254" y="162" fontFamily={MONO} fontSize="8.5" fill={A}>Claude · analytical</text>
      <text x="254" y="176" fontFamily={MONO} fontSize="7.5" fill={MUT}>reasoning &amp; recommendations</text>
      <rect x="18" y="186" width="200" height="30" rx="8" fill={FILL} stroke={LINE} />
      <text x="30" y="199" fontFamily={MONO} fontSize="8" fill={MUT}>token usage</text>
      <text x="30" y="211" fontFamily={MONO} fontSize="8.5" fill={G}>▼ ~40%</text>
    </Frame>
  ),

  mcp: () => (
    <Frame label="mcp_server · stdio">
      <rect x="140" y="92" width="140" height="56" rx="10" fill={FILL} stroke={A} strokeWidth="1.3" />
      <text x="162" y="116" fontFamily={MONO} fontSize="9.5" fill={INK}>MCP Server</text>
      <text x="162" y="131" fontFamily={MONO} fontSize="7.5" fill={A}>crm.tools · resources</text>
      {[["leads", 44], ["bookings", 76], ["payments", 164], ["backups", 196]].map(([t, y]) => (
        <g key={t}>
          <rect x="22" y={y - 13} width="86" height="26" rx="7" fill="#fff" stroke={LINE} />
          <text x="34" y={y + 4} fontFamily={MONO} fontSize="7.5" fill={MUT}>{t}</text>
          <path d={`M108 ${y} C128 ${y} 128 120 140 120`} stroke="#c3cad8" strokeWidth="1.2" fill="none" />
        </g>
      ))}
      {[["external platform", 76], ["sync & backup", 164]].map(([t, y]) => (
        <g key={t}>
          <rect x="304" y={y - 14} width="100" height="28" rx="7" fill="#fff" stroke={G} strokeOpacity=".4" />
          <text x="314" y={y + 4} fontFamily={MONO} fontSize="7.5" fill={G}>{t}</text>
          <path d={`M280 120 C292 120 292 ${y} 304 ${y}`} stroke={G} strokeWidth="1.2" fill="none" opacity=".6" />
        </g>
      ))}
    </Frame>
  ),

  map: () => (
    <Frame label="91plots.com · parcel map">
      <rect x="0" y="26" width={W} height={H - 26} fill="#f6f8fb" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <line key={"v" + i} x1={110 + i * 36} y1="26" x2={110 + i * 36} y2={H} stroke="#e7ebf2" />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={"h" + i} x1="100" y1={44 + i * 34} x2={W} y2={44 + i * 34} stroke="#e7ebf2" />
      ))}
      <polygon points="146,52 252,44 268,106 158,118" fill={A} fillOpacity=".16" stroke={A} strokeWidth="1.2" />
      <polygon points="276,46 392,54 388,118 274,108" fill={G} fillOpacity=".14" stroke={G} strokeWidth="1.1" />
      <polygon points="152,128 266,118 278,196 164,206" fill={AM} fillOpacity=".12" stroke={AM} strokeWidth="1.1" />
      <polygon points="286,126 396,130 398,200 288,206" fill={A} fillOpacity=".08" stroke={A} strokeWidth="1" strokeOpacity=".6" />
      <text x="172" y="86" fontFamily={MONO} fontSize="7.5" fill={A}>TP-04 · residential</text>
      <text x="300" y="86" fontFamily={MONO} fontSize="7.5" fill={G}>sold out</text>
      <text x="178" y="166" fontFamily={MONO} fontSize="7.5" fill={AM}>resale · 3 plots</text>
      <circle cx="232" cy="140" r="4.5" fill={A} stroke="#fff" strokeWidth="1.4" />
      <rect x="10" y="36" width="86" height="190" rx="8" fill="#fff" stroke={LINE} />
      <text x="20" y="52" fontFamily={MONO} fontSize="7.5" fill={MUT}>FILTERS</text>
      {["budget", "plot size", "sale stage", "resale", "developer"].map((t, i) => (
        <g key={t}>
          <rect x="19" y={60 + i * 24} width="68" height="16" rx="5" fill={FILL} stroke={LINE} />
          <text x="26" y={71 + i * 24} fontFamily={MONO} fontSize="6.8" fill={MUT}>{t}</text>
        </g>
      ))}
      <rect x="19" y="190" width="68" height="17" rx="5" fill={A} />
      <text x="31" y="201.5" fontFamily={MONO} fontSize="6.8" fill="#fff">compare</text>
    </Frame>
  ),

  modules: () => (
    <Frame label="workora · workspace">
      {["HR", "Attendance", "Tasks", "Payroll", "ERP", "CRM", "Invoices", "Reports", "Alerts"].map((t, i) => {
        const x = 20 + (i % 3) * 130;
        const y = 40 + Math.floor(i / 3) * 62;
        const hot = i === 5;
        return (
          <g key={t}>
            <rect x={x} y={y} width="118" height="50" rx="9" fill={hot ? "#f2f5fe" : "#fff"} stroke={hot ? A : LINE} strokeOpacity={hot ? 0.45 : 1} />
            <rect x={x + 12} y={y + 12} width="14" height="14" rx="4" fill={hot ? A : "#c3cad8"} />
            <text x={x + 34} y={y + 23} fontFamily={MONO} fontSize="8" fill={INK}>{t}</text>
            <rect x={x + 12} y={y + 34} width={60 + ((i * 7) % 40)} height="5" rx="2.5" fill="#d7dce6" />
          </g>
        );
      })}
      <text x="20" y="226" fontFamily={MONO} fontSize="7.5" fill={MUT}>3-level role-based access · 48+ clients</text>
    </Frame>
  ),

  shop: () => (
    <Frame label="house of misha · store">
      <rect x="20" y="36" width="170" height="15" rx="7.5" fill={FILL} stroke={LINE} />
      <text x="28" y="47" fontFamily={MONO} fontSize="7.5" fill={MUT}>search the collection</text>
      <circle cx="392" cy="43" r="9" fill="#fff" stroke={LINE} />
      <circle cx="397" cy="37" r="4" fill={A} />
      {[0, 1, 2].map((i) => {
        const x = 20 + i * 130;
        return (
          <g key={i}>
            <rect x={x} y="64" width="118" height="100" rx="9" fill="#fff" stroke={LINE} />
            <rect x={x + 10} y="74" width="98" height="52" rx="6" fill={i === 1 ? FILL2 : FILL} />
            <path d={`M${x + 28} 118 l16 -20 l14 16 l10 -10 l14 14 z`} fill={i === 1 ? A : "#c3cad8"} fillOpacity={i === 1 ? 0.5 : 1} />
            <rect x={x + 10} y="134" width="70" height="6" rx="3" fill="#d7dce6" />
            <text x={x + 10} y="157" fontFamily={MONO} fontSize="8.5" fill={G}>₹{1499 + i * 600}</text>
          </g>
        );
      })}
      <rect x="20" y="178" width="380" height="44" rx="9" fill={FILL} stroke={LINE} />
      <text x="34" y="196" fontFamily={MONO} fontSize="8" fill={INK}>checkout · Razorpay</text>
      <text x="34" y="210" fontFamily={MONO} fontSize="7.5" fill={MUT}>saved addresses · order history · refunds</text>
      <rect x="322" y="189" width="64" height="21" rx="10.5" fill={A} />
      <text x="338" y="203" fontFamily={MONO} fontSize="7.5" fill="#fff">Pay now</text>
    </Frame>
  ),

  site: () => (
    <Frame label="agfgroupindia.com">
      <rect x="20" y="36" width="380" height="84" rx="10" fill={FILL2} />
      <rect x="36" y="54" width="150" height="10" rx="5" fill="#9aa4b4" />
      <rect x="36" y="72" width="210" height="7" rx="3.5" fill="#c3cad8" />
      <rect x="36" y="86" width="86" height="21" rx="10.5" fill={A} />
      <text x="50" y="100" fontFamily={MONO} fontSize="7.5" fill="#fff">Projects</text>
      <polygon points="300,120 330,78 356,120" fill="#c3cad8" />
      <polygon points="340,120 364,88 392,120" fill={A} fillOpacity=".3" />
      {[0, 1, 2].map((i) => {
        const x = 20 + i * 130;
        return (
          <g key={i}>
            <rect x={x} y="132" width="118" height="78" rx="9" fill="#fff" stroke={LINE} />
            <rect x={x + 10} y="142" width="98" height="38" rx="6" fill={FILL} />
            <rect x={x + 10} y="188" width="64" height="6" rx="3" fill="#d7dce6" />
            <rect x={x + 10} y="199" width="42" height="5" rx="2.5" fill="#e2e6ee" />
          </g>
        );
      })}
      <text x="20" y="226" fontFamily={MONO} fontSize="7.5" fill={MUT}>real-estate project pages · admin panel · SEO</text>
    </Frame>
  ),

  catalog: () => (
    <Frame label="apsl · survey equipment">
      <rect x="20" y="36" width="94" height="190" rx="8" fill="#fff" stroke={LINE} />
      <text x="30" y="52" fontFamily={MONO} fontSize="7.5" fill={MUT}>CATEGORIES</text>
      {["total station", "GNSS", "theodolite", "drones", "accessories"].map((t, i) => (
        <text key={t} x="30" y={70 + i * 20} fontFamily={MONO} fontSize="7.2" fill={i === 1 ? A : MUT}>{t}</text>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="126" y={38 + i * 48} width="274" height="40" rx="8" fill="#fff" stroke={LINE} />
          <rect x="136" y={46 + i * 48} width="36" height="24" rx="5" fill={FILL} />
          <circle cx="154" cy={58 + i * 48} r="6" fill={i === 1 ? A : "#c3cad8"} fillOpacity={i === 1 ? 0.6 : 1} />
          <rect x="182" y={50 + i * 48} width="104" height="6" rx="3" fill="#d7dce6" />
          <rect x="182" y={62 + i * 48} width="62" height="5" rx="2.5" fill="#e2e6ee" />
          <rect x="332" y={50 + i * 48} width="58" height="18" rx="9" fill="#fff" stroke={G} strokeOpacity=".4" />
          <text x="343" y={62.5 + i * 48} fontFamily={MONO} fontSize="7" fill={G}>enquire</text>
        </g>
      ))}
    </Frame>
  ),

  face: () => (
    <Frame label="face_recognition.py · live">
      <rect x="20" y="36" width="276" height="190" rx="10" fill={FILL} stroke={LINE} />
      <circle cx="158" cy="118" r="48" fill={FILL2} />
      <circle cx="140" cy="106" r="4" fill="#9aa4b4" />
      <circle cx="176" cy="106" r="4" fill="#9aa4b4" />
      <path d="M138 138 q20 14 40 0" stroke="#9aa4b4" strokeWidth="2" fill="none" />
      <rect x="104" y="62" width="110" height="118" rx="6" fill="none" stroke={G} strokeWidth="1.6" />
      <rect x="104" y="48" width="78" height="13" rx="4" fill={G} />
      <text x="110" y="57.5" fontFamily={MONO} fontSize="7" fill="#fff">match 0.94</text>
      {[[122, 88], [194, 88], [122, 170], [194, 170]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill={G} />
      ))}
      <rect x="306" y="36" width="94" height="190" rx="10" fill="#fff" stroke={LINE} />
      <text x="316" y="54" fontFamily={MONO} fontSize="7.5" fill={MUT}>PIPELINE</text>
      {["capture", "greyscale", "align", "encode", "match"].map((t, i) => (
        <g key={t}>
          <rect x="315" y={64 + i * 28} width="76" height="20" rx="6" fill={FILL} stroke={i === 4 ? G : LINE} strokeOpacity={i === 4 ? 0.45 : 1} />
          <text x="324" y={77.5 + i * 28} fontFamily={MONO} fontSize="7" fill={i === 4 ? G : MUT}>{t}</text>
        </g>
      ))}
    </Frame>
  ),

  nav: () => (
    <Frame label="marg · accessible route">
      <rect x="0" y="26" width={W} height={H - 26} fill="#f6f8fb" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1="0" y1={52 + i * 32} x2={W} y2={52 + i * 32} stroke="#e7ebf2" />
      ))}
      <path d="M40 196 L110 196 L110 132 L224 132 L224 76 L330 76" stroke={A} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 196 L110 196 L110 132" stroke={G} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="40" cy="196" r="6" fill={G} />
      <circle cx="330" cy="76" r="6" fill={A} />
      {[[110, 132], [224, 132], [224, 76]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill="#fff" stroke={A} strokeWidth="1.5" />
      ))}
      <rect x="248" y="150" width="152" height="62" rx="9" fill="#fff" stroke={LINE} />
      <text x="260" y="170" fontFamily={MONO} fontSize="8" fill={INK}>step-free route</text>
      <text x="260" y="185" fontFamily={MONO} fontSize="7.5" fill={MUT}>ramp ahead · 40 m</text>
      <text x="260" y="199" fontFamily={MONO} fontSize="7.5" fill={G}>ESP32 · haptic cue</text>
      <text x="30" y="44" fontFamily={MONO} fontSize="7.5" fill={MUT}>accessible routing concept</text>
    </Frame>
  ),
};

export default SHOTS;
