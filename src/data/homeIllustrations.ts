export const valuesSvgEn = `<svg viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
  <defs>
    <linearGradient id="values-bg" x1="28" y1="20" x2="444" y2="454" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#EEF4FF"/>
      <stop offset="56%" stop-color="#F8FCFF"/>
      <stop offset="100%" stop-color="#FFF4EA"/>
    </linearGradient>
    <linearGradient id="values-line" x1="96" y1="96" x2="388" y2="386" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="52%" stop-color="#0FB79A"/>
      <stop offset="100%" stop-color="#FF8A4C"/>
    </linearGradient>
    <linearGradient id="values-core" x1="148" y1="148" x2="334" y2="336" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="#F7FBFF" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="values-blue" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(108 92) rotate(28) scale(170 148)">
      <stop stop-color="#2563EB" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#2563EB" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="values-green" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(376 130) rotate(138) scale(162 146)">
      <stop stop-color="#0FB79A" stop-opacity="0.20"/>
      <stop offset="1" stop-color="#0FB79A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="values-orange" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(244 374) rotate(90) scale(170 150)">
      <stop stop-color="#FF8A4C" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#FF8A4C" stop-opacity="0"/>
    </radialGradient>
    <filter id="values-shadow" x="-24" y="-24" width="528" height="528" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feDropShadow dx="0" dy="20" stdDeviation="28" flood-color="#2563EB" flood-opacity="0.12"/>
    </filter>
    <style>
      .values-card,
      .values-core-shell {
        transform-box: fill-box;
        transform-origin: center;
        animation: valuesFloat 9s ease-in-out infinite;
      }
      .values-card-b { animation-delay: -1.8s; }
      .values-card-c { animation-delay: -3.6s; }
      .values-dash {
        stroke-dasharray: 6 10;
        animation: valuesDash 18s linear infinite;
      }
      .values-pulse {
        transform-origin: center;
        animation: valuesPulse 4.8s ease-in-out infinite;
      }
      @keyframes valuesFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-7px); }
      }
      @keyframes valuesDash {
        from { stroke-dashoffset: 0; }
        to { stroke-dashoffset: -170; }
      }
      @keyframes valuesPulse {
        0%, 100% { opacity: .32; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.14); }
      }
    </style>
  </defs>
  <rect width="480" height="480" rx="36" fill="url(#values-bg)"/>
  <rect x="18" y="18" width="444" height="444" rx="28" stroke="rgba(37,99,235,0.12)"/>
  <circle cx="108" cy="92" r="126" fill="url(#values-blue)"/>
  <circle cx="376" cy="130" r="118" fill="url(#values-green)"/>
  <circle cx="244" cy="374" r="122" fill="url(#values-orange)"/>

  <g opacity="0.55">
    <circle cx="240" cy="220" r="112" stroke="url(#values-line)" stroke-opacity="0.14"/>
    <circle cx="240" cy="220" r="146" stroke="#2563EB" stroke-opacity="0.08"/>
    <circle cx="240" cy="220" r="80" stroke="#0FB79A" stroke-opacity="0.10"/>
  </g>

  <g stroke-linecap="round">
    <path class="values-dash" d="M164 138C184 156 198 170 212 182" stroke="url(#values-line)" stroke-width="2" stroke-opacity="0.34"/>
    <path class="values-dash" d="M316 148C294 164 282 175 268 186" stroke="url(#values-line)" stroke-width="2" stroke-opacity="0.34"/>
    <path class="values-dash" d="M240 322C240 294 240 282 240 270" stroke="url(#values-line)" stroke-width="2" stroke-opacity="0.34"/>
  </g>

  <g filter="url(#values-shadow)">
    <g class="values-core-shell">
      <rect x="146" y="144" width="188" height="156" rx="34" fill="url(#values-core)" stroke="rgba(37,99,235,0.18)"/>
      <rect x="176" y="166" width="128" height="24" rx="12" fill="rgba(37,99,235,0.07)"/>
      <text x="240" y="182" text-anchor="middle" fill="#2563EB" font-size="10" font-weight="700" font-family="Manrope, sans-serif">VALUE SYSTEM</text>
      <text x="240" y="216" text-anchor="middle" fill="#0F172A" font-size="21" font-weight="700" font-family="Manrope, sans-serif">Build trust in the open</text>
      <text x="240" y="236" text-anchor="middle" fill="rgba(15,23,42,0.62)" font-size="10" font-weight="500" font-family="Manrope, sans-serif">Commons, stewardship, and long horizons shape how Upstream operates.</text>
      <rect x="170" y="254" width="44" height="16" rx="8" fill="rgba(37,99,235,0.08)"/>
      <rect x="218" y="254" width="48" height="16" rx="8" fill="rgba(15,183,154,0.10)"/>
      <rect x="270" y="254" width="40" height="16" rx="8" fill="rgba(255,138,76,0.10)"/>
      <text x="192" y="265" text-anchor="middle" fill="#2563EB" font-size="7" font-weight="700" font-family="Manrope, sans-serif">OPEN</text>
      <text x="242" y="265" text-anchor="middle" fill="#0FB79A" font-size="7" font-weight="700" font-family="Manrope, sans-serif">COMMONS</text>
      <text x="290" y="265" text-anchor="middle" fill="#D46A2A" font-size="7" font-weight="700" font-family="Manrope, sans-serif">LONG TERM</text>
    </g>
  </g>

  <g class="values-card values-card-a">
    <rect x="70" y="108" width="114" height="68" rx="22" fill="rgba(255,255,255,0.94)" stroke="rgba(37,99,235,0.18)"/>
    <circle cx="94" cy="132" r="9" fill="rgba(37,99,235,0.14)"/>
    <path d="M90 132H98M94 128V136" stroke="#2563EB" stroke-width="1.4" stroke-linecap="round"/>
    <text x="112" y="136" fill="#0F172A" font-size="13" font-weight="700" font-family="Manrope, sans-serif">Open collaboration</text>
    <text x="94" y="154" fill="rgba(15,23,42,0.55)" font-size="9" font-weight="600" font-family="Manrope, sans-serif">Share code, learning, and leverage.</text>
  </g>
  <g class="values-card values-card-b">
    <rect x="298" y="116" width="118" height="68" rx="22" fill="rgba(255,255,255,0.94)" stroke="rgba(15,183,154,0.18)"/>
    <circle cx="322" cy="140" r="9" fill="rgba(15,183,154,0.14)"/>
    <circle cx="322" cy="140" r="3.5" fill="#0FB79A"/>
    <path d="M316 146C319 142 325 142 328 146" stroke="#0FB79A" stroke-width="1.4" stroke-linecap="round"/>
    <text x="340" y="144" fill="#0F172A" font-size="13" font-weight="700" font-family="Manrope, sans-serif">Public goods first</text>
    <text x="322" y="162" fill="rgba(15,23,42,0.55)" font-size="9" font-weight="600" font-family="Manrope, sans-serif">Products should expand shared access.</text>
  </g>
  <g class="values-card values-card-c">
    <rect x="154" y="328" width="172" height="72" rx="24" fill="rgba(255,255,255,0.94)" stroke="rgba(255,138,76,0.18)"/>
    <circle cx="180" cy="352" r="9" fill="rgba(255,138,76,0.14)"/>
    <path d="M176 356L180 348L184 356" stroke="#D46A2A" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="198" y="356" fill="#0F172A" font-size="13" font-weight="700" font-family="Manrope, sans-serif">Sustainable growth</text>
    <text x="180" y="374" fill="rgba(15,23,42,0.55)" font-size="9" font-weight="600" font-family="Manrope, sans-serif">Business should reinforce the mission.</text>
  </g>

  <circle class="values-pulse" cx="212" cy="182" r="4.5" fill="#2563EB"/>
  <circle class="values-pulse" cx="268" cy="186" r="4.5" fill="#0FB79A" style="animation-delay:-1.8s"/>
  <circle class="values-pulse" cx="240" cy="270" r="4.5" fill="#FF8A4C" style="animation-delay:-3.2s"/>

  <rect x="76" y="46" width="132" height="28" rx="14" fill="rgba(255,255,255,0.72)" stroke="rgba(37,99,235,0.16)"/>
  <text x="142" y="64" text-anchor="middle" fill="#2563EB" font-size="11" font-weight="700" font-family="Manrope, sans-serif">Why Upstream works</text>
  <rect x="284" y="46" width="120" height="28" rx="14" fill="rgba(255,255,255,0.72)" stroke="rgba(15,183,154,0.16)"/>
  <text x="344" y="64" text-anchor="middle" fill="#0FB79A" font-size="11" font-weight="700" font-family="Manrope, sans-serif">trust • commons • patience</text>

  <rect x="82" y="420" width="316" height="30" rx="15" fill="rgba(255,255,255,0.72)" stroke="rgba(15,23,42,0.08)"/>
  <text x="240" y="439" text-anchor="middle" fill="rgba(15,23,42,0.68)" font-size="10" font-weight="600" font-family="Manrope, sans-serif">Shared stewardship keeps the ecosystem durable.</text>
</svg>`;

export const valuesSvgCn = `<svg viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
  <defs>
    <linearGradient id="values-cn-bg" x1="28" y1="20" x2="444" y2="454" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#EEF4FF"/>
      <stop offset="56%" stop-color="#F8FCFF"/>
      <stop offset="100%" stop-color="#FFF4EA"/>
    </linearGradient>
    <linearGradient id="values-cn-line" x1="96" y1="96" x2="388" y2="386" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="52%" stop-color="#0FB79A"/>
      <stop offset="100%" stop-color="#FF8A4C"/>
    </linearGradient>
    <linearGradient id="values-cn-core" x1="148" y1="148" x2="334" y2="336" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="#F7FBFF" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="values-cn-blue" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(108 92) rotate(28) scale(170 148)">
      <stop stop-color="#2563EB" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#2563EB" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="values-cn-green" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(376 130) rotate(138) scale(162 146)">
      <stop stop-color="#0FB79A" stop-opacity="0.20"/>
      <stop offset="1" stop-color="#0FB79A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="values-cn-orange" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(244 374) rotate(90) scale(170 150)">
      <stop stop-color="#FF8A4C" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#FF8A4C" stop-opacity="0"/>
    </radialGradient>
    <filter id="values-cn-shadow" x="-24" y="-24" width="528" height="528" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feDropShadow dx="0" dy="20" stdDeviation="28" flood-color="#2563EB" flood-opacity="0.12"/>
    </filter>
    <style>
      .values-cn-card,
      .values-cn-core-shell {
        transform-box: fill-box;
        transform-origin: center;
        animation: valuesCnFloat 9s ease-in-out infinite;
      }
      .values-cn-card-b { animation-delay: -1.8s; }
      .values-cn-card-c { animation-delay: -3.6s; }
      .values-cn-dash {
        stroke-dasharray: 6 10;
        animation: valuesCnDash 18s linear infinite;
      }
      .values-cn-pulse {
        transform-origin: center;
        animation: valuesCnPulse 4.8s ease-in-out infinite;
      }
      @keyframes valuesCnFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-7px); }
      }
      @keyframes valuesCnDash {
        from { stroke-dashoffset: 0; }
        to { stroke-dashoffset: -170; }
      }
      @keyframes valuesCnPulse {
        0%, 100% { opacity: .32; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.14); }
      }
    </style>
  </defs>
  <rect width="480" height="480" rx="36" fill="url(#values-cn-bg)"/>
  <rect x="18" y="18" width="444" height="444" rx="28" stroke="rgba(37,99,235,0.12)"/>
  <circle cx="108" cy="92" r="126" fill="url(#values-cn-blue)"/>
  <circle cx="376" cy="130" r="118" fill="url(#values-cn-green)"/>
  <circle cx="244" cy="374" r="122" fill="url(#values-cn-orange)"/>

  <g opacity="0.55">
    <circle cx="240" cy="220" r="112" stroke="url(#values-cn-line)" stroke-opacity="0.14"/>
    <circle cx="240" cy="220" r="146" stroke="#2563EB" stroke-opacity="0.08"/>
    <circle cx="240" cy="220" r="80" stroke="#0FB79A" stroke-opacity="0.10"/>
  </g>

  <g stroke-linecap="round">
    <path class="values-cn-dash" d="M164 138C184 156 198 170 212 182" stroke="url(#values-cn-line)" stroke-width="2" stroke-opacity="0.34"/>
    <path class="values-cn-dash" d="M316 148C294 164 282 175 268 186" stroke="url(#values-cn-line)" stroke-width="2" stroke-opacity="0.34"/>
    <path class="values-cn-dash" d="M240 322C240 294 240 282 240 270" stroke="url(#values-cn-line)" stroke-width="2" stroke-opacity="0.34"/>
  </g>

  <g filter="url(#values-cn-shadow)">
    <g class="values-cn-core-shell">
      <rect x="146" y="144" width="188" height="156" rx="34" fill="url(#values-cn-core)" stroke="rgba(37,99,235,0.18)"/>
      <rect x="176" y="166" width="128" height="24" rx="12" fill="rgba(37,99,235,0.07)"/>
      <text x="240" y="182" text-anchor="middle" fill="#2563EB" font-size="10" font-weight="700" font-family="Manrope, sans-serif">价值系统</text>
      <text x="240" y="216" text-anchor="middle" fill="#0F172A" font-size="21" font-weight="700" font-family="Manrope, sans-serif">以开放构建长期信任</text>
      <text x="240" y="236" text-anchor="middle" fill="rgba(15,23,42,0.62)" font-size="10" font-weight="500" font-family="Manrope, sans-serif">公域、共治与长期主义决定了 Upstream 的运作方式。</text>
      <rect x="170" y="254" width="44" height="16" rx="8" fill="rgba(37,99,235,0.08)"/>
      <rect x="218" y="254" width="48" height="16" rx="8" fill="rgba(15,183,154,0.10)"/>
      <rect x="270" y="254" width="40" height="16" rx="8" fill="rgba(255,138,76,0.10)"/>
      <text x="192" y="265" text-anchor="middle" fill="#2563EB" font-size="7" font-weight="700" font-family="Manrope, sans-serif">开放</text>
      <text x="242" y="265" text-anchor="middle" fill="#0FB79A" font-size="7" font-weight="700" font-family="Manrope, sans-serif">公域</text>
      <text x="290" y="265" text-anchor="middle" fill="#D46A2A" font-size="7" font-weight="700" font-family="Manrope, sans-serif">长期</text>
    </g>
  </g>

  <g class="values-cn-card values-cn-card-a">
    <rect x="70" y="108" width="114" height="68" rx="22" fill="rgba(255,255,255,0.94)" stroke="rgba(37,99,235,0.18)"/>
    <circle cx="94" cy="132" r="9" fill="rgba(37,99,235,0.14)"/>
    <path d="M90 132H98M94 128V136" stroke="#2563EB" stroke-width="1.4" stroke-linecap="round"/>
    <text x="112" y="136" fill="#0F172A" font-size="13" font-weight="700" font-family="Manrope, sans-serif">开放协作</text>
    <text x="94" y="154" fill="rgba(15,23,42,0.55)" font-size="9" font-weight="600" font-family="Manrope, sans-serif">共享代码、知识与杠杆。</text>
  </g>
  <g class="values-cn-card values-cn-card-b">
    <rect x="298" y="116" width="118" height="68" rx="22" fill="rgba(255,255,255,0.94)" stroke="rgba(15,183,154,0.18)"/>
    <circle cx="322" cy="140" r="9" fill="rgba(15,183,154,0.14)"/>
    <circle cx="322" cy="140" r="3.5" fill="#0FB79A"/>
    <path d="M316 146C319 142 325 142 328 146" stroke="#0FB79A" stroke-width="1.4" stroke-linecap="round"/>
    <text x="340" y="144" fill="#0F172A" font-size="13" font-weight="700" font-family="Manrope, sans-serif">公共产品优先</text>
    <text x="322" y="162" fill="rgba(15,23,42,0.55)" font-size="9" font-weight="600" font-family="Manrope, sans-serif">让更多人共享技术价值。</text>
  </g>
  <g class="values-cn-card values-cn-card-c">
    <rect x="154" y="328" width="172" height="72" rx="24" fill="rgba(255,255,255,0.94)" stroke="rgba(255,138,76,0.18)"/>
    <circle cx="180" cy="352" r="9" fill="rgba(255,138,76,0.14)"/>
    <path d="M176 356L180 348L184 356" stroke="#D46A2A" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="198" y="356" fill="#0F172A" font-size="13" font-weight="700" font-family="Manrope, sans-serif">可持续增长</text>
    <text x="180" y="374" fill="rgba(15,23,42,0.55)" font-size="9" font-weight="600" font-family="Manrope, sans-serif">让商业模式反哺项目使命。</text>
  </g>

  <circle class="values-cn-pulse" cx="212" cy="182" r="4.5" fill="#2563EB"/>
  <circle class="values-cn-pulse" cx="268" cy="186" r="4.5" fill="#0FB79A" style="animation-delay:-1.8s"/>
  <circle class="values-cn-pulse" cx="240" cy="270" r="4.5" fill="#FF8A4C" style="animation-delay:-3.2s"/>

  <rect x="76" y="46" width="132" height="28" rx="14" fill="rgba(255,255,255,0.72)" stroke="rgba(37,99,235,0.16)"/>
  <text x="142" y="64" text-anchor="middle" fill="#2563EB" font-size="11" font-weight="700" font-family="Manrope, sans-serif">为什么 Upstream 有效</text>
  <rect x="300" y="46" width="104" height="28" rx="14" fill="rgba(255,255,255,0.72)" stroke="rgba(15,183,154,0.16)"/>
  <text x="352" y="64" text-anchor="middle" fill="#0FB79A" font-size="11" font-weight="700" font-family="Manrope, sans-serif">信任 • 公域 • 长期主义</text>

  <rect x="82" y="420" width="316" height="30" rx="15" fill="rgba(255,255,255,0.72)" stroke="rgba(15,23,42,0.08)"/>
  <text x="240" y="439" text-anchor="middle" fill="rgba(15,23,42,0.68)" font-size="10" font-weight="600" font-family="Manrope, sans-serif">共享式治理让生态真正具备长期生命力。</text>
</svg>`;
