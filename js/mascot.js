/* ==========================================================================
   Koko Mascot SVG Generator (matches Kelas Kecil robot character)
   Expressions: 'waving' | 'happy' | 'thinking' | 'celebrate' | 'encourage' | 'reading'
   ========================================================================== */

(function (global) {
  function renderKokoSVG(expression = 'waving', size = 140) {
    let eyesSVG = '';
    let mouthSVG = '';
    let leftArmSVG = '';
    let rightArmSVG = '';
    let sparklesSVG = '';

    // Base joyful eyes
    const normalEyes = `
      <circle cx="80" cy="74" r="5.5" fill="#7dd3fc" />
      <circle cx="81.8" cy="72.2" r="2" fill="#ffffff" />
      <circle cx="110" cy="74" r="5.5" fill="#7dd3fc" />
      <circle cx="111.8" cy="72.2" r="2" fill="#ffffff" />
    `;

    // Happy arched eyes (for celebrate)
    const happyArchEyes = `
      <path d="M73 75 Q80 66 87 75" stroke="#7dd3fc" stroke-width="4.2" stroke-linecap="round" fill="none" />
      <path d="M103 75 Q110 66 117 75" stroke="#7dd3fc" stroke-width="4.2" stroke-linecap="round" fill="none" />
    `;

    // Thinking eyes (looking slightly up-right)
    const thinkingEyes = `
      <circle cx="82" cy="72" r="5.5" fill="#7dd3fc" />
      <circle cx="83.5" cy="70.5" r="2" fill="#ffffff" />
      <circle cx="112" cy="72" r="5.5" fill="#7dd3fc" />
      <circle cx="113.5" cy="70.5" r="2" fill="#ffffff" />
      <path d="M74 63 L86 65" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round" />
      <path d="M104 65 L116 62" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round" />
    `;

    // Encourage soft eyes
    const encourageEyes = `
      <circle cx="80" cy="74" r="5.2" fill="#7dd3fc" />
      <circle cx="81.5" cy="72.5" r="1.8" fill="#ffffff" />
      <circle cx="110" cy="74" r="5.2" fill="#7dd3fc" />
      <circle cx="111.5" cy="72.5" r="1.8" fill="#ffffff" />
    `;

    // Reading eyes with cute glasses
    const readingEyes = `
      <rect x="70" y="66" width="21" height="16" rx="6" fill="none" stroke="#fde047" stroke-width="2.6" />
      <rect x="99" y="66" width="21" height="16" rx="6" fill="none" stroke="#fde047" stroke-width="2.6" />
      <line x1="91" y1="74" x2="99" y2="74" stroke="#fde047" stroke-width="2.6" />
      <circle cx="80.5" cy="74" r="4.2" fill="#7dd3fc" />
      <circle cx="109.5" cy="74" r="4.2" fill="#7dd3fc" />
    `;

    // Arms
    const armLeftDown = `
      <path d="M62 115 C46 118 42 134 51 142" stroke="#243b6b" stroke-width="11" stroke-linecap="round" fill="none" />
      <path d="M62 115 C46 118 42 134 51 142" stroke="#6ea0ff" stroke-width="6.5" stroke-linecap="round" fill="none" />
      <circle cx="51" cy="142" r="6" fill="#93c5fd" stroke="#243b6b" stroke-width="2.8" />
    `;

    const armRightWave = `
      <path d="M128 114 C146 108 156 92 152 78" stroke="#243b6b" stroke-width="11" stroke-linecap="round" fill="none" />
      <path d="M128 114 C146 108 156 92 152 78" stroke="#6ea0ff" stroke-width="6.5" stroke-linecap="round" fill="none" />
      <circle cx="152" cy="76" r="6.5" fill="#93c5fd" stroke="#243b6b" stroke-width="2.8" />
    `;

    const armLeftUp = `
      <path d="M62 114 C44 108 35 92 39 78" stroke="#243b6b" stroke-width="11" stroke-linecap="round" fill="none" />
      <path d="M62 114 C44 108 35 92 39 78" stroke="#6ea0ff" stroke-width="6.5" stroke-linecap="round" fill="none" />
      <circle cx="39" cy="76" r="6.5" fill="#93c5fd" stroke="#243b6b" stroke-width="2.8" />
    `;

    const armRightDown = `
      <path d="M128 115 C144 118 148 134 139 142" stroke="#243b6b" stroke-width="11" stroke-linecap="round" fill="none" />
      <path d="M128 115 C144 118 148 134 139 142" stroke="#6ea0ff" stroke-width="6.5" stroke-linecap="round" fill="none" />
      <circle cx="139" cy="142" r="6" fill="#93c5fd" stroke="#243b6b" stroke-width="2.8" />
    `;

    const baseSparkles = `
      <path d="M27 52 L30 43 L33 52 L42 55 L33 58 L30 67 L27 58 L18 55 Z" fill="#facc15" />
      <circle cx="164" cy="48" r="4" fill="#60a5fa" opacity="0.8" />
      <circle cx="34" cy="108" r="3.5" fill="#f472b6" opacity="0.8" />
      <path d="M158 118 L160 112 L162 118 L168 120 L162 122 L160 128 L158 122 L152 120 Z" fill="#a78bfa" />
    `;

    const celebrateSparkles = `
      <path d="M22 44 L26 32 L30 44 L42 48 L30 52 L26 64 L22 52 L10 48 Z" fill="#facc15" />
      <path d="M158 40 L161 30 L164 40 L174 43 L164 46 L161 56 L158 46 L148 43 Z" fill="#fb7185" />
      <circle cx="168" cy="106" r="5" fill="#34d399" />
      <circle cx="24" cy="112" r="5" fill="#60a5fa" />
      <circle cx="95" cy="12" r="4" fill="#facc15" />
    `;

    switch (expression) {
      case 'celebrate':
        eyesSVG = happyArchEyes;
        mouthSVG = `<path d="M84 85 Q95 97 106 85 Z" fill="#fde047" stroke="#fde047" stroke-width="2" stroke-linejoin="round" />`;
        leftArmSVG = armLeftUp;
        rightArmSVG = armRightWave;
        sparklesSVG = celebrateSparkles;
        break;
      case 'thinking':
        eyesSVG = thinkingEyes;
        mouthSVG = `<path d="M88 88 Q95 85 102 88" stroke="#7dd3fc" stroke-width="3.4" stroke-linecap="round" fill="none" />`;
        leftArmSVG = armLeftDown;
        rightArmSVG = armRightWave;
        sparklesSVG = `
          <text x="150" y="54" font-size="22" font-weight="900" fill="#f59e0b" font-family="Fredoka, sans-serif">?</text>
          <circle cx="30" cy="60" r="4" fill="#60a5fa" opacity="0.7" />
        `;
        break;
      case 'encourage':
        eyesSVG = encourageEyes;
        mouthSVG = `<path d="M86 87 Q95 93 104 87" stroke="#7dd3fc" stroke-width="3.4" stroke-linecap="round" fill="none" />`;
        leftArmSVG = armLeftDown;
        rightArmSVG = armRightWave;
        sparklesSVG = `
          <path d="M27 56 L30 48 L33 56 L41 59 L33 62 L30 70 L27 62 L19 59 Z" fill="#fb7185" />
          <circle cx="162" cy="52" r="4" fill="#facc15" />
        `;
        break;
      case 'reading':
        eyesSVG = readingEyes;
        mouthSVG = `<path d="M86 87 Q95 94 104 87" stroke="#7dd3fc" stroke-width="3.4" stroke-linecap="round" fill="none" />`;
        leftArmSVG = armLeftDown;
        rightArmSVG = armRightDown;
        sparklesSVG = baseSparkles;
        break;
      case 'happy':
        eyesSVG = normalEyes;
        mouthSVG = `<path d="M85 86 Q95 95 105 86" stroke="#7dd3fc" stroke-width="3.6" stroke-linecap="round" fill="none" />`;
        leftArmSVG = armLeftDown;
        rightArmSVG = armRightDown;
        sparklesSVG = baseSparkles;
        break;
      case 'waving':
      default:
        eyesSVG = normalEyes;
        mouthSVG = `<path d="M85 85 Q95 95 105 85" stroke="#7dd3fc" stroke-width="3.8" stroke-linecap="round" fill="none" />`;
        leftArmSVG = armLeftDown;
        rightArmSVG = armRightWave;
        sparklesSVG = baseSparkles;
        break;
    }

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 190 190" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Maskot Koko si Robot">
        ${sparklesSVG}

        <!-- Ground shadow -->
        <ellipse cx="95" cy="176" rx="38" ry="7" fill="#cbd5e1" opacity="0.55" />

        <!-- Antenna -->
        <line x1="95" y1="30" x2="95" y2="44" stroke="#243b6b" stroke-width="4" stroke-linecap="round" />
        <circle cx="95" cy="25" r="7" fill="#fde047" stroke="#243b6b" stroke-width="3" />
        <circle cx="93" cy="23" r="2" fill="#ffffff" />

        <!-- Arms (behind body edge) -->
        ${leftArmSVG}
        ${rightArmSVG}

        <!-- Legs -->
        <rect x="74" y="148" width="14" height="20" rx="7" fill="#5b8def" stroke="#243b6b" stroke-width="3.2" />
        <rect x="102" y="148" width="14" height="20" rx="7" fill="#5b8def" stroke="#243b6b" stroke-width="3.2" />
        <rect x="70" y="161" width="21" height="10" rx="5" fill="#243b6b" />
        <rect x="99" y="161" width="21" height="10" rx="5" fill="#243b6b" />

        <!-- Body -->
        <rect x="63" y="106" width="64" height="48" rx="18" fill="#5b8def" stroke="#243b6b" stroke-width="3.4" />
        <!-- Belly highlight -->
        <rect x="71" y="114" width="48" height="32" rx="12" fill="#7aa6ff" />
        <!-- Yellow Belly Star -->
        <path d="M95 119 L98.5 126.2 L106.5 127.3 L100.7 132.9 L102.1 140.8 L95 137.1 L87.9 140.8 L89.3 132.9 L83.5 127.3 L91.5 126.2 Z" fill="#fde047" stroke="#243b6b" stroke-width="2" stroke-linejoin="round" />

        <!-- Ears -->
        <rect x="44" y="67" width="12" height="22" rx="6" fill="#93c5fd" stroke="#243b6b" stroke-width="3.2" />
        <rect x="134" y="67" width="12" height="22" rx="6" fill="#93c5fd" stroke="#243b6b" stroke-width="3.2" />

        <!-- Head -->
        <rect x="52" y="42" width="86" height="66" rx="22" fill="#5b8def" stroke="#243b6b" stroke-width="3.5" />
        <!-- Head shine -->
        <path d="M68 49 H122" stroke="#93c5fd" stroke-width="3.5" stroke-linecap="round" opacity="0.7" />

        <!-- Face Visor Screen -->
        <rect x="63" y="54" width="64" height="44" rx="14" fill="#1e2f56" stroke="#243b6b" stroke-width="2.5" />
        <!-- Rosy cheeks -->
        <ellipse cx="73" cy="84" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.55" />
        <ellipse cx="117" cy="84" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.55" />

        <!-- Eyes & Mouth -->
        ${eyesSVG}
        ${mouthSVG}
      </svg>
    `;
  }

  global.KokoMascot = {
    render: renderKokoSVG,
  };
})(window);
