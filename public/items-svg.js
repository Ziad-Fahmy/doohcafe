/**
 * High-craft studio SVG generator for Dooh Cafe menu items.
 * Produces crisp, shaded vector illustrations as data URIs for instant rendering
 * across panes, hero stage, thumbnail rail, grid cards, and order showcase.
 */
(function (global) {
  function svgUri(inner, w = 360, h = 420) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function hotCup({ liquidTop, liquidMid, foamColor = '#F7EFE4', art = 'heart', cupColor = '#FBFAF8', saucer = true, tall = false }) {
    const cy = tall ? 130 : 155;
    const ch = tall ? 195 : 165;
    const cw = tall ? 190 : 210;
    const cx = 180;
    const left = cx - cw / 2;
    const right = cx + cw / 2;
    const artSvg =
      art === 'heart'
        ? `<path d="M180 ${cy + 14} C166 ${cy - 4},148 ${cy + 6},162 ${cy + 20} L180 ${cy + 34} L198 ${cy + 20} C212 ${cy + 6},194 ${cy - 4},180 ${cy + 14} Z" fill="${foamColor}" opacity="0.92"/>`
        : art === 'rosetta'
        ? `<g fill="${foamColor}" opacity="0.9">
             <ellipse cx="180" cy="${cy + 14}" rx="28" ry="8"/>
             <ellipse cx="180" cy="${cy + 24}" rx="20" ry="6"/>
             <ellipse cx="180" cy="${cy + 32}" rx="11" ry="4"/>
             <path d="M178 ${cy + 6} L182 ${cy + 6} L181 ${cy + 36} L179 ${cy + 36} Z"/>
           </g>`
        : art === 'cocoa'
        ? `<g opacity="0.45" fill="#5A2D1E">
             <circle cx="164" cy="${cy + 16}" r="2.2"/><circle cx="192" cy="${cy + 18}" r="1.8"/>
             <circle cx="176" cy="${cy + 24}" r="2.4"/><circle cx="186" cy="${cy + 12}" r="1.6"/>
             <circle cx="170" cy="${cy + 12}" r="1.5"/><circle cx="198" cy="${cy + 23}" r="2"/>
           </g>`
        : '';

    return svgUri(`
      <defs>
        <linearGradient id="cupG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#E7E2DC"/>
          <stop offset="28%" stop-color="${cupColor}"/>
          <stop offset="78%" stop-color="#F2EDE7"/>
          <stop offset="100%" stop-color="#D4CDC5"/>
        </linearGradient>
        <radialGradient id="liqG" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="${liquidTop}"/>
          <stop offset="100%" stop-color="${liquidMid}"/>
        </radialGradient>
        <linearGradient id="saucerG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#D6CFC7"/>
          <stop offset="50%" stop-color="#FBFAF8"/>
          <stop offset="100%" stop-color="#C9C1B8"/>
        </linearGradient>
        <radialGradient id="shadowG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(52,51,47,0.34)"/>
          <stop offset="100%" stop-color="rgba(52,51,47,0)"/>
        </radialGradient>
      </defs>
      <ellipse cx="180" cy="368" rx="115" ry="20" fill="url(#shadowG)"/>
      ${saucer ? `<ellipse cx="180" cy="346" rx="120" ry="24" fill="url(#saucerG)" stroke="#D9D2CA" stroke-width="1.5"/>
                  <ellipse cx="180" cy="342" rx="74" ry="13" fill="#DFD8D0"/>` : ''}
      <!-- Handle -->
      <path d="M${right - 8} ${cy + 34} C${right + 44} ${cy + 32}, ${right + 42} ${cy + 105}, ${right - 16} ${cy + 108}"
            fill="none" stroke="url(#cupG)" stroke-width="18" stroke-linecap="round"/>
      <path d="M${right - 8} ${cy + 34} C${right + 44} ${cy + 32}, ${right + 42} ${cy + 105}, ${right - 16} ${cy + 108}"
            fill="none" stroke="rgba(52,51,47,0.10)" stroke-width="3" stroke-linecap="round"/>
      <!-- Cup Body -->
      <path d="M${left} ${cy + 16} Q${left + 12} ${cy + ch} ${cx} ${cy + ch} Q${right - 12} ${cy + ch} ${right} ${cy + 16} Z"
            fill="url(#cupG)"/>
      <!-- Rim -->
      <ellipse cx="${cx}" cy="${cy + 16}" rx="${cw / 2}" ry="30" fill="#FBFAF8" stroke="#E2DCD4" stroke-width="2"/>
      <!-- Coffee Surface -->
      <ellipse cx="${cx}" cy="${cy + 19}" rx="${cw / 2 - 10}" ry="24" fill="url(#liqG)"/>
      <!-- Foam Ring -->
      <ellipse cx="${cx}" cy="${cy + 19}" rx="${cw / 2 - 20}" ry="18" fill="none" stroke="${foamColor}" stroke-width="6" opacity="0.55"/>
      ${artSvg}
      <!-- Specular highlight on cup -->
      <path d="M${left + 22} ${cy + 46} Q${left + 26} ${cy + ch - 30} ${left + 42} ${cy + ch - 18}"
            fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="7" stroke-linecap="round"/>
    `);
  }

  function icedGlass({ layers, ice = true, mint = false, passion = false, lime = false, straw = false }) {
    // Tall clear glass from y=72 to y=354
    const topW = 148;
    const botW = 114;
    const topY = 82;
    const botY = 352;
    const cx = 180;

    const layerRects = layers
      .map((l, idx) => {
        const y1 = topY + 26 + l.from * 238;
        const y2 = topY + 26 + l.to * 238;
        return `<rect x="90" y="${y1}" width="180" height="${y2 - y1 + 2}" fill="${l.color}" opacity="${l.opacity ?? 0.96}"/>`;
      })
      .join('');

    const iceSvg = ice
      ? `<g opacity="0.52">
           <rect x="128" y="106" width="40" height="38" rx="9" transform="rotate(-14 148 125)" fill="#FFFFFF" stroke="rgba(255,255,255,0.9)" stroke-width="1.5"/>
           <rect x="172" y="100" width="42" height="38" rx="9" transform="rotate(11 193 119)" fill="#FFFFFF" stroke="rgba(255,255,255,0.9)" stroke-width="1.5"/>
           <rect x="148" y="138" width="40" height="38" rx="9" transform="rotate(5 168 157)" fill="#FFFFFF" stroke="rgba(255,255,255,0.85)" stroke-width="1.5"/>
         </g>`
      : '';

    const mintSvg = mint
      ? `<g>
           <path d="M168 98 C148 64, 180 42, 194 74 C196 86, 182 96, 168 98 Z" fill="#3D7A42"/>
           <path d="M182 102 C196 68, 228 62, 222 92 C216 106, 196 108, 182 102 Z" fill="#4E9452"/>
           <path d="M150 148 C132 130, 140 110, 162 126 Z" fill="#3D7A42" opacity="0.85"/>
         </g>`
      : '';

    const limeSvg = lime
      ? `<g opacity="0.9">
           <circle cx="152" cy="196" r="24" fill="#9BCB5C" stroke="#538D2B" stroke-width="4"/>
           <circle cx="204" cy="242" r="22" fill="#A6D468" stroke="#538D2B" stroke-width="4"/>
         </g>`
      : '';

    const passionSvg = passion
      ? `<g>
           <ellipse cx="200" cy="112" rx="28" ry="20" transform="rotate(18 200 112)" fill="#722F37" stroke="#4B1921" stroke-width="3"/>
           <ellipse cx="200" cy="112" rx="20" ry="13" transform="rotate(18 200 112)" fill="#F3A738"/>
           <circle cx="195" cy="110" r="2.3" fill="#2B1A12"/><circle cx="204" cy="114" r="2.3" fill="#2B1A12"/>
           <circle cx="198" cy="117" r="2" fill="#2B1A12"/><circle cx="208" cy="108" r="2" fill="#2B1A12"/>
         </g>`
      : '';

    const strawSvg = straw
      ? `<path d="M214 32 L182 260" stroke="#914535" stroke-width="9" stroke-linecap="round"/>`
      : '';

    return svgUri(`
      <defs>
        <clipPath id="glassClip">
          <path d="M${cx - topW / 2 + 6} ${topY + 12} L${cx - botW / 2 + 6} ${botY - 8} Q${cx} ${botY + 6} ${cx + botW / 2 - 6} ${botY - 8} L${cx + topW / 2 - 6} ${topY + 12} Z"/>
        </clipPath>
        <radialGradient id="gShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(52,51,47,0.32)"/>
          <stop offset="100%" stop-color="rgba(52,51,47,0)"/>
        </radialGradient>
        <linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="rgba(255,255,255,0.52)"/>
          <stop offset="18%" stop-color="rgba(255,255,255,0.12)"/>
          <stop offset="82%" stop-color="rgba(255,255,255,0.06)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0.36)"/>
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="368" rx="82" ry="15" fill="url(#gShadow)"/>
      ${strawSvg}
      <!-- Liquid inside clipped glass -->
      <g clip-path="url(#glassClip)">
        ${layerRects}
        ${limeSvg}
        ${iceSvg}
      </g>
      ${mintSvg}
      ${passionSvg}
      <!-- Outer Glass Shell -->
      <path d="M${cx - topW / 2} ${topY} L${cx - botW / 2} ${botY} Q${cx} ${botY + 14} ${cx + botW / 2} ${botY} L${cx + topW / 2} ${topY}"
            fill="url(#glassShine)" stroke="rgba(255,255,255,0.78)" stroke-width="3.5"/>
      <ellipse cx="${cx}" cy="${topY}" rx="${topW / 2}" ry="14" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.85)" stroke-width="2.5"/>
      <!-- Vertical specular highlight -->
      <path d="M${cx - topW / 2 + 16} ${topY + 24} L${cx - botW / 2 + 15} ${botY - 22}"
            stroke="rgba(255,255,255,0.55)" stroke-width="7" stroke-linecap="round"/>
    `);
  }

  function istikanTea({ liquid = '#9E2B1C', mint = false }) {
    return svgUri(`
      <defs>
        <radialGradient id="teaSh" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(52,51,47,0.32)"/>
          <stop offset="100%" stop-color="rgba(52,51,47,0)"/>
        </radialGradient>
        <linearGradient id="teaLiq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${liquid}"/>
          <stop offset="100%" stop-color="#5C130C"/>
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="364" rx="98" ry="18" fill="url(#teaSh)"/>
      <ellipse cx="180" cy="342" rx="102" ry="20" fill="#F2EFEA" stroke="#D5CEC6" stroke-width="2"/>
      <!-- Waist glass silhouette -->
      <path d="M122 128 Q138 220 132 275 Q128 320 142 338 L218 338 Q232 320 228 275 Q222 220 238 128 Z"
            fill="rgba(255,255,255,0.28)" stroke="rgba(255,255,255,0.88)" stroke-width="3"/>
      <path d="M127 154 Q141 224 136 274 Q133 315 145 332 L215 332 Q227 315 224 274 Q219 224 233 154 Z"
            fill="url(#teaLiq)" opacity="0.9"/>
      ${mint ? `<path d="M168 158 C154 128, 182 114, 192 142 C194 152, 180 160, 168 158 Z" fill="#448C48"/>` : ''}
      <ellipse cx="180" cy="128" rx="58" ry="13" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.9)" stroke-width="2.5"/>
      <path d="M138 164 Q148 226 144 304" stroke="rgba(255,255,255,0.55)" stroke-width="6" stroke-linecap="round" fill="none"/>
    `);
  }

  function croissantSvg() {
    return svgUri(`
      <defs>
        <radialGradient id="crSh" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(52,51,47,0.34)"/>
          <stop offset="100%" stop-color="rgba(52,51,47,0)"/>
        </radialGradient>
        <linearGradient id="crBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F2BD6D"/>
          <stop offset="50%" stop-color="#D38534"/>
          <stop offset="100%" stop-color="#9A5318"/>
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="316" rx="134" ry="26" fill="url(#crSh)"/>
      <g transform="translate(0, 26)">
        <path d="M52 248 C48 212, 86 168, 134 154 C168 144, 210 144, 246 158 C294 176, 318 216, 306 248 C292 264, 266 254, 246 242 C216 226, 152 226, 114 244 C88 256, 62 262, 52 248 Z"
              fill="url(#crBody)" stroke="#884412" stroke-width="2"/>
        <!-- Flaky ridges -->
        <path d="M126 158 C118 188, 120 218, 128 238" stroke="#8E4A16" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M178 148 C176 184, 178 212, 182 232" stroke="#8E4A16" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <path d="M232 156 C238 186, 238 214, 232 236" stroke="#8E4A16" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M150 162 Q180 154 206 164" stroke="#FAD79C" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.75"/>
      </g>
    `);
  }

  function cookieSvg() {
    return svgUri(`
      <defs>
        <radialGradient id="ckSh" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(52,51,47,0.34)"/>
          <stop offset="100%" stop-color="rgba(52,51,47,0)"/>
        </radialGradient>
        <radialGradient id="ckDough" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#E5B77E"/>
          <stop offset="70%" stop-color="#C6894A"/>
          <stop offset="100%" stop-color="#9B602B"/>
        </radialGradient>
      </defs>
      <ellipse cx="180" cy="348" rx="116" ry="20" fill="url(#ckSh)"/>
      <circle cx="180" cy="224" r="118" fill="url(#ckDough)" stroke="#8B5322" stroke-width="3"/>
      <!-- Chocolate chunks -->
      <path d="M126 168 Q144 156 154 174 Q146 190 128 184 Z" fill="#3D2216"/>
      <path d="M208 158 Q228 154 232 176 Q214 186 202 172 Z" fill="#4A2B1D"/>
      <path d="M168 214 Q192 204 198 228 Q180 242 162 230 Z" fill="#381E12"/>
      <path d="M110 236 Q128 228 134 248 Q118 260 104 248 Z" fill="#4A2B1D"/>
      <path d="M224 234 Q246 226 248 250 Q230 264 218 248 Z" fill="#3D2216"/>
      <path d="M164 274 Q184 268 188 290 Q170 298 156 286 Z" fill="#4A2B1D"/>
      <circle cx="150" cy="196" r="6" fill="#381E12"/>
      <circle cx="204" cy="202" r="5" fill="#4A2B1D"/>
    `);
  }

  function muffinSvg() {
    return svgUri(`
      <defs>
        <radialGradient id="mfSh" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(52,51,47,0.34)"/>
          <stop offset="100%" stop-color="rgba(52,51,47,0)"/>
        </radialGradient>
        <linearGradient id="mfTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#EFC282"/>
          <stop offset="100%" stop-color="#C98842"/>
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="356" rx="96" ry="18" fill="url(#mfSh)"/>
      <!-- Cupcake Liner -->
      <path d="M98 226 L118 338 Q180 352 242 338 L262 226 Z" fill="#E8D8C3" stroke="#C7B299" stroke-width="2"/>
      <path d="M126 232 L138 338 M154 234 L160 342 M180 234 L180 344 M206 234 L200 342 M234 232 L222 338"
            stroke="#CBB69D" stroke-width="2.5"/>
      <!-- Muffin Dome -->
      <path d="M84 226 C78 164, 124 114, 180 114 C236 114, 282 164, 276 226 Q230 242 180 240 Q130 242 84 226 Z"
            fill="url(#mfTop)"/>
      <!-- Raspberries / Berries -->
      <circle cx="144" cy="164" r="16" fill="#A62B3E"/>
      <circle cx="212" cy="156" r="15" fill="#B53348"/>
      <circle cx="182" cy="196" r="17" fill="#9A2437"/>
      <circle cx="122" cy="204" r="13" fill="#B53348"/>
      <circle cx="236" cy="202" r="14" fill="#A62B3E"/>
    `);
  }

  function honeyCakeSvg() {
    return svgUri(`
      <defs>
        <radialGradient id="hcSh" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(52,51,47,0.34)"/>
          <stop offset="100%" stop-color="rgba(52,51,47,0)"/>
        </radialGradient>
      </defs>
      <ellipse cx="180" cy="342" rx="116" ry="20" fill="url(#hcSh)"/>
      <path d="M82 288 L278 288 L278 176 L82 204 Z" fill="#C97F36"/>
      <path d="M82 204 L278 176 L210 138 L82 170 Z" fill="#F2C882"/>
      <!-- Cream Layers -->
      <path d="M82 224 L278 198 L278 212 L82 238 Z" fill="#FBFAF8"/>
      <path d="M82 254 L278 230 L278 244 L82 268 Z" fill="#FBFAF8"/>
    `);
  }

  global.DOOH_SVGS = {
    cappuccino: hotCup({ liquidTop: '#B57D53', liquidMid: '#7A4626', art: 'heart' }),
    latte: hotCup({ liquidTop: '#C59268', liquidMid: '#8A5835', art: 'rosetta', tall: true }),
    flatWhite: hotCup({ liquidTop: '#B1774E', liquidMid: '#703D1F', art: 'heart' }),
    mocha: hotCup({ liquidTop: '#6A3A24', liquidMid: '#3E1E10', art: 'cocoa' }),
    cortado: hotCup({ liquidTop: '#B87E52', liquidMid: '#6E3B1C', art: 'heart' }),
    saudiCoffee: hotCup({ liquidTop: '#C99846', liquidMid: '#8F631F', foamColor: '#E5BD72', art: 'none' }),
    icedMatchaStrawberry: icedGlass({
      layers: [
        { from: 0.04, to: 0.36, color: '#6E9A44' },
        { from: 0.36, to: 0.72, color: '#F6F2EB' },
        { from: 0.72, to: 1.0, color: '#B7343C' }
      ],
      ice: true
    }),
    icedSpanishLatte: icedGlass({
      layers: [
        { from: 0.04, to: 0.38, color: '#7D4826' },
        { from: 0.38, to: 0.74, color: '#E8D6BE' },
        { from: 0.74, to: 1.0, color: '#F7EFE2' }
      ],
      ice: true
    }),
    icedCaramelMacchiato: icedGlass({
      layers: [
        { from: 0.04, to: 0.34, color: '#9D5B2B' },
        { from: 0.34, to: 0.78, color: '#F3ECE0' },
        { from: 0.78, to: 1.0, color: '#D38B3C' }
      ],
      ice: true
    }),
    mojito: icedGlass({
      layers: [{ from: 0.04, to: 1.0, color: '#DDF0E0', opacity: 0.85 }],
      ice: true,
      mint: true,
      lime: true
    }),
    passionTea: icedGlass({
      layers: [
        { from: 0.04, to: 0.75, color: '#E69F38' },
        { from: 0.75, to: 1.0, color: '#C4721C' }
      ],
      ice: true,
      passion: true
    }),
    icedAmericano: icedGlass({
      layers: [
        { from: 0.04, to: 0.55, color: '#3E2214' },
        { from: 0.55, to: 1.0, color: '#5A3420' }
      ],
      ice: true
    }),
    redTea: istikanTea({ liquid: '#9E2B1C' }),
    moroccanTea: istikanTea({ liquid: '#C98A36', mint: true }),
    karak: hotCup({ liquidTop: '#C78B56', liquidMid: '#945B2D', foamColor: '#E5B789', art: 'none', tall: true }),
    croissant: croissantSvg(),
    cookie: cookieSvg(),
    muffin: muffinSvg(),
    honeyCake: honeyCakeSvg()
  };
})(window);
