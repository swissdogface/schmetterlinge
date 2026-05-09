// Butterfly SVG Illustrations – all 16 species
// Each is a distinctive field-guide style illustration

const W = {
  lf: "M117,92 C104,74 68,38 26,52 C11,63 18,91 50,99 C78,106 108,95 117,92Z",
  rf: "M123,92 C136,74 172,38 214,52 C229,63 222,91 190,99 C162,106 132,95 123,92Z",
  lh: "M116,98 C98,110 50,116 42,136 C36,152 62,160 90,150 C112,142 116,110 116,98Z",
  rh: "M124,98 C142,110 190,116 198,136 C204,152 178,160 150,150 C128,142 124,110 124,98Z",
  lhT: "M116,98 C98,110 50,116 42,136 C36,150 60,162 70,172 L78,158 C90,148 112,142 116,98Z",
  rhT: "M124,98 C142,110 190,116 198,136 C204,150 180,162 170,172 L162,158 C150,148 128,142 124,98Z",
};

function Base({ children, bg = '#F8F8F0' }) {
  return (
    <svg viewBox="0 0 240 190" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <rect width="240" height="190" fill={bg} rx="16"/>
      {children}
      {/* Body */}
      <ellipse cx="120" cy="97" rx="4" ry="26" fill="#111"/>
      <ellipse cx="120" cy="71" rx="5" ry="7" fill="#222"/>
      <circle cx="120" cy="63" r="4" fill="#222"/>
      {/* Antennae */}
      <path d="M118,62 Q100,42 85,30" stroke="#222" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <circle cx="85" cy="30" r="3" fill="#222"/>
      <path d="M122,62 Q140,42 155,30" stroke="#222" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <circle cx="155" cy="30" r="3" fill="#222"/>
    </svg>
  );
}

function Eye({ cx, cy, r = 11, outer = '#111', mid = '#3344CC', inner = '#111' }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill={outer}/>
      <circle cx={cx} cy={cy} r={r * 0.68} fill={mid}/>
      <circle cx={cx} cy={cy} r={r * 0.35} fill={inner}/>
      <circle cx={cx - 2} cy={cy - 2} r={r * 0.14} fill="#FFFFFF" opacity="0.9"/>
    </>
  );
}

// 1. TAGPFAUENAUGE
function SVG_tagpfauenauge() {
  const o = '#CC4400', ob = '#222';
  return <Base bg="#FFF5EE">
    <path d={W.lf} fill={o}/><path d={W.rf} fill={o}/>
    <path d={W.lh} fill="#B83A00"/><path d={W.rh} fill="#B83A00"/>
    {/* Black margins */}
    <path d="M26,52 Q8,72 18,94 L50,99" stroke={ob} strokeWidth="14" fill="none" opacity="0.85" strokeLinecap="round"/>
    <path d="M214,52 Q232,72 222,94 L190,99" stroke={ob} strokeWidth="14" fill="none" opacity="0.85" strokeLinecap="round"/>
    <path d="M26,52 L80,38 L117,92" stroke={ob} strokeWidth="8" fill="none" opacity="0.5"/>
    <path d="M214,52 L160,38 L123,92" stroke={ob} strokeWidth="8" fill="none" opacity="0.5"/>
    {/* 4 eyespots */}
    <Eye cx={70} cy={72} r={13}/>
    <Eye cx={170} cy={72} r={13}/>
    <Eye cx={68} cy={132} r={11}/>
    <Eye cx={172} cy={132} r={11}/>
    {/* White costal spots */}
    <circle cx="44" cy="58" r="6" fill="#FFF" opacity="0.8"/>
    <circle cx="196" cy="58" r="6" fill="#FFF" opacity="0.8"/>
    {/* Blue-black hindwing margin */}
    <path d={W.lh} fill="none" stroke="#111" strokeWidth="7" opacity="0.6"/>
    <path d={W.rh} fill="none" stroke="#111" strokeWidth="7" opacity="0.6"/>
  </Base>;
}

// 2. KLEINER FUCHS
function SVG_kleiner_fuchs() {
  const o = '#DD6600';
  return <Base bg="#FFF8F0">
    <path d={W.lf} fill={o}/><path d={W.rf} fill={o}/>
    <path d={W.lh} fill="#CC5500"/><path d={W.rh} fill="#CC5500"/>
    {/* Black costal blotches on forewing */}
    <rect x="50" y="46" width="14" height="16" rx="3" fill="#111" transform="rotate(-20,57,54)"/>
    <rect x="72" y="40" width="12" height="14" rx="3" fill="#111" transform="rotate(-15,78,47)"/>
    <rect x="92" y="38" width="10" height="12" rx="3" fill="#111" transform="rotate(-10,97,44)"/>
    <rect x="148" y="38" width="10" height="12" rx="3" fill="#111" transform="rotate(10,153,44)"/>
    <rect x="166" y="40" width="12" height="14" rx="3" fill="#111" transform="rotate(15,172,47)"/>
    <rect x="186" y="46" width="14" height="16" rx="3" fill="#111" transform="rotate(20,193,54)"/>
    {/* White costal spots */}
    <circle cx="38" cy="58" r="7" fill="#FFF" opacity="0.9"/>
    <circle cx="202" cy="58" r="7" fill="#FFF" opacity="0.9"/>
    {/* Blue marginal spots on all wings */}
    {[52,66,80,94,108].map(x => <circle key={x} cx={x} cy={96} r={3} fill="#4455BB" opacity="0.9"/>)}
    {[132,146,160,174,188].map(x => <circle key={x} cx={x} cy={96} r={3} fill="#4455BB" opacity="0.9"/>)}
    {[52,65,78].map(x => <circle key={x} cx={x} cy={148} r={3} fill="#4455BB" opacity="0.9"/>)}
    {[162,175,188].map(x => <circle key={x} cx={x} cy={148} r={3} fill="#4455BB" opacity="0.9"/>)}
    {/* Black inner border */}
    <path d={W.lf} fill="none" stroke="#111" strokeWidth="5" opacity="0.4"/>
    <path d={W.rf} fill="none" stroke="#111" strokeWidth="5" opacity="0.4"/>
  </Base>;
}

// 3. ADMIRAL
function SVG_admiral() {
  return <Base bg="#F0F0F8">
    <path d={W.lf} fill="#111"/><path d={W.rf} fill="#111"/>
    <path d={W.lh} fill="#111"/><path d={W.rh} fill="#111"/>
    {/* Red transverse band on forewings */}
    <path d="M58,58 L95,90 L110,90 L80,52Z" fill="#CC0022"/>
    <path d="M182,58 L145,90 L130,90 L160,52Z" fill="#CC0022"/>
    {/* Red marginal band on hindwings */}
    <path d="M47,128 Q65,118 115,100 L116,106 Q66,124 50,138Z" fill="#CC0022"/>
    <path d="M193,128 Q175,118 125,100 L124,106 Q174,124 190,138Z" fill="#CC0022"/>
    {/* White apical spots */}
    <circle cx="40" cy="60" r="7" fill="#FFF" opacity="0.95"/>
    <circle cx="55" cy="50" r="5" fill="#FFF" opacity="0.85"/>
    <circle cx="200" cy="60" r="7" fill="#FFF" opacity="0.95"/>
    <circle cx="185" cy="50" r="5" fill="#FFF" opacity="0.85"/>
    {/* Blue subterminal spots on hindwing */}
    <circle cx="68" cy="148" r="5" fill="#4466DD" opacity="0.8"/>
    <circle cx="84" cy="153" r="5" fill="#4466DD" opacity="0.8"/>
    <circle cx="172" cy="148" r="5" fill="#4466DD" opacity="0.8"/>
    <circle cx="156" cy="153" r="5" fill="#4466DD" opacity="0.8"/>
  </Base>;
}

// 4. ZITRONENFALTER
function SVG_zitronenfalter() {
  // More pointed wing shape
  const lf2 = "M117,92 C110,80 90,50 60,42 C38,36 22,52 26,72 C30,88 75,100 117,92Z";
  const rf2 = "M123,92 C130,80 150,50 180,42 C202,36 218,52 214,72 C210,88 165,100 123,92Z";
  const lh2 = "M116,98 C100,108 60,112 48,128 C40,140 55,152 80,148 C104,144 115,110 116,98Z";
  const rh2 = "M124,98 C140,108 180,112 192,128 C200,140 185,152 160,148 C136,144 125,110 124,98Z";
  return <Base bg="#FFFDF0">
    <path d={lf2} fill="#F0DC00"/><path d={rf2} fill="#F0DC00"/>
    <path d={lh2} fill="#E8D000"/><path d={rh2} fill="#E8D000"/>
    {/* Orange cell dot */}
    <circle cx="88" cy="70" r="5" fill="#E08000" opacity="0.8"/>
    <circle cx="152" cy="70" r="5" fill="#E08000" opacity="0.8"/>
    {/* Subtle vein lines */}
    <path d="M117,92 L65,52" stroke="#C8B800" strokeWidth="1" fill="none" opacity="0.5"/>
    <path d="M117,92 L35,68" stroke="#C8B800" strokeWidth="1" fill="none" opacity="0.5"/>
    <path d="M123,92 L175,52" stroke="#C8B800" strokeWidth="1" fill="none" opacity="0.5"/>
    <path d="M123,92 L205,68" stroke="#C8B800" strokeWidth="1" fill="none" opacity="0.5"/>
    {/* Wing outline */}
    <path d={lf2} fill="none" stroke="#C8B800" strokeWidth="1.5" opacity="0.5"/>
    <path d={rf2} fill="none" stroke="#C8B800" strokeWidth="1.5" opacity="0.5"/>
  </Base>;
}

// 5. GROSSES OCHSENAUGE
function SVG_grosses_ochsenauge() {
  return <Base bg="#FDF5EC">
    <path d={W.lf} fill="#7A5028"/><path d={W.rf} fill="#7A5028"/>
    <path d={W.lh} fill="#6A4020"/><path d={W.rh} fill="#6A4020"/>
    {/* Orange patch on forewing */}
    <ellipse cx="74" cy="72" rx="28" ry="20" fill="#C87830" opacity="0.9"/>
    <ellipse cx="166" cy="72" rx="28" ry="20" fill="#C87830" opacity="0.9"/>
    {/* Eyespot */}
    <circle cx="68" cy="70" r="9" fill="#111"/>
    <circle cx="68" cy="70" r="5" fill="#FFF"/>
    <circle cx="68" cy="70" r="2.5" fill="#111"/>
    <circle cx="162" cy="70" r="9" fill="#111"/>
    <circle cx="162" cy="70" r="5" fill="#FFF"/>
    <circle cx="162" cy="70" r="2.5" fill="#111"/>
  </Base>;
}

// 6. SCHORNSTEINFEGER
function SVG_schornsteinfeger() {
  return <Base bg="#F0EEF0">
    <path d={W.lf} fill="#222018"/><path d={W.rf} fill="#222018"/>
    <path d={W.lh} fill="#1A1810"/><path d={W.rh} fill="#1A1810"/>
    {/* Small yellowish eyespots */}
    <circle cx="68" cy="76" r="8" fill="#8A7830"/>
    <circle cx="68" cy="76" r="5" fill="#111"/>
    <circle cx="172" cy="76" r="8" fill="#8A7830"/>
    <circle cx="172" cy="76" r="5" fill="#111"/>
    <circle cx="62" cy="134" r="7" fill="#8A7830"/>
    <circle cx="62" cy="134" r="4" fill="#111"/>
    <circle cx="178" cy="134" r="7" fill="#8A7830"/>
    <circle cx="178" cy="134" r="4" fill="#111"/>
    <circle cx="80" cy="148" r="6" fill="#8A7830"/>
    <circle cx="80" cy="148" r="3.5" fill="#111"/>
    <circle cx="160" cy="148" r="6" fill="#8A7830"/>
    <circle cx="160" cy="148" r="3.5" fill="#111"/>
    {/* Slight brown sheen */}
    <path d={W.lf} fill="none" stroke="#4A3825" strokeWidth="3" opacity="0.4"/>
    <path d={W.rf} fill="none" stroke="#4A3825" strokeWidth="3" opacity="0.4"/>
  </Base>;
}

// 7. KLEINES WIESENVÖGELCHEN
function SVG_kleines_wiesenvogelchen() {
  // Smaller wings
  const lf2 = "M117,92 C108,78 82,52 54,60 C36,66 40,88 62,96 C84,104 110,95 117,92Z";
  const rf2 = "M123,92 C132,78 158,52 186,60 C204,66 200,88 178,96 C156,104 130,95 123,92Z";
  const lh2 = "M116,98 C104,106 70,110 60,124 C54,136 70,144 90,140 C108,136 115,108 116,98Z";
  const rh2 = "M124,98 C136,106 170,110 180,124 C186,136 170,144 150,140 C132,136 125,108 124,98Z";
  return <Base bg="#FFFAEC">
    <path d={lf2} fill="#C8903A"/><path d={rf2} fill="#C8903A"/>
    <path d={lh2} fill="#B07828"/><path d={rh2} fill="#B07828"/>
    {/* Pale orange cell area */}
    <ellipse cx="82" cy="76" rx="20" ry="14" fill="#E0B060" opacity="0.7"/>
    <ellipse cx="158" cy="76" rx="20" ry="14" fill="#E0B060" opacity="0.7"/>
    {/* Tiny eyespot */}
    <circle cx="76" cy="74" r="6" fill="#111"/>
    <circle cx="76" cy="74" r="3.5" fill="#FFF"/>
    <circle cx="76" cy="74" r="1.5" fill="#111"/>
    <circle cx="164" cy="74" r="6" fill="#111"/>
    <circle cx="164" cy="74" r="3.5" fill="#FFF"/>
    <circle cx="164" cy="74" r="1.5" fill="#111"/>
    {/* Pale fringe */}
    <path d={lf2} fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.6"/>
    <path d={rf2} fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.6"/>
  </Base>;
}

// 8. DISTELFALTER
function SVG_distelfalter() {
  const o = '#CC7020';
  return <Base bg="#FFF6EE">
    <path d={W.lf} fill={o}/><path d={W.rf} fill={o}/>
    <path d={W.lh} fill="#B06010"/><path d={W.rh} fill="#B06010"/>
    {/* Black costal pattern */}
    <path d="M26,52 L75,44 L100,68 L117,92" stroke="#111" strokeWidth="16" fill="none" opacity="0.55" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M214,52 L165,44 L140,68 L123,92" stroke="#111" strokeWidth="16" fill="none" opacity="0.55" strokeLinecap="round" strokeLinejoin="round"/>
    {/* White apical spots */}
    <circle cx="38" cy="58" r="7" fill="#FFF" opacity="0.95"/>
    <circle cx="52" cy="50" r="5" fill="#FFF" opacity="0.85"/>
    <circle cx="202" cy="58" r="7" fill="#FFF" opacity="0.95"/>
    <circle cx="188" cy="50" r="5" fill="#FFF" opacity="0.85"/>
    {/* Black cell spots */}
    <circle cx="86" cy="76" r="5" fill="#111"/>
    <circle cx="154" cy="76" r="5" fill="#111"/>
    {/* Marginal spots on hindwing */}
    {[58,74,90].map(x => <circle key={x} cx={x} cy={148} r={3.5} fill="#111" opacity="0.7"/>)}
    {[150,166,182].map(x => <circle key={x} cx={x} cy={148} r={3.5} fill="#111" opacity="0.7"/>)}
  </Base>;
}

// 9. GROSSER KOHLWEISSLING
function SVG_grosser_kohlweissling() {
  return <Base bg="#F0F8FF">
    <path d={W.lf} fill="#F4F4F0"/><path d={W.rf} fill="#F4F4F0"/>
    <path d={W.lh} fill="#EEEEE8"/><path d={W.rh} fill="#EEEEE8"/>
    {/* Large black apex patch */}
    <path d="M26,52 L90,42 L117,92 L50,99Z" fill="#222"/>
    <path d="M214,52 L150,42 L123,92 L190,99Z" fill="#222"/>
    {/* Black spots on hindwing */}
    <ellipse cx="72" cy="108" rx="8" ry="9" fill="#333"/>
    <ellipse cx="168" cy="108" rx="8" ry="9" fill="#333"/>
    <ellipse cx="80" cy="126" rx="7" ry="7" fill="#333"/>
    <ellipse cx="160" cy="126" rx="7" ry="7" fill="#333"/>
    {/* Wing outline */}
    <path d={W.lf} fill="none" stroke="#AAA" strokeWidth="1.5"/>
    <path d={W.rf} fill="none" stroke="#AAA" strokeWidth="1.5"/>
    <path d={W.lh} fill="none" stroke="#AAA" strokeWidth="1.5"/>
    <path d={W.rh} fill="none" stroke="#AAA" strokeWidth="1.5"/>
  </Base>;
}

// 10. KLEINER KOHLWEISSLING
function SVG_kleiner_kohlweissling() {
  const lf2 = "M117,92 C106,76 76,44 40,56 C22,64 26,90 55,98 C82,105 110,95 117,92Z";
  const rf2 = "M123,92 C134,76 164,44 200,56 C218,64 214,90 185,98 C158,105 130,95 123,92Z";
  const lh2 = "M116,98 C100,108 58,114 48,132 C42,146 64,154 90,148 C110,142 116,110 116,98Z";
  const rh2 = "M124,98 C140,108 182,114 192,132 C198,146 176,154 150,148 C130,142 124,110 124,98Z";
  return <Base bg="#F4F8FC">
    <path d={lf2} fill="#F2F2EE"/><path d={rf2} fill="#F2F2EE"/>
    <path d={lh2} fill="#EBEBEA"/><path d={rh2} fill="#EBEBEA"/>
    {/* Smaller black apex */}
    <path d="M40,56 L88,46 L117,92 L55,98Z" fill="#333" opacity="0.85"/>
    <path d="M200,56 L152,46 L123,92 L185,98Z" fill="#333" opacity="0.85"/>
    {/* One black spot per hindwing */}
    <ellipse cx="76" cy="112" rx="7" ry="7" fill="#333"/>
    <ellipse cx="164" cy="112" rx="7" ry="7" fill="#333"/>
    {/* Wing outline */}
    <path d={lf2} fill="none" stroke="#BBB" strokeWidth="1.5"/>
    <path d={rf2} fill="none" stroke="#BBB" strokeWidth="1.5"/>
  </Base>;
}

// 11. GRÜNADER-WEISSLING
function SVG_gruenader_weissling() {
  return <Base bg="#F0FBF4">
    <path d={W.lf} fill="#F0F2EE"/><path d={W.rf} fill="#F0F2EE"/>
    <path d={W.lh} fill="#E4EDE4"/><path d={W.rh} fill="#E4EDE4"/>
    {/* Green veins on hindwing */}
    <path d="M116,98 L80,130 L65,148" stroke="#4A9060" strokeWidth="2.5" fill="none" opacity="0.8"/>
    <path d="M116,100 L75,118 L58,138" stroke="#4A9060" strokeWidth="2" fill="none" opacity="0.7"/>
    <path d="M116,103 L90,140 L80,152" stroke="#4A9060" strokeWidth="2" fill="none" opacity="0.7"/>
    <path d="M124,98 L160,130 L175,148" stroke="#4A9060" strokeWidth="2.5" fill="none" opacity="0.8"/>
    <path d="M124,100 L165,118 L182,138" stroke="#4A9060" strokeWidth="2" fill="none" opacity="0.7"/>
    <path d="M124,103 L150,140 L160,152" stroke="#4A9060" strokeWidth="2" fill="none" opacity="0.7"/>
    {/* Small apex grey */}
    <path d="M26,52 L70,46 L100,72 L117,92 L50,99Z" fill="#555" opacity="0.3"/>
    <path d="M214,52 L170,46 L140,72 L123,92 L190,99Z" fill="#555" opacity="0.3"/>
    <path d={W.lf} fill="none" stroke="#AAA" strokeWidth="1.5"/>
    <path d={W.rf} fill="none" stroke="#AAA" strokeWidth="1.5"/>
    <path d={W.lh} fill="none" stroke="#8CAA8C" strokeWidth="1.5"/>
    <path d={W.rh} fill="none" stroke="#8CAA8C" strokeWidth="1.5"/>
  </Base>;
}

// 12. LANDKÄRTCHEN (spring form – orange)
function SVG_landkaertchen() {
  const lf2 = "M117,92 C108,78 82,52 54,60 C36,68 42,90 66,98 C90,106 110,95 117,92Z";
  const rf2 = "M123,92 C132,78 158,52 186,60 C204,68 198,90 174,98 C150,106 130,95 123,92Z";
  const lh2 = "M116,98 C104,108 68,112 60,128 C54,142 72,150 94,146 C112,142 116,110 116,98Z";
  const rh2 = "M124,98 C136,108 172,112 180,128 C186,142 168,150 146,146 C128,142 124,110 124,98Z";
  const nLines = ['#111'];
  return <Base bg="#FFF4EC">
    <path d={lf2} fill="#D85500"/><path d={rf2} fill="#D85500"/>
    <path d={lh2} fill="#CC4800"/><path d={rh2} fill="#CC4800"/>
    {/* Black lattice / network pattern */}
    <path d="M66,60 L80,76 L95,68 L110,80 L117,92" stroke="#111" strokeWidth="2" fill="none" opacity="0.7"/>
    <path d="M54,78 L68,84 L80,76" stroke="#111" strokeWidth="2" fill="none" opacity="0.7"/>
    <path d="M68,84 L72,98" stroke="#111" strokeWidth="2" fill="none" opacity="0.6"/>
    <path d="M174,60 L160,76 L145,68 L130,80 L123,92" stroke="#111" strokeWidth="2" fill="none" opacity="0.7"/>
    <path d="M186,78 L172,84 L160,76" stroke="#111" strokeWidth="2" fill="none" opacity="0.7"/>
    <path d="M172,84 L168,98" stroke="#111" strokeWidth="2" fill="none" opacity="0.6"/>
    {/* Hindwing lines */}
    <path d="M62,110 L72,128 L80,138" stroke="#111" strokeWidth="1.5" fill="none" opacity="0.6"/>
    <path d="M72,112 L80,128" stroke="#111" strokeWidth="1.5" fill="none" opacity="0.6"/>
    <path d="M178,110 L168,128 L160,138" stroke="#111" strokeWidth="1.5" fill="none" opacity="0.6"/>
    {/* White border */}
    <path d={lf2} fill="none" stroke="#EEE" strokeWidth="3" opacity="0.5"/>
    <path d={rf2} fill="none" stroke="#EEE" strokeWidth="3" opacity="0.5"/>
  </Base>;
}

// 13. BRAUNER WALDVOGEL
function SVG_brauner_waldvogel() {
  return <Base bg="#F8F4EE">
    <path d={W.lf} fill="#5A3C18"/><path d={W.rf} fill="#5A3C18"/>
    <path d={W.lh} fill="#4A3010"/><path d={W.rh} fill="#4A3010"/>
    {/* Cream spots in rows */}
    {[[50,58],[64,52],[78,50],[92,52],[106,56]].map(([x,y],i) => (
      <ellipse key={i} cx={x} cy={y} rx="9" ry="7" fill="#D4B880" opacity="0.85"/>
    ))}
    {[[134,56],[148,52],[162,50],[176,52],[190,58]].map(([x,y],i) => (
      <ellipse key={i} cx={x} cy={y} rx="9" ry="7" fill="#D4B880" opacity="0.85"/>
    ))}
    {/* Eyespots on forewing */}
    <circle cx="68" cy="70" r="9" fill="#D4B880"/>
    <circle cx="68" cy="70" r="6" fill="#111"/>
    <circle cx="68" cy="70" r="3" fill="#D4B880"/>
    <circle cx="172" cy="70" r="9" fill="#D4B880"/>
    <circle cx="172" cy="70" r="6" fill="#111"/>
    <circle cx="172" cy="70" r="3" fill="#D4B880"/>
    {/* Spots on hindwing */}
    {[[58,120],[72,134],[86,144]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="6" fill="#D4B880" opacity="0.7"/>
    ))}
    {[[182,120],[168,134],[154,144]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="6" fill="#D4B880" opacity="0.7"/>
    ))}
  </Base>;
}

// 14. HAUHECHEL-BLÄULING
function SVG_hauhechel_blaeuling() {
  const lf2 = "M117,92 C108,78 86,54 58,62 C40,68 44,90 66,98 C88,106 110,95 117,92Z";
  const rf2 = "M123,92 C132,78 154,54 182,62 C200,68 196,90 174,98 C152,106 130,95 123,92Z";
  const lh2 = "M116,98 C104,108 68,112 60,126 C54,140 70,148 92,144 C110,140 115,110 116,98Z";
  const rh2 = "M124,98 C136,108 172,112 180,126 C186,140 170,148 148,144 C130,140 125,110 124,98Z";
  return <Base bg="#EEF4FF">
    <path d={lf2} fill="#1E6FE8"/><path d={rf2} fill="#1E6FE8"/>
    <path d={lh2} fill="#1860CC"/><path d={rh2} fill="#1860CC"/>
    {/* Black border */}
    <path d={lf2} fill="none" stroke="#111" strokeWidth="5" opacity="0.5"/>
    <path d={rf2} fill="none" stroke="#111" strokeWidth="5" opacity="0.5"/>
    <path d={lh2} fill="none" stroke="#111" strokeWidth="4" opacity="0.5"/>
    <path d={rh2} fill="none" stroke="#111" strokeWidth="4" opacity="0.5"/>
    {/* White fringe hint */}
    <path d={lf2} fill="none" stroke="#FFF" strokeWidth="2" opacity="0.5" strokeDasharray="3,3"/>
    <path d={rf2} fill="none" stroke="#FFF" strokeWidth="2" opacity="0.5" strokeDasharray="3,3"/>
  </Base>;
}

// 15. MÄDESÜSS-PERLMUTTERFALTER
function SVG_maedessues_perlmutterfalter() {
  return <Base bg="#FFF8EC">
    <path d={W.lf} fill="#C07818"/><path d={W.rf} fill="#C07818"/>
    <path d={W.lh} fill="#A86010"/><path d={W.rh} fill="#A86010"/>
    {/* Black network/cell pattern */}
    {[[70,58],[86,52],[100,62],[90,74],[72,76]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="3" fill="#111" opacity="0.6"/>
    ))}
    {[[170,58],[154,52],[140,62],[150,74],[168,76]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="3" fill="#111" opacity="0.6"/>
    ))}
    <path d="M72,76 L86,52 L100,62 L90,74Z" stroke="#111" strokeWidth="1.5" fill="none" opacity="0.5"/>
    <path d="M168,76 L154,52 L140,62 L150,74Z" stroke="#111" strokeWidth="1.5" fill="none" opacity="0.5"/>
    {/* Pearl spots on hindwing */}
    {[[58,114],[70,126],[82,138],[96,148]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="5" fill="#FFE8A0" opacity="0.9"/>
    ))}
    {[[182,114],[170,126],[158,138],[144,148]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="5" fill="#FFE8A0" opacity="0.9"/>
    ))}
  </Base>;
}

// 16. SCHWALBENSCHWANZ
function SVG_schwalbenschwanz() {
  return <Base bg="#FFFFF0">
    <path d={W.lf} fill="#F0D820"/><path d={W.rf} fill="#F0D820"/>
    <path d={W.lhT} fill="#E8CC10"/><path d={W.rhT} fill="#E8CC10"/>
    {/* Bold black markings on forewing */}
    <path d="M26,52 L95,44 L117,92 L50,99Z" fill="#111" opacity="0.75"/>
    <path d="M214,52 L145,44 L123,92 L190,99Z" fill="#111" opacity="0.75"/>
    <path d="M117,92 L100,78 L86,82 L80,92" stroke="#111" strokeWidth="8" fill="none" opacity="0.5"/>
    <path d="M123,92 L140,78 L154,82 L160,92" stroke="#111" strokeWidth="8" fill="none" opacity="0.5"/>
    {/* Yellow band through black */}
    <path d="M68,58 L80,74 L110,68 L117,92" stroke="#F0D820" strokeWidth="6" fill="none" opacity="0.7"/>
    <path d="M172,58 L160,74 L130,68 L123,92" stroke="#F0D820" strokeWidth="6" fill="none" opacity="0.7"/>
    {/* Blue on hindwing */}
    <path d="M46,118 Q65,108 115,99 L116,106 Q66,115 50,130Z" fill="#4466DD" opacity="0.8"/>
    <path d="M194,118 Q175,108 125,99 L124,106 Q174,115 190,130Z" fill="#4466DD" opacity="0.8"/>
    {/* Red eyespot near tail */}
    <circle cx="68" cy="152" r="8" fill="#CC0000"/>
    <circle cx="68" cy="152" r="5" fill="#FFAA00"/>
    <circle cx="68" cy="152" r="2.5" fill="#000"/>
    <circle cx="172" cy="152" r="8" fill="#CC0000"/>
    <circle cx="172" cy="152" r="5" fill="#FFAA00"/>
    <circle cx="172" cy="152" r="2.5" fill="#000"/>
    {/* Black border on all wings */}
    <path d={W.lhT} fill="none" stroke="#111" strokeWidth="6" opacity="0.7"/>
    <path d={W.rhT} fill="none" stroke="#111" strokeWidth="6" opacity="0.7"/>
  </Base>;
}

const SVG_MAP = {
  'tagpfauenauge': SVG_tagpfauenauge,
  'kleiner-fuchs': SVG_kleiner_fuchs,
  'admiral': SVG_admiral,
  'zitronenfalter': SVG_zitronenfalter,
  'grosses-ochsenauge': SVG_grosses_ochsenauge,
  'schornsteinfeger': SVG_schornsteinfeger,
  'kleines-wiesenvogelchen': SVG_kleines_wiesenvogelchen,
  'distelfalter': SVG_distelfalter,
  'grosser-kohlweissling': SVG_grosser_kohlweissling,
  'kleiner-kohlweissling': SVG_kleiner_kohlweissling,
  'gruenader-weissling': SVG_gruenader_weissling,
  'landkaertchen': SVG_landkaertchen,
  'brauner-waldvogel': SVG_brauner_waldvogel,
  'hauhechel-blaeuling': SVG_hauhechel_blaeuling,
  'maedessues-perlmutterfalter': SVG_maedessues_perlmutterfalter,
  'schwalbenschwanz': SVG_schwalbenschwanz,
};

function ButterflyIllustration({ id, style }) {
  const Comp = SVG_MAP[id];
  if (!Comp) return <svg viewBox="0 0 240 190" style={style}><rect width="240" height="190" fill="#EEE" rx="16"/></svg>;
  return <div style={{ width: '100%', height: '100%', ...style }}><Comp /></div>;
}

Object.assign(window, { ButterflyIllustration });
