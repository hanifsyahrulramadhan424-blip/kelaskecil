/* ==========================================================================
   Kelas Kecil — Themes, Badges, Math Generators & Indonesian Reading Bank
   ========================================================================== */

(function (global) {
  const TOPICS = [
    {
      id: 'penjumlahan',
      tag: 'TAMBAH',
      title: 'Penjumlahan',
      eyebrow: 'LATIHAN MATEMATIKA',
      footerMode: 'KELAS KECIL • MODE BERHITUNG',
      desc: 'Gabungkan dua bilangan menjadi satu.',
      symbol: '+',
      symbolHTML: '+',
      previewHTML: '3 + 2 = ?',
      accent: '#4c7cf3',
      dark: '#3865d6',
      soft: '#edf3ff',
      border: '#d3e2ff',
      type: 'math',
    },
    {
      id: 'pengurangan',
      tag: 'KURANG',
      title: 'Pengurangan',
      eyebrow: 'LATIHAN MATEMATIKA',
      footerMode: 'KELAS KECIL • MODE BERHITUNG',
      desc: 'Cari berapa yang tersisa setelah diambil.',
      symbol: '−',
      symbolHTML: '−',
      previewHTML: '8 − 3 = ?',
      accent: '#ef5b5b',
      dark: '#d94343',
      soft: '#fff0f0',
      border: '#ffd6d6',
      type: 'math',
    },
    {
      id: 'perkalian',
      tag: 'KALI',
      title: 'Perkalian',
      eyebrow: 'LATIHAN MATEMATIKA',
      footerMode: 'KELAS KECIL • MODE BERHITUNG',
      desc: 'Hitung kelompok yang jumlahnya sama banyak.',
      symbol: '×',
      symbolHTML: '×',
      previewHTML: '4 × 3 = ?',
      accent: '#f0a828',
      dark: '#d48c12',
      soft: '#fff8e6',
      border: '#fde7b3',
      type: 'math',
    },
    {
      id: 'pembagian',
      tag: 'BAGI',
      title: 'Pembagian',
      eyebrow: 'LATIHAN MATEMATIKA',
      footerMode: 'KELAS KECIL • MODE BERHITUNG',
      desc: 'Bagi benda sama rata ke beberapa wadah.',
      symbol: '÷',
      symbolHTML: '÷',
      previewHTML: '12 ÷ 3 = ?',
      accent: '#8e5ef0',
      dark: '#7444d9',
      soft: '#f4eeff',
      border: '#e1d2ff',
      type: 'math',
    },
    {
      id: 'perpangkatan',
      tag: 'PANGKAT',
      title: 'Perpangkatan',
      eyebrow: 'LATIHAN MATEMATIKA',
      footerMode: 'KELAS KECIL • MODE BERHITUNG',
      desc: 'Hitung perkalian berulang dengan seru.',
      symbol: 'xⁿ',
      symbolHTML: 'x<sup>n</sup>',
      previewHTML: '2<sup>3</sup> = ?',
      accent: '#18b581',
      dark: '#0f9669',
      soft: '#eafbf4',
      border: '#c2f0dd',
      type: 'math',
    },
    {
      id: 'pecahan',
      tag: 'PECAHAN',
      title: 'Pecahan',
      eyebrow: 'LATIHAN MATEMATIKA',
      footerMode: 'KELAS KECIL • MODE PECAHAN',
      desc: 'Kenali bagian dari keseluruhan & hitung pecahan.',
      symbol: '½',
      symbolHTML: '½',
      previewHTML: '½ + ½ = ?',
      accent: '#0ea5e9',
      dark: '#0284c7',
      soft: '#eef9ff',
      border: '#c4e7ff',
      type: 'fraction',
    },
    {
      id: 'membaca',
      tag: 'MEMBACA',
      title: 'Membaca Kalimat',
      eyebrow: 'LATIHAN MEMBACA',
      footerMode: 'KELAS KECIL • MODE MEMBACA',
      desc: 'Eja suku kata, dengarkan suara, dan pahami kalimat.',
      symbol: 'Aa',
      symbolHTML: 'Aa',
      previewHTML: '“Ibu baca buku”',
      isSentencePreview: true,
      accent: '#ec5b99',
      dark: '#d43f80',
      soft: '#fff0f6',
      border: '#ffd2e6',
      type: 'reading',
    },
    {
      id: 'budi_pekerti',
      tag: 'KARAKTER',
      title: 'Budi Pekerti',
      eyebrow: 'LATIHAN KARAKTER',
      footerMode: 'KELAS KECIL • MODE BUDI PEKERTI',
      desc: 'Belajar sopan santun, jujur, berbagi, dan peduli sesama.',
      symbol: '♥',
      symbolHTML: '♥',
      previewHTML: '“Tolong & Maaf”',
      isSentencePreview: true,
      accent: '#f97316',
      dark: '#ea580c',
      soft: '#fff4eb',
      border: '#ffd8ba',
      type: 'character',
    },
    {
      id: 'plus_minus',
      tag: 'CAMPURAN',
      title: 'Plus & Minus',
      eyebrow: 'LATIHAN MATEMATIKA',
      footerMode: 'KELAS KECIL • MODE PLUS & MINUS',
      desc: 'Latih operasi campuran tambah-kurang & bilangan bulat.',
      symbol: '±',
      symbolHTML: '±',
      previewHTML: '−3 + 5 = ?',
      accent: '#6366f1',
      dark: '#4f46e5',
      soft: '#eef2ff',
      border: '#c7d2fe',
      type: 'math',
    },
    {
      id: 'bahasa_indonesia',
      tag: 'BAHASA',
      title: 'Bahasa Indonesia',
      eyebrow: 'LATIHAN BAHASA',
      footerMode: 'KELAS KECIL • MODE BAHASA INDONESIA',
      desc: 'Pelajari kosakata, antonim, kata baku, dan ungkapan.',
      symbol: 'ID',
      symbolHTML: 'ID',
      previewHTML: '“Besar ↔ Kecil”',
      isSentencePreview: true,
      accent: '#e11d48',
      dark: '#be123c',
      soft: '#fff1f2',
      border: '#fecdd3',
      type: 'language',
    },
    {
      id: 'bahasa_inggris',
      tag: 'ENGLISH',
      title: 'Bahasa Inggris',
      eyebrow: 'LATIHAN BAHASA',
      footerMode: 'KELAS KECIL • MODE BAHASA INGGRIS',
      desc: 'Belajar kosakata, sapaan, dan kalimat Inggris seru.',
      symbol: 'EN',
      symbolHTML: 'EN',
      previewHTML: '“Good morning!”',
      isSentencePreview: true,
      accent: '#2563eb',
      dark: '#1d4ed8',
      soft: '#eff6ff',
      border: '#bfdbfe',
      type: 'language',
    },
    {
      id: 'bahasa_sunda',
      tag: 'BASA SUNDA',
      title: 'Bahasa Sunda',
      eyebrow: 'LATIHAN BAHASA DAERAH',
      footerMode: 'KELAS KECIL • MODE BAHASA SUNDA',
      desc: 'Kenali sapaan sopan, kosakata, dan undak-usuk basa Sunda.',
      symbol: 'SU',
      symbolHTML: 'SU',
      previewHTML: '“Hatur nuhun”',
      isSentencePreview: true,
      accent: '#0d9488',
      dark: '#0f766e',
      soft: '#f0fdfa',
      border: '#99f6e4',
      type: 'language',
    },
    {
      id: 'bahasa_jawa',
      tag: 'BASA JAWA',
      title: 'Bahasa Jawa',
      eyebrow: 'LATIHAN BAHASA DAERAH',
      footerMode: 'KELAS KECIL • MODE BAHASA JAWA',
      desc: 'Belajar kosakata harian, sapaan, Ngoko, dan Krama Inggil.',
      symbol: 'JV',
      symbolHTML: 'JV',
      previewHTML: '“Matur nuwun”',
      isSentencePreview: true,
      accent: '#b45309',
      dark: '#92400e',
      soft: '#fef6e7',
      border: '#fde0b2',
      type: 'language',
    },
  ];

  const BADGES = [
    {
      id: 'penjumlahan',
      name: 'Jago Tambah',
      icon: '➕',
      bg: '#edf3ff',
      border: '#d3e2ff',
      check: (p) => (p.completedByTopic.penjumlahan || 0) >= 1,
    },
    {
      id: 'pengurangan',
      name: 'Ahli Kurang',
      icon: '➖',
      bg: '#fff0f0',
      border: '#ffd6d6',
      check: (p) => (p.completedByTopic.pengurangan || 0) >= 1,
    },
    {
      id: 'perkalian',
      name: 'Master Kali',
      icon: '✖️',
      bg: '#fff8e6',
      border: '#fde7b3',
      check: (p) => (p.completedByTopic.perkalian || 0) >= 1,
    },
    {
      id: 'pembagian',
      name: 'Juara Bagi',
      icon: '➗',
      bg: '#f4eeff',
      border: '#e1d2ff',
      check: (p) => (p.completedByTopic.pembagian || 0) >= 1,
    },
    {
      id: 'perpangkatan',
      name: 'Bintang Pangkat',
      icon: '⚡',
      bg: '#eafbf4',
      border: '#c2f0dd',
      check: (p) => (p.completedByTopic.perpangkatan || 0) >= 1,
    },
    {
      id: 'pecahan',
      name: 'Jago Pecahan',
      icon: '🍕',
      bg: '#eef9ff',
      border: '#c4e7ff',
      check: (p) => (p.completedByTopic.pecahan || 0) >= 1,
    },
    {
      id: 'membaca',
      name: 'Pembaca Hebat',
      icon: '📖',
      bg: '#fff0f6',
      border: '#ffd2e6',
      check: (p) => (p.completedByTopic.membaca || 0) >= 1,
    },
    {
      id: 'budi_pekerti',
      name: 'Anak Berbudi',
      icon: '💛',
      bg: '#fff4eb',
      border: '#ffd8ba',
      check: (p) => (p.completedByTopic.budi_pekerti || 0) >= 1,
    },
    {
      id: 'plus_minus',
      name: 'Ahli Plus Minus',
      icon: '⚖️',
      bg: '#eef2ff',
      border: '#c7d2fe',
      check: (p) => (p.completedByTopic.plus_minus || 0) >= 1,
    },
    {
      id: 'bahasa_indonesia',
      name: 'Cinta Bahasa',
      icon: '🇮🇩',
      bg: '#fff1f2',
      border: '#fecdd3',
      check: (p) => (p.completedByTopic.bahasa_indonesia || 0) >= 1,
    },
    {
      id: 'bahasa_inggris',
      name: 'English Star',
      icon: '🌍',
      bg: '#eff6ff',
      border: '#bfdbfe',
      check: (p) => (p.completedByTopic.bahasa_inggris || 0) >= 1,
    },
    {
      id: 'bahasa_sunda',
      name: 'Basa Sunda',
      icon: '🌿',
      bg: '#f0fdfa',
      border: '#99f6e4',
      check: (p) => (p.completedByTopic.bahasa_sunda || 0) >= 1,
    },
    {
      id: 'bahasa_jawa',
      name: 'Basa Jawa',
      icon: '🏛️',
      bg: '#fef6e7',
      border: '#fde0b2',
      check: (p) => (p.completedByTopic.bahasa_jawa || 0) >= 1,
    },
    {
      id: 'bintang15',
      name: '15 Bintang',
      icon: '⭐',
      bg: '#fffbeb',
      border: '#fde68a',
      check: (p) => (p.stars || 0) >= 15,
    },
    {
      id: 'sempurna',
      name: 'Nilai 100%',
      icon: '🏆',
      bg: '#eef2ff',
      border: '#c7d2fe',
      check: (p) => (p.perfectSessions || 0) >= 1,
    },
  ];

  // Utility helpers
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildMathChoices(correct, stepCandidates = [1, 2, 3, -1, -2, -3, 4, 5, -4, 10, -10], allowNegative = false) {
    const set = new Set([correct]);
    const offsets = shuffle(stepCandidates);

    for (const off of offsets) {
      if (set.size >= 3) break;
      const cand = correct + off;
      if ((allowNegative || cand >= 0) && cand !== correct) {
        set.add(cand);
      }
    }

    let fallback = 1;
    while (set.size < 3) {
      if (!set.has(correct + fallback)) set.add(correct + fallback);
      fallback += 1;
    }

    return shuffle(Array.from(set));
  }

  // ==================== MATH GENERATORS ====================
  function makeAdditionQuestion(difficulty) {
    let a, b;
    if (difficulty === 'mudah') {
      a = randInt(1, 9);
      b = randInt(1, 9);
    } else if (difficulty === 'sedang') {
      a = randInt(10, 39);
      b = randInt(6, 29);
    } else {
      a = randInt(35, 140);
      b = randInt(25, 120);
    }
    const answer = a + b;
    const offsets = difficulty === 'sulit' ? [1, -1, 2, -2, 10, -10, 5, -5] : [1, 2, 3, -1, -2, -3];
    return {
      key: `add-${a}-${b}`,
      kind: 'math',
      exprHTML: `<span>${a} + ${b} =</span>`,
      answer,
      choices: buildMathChoices(answer, offsets),
      hintText: `Mulai dari ${a}, lalu maju ${b} langkah untuk mendapatkan hasilnya.`,
      explanation: `${a} + ${b} = ${answer}.`,
      visual: { type: 'addition', a, b },
    };
  }

  function makeSubtractionQuestion(difficulty) {
    let a, b;
    if (difficulty === 'mudah') {
      a = randInt(4, 14);
      b = randInt(1, a - 1);
    } else if (difficulty === 'sedang') {
      a = randInt(20, 60);
      b = randInt(6, Math.min(35, a - 2));
    } else {
      a = randInt(70, 190);
      b = randInt(22, a - 10);
    }
    const answer = a - b;
    const offsets = difficulty === 'sulit' ? [1, -1, 2, -2, 10, -10, 5, -5] : [1, 2, 3, -1, -2, -3];
    return {
      key: `sub-${a}-${b}`,
      kind: 'math',
      exprHTML: `<span>${a} − ${b} =</span>`,
      answer,
      choices: buildMathChoices(answer, offsets),
      hintText: `Mulai dari ${a}, lalu mundur ${b} langkah. Berapa sisanya?`,
      explanation: `${a} − ${b} = ${answer}.`,
      visual: { type: 'subtraction', a, b },
    };
  }

  function makeMultiplicationQuestion(difficulty) {
    let a, b;
    if (difficulty === 'mudah') {
      a = randInt(2, 5);
      b = randInt(2, 5);
    } else if (difficulty === 'sedang') {
      a = randInt(3, 9);
      b = randInt(3, 9);
    } else {
      a = randInt(6, 14);
      b = randInt(4, 12);
    }
    const answer = a * b;
    const offsets = [a, -a, b, -b, 1, -1, 2, -2, 3];
    return {
      key: `mul-${a}-${b}`,
      kind: 'math',
      exprHTML: `<span>${a} × ${b} =</span>`,
      answer,
      choices: buildMathChoices(answer, offsets),
      hintText: `Bayangkan ada ${a} kelompok. Setiap kelompok berisi ${b} benda.`,
      explanation: `${a} × ${b} = ${answer}.`,
      visual: { type: 'multiplication', a, b },
    };
  }

  function makeDivisionQuestion(difficulty) {
    let divisor, quotient;
    if (difficulty === 'mudah') {
      divisor = randInt(2, 5);
      quotient = randInt(2, 5);
    } else if (difficulty === 'sedang') {
      divisor = randInt(3, 9);
      quotient = randInt(3, 9);
    } else {
      divisor = randInt(4, 12);
      quotient = randInt(5, 14);
    }
    const dividend = divisor * quotient;
    const answer = quotient;
    return {
      key: `div-${dividend}-${divisor}`,
      kind: 'math',
      exprHTML: `<span>${dividend} ÷ ${divisor} =</span>`,
      answer,
      choices: buildMathChoices(answer, [1, 2, -1, -2, 3, -3]),
      hintText: `Bayangkan ${dividend} kue dibagi sama rata ke ${divisor} piring. Berapa isi tiap piring?`,
      explanation: `${dividend} ÷ ${divisor} = ${answer} (karena ${divisor} × ${answer} = ${dividend}).`,
      visual: { type: 'division', dividend, divisor, quotient },
    };
  }

  function makePowerQuestion(difficulty) {
    let pairs;
    if (difficulty === 'mudah') {
      pairs = [
        [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2],
        [1, 3], [2, 3], [3, 3], [10, 2], [9, 2],
      ];
    } else if (difficulty === 'sedang') {
      pairs = [
        [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2],
        [2, 3], [3, 3], [4, 3], [5, 3], [2, 4],
      ];
    } else {
      pairs = [
        [7, 2], [8, 2], [9, 2], [11, 2], [12, 2], [13, 2], [15, 2],
        [3, 3], [4, 3], [5, 3], [6, 3], [2, 4], [3, 4], [2, 5],
      ];
    }
    const [base, exp] = pairs[randInt(0, pairs.length - 1)];
    const answer = Math.pow(base, exp);
    const expanded = Array(exp).fill(base).join(' × ');
    const smartWrong = [
      base * exp, // common mistake: base * exp instead of power
      answer + base,
      answer - base,
      answer + 1,
      answer - 1,
      answer + 2,
      answer + 4,
    ].filter((v) => v > 0 && v !== answer);

    const uniqueWrong = Array.from(new Set(smartWrong));
    const picked = shuffle(uniqueWrong).slice(0, 2);
    while (picked.length < 2) {
      picked.push(answer + picked.length + 3);
    }

    return {
      key: `pow-${base}-${exp}`,
      kind: 'math',
      promptSummary: `${base}^${exp} = ?`,
      exprHTML: `<span>${base}<sup>${exp}</sup> =</span>`,
      answer,
      choices: shuffle([answer, picked[0], picked[1]]),
      hintText: `${base} pangkat ${exp} artinya angka ${base} dikalikan berulang sebanyak ${exp} kali (${expanded}).`,
      explanation: `${base} pangkat ${exp} = ${expanded} = ${answer}.`,
      visual: { type: 'power', base, exp, answer, expanded },
    };
  }

  function makePlusMinusQuestion(difficulty) {
    if (difficulty === 'mudah') {
      // Campuran 3 bilangan hasil non-negatif, mis. 5 + 4 − 3 atau 9 − 4 + 2
      const addFirst = Math.random() < 0.5;
      let a, b, c, answer, exprText, step1, hint;
      if (addFirst) {
        a = randInt(2, 9);
        b = randInt(2, 8);
        c = randInt(1, a + b - 1);
        answer = a + b - c;
        exprText = `${a} + ${b} − ${c}`;
        step1 = `${a} + ${b} = ${a + b}, lalu ${a + b} − ${c} = ${answer}`;
        hint = `Hitung dari kiri dulu: ${a} + ${b} = ${a + b}, lalu kurangi ${c}.`;
      } else {
        a = randInt(5, 14);
        b = randInt(1, a - 1);
        c = randInt(1, 8);
        answer = a - b + c;
        exprText = `${a} − ${b} + ${c}`;
        step1 = `${a} − ${b} = ${a - b}, lalu ${a - b} + ${c} = ${answer}`;
        hint = `Hitung dari kiri dulu: ${a} − ${b} = ${a - b}, lalu tambah ${c}.`;
      }
      return {
        key: `pm-m-${exprText}`,
        kind: 'math',
        promptSummary: `${exprText} = ?`,
        exprHTML: `<span>${exprText} =</span>`,
        answer,
        choices: buildMathChoices(answer, [1, -1, 2, -2, 3, -3], false),
        hintText: hint,
        explanation: `${exprText} = ${answer} (${step1}).`,
        visual: { type: 'numberline_steps', stepText: step1 },
      };
    }

    if (difficulty === 'sedang') {
      // Bilangan bulat positif & negatif (-10 s.d. 10)
      const patterns = ['negPlusPos', 'posMinusLarger', 'negMinusPos'];
      const pat = patterns[randInt(0, patterns.length - 1)];
      let a, b, answer, exprText, hint, start, end;

      if (pat === 'negPlusPos') {
        a = -randInt(2, 8);
        b = randInt(2, 10);
        answer = a + b;
        exprText = `−${Math.abs(a)} + ${b}`;
        start = a;
        end = answer;
        hint = `Mulai dari −${Math.abs(a)} pada garis bilangan, lalu melangkah ke kanan sebanyak ${b} langkah.`;
      } else if (pat === 'posMinusLarger') {
        a = randInt(1, 7);
        b = randInt(a + 1, a + 8);
        answer = a - b;
        exprText = `${a} − ${b}`;
        start = a;
        end = answer;
        hint = `Mulai dari ${a}, lalu mundur ke kiri ${b} langkah melewati angka 0!`;
      } else {
        a = -randInt(1, 6);
        b = randInt(1, 6);
        answer = a - b;
        exprText = `−${Math.abs(a)} − ${b}`;
        start = a;
        end = answer;
        hint = `Mulai dari −${Math.abs(a)}, lalu mundur lagi ke kiri sebanyak ${b} langkah.`;
      }

      const wrongCands = [1, -1, 2, -2, -answer === answer ? 3 : -answer - answer, 3, -3];
      return {
        key: `pm-s-${exprText}`,
        kind: 'math',
        promptSummary: `${exprText} = ?`,
        exprHTML: `<span>${exprText} =</span>`,
        answer,
        choices: buildMathChoices(answer, wrongCands, true),
        hintText: hint,
        explanation: `${exprText} = ${answer}.`,
        visual: { type: 'numberline', start, end },
      };
    }

    // Sulit: operasi bilangan bulat dengan tanda kurung atau angka lebih besar
    const modes = ['minusNeg', 'plusNeg', 'bigMixed'];
    const mode = modes[randInt(0, modes.length - 1)];
    let answer, exprText, hint, stepText;

    if (mode === 'minusNeg') {
      const a = randInt(-9, 12);
      const b = randInt(2, 12);
      answer = a - (-b);
      const aLabel = a < 0 ? `−${Math.abs(a)}` : `${a}`;
      exprText = `${aLabel} − (−${b})`;
      hint = `Ingat aturan tanda: dikurangi bilangan negatif (− (−${b})) sama artinya dengan ditambah +${b}!`;
      stepText = `${exprText} = ${aLabel} + ${b} = ${answer}`;
    } else if (mode === 'plusNeg') {
      const a = randInt(-12, 10);
      const b = randInt(3, 14);
      answer = a + (-b);
      const aLabel = a < 0 ? `−${Math.abs(a)}` : `${a}`;
      exprText = `${aLabel} + (−${b})`;
      hint = `Ditambah bilangan negatif (+ (−${b})) sama artinya dengan dikurangi ${b}.`;
      stepText = `${exprText} = ${aLabel} − ${b} = ${answer}`;
    } else {
      const a = -randInt(6, 18);
      const b = randInt(10, 26);
      const c = randInt(3, 12);
      answer = a + b - c;
      exprText = `−${Math.abs(a)} + ${b} − ${c}`;
      hint = `Hitung dari kiri: −${Math.abs(a)} + ${b} = ${a + b}, kemudian kurangi ${c}.`;
      stepText = `(−${Math.abs(a)} + ${b}) − ${c} = ${a + b} − ${c} = ${answer}`;
    }

    return {
      key: `pm-h-${exprText}`,
      kind: 'math',
      promptSummary: `${exprText} = ?`,
      exprHTML: `<span>${exprText} =</span>`,
      answer,
      choices: buildMathChoices(answer, [1, -1, 2, -2, 4, -4, 5, -5], true),
      hintText: hint,
      explanation: `${exprText} = ${answer}.`,
      visual: { type: 'numberline_steps', stepText },
    };
  }

  function generateMathSession(topicId, difficulty = 'mudah', count = 10) {
    const generators = {
      penjumlahan: makeAdditionQuestion,
      pengurangan: makeSubtractionQuestion,
      perkalian: makeMultiplicationQuestion,
      pembagian: makeDivisionQuestion,
      perpangkatan: makePowerQuestion,
      plus_minus: makePlusMinusQuestion,
    };
    const gen = generators[topicId] || makeAdditionQuestion;
    const questions = [];
    const seen = new Set();
    let guard = 0;

    while (questions.length < count && guard < 200) {
      guard += 1;
      const q = gen(difficulty);
      if (!seen.has(q.key)) {
        seen.add(q.key);
        questions.push(q);
      }
    }
    return questions;
  }

  // ==================== INDONESIAN READING SENTENCE BANK ====================
  // Each word has an accurate syllable breakdown for child-friendly reading mode.
  const READING_BANK = {
    mudah: [
      {
        emoji: '📚',
        words: [
          ['I', 'bu'],
          ['ba', 'ca'],
          ['bu', 'ku'],
        ],
        punctuation: '.',
        question: 'Apa yang sedang dibaca Ibu?',
        answer: 'Buku',
        choices: ['Buku', 'Bola', 'Roti'],
        hint: 'Perhatikan kata terakhir: bu-ku. Coba klik tiap kata untuk mendengarkan Koko!',
      },
      {
        emoji: '🐱',
        words: [
          ['Ku', 'cing'],
          ['ma', 'kan'],
          ['i', 'kan'],
        ],
        punctuation: '.',
        question: 'Siapa yang makan ikan?',
        answer: 'Kucing',
        choices: ['Kucing', 'Ayam', 'Bebek'],
        hint: 'Baca kata pertama pelan-pelan: ku-cing.',
      },
      {
        emoji: '⚽',
        words: [
          ['Bo', 'la'],
          ['Bu', 'di'],
          ['ba', 'ru'],
        ],
        punctuation: '.',
        question: 'Bola Budi kondisinya bagaimana?',
        answer: 'Baru',
        choices: ['Baru', 'Lama', 'Kecil'],
        hint: 'Coba eja kata paling belakang: ba-ru.',
      },
      {
        emoji: '🥛',
        words: [
          ['A', 'dik'],
          ['mi', 'num'],
          ['su', 'su'],
        ],
        punctuation: '.',
        question: 'Apa yang diminum Adik?',
        answer: 'Susu',
        choices: ['Susu', 'Teh', 'Jus'],
        hint: 'Lihat dua suku kata terakhir: su-su.',
      },
      {
        emoji: '🌞',
        words: [
          ['Pa', 'gi'],
          ['i', 'ni'],
          ['ce', 'rah'],
        ],
        punctuation: '.',
        question: 'Bagaimana suasana pagi ini?',
        answer: 'Cerah',
        choices: ['Cerah', 'Hujan', 'Gelap'],
        hint: 'Eja kata ketiga: ce-rah.',
      },
      {
        emoji: '🍎',
        words: [
          ['A', 'pel'],
          ['i', 'tu'],
          ['ma', 'nis'],
        ],
        punctuation: '.',
        question: 'Bagaimana rasa apel itu?',
        answer: 'Manis',
        choices: ['Manis', 'Asin', 'Pedas'],
        hint: 'Coba baca kata terakhir: ma-nis.',
      },
      {
        emoji: '🐦',
        words: [
          ['Bu', 'rung'],
          ['ter', 'bang'],
          ['ting', 'gi'],
        ],
        punctuation: '.',
        question: 'Hewan apa yang terbang tinggi?',
        answer: 'Burung',
        choices: ['Burung', 'Ikan', 'Kelinci'],
        hint: 'Perhatikan kata pertama: bu-rung.',
      },
      {
        emoji: '🚲',
        words: [
          ['Ka', 'kak'],
          ['na', 'ik'],
          ['se', 'pe', 'da'],
        ],
        punctuation: '.',
        question: 'Kakak sedang naik apa?',
        answer: 'Sepeda',
        choices: ['Sepeda', 'Mobil', 'Kereta'],
        hint: 'Kata terakhir punya tiga suku kata: se-pe-da.',
      },
      {
        emoji: '🦆',
        words: [
          ['Be', 'bek'],
          ['be', 're', 'nang'],
          ['di'],
          ['ko', 'lam'],
        ],
        punctuation: '.',
        question: 'Di mana bebek berenang?',
        answer: 'Di kolam',
        choices: ['Di kolam', 'Di gunung', 'Di jalan'],
        hint: 'Baca dua kata terakhir: di ko-lam.',
      },
      {
        emoji: '🍌',
        words: [
          ['Pi', 'sang'],
          ['war', 'na'],
          ['ku', 'ning'],
        ],
        punctuation: '.',
        question: 'Apa warna pisang itu?',
        answer: 'Kuning',
        choices: ['Kuning', 'Biru', 'Ungu'],
        hint: 'Eja kata terakhir: ku-ning.',
      },
    ],
    sedang: [
      {
        emoji: '🌷',
        words: [
          ['Si', 'ti'],
          ['me', 'nyi', 'ram'],
          ['bu', 'nga'],
          ['di'],
          ['ta', 'man'],
        ],
        punctuation: '.',
        question: 'Di mana Siti menyiram bunga?',
        answer: 'Di taman',
        choices: ['Di taman', 'Di kamar', 'Di dapur'],
        hint: 'Baca dua kata terakhir kalimat: di ta-man.',
      },
      {
        emoji: '🚲',
        words: [
          ['A', 'yah'],
          ['per', 'gi'],
          ['ke'],
          ['pa', 'sar'],
          ['pa', 'gi'],
          ['ha', 'ri'],
        ],
        punctuation: '.',
        question: 'Ke mana Ayah pergi pagi hari?',
        answer: 'Ke pasar',
        choices: ['Ke pasar', 'Ke pantai', 'Ke sekolah'],
        hint: 'Lihat kata ketiga dan keempat: ke pa-sar.',
      },
      {
        emoji: '🐶',
        words: [
          ['Ke', 'lin', 'ci'],
          ['pu', 'tih'],
          ['su', 'ka'],
          ['ma', 'kan'],
          ['wor', 'tel'],
        ],
        punctuation: '.',
        question: 'Apa warna kelinci pada kalimat itu?',
        answer: 'Putih',
        choices: ['Putih', 'Hitam', 'Cokelat'],
        hint: 'Baca kata kedua setelah kelinci: pu-tih.',
      },
      {
        emoji: '🏫',
        words: [
          ['Ra', 'ni'],
          ['be', 'la', 'jar'],
          ['ber', 'hi', 'tung'],
          ['di'],
          ['ke', 'las'],
        ],
        punctuation: '.',
        question: 'Apa yang dipelajari Rani di kelas?',
        answer: 'Berhitung',
        choices: ['Berhitung', 'Berenang', 'Memasak'],
        hint: 'Eja kata ketiga pelan-pelan: ber-hi-tung.',
      },
      {
        emoji: '🌧️',
        words: [
          ['Hu', 'jan'],
          ['tu', 'run'],
          ['de', 'ras'],
          ['pa', 'da'],
          ['so', 're'],
          ['ha', 'ri'],
        ],
        punctuation: '.',
        question: 'Kapan hujan turun deras?',
        answer: 'Sore hari',
        choices: ['Sore hari', 'Pagi hari', 'Siang hari'],
        hint: 'Lihat dua kata paling belakang: so-re ha-ri.',
      },
      {
        emoji: '🍞',
        words: [
          ['I', 'bu'],
          ['mem', 'bu', 'at'],
          ['ro', 'ti'],
          ['ke', 'ju'],
          ['yang'],
          ['le', 'zat'],
        ],
        punctuation: '.',
        question: 'Roti apa yang dibuat oleh Ibu?',
        answer: 'Roti keju',
        choices: ['Roti keju', 'Roti cokelat', 'Roti pisang'],
        hint: 'Baca kata ketiga dan keempat: ro-ti ke-ju.',
      },
      {
        emoji: '🎨',
        words: [
          ['Di', 'no'],
          ['meng', 'gam', 'bar'],
          ['gu', 'nung'],
          ['de', 'ngan'],
          ['kra', 'yon'],
        ],
        punctuation: '.',
        question: 'Dino menggambar gunung memakai apa?',
        answer: 'Krayon',
        choices: ['Krayon', 'Kuas cat', 'Pensil warna'],
        hint: 'Cek kata terakhir: kra-yon.',
      },
      {
        emoji: '🍉',
        words: [
          ['A', 'dik'],
          ['ma', 'kan'],
          ['bu', 'ah'],
          ['se', 'mang', 'ka'],
          ['se', 'gar'],
        ],
        punctuation: '.',
        question: 'Buah apa yang dimakan Adik?',
        answer: 'Semangka',
        choices: ['Semangka', 'Mangga', 'Jeruk'],
        hint: 'Eja kata keempat: se-mang-ka.',
      },
      {
        emoji: '⚽',
        words: [
          ['A', 'nak'],
          ['a', 'nak'],
          ['ber', 'ma', 'in'],
          ['bo', 'la'],
          ['di'],
          ['la', 'pa', 'ngan'],
        ],
        punctuation: '.',
        question: 'Di mana anak-anak bermain bola?',
        answer: 'Di lapangan',
        choices: ['Di lapangan', 'Di dapur', 'Di kelas'],
        hint: 'Baca dua kata terakhir: di la-pa-ngan.',
      },
      {
        emoji: '🦋',
        words: [
          ['Ku', 'pu'],
          ['ku', 'pu'],
          ['in', 'dah'],
          ['hing', 'gap'],
          ['di'],
          ['bu', 'nga'],
        ],
        punctuation: '.',
        question: 'Hewan apa yang hinggap di bunga?',
        answer: 'Kupu-kupu',
        choices: ['Kupu-kupu', 'Semut', 'Katak'],
        hint: 'Baca kata paling depan: ku-pu ku-pu.',
      },
    ],
    sulit: [
      {
        emoji: '🧼',
        words: [
          ['Se', 'te', 'lah'],
          ['pu', 'lang'],
          ['se', 'ko', 'lah,'],
          ['An', 'di'],
          ['men', 'cu', 'ci'],
          ['ta', 'ngan'],
          ['se', 'be', 'lum'],
          ['ma', 'kan'],
        ],
        punctuation: '.',
        question: 'Apa yang dilakukan Andi sebelum makan?',
        answer: 'Mencuci tangan',
        choices: ['Mencuci tangan', 'Tidur siang', 'Bermain bola'],
        hint: 'Perhatikan bagian tengah kalimat: men-cu-ci ta-ngan.',
      },
      {
        emoji: '🌳',
        words: [
          ['Bu', 'rung'],
          ['ke', 'cil'],
          ['i', 'tu'],
          ['ber', 'nya', 'nyi'],
          ['mer', 'du'],
          ['di'],
          ['a', 'tas'],
          ['po', 'hon'],
          ['mang', 'ga'],
        ],
        punctuation: '.',
        question: 'Di mana burung kecil itu bernyanyi?',
        answer: 'Di atas pohon mangga',
        choices: ['Di atas pohon mangga', 'Di dalam sangkar', 'Di tepi sungai'],
        hint: 'Baca empat kata terakhir: di a-tas po-hon mang-ga.',
      },
      {
        emoji: '🚀',
        words: [
          ['Pa', 'da'],
          ['ma', 'lam'],
          ['ha', 'ri,'],
          ['bin', 'tang'],
          ['ber', 'ke', 'lip'],
          ['in', 'dah'],
          ['di'],
          ['la', 'ngit'],
          ['yang'],
          ['ce', 'rah'],
        ],
        punctuation: '.',
        question: 'Apa yang berkelip indah di langit malam?',
        answer: 'Bintang',
        choices: ['Bintang', 'Pelangi', 'Awan putih'],
        hint: 'Cari kata sebelum "berkelip": bin-tang.',
      },
      {
        emoji: '🧺',
        words: [
          ['Ke', 'lu', 'ar', 'ga'],
          ['La', 'ni'],
          ['ber', 'ke', 'bun'],
          ['ber', 'sa', 'ma'],
          ['un', 'tuk'],
          ['me', 'na', 'nam'],
          ['sa', 'yur'],
          ['ba', 'yam'],
        ],
        punctuation: '.',
        question: 'Sayur apa yang ditanam keluarga Lani?',
        answer: 'Sayur bayam',
        choices: ['Sayur bayam', 'Sayur kangkung', 'Sayur wortel'],
        hint: 'Lihat dua kata terakhir: sa-yur ba-yam.',
      },
      {
        emoji: '🐢',
        words: [
          ['Wa', 'lau', 'pun'],
          ['ber', 'ja', 'lan'],
          ['lam', 'bat,'],
          ['ku', 'ra'],
          ['ku', 'ra'],
          ['te', 'tap'],
          ['se', 'ma', 'ngat'],
          ['sam', 'pai'],
          ['tu', 'ju', 'an'],
        ],
        punctuation: '.',
        question: 'Bagaimana sifat kura-kura pada kalimat tersebut?',
        answer: 'Tetap semangat',
        choices: ['Tetap semangat', 'Cepat menyerah', 'Suka tertidur'],
        hint: 'Baca kata setelah "kura kura": te-tap se-ma-ngat.',
      },
      {
        emoji: '🎒',
        words: [
          ['Se', 'ti', 'ap'],
          ['ma', 'lam'],
          ['Na', 'di', 'a'],
          ['me', 'ra', 'pi', 'kan'],
          ['bu', 'ku'],
          ['pe', 'la', 'ja', 'ran'],
          ['ke'],
          ['da', 'lam'],
          ['tas', 'nya'],
        ],
        punctuation: '.',
        question: 'Kapan Nadia merapikan buku pelajarannya?',
        answer: 'Setiap malam',
        choices: ['Setiap malam', 'Setiap siang', 'Hari Minggu saja'],
        hint: 'Perhatikan dua kata pertama: se-ti-ap ma-lam.',
      },
      {
        emoji: '🌈',
        words: [
          ['Se', 'te', 'lah'],
          ['hu', 'jan'],
          ['re', 'da,'],
          ['pe', 'la', 'ngi'],
          ['ber', 'war', 'na'],
          ['war', 'ni'],
          ['mun', 'cul'],
          ['di'],
          ['la', 'ngit'],
        ],
        punctuation: '.',
        question: 'Kapan pelangi berwarna-warni muncul di langit?',
        answer: 'Setelah hujan reda',
        choices: ['Setelah hujan reda', 'Saat tengah malam', 'Ketika angin kencang'],
        hint: 'Baca tiga kata pertama: se-te-lah hu-jan re-da.',
      },
      {
        emoji: '🐝',
        words: [
          ['Le', 'bah'],
          ['pe', 'ker', 'ja'],
          ['ter', 'bang'],
          ['da', 'ri'],
          ['sa', 'tu'],
          ['bu', 'nga'],
          ['ke'],
          ['bu', 'nga'],
          ['la', 'in'],
          ['un', 'tuk'],
          ['ma', 'du'],
        ],
        punctuation: '.',
        question: 'Apa yang dikumpulkan lebah pekerja dari bunga?',
        answer: 'Madu',
        choices: ['Madu', 'Daun kering', 'Air hujan'],
        hint: 'Cek kata terakhir: ma-du.',
      },
      {
        emoji: '🚂',
        words: [
          ['Ke', 're', 'ta'],
          ['a', 'pi'],
          ['ber', 'ja', 'lan'],
          ['ce', 'pat'],
          ['me', 'le', 'wa', 'ti'],
          ['sa', 'wah'],
          ['hi', 'jau'],
          ['yang'],
          ['lu', 'as'],
        ],
        punctuation: '.',
        question: 'Apa yang dilewati kereta api saat berjalan cepat?',
        answer: 'Sawah hijau yang luas',
        choices: ['Sawah hijau yang luas', 'Lautan dalam', 'Gurun pasir'],
        hint: 'Baca empat kata terakhir: sa-wah hi-jau yang lu-as.',
      },
      {
        emoji: '🎺',
        words: [
          ['Pa', 'da'],
          ['ha', 'ri'],
          ['Se', 'nin,'],
          ['se', 'mu', 'a'],
          ['mu', 'rid'],
          ['me', 'ngi', 'ku', 'ti'],
          ['u', 'pa', 'ca', 'ra'],
          ['ben', 'de', 'ra'],
          ['de', 'ngan'],
          ['ter', 'tib'],
        ],
        punctuation: '.',
        question: 'Pada hari apa murid-murid mengikuti upacara bendera?',
        answer: 'Hari Senin',
        choices: ['Hari Senin', 'Hari Jumat', 'Hari Minggu'],
        hint: 'Perhatikan kata kedua dan ketiga: ha-ri Se-nin.',
      },
    ],
  };

  function generateReadingSession(difficulty = 'mudah', count = 10) {
    const pool = READING_BANK[difficulty] || READING_BANK.mudah;
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));
    return picked.map((item, idx) => {
      const plainWords = item.words.map((syls) => syls.join(''));
      const fullSentence = plainWords.join(' ') + (item.punctuation || '');
      return {
        key: `read-${difficulty}-${idx}`,
        kind: 'reading',
        emoji: item.emoji,
        words: item.words, // array of syllable arrays
        plainWords,
        punctuation: item.punctuation || '',
        fullSentence,
        question: item.question,
        answer: item.answer,
        choices: shuffle(item.choices),
        hintText: item.hint,
        explanation: `Jawaban yang tepat adalah "${item.answer}".`,
      };
    });
  }

  // ==================== FRACTION GENERATOR & HELPERS ====================
  function fracHTML(num, den) {
    return `<span class="frac" aria-label="${num} per ${den}"><span class="frac-num">${num}</span><span class="frac-den">${den}</span></span>`;
  }

  function fracKey(num, den) {
    return `${num}/${den}`;
  }

  function formatFracChoice(str) {
    if (str.includes('/')) {
      const [n, d] = str.split('/');
      return fracHTML(n, d);
    }
    return str;
  }

  function renderFractionPieSVG(num, den, size = 112) {
    const cx = 60;
    const cy = 60;
    const r = 48;
    let slices = '';

    for (let i = 0; i < den; i++) {
      const startAngle = (i * 360) / den - 90;
      const endAngle = ((i + 1) * 360) / den - 90;
      const rad1 = (startAngle * Math.PI) / 180;
      const rad2 = (endAngle * Math.PI) / 180;
      const x1 = cx + r * Math.cos(rad1);
      const y1 = cy + r * Math.sin(rad1);
      const x2 = cx + r * Math.cos(rad2);
      const y2 = cy + r * Math.sin(rad2);
      const largeArc = 360 / den > 180 ? 1 : 0;
      const fill = i < num ? '#38bdf8' : '#f0f9ff';
      const d = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
      slices += `<path d="${d}" fill="${fill}" stroke="#0284c7" stroke-width="2.4" stroke-linejoin="round" />`;
    }

    return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="Diagram lingkaran ${num} dari ${den} bagian berwarna">${slices}</svg>`;
  }

  function renderFractionBarHTML(num, den, altStart = -1) {
    let segs = '';
    for (let i = 0; i < den; i++) {
      let cls = '';
      if (altStart >= 0 && i >= altStart && i < num) {
        cls = 'is-filled-alt';
      } else if (i < num) {
        cls = 'is-filled';
      }
      segs += `<span class="fraction-bar-seg ${cls}"></span>`;
    }
    return `<div class="fraction-bar-visual" aria-label="Batang pecahan ${num} per ${den}">${segs}</div>`;
  }

  const FRACTION_BANK = {
    mudah: [
      { num: 1, den: 2, wrong: ['1/3', '1/4'], shape: 'pie' },
      { num: 1, den: 3, wrong: ['1/2', '2/3'], shape: 'pie' },
      { num: 2, den: 3, wrong: ['1/3', '2/4'], shape: 'bar' },
      { num: 1, den: 4, wrong: ['3/4', '1/2'], shape: 'pie' },
      { num: 3, den: 4, wrong: ['1/4', '3/5'], shape: 'pie' },
      { num: 2, den: 5, wrong: ['3/5', '2/4'], shape: 'bar' },
      { num: 3, den: 5, wrong: ['2/5', '3/6'], shape: 'bar' },
      { num: 2, den: 6, wrong: ['4/6', '2/5'], shape: 'pie' },
      { num: 5, den: 6, wrong: ['1/6', '4/6'], shape: 'pie' },
      { num: 3, den: 8, wrong: ['5/8', '3/6'], shape: 'bar' },
    ],
    sedang: [
      {
        mode: 'op',
        op: '+',
        n1: 1,
        d1: 4,
        n2: 2,
        d2: 4,
        ans: '3/4',
        wrong: ['2/4', '3/8'],
        hint: 'Penyebutnya sama-sama 4. Cukup jumlahkan angka atasnya: 1 + 2 = 3.',
        explanation: '1/4 + 2/4 = (1 + 2)/4 = 3/4.',
      },
      {
        mode: 'op',
        op: '+',
        n1: 2,
        d1: 5,
        n2: 1,
        d2: 5,
        ans: '3/5',
        wrong: ['3/10', '4/5'],
        hint: 'Penyebutnya sudah sama (5), jadi kita tinggal hitung 2 + 1.',
        explanation: '2/5 + 1/5 = (2 + 1)/5 = 3/5.',
      },
      {
        mode: 'op',
        op: '−',
        n1: 5,
        d1: 6,
        n2: 2,
        d2: 6,
        ans: '3/6',
        wrong: ['2/6', '4/6'],
        hint: 'Penyebut tetap 6. Kurangi pembilangnya saja: 5 − 2.',
        explanation: '5/6 − 2/6 = (5 − 2)/6 = 3/6.',
      },
      {
        mode: 'op',
        op: '−',
        n1: 4,
        d1: 5,
        n2: 2,
        d2: 5,
        ans: '2/5',
        wrong: ['1/5', '3/5'],
        hint: 'Penyebut tetap 5. Hitung 4 − 2 untuk angka bagian atas.',
        explanation: '4/5 − 2/5 = (4 − 2)/5 = 2/5.',
      },
      {
        mode: 'op',
        op: '+',
        n1: 3,
        d1: 8,
        n2: 2,
        d2: 8,
        ans: '5/8',
        wrong: ['5/16', '6/8'],
        hint: 'Karena sama-sama per 8, jumlahkan pembilangnya: 3 + 2.',
        explanation: '3/8 + 2/8 = 5/8.',
      },
      {
        mode: 'op',
        op: '−',
        n1: 7,
        d1: 8,
        n2: 3,
        d2: 8,
        ans: '4/8',
        wrong: ['3/8', '5/8'],
        hint: 'Penyebut tetap 8. Hitung 7 − 3 untuk mendapatkan pembilangnya.',
        explanation: '7/8 − 3/8 = 4/8.',
      },
      {
        mode: 'equiv',
        n1: 1,
        d1: 2,
        ans: '2/4',
        wrong: ['1/4', '3/4'],
        hint: 'Kalikan pembilang dan penyebut dengan angka 2: (1×2)/(2×2).',
        explanation: '1/2 senilai dengan 2/4 karena sama-sama setengah bagian.',
      },
      {
        mode: 'equiv',
        n1: 1,
        d1: 3,
        ans: '2/6',
        wrong: ['1/6', '3/6'],
        hint: 'Kalikan pembilang dan penyebut dengan angka 2: (1×2)/(3×2).',
        explanation: '1/3 senilai dengan 2/6.',
      },
      {
        mode: 'op',
        op: '+',
        n1: 1,
        d1: 6,
        n2: 4,
        d2: 6,
        ans: '5/6',
        wrong: ['5/12', '4/6'],
        hint: 'Penyebut sama-sama 6, tinggal jumlahkan pembilang: 1 + 4.',
        explanation: '1/6 + 4/6 = 5/6.',
      },
      {
        mode: 'equiv',
        n1: 2,
        d1: 3,
        ans: '4/6',
        wrong: ['2/6', '3/6'],
        hint: 'Kalikan atas dan bawah dengan 2: (2×2)/(3×2) = 4/6.',
        explanation: '2/3 senilai dengan 4/6.',
      },
    ],
    sulit: [
      {
        mode: 'op',
        op: '+',
        n1: 1,
        d1: 2,
        n2: 1,
        d2: 4,
        ans: '3/4',
        wrong: ['2/6', '2/4'],
        hint: 'Samakan penyebut menjadi 4. Ingat bahwa 1/2 sama dengan 2/4, lalu tambahkan 1/4!',
        explanation: '1/2 + 1/4 = 2/4 + 1/4 = 3/4.',
        stepText: '1/2 = 2/4  →  2/4 + 1/4 = 3/4',
      },
      {
        mode: 'op',
        op: '−',
        n1: 3,
        d1: 4,
        n2: 1,
        d2: 2,
        ans: '1/4',
        wrong: ['2/4', '1/2'],
        hint: 'Ubah 1/2 menjadi 2/4 supaya penyebutnya sama, lalu hitung 3/4 − 2/4.',
        explanation: '3/4 − 1/2 = 3/4 − 2/4 = 1/4.',
        stepText: '1/2 = 2/4  →  3/4 − 2/4 = 1/4',
      },
      {
        mode: 'op',
        op: '+',
        n1: 1,
        d1: 3,
        n2: 1,
        d2: 6,
        ans: '3/6',
        wrong: ['2/9', '2/6'],
        hint: 'Ubah 1/3 menjadi 2/6 agar sama-sama per 6, lalu jumlahkan dengan 1/6.',
        explanation: '1/3 + 1/6 = 2/6 + 1/6 = 3/6.',
        stepText: '1/3 = 2/6  →  2/6 + 1/6 = 3/6',
      },
      {
        mode: 'op',
        op: '+',
        n1: 2,
        d1: 3,
        n2: 1,
        d2: 6,
        ans: '5/6',
        wrong: ['3/9', '4/6'],
        hint: 'Ubah 2/3 menjadi 4/6 (dikali 2), lalu tambah 1/6.',
        explanation: '2/3 + 1/6 = 4/6 + 1/6 = 5/6.',
        stepText: '2/3 = 4/6  →  4/6 + 1/6 = 5/6',
      },
      {
        mode: 'op',
        op: '−',
        n1: 5,
        d1: 6,
        n2: 1,
        d2: 3,
        ans: '3/6',
        wrong: ['4/6', '2/6'],
        hint: 'Samakan penyebut: 1/3 = 2/6. Sekarang hitung 5/6 − 2/6.',
        explanation: '5/6 − 1/3 = 5/6 − 2/6 = 3/6.',
        stepText: '1/3 = 2/6  →  5/6 − 2/6 = 3/6',
      },
      {
        mode: 'simplify',
        n1: 4,
        d1: 8,
        ans: '1/2',
        wrong: ['1/4', '2/3'],
        hint: 'Bagi angka atas dan bawah dengan angka yang sama (4): 4÷4 dan 8÷4.',
        explanation: '4/8 disederhanakan (dibagi 4) menjadi 1/2.',
        stepText: '(4 ÷ 4) / (8 ÷ 4) = 1/2',
      },
      {
        mode: 'simplify',
        n1: 6,
        d1: 9,
        ans: '2/3',
        wrong: ['1/3', '3/4'],
        hint: 'Baik 6 maupun 9 bisa dibagi 3. Hitung 6÷3 dan 9÷3.',
        explanation: '6/9 disederhanakan (dibagi 3) menjadi 2/3.',
        stepText: '(6 ÷ 3) / (9 ÷ 3) = 2/3',
      },
      {
        mode: 'simplify',
        n1: 3,
        d1: 12,
        ans: '1/4',
        wrong: ['1/3', '1/6'],
        hint: 'Bagi pembilang dan penyebut dengan angka 3: 3÷3 dan 12÷3.',
        explanation: '3/12 disederhanakan (dibagi 3) menjadi 1/4.',
        stepText: '(3 ÷ 3) / (12 ÷ 3) = 1/4',
      },
      {
        mode: 'op',
        op: '+',
        n1: 1,
        d1: 2,
        n2: 1,
        d2: 6,
        ans: '4/6',
        wrong: ['2/8', '3/6'],
        hint: 'Ubah 1/2 menjadi 3/6 (dikali 3), lalu tambah 1/6.',
        explanation: '1/2 + 1/6 = 3/6 + 1/6 = 4/6.',
        stepText: '1/2 = 3/6  →  3/6 + 1/6 = 4/6',
      },
      {
        mode: 'simplify',
        n1: 5,
        d1: 10,
        ans: '1/2',
        wrong: ['1/5', '2/5'],
        hint: 'Bagi angka atas dan bawah dengan 5: 5÷5 dan 10÷5.',
        explanation: '5/10 disederhanakan (dibagi 5) menjadi 1/2.',
        stepText: '(5 ÷ 5) / (10 ÷ 5) = 1/2',
      },
    ],
  };

  function generateFractionSession(difficulty = 'mudah', count = 10) {
    const pool = FRACTION_BANK[difficulty] || FRACTION_BANK.mudah;
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));

    return picked.map((item, idx) => {
      if (difficulty === 'mudah') {
        const answer = fracKey(item.num, item.den);
        return {
          key: `frac-mudah-${item.num}-${item.den}-${idx}`,
          kind: 'fraction',
          subtype: 'visual',
          num: item.num,
          den: item.den,
          shape: item.shape,
          prompt: 'Berapa nilai pecahan bagian yang berwarna?',
          answer,
          choices: shuffle([answer, ...item.wrong]),
          hintText: `Hitung kotak/potongan yang berwarna sebagai pembilang (atas), lalu hitung semua potongan sebagai penyebut (bawah).`,
          explanation: `Ada ${item.num} bagian berwarna dari total ${item.den} bagian, jadi pecahannya ${answer}.`,
          visual: { type: 'fraction_visual', num: item.num, den: item.den },
        };
      }

      if (item.mode === 'op') {
        return {
          key: `frac-op-${difficulty}-${idx}`,
          kind: 'fraction',
          subtype: 'op',
          exprHTML: `${fracHTML(item.n1, item.d1)} <span>${item.op}</span> ${fracHTML(item.n2, item.d2)} <span>=</span>`,
          answer: item.ans,
          choices: shuffle([item.ans, ...item.wrong]),
          hintText: item.hint,
          explanation: item.explanation,
          visual: {
            type: 'fraction_op',
            n1: item.n1,
            d1: item.d1,
            n2: item.n2,
            d2: item.d2,
            op: item.op,
            stepText: item.stepText || `${item.n1}/${item.d1} ${item.op} ${item.n2}/${item.d2} = ${item.ans}`,
          },
        };
      }

      if (item.mode === 'equiv') {
        return {
          key: `frac-equiv-${difficulty}-${idx}`,
          kind: 'fraction',
          subtype: 'prompt',
          promptHTML: `Pecahan yang senilai dengan ${fracHTML(item.n1, item.d1)} adalah...`,
          answer: item.ans,
          choices: shuffle([item.ans, ...item.wrong]),
          hintText: item.hint,
          explanation: item.explanation,
          visual: {
            type: 'fraction_equiv',
            n1: item.n1,
            d1: item.d1,
            ans: item.ans,
          },
        };
      }

      return {
        key: `frac-simp-${difficulty}-${idx}`,
        kind: 'fraction',
        subtype: 'prompt',
        promptHTML: `Bentuk paling sederhana dari ${fracHTML(item.n1, item.d1)} adalah...`,
        answer: item.ans,
        choices: shuffle([item.ans, ...item.wrong]),
        hintText: item.hint,
        explanation: item.explanation,
        visual: {
          type: 'fraction_step',
          stepText: item.stepText,
        },
      };
    });
  }

  // ==================== BUDI PEKERTI (CHARACTER EDUCATION) BANK ====================
  const BUDI_PEKERTI_BANK = {
    mudah: [
      {
        valueTag: 'Sopan Santun',
        emoji: '🙏',
        story: 'Kamu ingin meminta bantuan Ibu mengambilkan buku yang ada di rak tinggi.',
        question: 'Kata ajaib apa yang sebaiknya kamu ucapkan?',
        answer: 'Mengucapkan "Tolong" lalu "Terima kasih"',
        choices: [
          'Mengucapkan "Tolong" lalu "Terima kasih"',
          'Langsung menyuruh Ibu dengan suara keras',
          'Diam saja sambil menarik baju Ibu',
        ],
        hint: 'Saat meminta bantuan, selalu gunakan kata sopan "tolong" dan ucapkan "terima kasih" sesudahnya.',
        wisdom: 'Mengucapkan tolong dan terima kasih menunjukkan kita menghormati orang tua.',
      },
      {
        valueTag: 'Peduli Lingkungan',
        emoji: '🗑️',
        story: 'Setelah makan camilan di taman, kamu memegang bungkus plastik bekasnya.',
        question: 'Apa yang sebaiknya kamu lakukan dengan sampah itu?',
        answer: 'Membuangnya ke tempat sampah',
        choices: [
          'Membuangnya ke tempat sampah',
          'Meletakkannya di bawah bangku taman',
          'Meninggalkannya di atas rumput',
        ],
        hint: 'Taman yang bersih membuat semua anak nyaman bermain.',
        wisdom: 'Membuang sampah pada tempatnya menjaga bumi tetap bersih dan sehat!',
      },
      {
        valueTag: 'Tanggung Jawab',
        emoji: '🧸',
        story: 'Kamu selesai bermain balok dan mobil-mobilan di ruang keluarga.',
        question: 'Apa yang harus kamu lakukan setelah selesai bermain?',
        answer: 'Merapikan mainan kembali ke kotaknya',
        choices: [
          'Merapikan mainan kembali ke kotaknya',
          'Membiarkan mainan berserakan di lantai',
          'Langsung pergi menonton TV tanpa membereskan',
        ],
        hint: 'Anak yang bertanggung jawab selalu membereskan barang miliknya sendiri.',
        wisdom: 'Merapikan mainan membuat rumah rapi dan mainan tidak mudah hilang atau terinjak.',
      },
      {
        valueTag: 'Tertib & Sabar',
        emoji: '🚌',
        story: 'Di kantin sekolah, banyak teman sedang mengantre untuk membeli roti.',
        question: 'Bagaimana sikap yang baik saat antre?',
        answer: 'Berdiri rapi di barisan belakang dan menunggu giliran',
        choices: [
          'Berdiri rapi di barisan belakang dan menunggu giliran',
          'Menerobos ke barisan paling depan',
          'Mendorong teman di depan agar lebih cepat',
        ],
        hint: 'Antre dengan sabar membuat semua orang mendapat giliran dengan adil.',
        wisdom: 'Budaya antre melatih kesabaran dan menghargai hak orang lain.',
      },
      {
        valueTag: 'Sopan Santun',
        emoji: '👋',
        story: 'Pagi hari saat masuk gerbang sekolah, kamu bertemu dengan Ibu Guru.',
        question: 'Apa yang sebaiknya kamu lakukan?',
        answer: 'Tersenyum dan mengucapkan salam dengan ramah',
        choices: [
          'Tersenyum dan mengucapkan salam dengan ramah',
          'Berlari melewati Ibu Guru tanpa menyapa',
          'Menunduk dan berpura-pura tidak melihat',
        ],
        hint: 'Menyapa guru dengan senyum adalah kebiasaan anak yang santun.',
        wisdom: 'Memberi salam dan senyum membuat suasana pagi jadi hangat dan penuh semangat!',
      },
      {
        valueTag: 'Berbagi',
        emoji: '🍪',
        story: 'Kamu membawa sekotak biskuit, lalu melihat teman sebangkumu lupa membawa bekal.',
        question: 'Sikap baik apa yang bisa kamu lakukan?',
        answer: 'Menawarkan dan berbagi biskuit dengannya',
        choices: [
          'Menawarkan dan berbagi biskuit dengannya',
          'Menyembunyikan kotak biskuit di dalam tas',
          'Mengejek teman karena lupa membawa bekal',
        ],
        hint: 'Berbagi dengan teman yang membutuhkan akan membuat hati keduanya senang.',
        wisdom: 'Berbagi tidak membuat kita rugi, justru mempererat persahabatan!',
      },
      {
        valueTag: 'Minta Maaf',
        emoji: '🤝',
        story: 'Saat berjalan di kelas, kamu tidak sengaja menyenggol kotak pensil teman hingga jatuh.',
        question: 'Apa yang sebaiknya langsung kamu lakukan?',
        answer: 'Meminta maaf dan membantu merapikan pensilnya',
        choices: [
          'Meminta maaf dan membantu merapikan pensilnya',
          'Tertawa lalu pergi ke bangku sendiri',
          'Menyalahkan teman karena menaruh kotak di pinggir meja',
        ],
        hint: 'Kalau tidak sengaja berbuat salah, segera ucapkan maaf dan bantu memperbaiki.',
        wisdom: 'Berani meminta maaf adalah tanda anak yang berjiwa besar dan peduli.',
      },
      {
        valueTag: 'Menyayangi Hewan',
        emoji: '🐈',
        story: 'Kamu melihat anak kucing kecil yang lapar sedang berteduh di depan teras rumahmu.',
        question: 'Sikap penyayang apa yang bisa kamu lakukan?',
        answer: 'Memberinya sedikit makanan dan air minum dengan lembut',
        choices: [
          'Memberinya sedikit makanan dan air minum dengan lembut',
          'Mengusirnya dengan melemparkan sandal',
          'Menarik ekornya untuk bercanda',
        ],
        hint: 'Hewan juga makhluk hidup yang butuh disayangi.',
        wisdom: 'Menyayangi hewan melatih hati kita menjadi lembut dan penuh kasih.',
      },
      {
        valueTag: 'Bersyukur',
        emoji: '🍲',
        story: 'Ibu sudah memasak sayur bayam dan tahu goreng untuk makan siang keluarga.',
        question: 'Apa sikap baik sebelum dan saat makan?',
        answer: 'Berdoa, mengucapkan terima kasih, dan menghabiskan makanan',
        choices: [
          'Berdoa, mengucapkan terima kasih, dan menghabiskan makanan',
          'Mengeluh karena tidak ada ayam goreng',
          'Membuang sayur ke tempat sampah diam-diam',
        ],
        hint: 'Menghargai masakan Ibu dan tidak membuang makanan adalah tanda bersyukur.',
        wisdom: 'Bersyukur atas makanan membuat kita sehat dan menghargai usaha orang tua.',
      },
      {
        valueTag: 'Disiplin',
        emoji: '🛌',
        story: 'Hari sudah menunjukkan pukul 9 malam dan besok kamu harus berangkat sekolah pagi.',
        question: 'Apa kebiasaan baik yang harus dilakukan?',
        answer: 'Menggosok gigi, berdoa, lalu tidur tepat waktu',
        choices: [
          'Menggosok gigi, berdoa, lalu tidur tepat waktu',
          'Begadang bermain gim sampai larut malam',
          'Tidur tanpa mencuci kaki dan gosok gigi',
        ],
        hint: 'Tidur cukup membuat tubuh segar dan tidak terlambat bangun pagi.',
        wisdom: 'Disiplin waktu tidur menjaga kesehatan dan semangat belajar esok hari!',
      },
    ],
    sedang: [
      {
        valueTag: 'Kejujuran',
        emoji: '✏️',
        story: 'Saat jam istirahat, kamu menemukan penghapus bagus milik temanmu terjatuh di dekat pintu kelas.',
        question: 'Apa tindakan paling jujur yang sebaiknya kamu lakukan?',
        answer: 'Mengembalikannya kepada pemiliknya atau menyerahkan ke guru',
        choices: [
          'Mengembalikannya kepada pemiliknya atau menyerahkan ke guru',
          'Memasukkannya ke kotak pensil sendiri karena bagus',
          'Menendangnya ke sudut ruangan',
        ],
        hint: 'Barang yang bukan milik kita harus dikembalikan kepada pemiliknya.',
        wisdom: 'Kejujuran membuat orang lain selalu percaya dan sayang kepada kita!',
      },
      {
        valueTag: 'Empati',
        emoji: '🩹',
        story: 'Saat bermain kejar-kejaran di halaman, temanmu terjatuh dan lututnya lecet.',
        question: 'Apa yang sebaiknya kamu lakukan?',
        answer: 'Membantunya berdiri dan menemani ke ruang UKS',
        choices: [
          'Membantunya berdiri dan menemani ke ruang UKS',
          'Menertawakannya lalu lanjut bermain',
          'Pergi menjauh karena takut dimarahi',
        ],
        hint: 'Bayangkan jika kamu yang terjatuh, tentu kamu senang jika ada teman yang menolong.',
        wisdom: 'Menolong teman yang kesusahan adalah wujud empati dan kasih sayang.',
      },
      {
        valueTag: 'Menghargai Orang Lain',
        emoji: '🗣️',
        story: 'Ayah sedang berbicara dengan tamu di ruang tamu, lalu kamu ingin bercerita tentang gambarmu.',
        question: 'Bagaimana cara yang sopan?',
        answer: 'Menunggu pembicaraan selesai atau berkata "Permisi" dengan lembut',
        choices: [
          'Menunggu pembicaraan selesai atau berkata "Permisi" dengan lembut',
          'Langsung memotong pembicaraan Ayah dengan suara keras',
          'Menarik-narik tangan Ayah terus-menerus',
        ],
        hint: 'Tidak menyela pembicaraan orang lain adalah tanda sopan santun.',
        wisdom: 'Sabar menunggu giliran berbicara menunjukkan kita menghargai orang lain.',
      },
      {
        valueTag: 'Disiplin',
        emoji: '📚',
        story: 'Kamu dan teman-teman sedang membaca buku di dalam perpustakaan sekolah.',
        question: 'Bagaimana sikap yang tepat di perpustakaan?',
        answer: 'Membaca dengan tenang dan berbicara pelan jika perlu',
        choices: [
          'Membaca dengan tenang dan berbicara pelan jika perlu',
          'Bercanda dan berteriak-teriak di antara rak buku',
          'Berlari-larian sambil membawa buku',
        ],
        hint: 'Perpustakaan adalah tempat membaca yang memerlukan suasana tenang.',
        wisdom: 'Menjaga ketenangan di tempat umum membuat semua pengunjung merasa nyaman.',
      },
      {
        valueTag: 'Menghargai Milik Orang',
        emoji: '🖍️',
        story: 'Kamu ingin memakai spidol warna merah milik kakak yang ada di atas meja belajarnya.',
        question: 'Apa yang harus kamu lakukan sebelum mengambilnya?',
        answer: 'Meminta izin terlebih dahulu kepada kakak',
        choices: [
          'Meminta izin terlebih dahulu kepada kakak',
          'Langsung mengambilnya diam-diam saat kakak tidak ada',
          'Memakainya lalu tidak mengembalikannya lagi',
        ],
        hint: 'Selalu minta izin sebelum meminjam barang milik orang lain.',
        wisdom: 'Meminta izin dan mengembalikan barang dengan baik menjaga kerukunan di rumah.',
      },
      {
        valueTag: 'Gotong Royong',
        emoji: '🧹',
        story: 'Hari Minggu pagi, Ayah dan Ibu sedang membersihkan halaman rumah bersama-sama.',
        question: 'Sikap apa yang sebaiknya kamu tunjukkan?',
        answer: 'Ikut membantu pekerjaan ringan seperti menyapu daun',
        choices: [
          'Ikut membantu pekerjaan ringan seperti menyapu daun',
          'Pura-pura tidur di kamar sampai semuanya selesai',
          'Bermain air di halaman yang baru dibersihkan',
        ],
        hint: 'Pekerjaan berat akan terasa ringan jika dikerjakan bersama keluarga.',
        wisdom: 'Bergotong royong membuat rumah bersih lebih cepat dan keluarga makin kompak!',
      },
      {
        valueTag: 'Hemat Energi',
        emoji: '💡',
        story: 'Kamu adalah orang terakhir yang keluar dari kamar, sementara lampu dan kipas angin masih menyala.',
        question: 'Kebiasaan baik apa yang perlu kamu lakukan?',
        answer: 'Mematikan lampu dan kipas angin sebelum keluar',
        choices: [
          'Mematikan lampu dan kipas angin sebelum keluar',
          'Membiarkannya menyala supaya kamar selalu terang',
          'Menunggu orang tua yang mematikannya nanti',
        ],
        hint: 'Menghemat listrik membantu menjaga bumi dan meringankan beban orang tua.',
        wisdom: 'Anak yang peduli selalu mematikan lampu dan keran air bila sudah tidak dipakai.',
      },
      {
        valueTag: 'Sportif',
        emoji: '⚽',
        story: 'Tim sepak bolamu kalah dalam pertandingan persahabatan melawan kelas sebelah.',
        question: 'Bagaimana sikap sportif yang baik?',
        answer: 'Menyalami tim lawan dan mengucapkan selamat dengan lapang dada',
        choices: [
          'Menyalami tim lawan dan mengucapkan selamat dengan lapang dada',
          'Marah dan menuduh tim lawan bermain curang',
          'Langsung pulang tanpa menyapa siapa pun',
        ],
        hint: 'Dalam permainan, menang atau kalah itu biasa; yang utama adalah persahabatan.',
        wisdom: 'Bersikap sportif saat kalah menunjukkan kedewasaan dan jiwa ksatria!',
      },
      {
        valueTag: 'Menghormati Orang Tua',
        emoji: '👜',
        story: 'Ibu baru pulang dari pasar sambil membawa dua kantong belanjaan yang cukup berat.',
        question: 'Apa yang sebaiknya segera kamu lakukan?',
        answer: 'Menyambut Ibu dan membantu membawakan kantong yang lebih ringan',
        choices: [
          'Menyambut Ibu dan membantu membawakan kantong yang lebih ringan',
          'Tetap duduk bermain ponsel tanpa menyapa',
          'Langsung meminta jajan sebelum Ibu duduk beristirahat',
        ],
        hint: 'Membantu orang tua walau hal kecil akan sangat meringankan mereka.',
        wisdom: 'Sigap membantu orang tua adalah wujud bakti dan kasih sayang anak.',
      },
      {
        valueTag: 'Menjaga Kebersihan',
        emoji: '🌳',
        story: 'Kamu melihat temanmu hendak mencoret-coret tembok kelas menggunakan spidol.',
        question: 'Apa yang sebaiknya kamu katakan kepadanya?',
        answer: 'Mengingatkannya dengan ramah agar menggambar di kertas saja',
        choices: [
          'Mengingatkannya dengan ramah agar menggambar di kertas saja',
          'Ikut mencoret-coret tembok supaya makin ramai',
          'Membiarkannya karena bukan tugas piketmu',
        ],
        hint: 'Menjaga fasilitas sekolah adalah tanggung jawab semua murid.',
        wisdom: 'Mengingatkan teman dengan bahasa ramah membantu menjaga keindahan sekolah bersama!',
      },
    ],
    sulit: [
      {
        valueTag: 'Berani Jujur',
        emoji: '🥛',
        story: 'Saat mengambil minum di dapur, kamu tidak sengaja menyenggol gelas kesayangan Ibu hingga pecah. Tidak ada orang lain yang melihat.',
        question: 'Apa keputusan paling terpuji yang harus kamu ambil?',
        answer: 'Segera melapor ke Ibu dengan jujur, meminta maaf, dan hati-hati membersihkan',
        choices: [
          'Segera melapor ke Ibu dengan jujur, meminta maaf, dan hati-hati membersihkan',
          'Menyembunyikan pecahan gelas di kolong meja agar tidak ketahuan',
          'Mengatakan kepada Ibu bahwa kucing yang memecahkannya',
        ],
        hint: 'Mengakui kesalahan memang butuh keberanian, tetapi kejujuran jauh lebih berharga.',
        wisdom: 'Berani jujur saat berbuat salah adalah sifat anak hebat yang bisa dipercaya!',
      },
      {
        valueTag: 'Toleransi',
        emoji: '🕌',
        story: 'Kamu sedang bermain bersama teman yang berbeda agama. Tiba-tiba masuk waktu ibadah bagi temanmu.',
        question: 'Bagaimana sikap toleransi yang baik?',
        answer: 'Mempersilakan teman beribadah dengan tenang dan menunggu dengan sabar',
        choices: [
          'Mempersilakan teman beribadah dengan tenang dan menunggu dengan sabar',
          'Melarangnya beribadah karena permainan belum selesai',
          'Mengganggunya saat sedang berdoa',
        ],
        hint: 'Menghormati teman yang sedang beribadah menjaga persatuan dan persahabatan.',
        wisdom: 'Saling menghormati perbedaan membuat Indonesia rukun, damai, dan indah!',
      },
      {
        valueTag: 'Anti Perundungan',
        emoji: '🛡️',
        story: 'Di lapangan sekolah, kamu melihat seorang murid baru diejek oleh beberapa anak karena logat bicaranya berbeda.',
        question: 'Apa yang sebaiknya kamu lakukan?',
        answer: 'Menemani murid baru itu, menghiburnya, dan melapor ke guru jika ejekan berlanjut',
        choices: [
          'Menemani murid baru itu, menghiburnya, dan melapor ke guru jika ejekan berlanjut',
          'Ikut menertawakan supaya dianggap keren',
          'Merekam kejadian itu tanpa menolong',
        ],
        hint: 'Setiap anak berhak merasa aman dan dihargai di sekolah.',
        wisdom: 'Membela teman yang diejek adalah tindakan berani dan penuh kasih sayang.',
      },
      {
        valueTag: 'Integritas',
        emoji: '📝',
        story: 'Saat ulangan matematika, ada satu soal yang terasa sulit. Buku catatanmu terbuka sedikit di kolong meja.',
        question: 'Sikap apa yang mencerminkan anak jujur dan berintegritas?',
        answer: 'Menutup buku catatan dan berusaha menjawab dengan kemampuan sendiri',
        choices: [
          'Menutup buku catatan dan berusaha menjawab dengan kemampuan sendiri',
          'Mengintip buku catatan pelan-pelan saat guru menoleh',
          'Bertanya jawaban ke teman sebangku diam-diam',
        ],
        hint: 'Nilai yang jujur jauh lebih membanggakan daripada nilai tinggi hasil menyontek.',
        wisdom: 'Mengerjakan ujian dengan jujur melatih kita percaya diri dan sungguh-sungguh mengerti.',
      },
      {
        valueTag: 'Menepati Janji',
        emoji: '🤝',
        story: 'Kemarin kamu berjanji meminjamkan buku cerita kepada Bima hari ini, tetapi pagi ini kamu ingin membacanya lagi.',
        question: 'Apa sikap yang paling tepat?',
        answer: 'Tetap meminjamkannya sesuai janji, lalu membacanya lagi setelah Bima selesai',
        choices: [
          'Tetap meminjamkannya sesuai janji, lalu membacanya lagi setelah Bima selesai',
          'Berpura-pura lupa membawa buku padahal ada di tas',
          'Menghindari Bima sepanjang hari di sekolah',
        ],
        hint: 'Menepati janji membuat teman tahu bahwa kata-katamu bisa dipegang.',
        wisdom: 'Orang yang selalu menepati janji akan sangat dihargai dan dipercaya teman-temannya.',
      },
      {
        valueTag: 'Adil & Kerja Sama',
        emoji: '🎨',
        story: 'Kelompokmu mendapat tugas membuat poster kebersihan. Satu temanmu yang pendiam belum kebagian peran.',
        question: 'Apa yang sebaiknya kamu lakukan sebagai anggota kelompok yang baik?',
        answer: 'Mengajaknya berdiskusi dan memberinya bagian tugas yang sesuai minatnya',
        choices: [
          'Mengajaknya berdiskusi dan memberinya bagian tugas yang sesuai minatnya',
          'Membiarkannya diam saja supaya pekerjaan cepat selesai',
          'Menyuruhnya melakukan semua tugas sendirian',
        ],
        hint: 'Dalam kerja kelompok, setiap anggota berhak dilibatkan secara adil.',
        wisdom: 'Melibatkan semua teman membuat hasil kerja kelompok lebih kreatif dan semua merasa dihargai!',
      },
      {
        valueTag: 'Bijak Bermedia',
        emoji: '📱',
        story: 'Kamu menerima pesan berantai yang isinya menjelekkan teman sekelasmu di grup chat.',
        question: 'Tindakan paling bijak yang harus dilakukan adalah...',
        answer: 'Tidak ikut menyebarkannya dan melapor kepada orang tua atau guru',
        choices: [
          'Tidak ikut menyebarkannya dan melapor kepada orang tua atau guru',
          'Meneruskan pesan itu ke grup lain agar semua tahu',
          'Ikut menulis komentar ejekan di grup',
        ],
        hint: 'Menyebarkan berita buruk atau ejekan dapat menyakiti perasaan orang lain.',
        wisdom: 'Gunakan teknologi dengan bijak untuk menyebarkan kebaikan, bukan ejekan.',
      },
      {
        valueTag: 'Tanggung Jawab',
        emoji: '📚',
        story: 'Kamu meminjam buku cerita dari perpustakaan, lalu tidak sengaja sampulnya sedikit sobek.',
        question: 'Apa sikap bertanggung jawab yang sebaiknya kamu lakukan?',
        answer: 'Merapikannya dengan selotip bening dan melapor jujur kepada petugas perpustakaan',
        choices: [
          'Merapikannya dengan selotip bening dan melapor jujur kepada petugas perpustakaan',
          'Menyelipkannya diam-diam di rak tanpa mengembalikan lewat petugas',
          'Tidak pernah mengembalikan buku itu lagi',
        ],
        hint: 'Bertanggung jawab berarti jujur dan ikut memperbaiki kerusakan yang terjadi.',
        wisdom: 'Sikap jujur dan bertanggung jawab menjaga barang umum tetap awet untuk teman lain.',
      },
      {
        valueTag: 'Rendah Hati',
        emoji: '🏆',
        story: 'Kamu meraih juara pertama lomba menggambar, sedangkan sahabatmu belum berhasil menang.',
        question: 'Sikap rendah hati apa yang sebaiknya kamu tunjukkan?',
        answer: 'Bersyukur, menyemangati sahabatmu, dan memuji karya gambarnya',
        choices: [
          'Bersyukur, menyemangati sahabatmu, dan memuji karya gambarnya',
          'Memamerkan piala terus-menerus dan meremehkan gambarnya',
          'Mengatakan bahwa kamu memang jauh lebih pintar darinya',
        ],
        hint: 'Keberhasilan akan terasa lebih indah jika kita tetap rendah hati dan menyemangati teman.',
        wisdom: 'Anak yang rendah hati selalu disukai banyak teman meski sedang berprestasi tinggi.',
      },
      {
        valueTag: 'Peduli Sesama',
        emoji: '🚌',
        story: 'Di dalam bus umum yang penuh, kamu melihat seorang nenek berdiri sambil memegang tongkat.',
        question: 'Apa sikap mulia yang sebaiknya kamu lakukan?',
        answer: 'Berdiri dan mempersilakan nenek duduk di kursimu dengan sopan',
        choices: [
          'Berdiri dan mempersilakan nenek duduk di kursimu dengan sopan',
          'Pura-pura tidur agar tidak perlu memberikan tempat duduk',
          'Memalingkan wajah ke luar jendela',
        ],
        hint: 'Mendahulukan lansia, ibu hamil, dan penyandang disabilitas adalah sikap peduli sesama.',
        wisdom: 'Memberikan kursi kepada yang lebih membutuhkan adalah teladan budi pekerti luhur!',
      },
    ],
  };

  function generateCharacterSession(difficulty = 'mudah', count = 10) {
    const pool = BUDI_PEKERTI_BANK[difficulty] || BUDI_PEKERTI_BANK.mudah;
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));

    return picked.map((item, idx) => ({
      key: `budi-${difficulty}-${idx}`,
      kind: 'character',
      promptSummary: `${item.valueTag}: ${item.question}`,
      valueTag: item.valueTag,
      emoji: item.emoji,
      story: item.story,
      question: item.question,
      answer: item.answer,
      choices: shuffle(item.choices),
      hintText: item.hint,
      explanation: item.wisdom,
      wisdom: item.wisdom,
    }));
  }

  function generateLanguageSession(topicId, difficulty = 'mudah', count = 10) {
    const banks = global.KelasLanguages || {};
    const langBank = banks[topicId] || banks.bahasa_indonesia;
    const pool = (langBank && langBank[difficulty]) || [];
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));

    return picked.map((item, idx) => ({
      key: `${topicId}-${difficulty}-${idx}`,
      kind: 'language',
      topicId,
      audioLang: (langBank && langBank.audioLang) || 'id-ID',
      category: item.category,
      emoji: item.emoji,
      prompt: item.prompt,
      promptSummary: item.prompt,
      sub: item.sub || '',
      speak: item.speak || item.prompt,
      answer: item.answer,
      choices: shuffle(item.choices),
      hintText: item.hint,
      explanation: item.explanation,
    }));
  }

  function getTopicById(id) {
    return TOPICS.find((t) => t.id === id) || TOPICS[0];
  }

  global.KelasData = {
    TOPICS,
    BADGES,
    getTopicById,
    generateMathSession,
    generateFractionSession,
    generateReadingSession,
    generateCharacterSession,
    generateLanguageSession,
    fracHTML,
    formatFracChoice,
    renderFractionPieSVG,
    renderFractionBarHTML,
  };
})(window);
