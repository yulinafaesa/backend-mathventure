const path = require("node:path");
const dotenv = require("dotenv");

// Bank Contoh Visual & Kuis Interaktif Kelas 3 SD MathVenture
const TOPIC_MODULES = {
  perkalian: {
    label: "Perkalian",
    emoji: "✖️",
    visual:
      "🍎🍎🍎   🍎🍎🍎   🍎🍎🍎   🍎🍎🍎\nBayangkan ada 4 piring, dan di setiap piring ada 3 buah apel.\nJumlah semuanya = 3 + 3 + 3 + 3 = 12 apel (4 × 3 = 12).",
    intro:
      "Perkalian itu sebenarnya adalah penjumlahan berulang yang seru! Misalnya 4 × 3 artinya kita menjumlahkan angka 3 sebanyak 4 kali.",
    steps: [
      "Langkah 1: Lihat angka pertama sebagai jumlah wadah/piring.",
      "Langkah 2: Lihat angka kedua sebagai isi benda di setiap piring.",
      "Langkah 3: Jumlahkan isi benda tersebut berulang-ulang!",
    ],
    practiceList: [
      {
        question: "Ibu membeli 4 kantong permen 🍬. Setiap kantong berisi 6 permen. Berapa jumlah seluruh permen Ibu?",
        expectedAnswer: "24",
        hint: "Coba jumlahkan angka 6 sebanyak 4 kali: 6 + 6 + 6 + 6.6 + 6 = 12, lalu 12 + 12 berapa ya?",
        visual: "🍬🍬🍬🍬🍬🍬 (Kantong 1)\n🍬🍬🍬🍬🍬🍬 (Kantong 2)\n🍬🍬🍬🍬🍬🍬 (Kantong 3)\n🍬🍬🍬🍬🍬🍬 (Kantong 4)",
        fullSolution: "4 × 6 = 6 + 6 + 6 + 6 = 24 permen.",
      },
      {
        question: "Di meja ada 5 kotak kue 🧁. Masing-masing kotak berisi 4 kue. Berapa total kue semuanya?",
        expectedAnswer: "20",
        hint: "Hitung loncat 4 sebanyak 5 kali yuk: 4, 8, 12, 16, lalu setelah 16 ditambah 4 jadi berapa?",
        visual: "🧁🧁🧁🧁 × 5 kotak",
        fullSolution: "5 × 4 = 4 + 4 + 4 + 4 + 4 = 20 kue.",
      },
      {
        question: "Berapakah hasil dari 7 × 3?",
        expectedAnswer: "21",
        hint: "7 × 3 sama artinya dengan 3 × 7, yaitu 7 + 7 + 7. Kalau 7 + 7 = 14, tinggal tambah 7 lagi!",
        visual: "🍎🍎🍎 × 7 kelompok",
        fullSolution: "7 × 3 = 21.",
      },
    ],
    quizList: [
      {
        question: "Budi punya 3 kotak pensil ✏️. Setiap kotak berisi 8 pensil. Kalimat perkalian dan hasil yang tepat adalah...",
        options: ["A. 3 × 8 = 21", "B. 3 × 8 = 24", "C. 3 × 8 = 16", "D. 3 × 8 = 28"],
        correctIndex: 1,
        explanation: "3 kotak berisi masing-masing 8 pensil = 8 + 8 + 8 = 24 pensil! Jadi jawabannya B (3 × 8 = 24).",
        visual: "✏️✏️✏️✏️✏️✏️✏️✏️ (8) + (8) + (8) = 24",
      },
      {
        question: "Manakah yang hasilnya sama dengan 6 × 5 permen 🍬?",
        options: ["A. 25 permen", "B. 30 permen", "C. 35 permen", "D. 20 permen"],
        correctIndex: 1,
        explanation: "Hitung loncat 5 sebanyak 6 kali: 5, 10, 15, 20, 25, 30! Jadi 6 × 5 = 30 permen.",
        visual: "🍬×5 + 🍬×5 + 🍬×5 + 🍬×5 + 🍬×5 + 🍬×5 = 30",
      },
    ],
  },
  pembagian: {
    label: "Pembagian",
    emoji: "➗",
    visual:
      "🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬 (12 Permen)\nDibagikan sama rata kepada 3 teman:\n👦 (4 permen)   👧 (4 permen)   👦 (4 permen)",
    intro:
      "Pembagian adalah membagi benda sama rata atau pengurangan berulang sampai habis. Pembagian juga kebalikan dari perkalian lho!",
    steps: [
      "Langkah 1: Siapkan jumlah seluruh benda yang akan dibagikan.",
      "Langkah 2: Bagikan satu per satu sama rata ke setiap kelompok.",
      "Langkah 3: Atau pikirkan: angka pembagi dikali berapa supaya hasilnya sama dengan angka yang dibagi?",
    ],
    practiceList: [
      {
        question: "Kakak punya 20 buah apel 🍎 yang akan dimasukkan sama banyak ke dalam 4 keranjang. Berapa apel di setiap keranjang?",
        expectedAnswer: "5",
        hint: "Pikirkan perkalian 4: 4 dikali berapa ya yang hasilnya 20? Coba hitung jari kelipatan 4: 4, 8, 12, 16, 20!",
        visual: "20 🍎 ÷ 4 🧺 = ... apel per keranjang",
        fullSolution: "Karena 4 × 5 = 20, maka 20 ÷ 4 = 5 apel.",
      },
      {
        question: "Ada 18 potong biskuit 🍪 dibagi rata untuk 3 anak. Berapa biskuit yang diterima setiap anak?",
        expectedAnswer: "6",
        hint: "Coba kurangi 18 dengan 3 berulang kali, atau ingat: 3 dikali berapa yang hasilnya 18?",
        visual: "18 🍪 ÷ 3 👧👦 = ... biskuit",
        fullSolution: "18 ÷ 3 = 6 biskuit.",
      },
    ],
    quizList: [
      {
        question: "Ibu mempunyai 24 jeruk 🍊 dan membagikannya sama rata kepada 6 anak. Setiap anak mendapat...",
        options: ["A. 3 jeruk", "B. 4 jeruk", "C. 5 jeruk", "D. 6 jeruk"],
        correctIndex: 1,
        explanation: "Karena 6 × 4 = 24, maka 24 ÷ 6 = 4 jeruk untuk setiap anak!",
        visual: "🍊🍊🍊🍊 × 6 anak = 24 jeruk",
      },
      {
        question: "Hasil dari 36 ÷ 4 adalah...",
        options: ["A. 7", "B. 8", "C. 9", "D. 6"],
        correctIndex: 2,
        explanation: "Ingat perkalian 4: 4 × 9 = 36, sehingga 36 ÷ 4 = 9!",
        visual: "36 dibagi 4 kelompok = masing-masing 9",
      },
    ],
  },
  pecahan: {
    label: "Pecahan",
    emoji: "🍕",
    visual:
      "🍕 Satu loyang pizza utuh dipotong menjadi 4 bagian sama besar.\n• Kalau kamu makan 1 potong, itu nilainya 1/4 (satu per empat).\n• Kalau kamu makan 2 potong, itu nilainya 2/4 atau sama dengan setengah (1/2)!",
    intro:
      "Pecahan menunjukkan bagian dari sesuatu yang utuh! Angka di atas disebut Pembilang (bagian yang diambil), dan angka di bawah disebut Penyebut (total semua potongan).",
    steps: [
      "Langkah 1: Hitung berapa bagian yang diambil/diwarnai -> tulis di ATAS (Pembilang).",
      "Langkah 2: Hitung jumlah seluruh potongan yang sama besar -> tulis di BAWAH (Penyebut).",
      "Langkah 3: Jika menjumlahkan pecahan yang penyebutnya sama, cukup jumlahkan angka atasnya saja!",
    ],
    practiceList: [
      {
        question: "Sebuah pizza 🍕 dipotong menjadi 8 bagian sama besar. Lala memakan 3 potong pizza. Berapa nilai pecahan pizza yang dimakan Lala? (Tulis seperti a/b)",
        expectedAnswer: "3/8",
        hint: "Bagian yang dimakan Lala ada 3 (tulis di atas), sedangkan total seluruh potongan pizza ada 8 (tulis di bawah).",
        visual: "🍕🍕🍕 (dimakan: 3) dari total 8 potong pizza",
        fullSolution: "Pembilangnya 3 dan penyebutnya 8, jadi pecahannya adalah 3/8.",
      },
      {
        question: "Berapakah hasil penjumlahan pecahan 1/5 + 2/5?",
        expectedAnswer: "3/5",
        hint: "Karena angka di bawah (penyebut) sudah sama-sama 5, kamu cukup menjumlahkan angka atasnya saja (1 + 2), angka bawahnya tetap 5!",
        visual: "🍫 (1/5) + 🍫🍫 (2/5) = ... / 5",
        fullSolution: "1/5 + 2/5 = (1 + 2)/5 = 3/5.",
      },
    ],
    quizList: [
      {
        question: "Satu buah apel 🍎 dipotong menjadi 2 bagian sama besar. Satu bagian bernilai pecahan...",
        options: ["A. 1/2", "B. 1/3", "C. 2/1", "D. 1/4"],
        correctIndex: 0,
        explanation: "1 bagian dari 2 potongan sama besar ditulis 1/2 (setengah atau seperdua)!",
        visual: "🍎 -> 1 potong dari 2 bagian = 1/2",
      },
      {
        question: "Hasil dari 2/6 + 3/6 adalah...",
        options: ["A. 5/12", "B. 5/6", "C. 1/6", "D. 6/5"],
        correctIndex: 1,
        explanation: "Penyebutnya tetap 6, lalu pembilangnya dijumlahkan: 2 + 3 = 5. Jadi hasilnya 5/6!",
        visual: "🍕🍕 (2/6) + 🍕🍕🍕 (3/6) = 5/6",
      },
    ],
  },
  pengukuran: {
    label: "Pengukuran",
    emoji: "📏",
    visual:
      "📏 Panjang: 1 meter (m) = 100 sentimeter (cm)\n⚖️ Berat: 1 kilogram (kg) = 1.000 gram (g) = 10 ons\n⏰ Waktu: 1 jam = 60 menit",
    intro:
      "Pengukuran membantu kita mengukur panjang benda dengan penggaris 📏, menimbang berat buah dengan timbangan ⚖️, dan membaca waktu di jam ⏰!",
    steps: [
      "Langkah 1: Perhatikan satuan awalnya (apakah meter, kg, atau jam).",
      "Langkah 2: Ingat rumus tangga satuan: 1 m = 100 cm, 1 kg = 1.000 gram, 1 jam = 60 menit.",
      "Langkah 3: Kalikan atau bagikan sesuai satuan yang ditanyakan!",
    ],
    practiceList: [
      {
        question: "Panjang pita Rina adalah 3 meter 🎀. Berapa sentimeter (cm) panjang pita Rina?",
        expectedAnswer: "300",
        hint: "Ingat ya: 1 meter itu sama dengan 100 cm. Kalau 3 meter berarti 3 × 100 cm. Berapa hasilnya?",
        visual: "📏 1 m = 100 cm -> 3 m = 100 + 100 + 100 cm",
        fullSolution: "3 × 100 cm = 300 cm.",
      },
      {
        question: "Ibu membeli 2 kilogram (kg) apel 🍎. Berapa gram berat apel Ibu?",
        expectedAnswer: "2000",
        hint: "1 kg sama dengan 1.000 gram. Kalau 2 kg berarti 1.000 ditambah 1.000!",
        visual: "⚖️ 1 kg (1.000 g) + 1 kg (1.000 g)",
        fullSolution: "2 kg = 2 × 1.000 gram = 2.000 gram.",
      },
    ],
    quizList: [
      {
        question: "Panjang meja belajar adalah 2 meter. Jika diubah ke sentimeter (cm) menjadi...",
        options: ["A. 20 cm", "B. 200 cm", "C. 2.000 cm", "D. 120 cm"],
        correctIndex: 1,
        explanation: "Karena 1 meter = 100 cm, maka 2 meter = 2 × 100 cm = 200 cm!",
        visual: "📏 100 cm + 100 cm = 200 cm",
      },
      {
        question: "Lala belajar matematika selama 1 jam 30 menit ⏰. Berapa total menit Lala belajar?",
        options: ["A. 70 menit", "B. 80 menit", "C. 90 menit", "D. 130 menit"],
        correctIndex: 2,
        explanation: "1 jam = 60 menit. Lalu 60 menit + 30 menit = 90 menit!",
        visual: "⏰ 60 menit + 30 menit = 90 menit",
      },
    ],
  },
  penjumlahan: {
    label: "Penjumlahan",
    emoji: "➕",
    visual:
      "🍎🍎🍎🍎🍎 (5 apel) + 🍎🍎🍎 (3 apel) = 8 apel\nUntuk angka ratusan, jumlahkan bersusun dari belakang (Satuan -> Puluhan -> Ratusan)!",
    intro:
      "Penjumlahan berarti menggabungkan dua kelompok benda menjadi lebih banyak! Untuk bilangan ratusan, kita hitung bersusun dari satuan paling kanan.",
    steps: [
      "Langkah 1: Jumlahkan angka SATUAN (paling kanan). Jika lebih dari 9, simpan 1 ke puluhan.",
      "Langkah 2: Jumlahkan angka PULUHAN (tengah) beserta simpanannya.",
      "Langkah 3: Jumlahkan angka RATUSAN (paling kiri).",
    ],
    practiceList: [
      {
        question: "Di kebun ada 125 pohon mangga 🥭 dan 134 pohon jeruk 🍊. Berapa jumlah seluruh pohon di kebun?",
        expectedAnswer: "259",
        hint: "Hitung bersusun dari kanan yuk: Satuan (5 + 4 = 9), Puluhan (2 + 3 = 5), Ratusan (1 + 1 = 2). Gabungkan ketiga angkanya!",
        visual: "  125\n+ 134\n-----",
        fullSolution: "125 + 134 = 259 pohon.",
      },
    ],
    quizList: [
      {
        question: "Hasil penjumlahan dari 235 + 148 adalah...",
        options: ["A. 373", "B. 383", "C. 393", "D. 385"],
        correctIndex: 1,
        explanation: "Satuan: 5 + 8 = 13 (tulis 3 simpan 1). Puluhan: 3 + 4 + 1 = 8. Ratusan: 2 + 1 = 3. Hasilnya 383!",
        visual: "235 + 148 = 383",
      },
    ],
  },
  pengurangan: {
    label: "Pengurangan",
    emoji: "➖",
    visual:
      "🍬🍬🍬🍬🍬🍬🍬 (7 permen) dimakan 2 permen -> sisa 5 permen!\nUntuk bilangan besar, kurangkan bersusun dari satuan paling kanan.",
    intro:
      "Pengurangan membantu kita menghitung sisa benda! Kalau angka atas lebih kecil dari angka bawah, kita bisa meminjam 1 puluhan dari angka di sebelah kirinya.",
    steps: [
      "Langkah 1: Kurangkan angka SATUAN (paling kanan). Pinjam 1 puluhan (=10) jika tidak cukup.",
      "Langkah 2: Kurangkan angka PULUHAN (tengah).",
      "Langkah 3: Kurangkan angka RATUSAN (paling kiri).",
    ],
    practiceList: [
      {
        question: "Toko roti membuat 345 kue donat 🍩. Sebanyak 123 donat sudah terjual. Berapa sisa donat sekarang?",
        expectedAnswer: "222",
        hint: "Kurangkan dari kanan: Satuan (5 - 3 = 2), Puluhan (4 - 2 = 2), Ratusan (3 - 1 = 2). Berapa angkanya jika digabung?",
        visual: "  345\n- 123\n-----",
        fullSolution: "345 - 123 = 222 donat.",
      },
    ],
    quizList: [
      {
        question: "Hasil pengurangan dari 450 - 125 adalah...",
        options: ["A. 315", "B. 325", "C. 335", "D. 225"],
        correctIndex: 1,
        explanation: "0 pinjam 1 puluhan jadi 10 - 5 = 5. Puluhan sisa 4 - 2 = 2. Ratusan 4 - 1 = 3. Jadi hasilnya 325!",
        visual: "450 - 125 = 325",
      },
    ],
  },
  nilai_tempat: {
    label: "Nilai Tempat",
    emoji: "🔢",
    visual:
      "📦📦📦 (3 Ratusan = 300) + ✏️✏️✏️✏️ (4 Puluhan = 40) + 🍬🍬 (2 Satuan = 2) = 342",
    intro:
      "Setiap angka punya rumah nilai tempatnya sendiri! Dari kiri ke kanan pada bilangan 3 angka: Ratusan, Puluhan, dan Satuan.",
    steps: [
      "Langkah 1: Angka paling kiri menempati nilai tempat RATUSAN.",
      "Langkah 2: Angka di tengah menempati nilai tempat PULUHAN.",
      "Langkah 3: Angka paling kanan menempati nilai tempat SATUAN.",
    ],
    practiceList: [
      {
        question: "Pada bilangan 472, angka 7 menempati nilai tempat apa dan berapa nilainya? (Jawab: puluhan atau 70)",
        expectedAnswer: "70",
        acceptedAnswers: ["70", "puluhan", "7 puluhan", "tujuh puluh"],
        hint: "Lihat posisi angka 7 pada 472: angka 4 di kiri (ratusan), angka 7 di tengah (...), angka 2 di kanan (satuan)!",
        visual: "4 (Ratusan = 400) | 7 (Puluhan = ?) | 2 (Satuan = 2)",
        fullSolution: "Angka 7 pada 472 menempati tempat Puluhan dengan nilai 70.",
      },
    ],
    quizList: [
      {
        question: "Pada bilangan 583, angka 5 bernilai...",
        options: ["A. 5", "B. 50", "C. 500", "D. 5.000"],
        correctIndex: 2,
        explanation: "Angka 5 berada di posisi paling kiri (ratusan), sehingga nilainya adalah 500!",
        visual: "5 Ratusan (500) + 8 Puluhan (80) + 3 Satuan (3)",
      },
    ],
  },
};

function detectTopic(text, currentTopic = "") {
  const lower = String(text || "").toLowerCase();
  if (lower.includes("kali") || lower.includes("×") || /\d+\s*[*]\s*\d+/.test(lower)) return "perkalian";
  if (lower.includes("bagi") || lower.includes("÷") || /\d+\s*[:/]\s*\d+/.test(lower)) return "pembagian";
  if (lower.includes("pecahan") || lower.includes("setengah") || lower.includes("seper") || /\d+\/\d+/.test(lower))
    return "pecahan";
  if (
    lower.includes("ukur") ||
    lower.includes("meter") ||
    lower.includes("cm") ||
    lower.includes("kilogram") ||
    lower.includes("gram") ||
    lower.includes("jam") ||
    lower.includes("menit") ||
    lower.includes("panjang") ||
    lower.includes("berat")
  )
    return "pengukuran";
  if (lower.includes("nilai tempat") || lower.includes("ratusan") || lower.includes("puluhan") || lower.includes("uraikan"))
    return "nilai_tempat";
  if (lower.includes("kurang") || /\d+\s*-\s*\d+/.test(lower)) return "pengurangan";
  if (lower.includes("tambah") || lower.includes("jumlah") || /\d+\s*\+\s*\d+/.test(lower)) return "penjumlahan";
  return currentTopic && TOPIC_MODULES[currentTopic] ? currentTopic : "perkalian";
}

function isOutOfScope(lower) {
  const outKeywords = [
    "presiden",
    "politik",
    "pacar",
    "resep",
    "masak",
    "film",
    "anime",
    "mobile legends",
    "free fire",
    "roblox",
    "tiktok",
    "instagram",
    "ibukota",
    "sejarah",
    "bahasa inggris",
  ];
  return outKeywords.some((k) => lower.includes(k));
}

function buildGuidedArithmetic(raw) {
  // Cek pecahan dulu: misal 1/4 + 2/4
  const fracMatch = raw.match(/(\d+)\s*\/\s*(\d+)\s*([+\-])\s*(\d+)\s*\/\s*(\d+)/);
  if (fracMatch) {
    const n1 = Number(fracMatch[1]);
    const d1 = Number(fracMatch[2]);
    const op = fracMatch[3];
    const n2 = Number(fracMatch[4]);
    const d2 = Number(fracMatch[5]);
    if (d1 === d2 && d1 > 0) {
      const resN = op === "+" ? n1 + n2 : n1 - n2;
      const ans = `${resN}/${d1}`;
      return {
        topic: "pecahan",
        question: `${n1}/${d1} ${op} ${n2}/${d2}`,
        expectedAnswer: ans,
        reply: `Wah, soal pecahan yang bagus! 🍕 Yuk kita kerjakan ${n1}/${d1} ${op} ${n2}/${d2} langkah demi langkah tanpa langsung bocorin jawabannya ya!`,
        visualExample: `🍕 Bayangkan pizza yang dipotong menjadi ${d1} bagian sama besar.\nKamu punya ${n1} potong (${n1}/${d1}), lalu ${
          op === "+" ? `ditambah ${n2} potong lagi (${n2}/${d2})` : `dimakan ${n2} potong (${n2}/${d2})`
        }.`,
        steps: [
          `Langkah 1: Lihat angka penyebut di bagian bawah. Keduanya sudah sama-sama angka ${d1}.`,
          `Langkah 2: Karena penyebutnya sudah sama, kita cukup menghitung angka pembilang di atasnya saja: ${n1} ${op} ${n2}.`,
          `Langkah 3: Tulis hasilnya di atas per ${d1} (.../${d1}).`,
        ],
        hint: `Coba hitung ${n1} ${op} ${n2} dulu, lalu tambahkan '/${d1}' di belakangnya! Kira-kira berapa jawabannya?`,
        fullSolution: `${n1}/${d1} ${op} ${n2}/${d2} = ${ans}`,
      };
    }
  }

  // Cek ekspresi hitung: a (+|-|*|/) b
  const clean = raw
    .toLowerCase()
    .replace(/ditambah|tambah/g, "+")
    .replace(/dikurangi|dikurang|kurang/g, "-")
    .replace(/dikalikan|dikali|kali|×/g, "*")
    .replace(/dibagi|bagi|÷|:/g, "/");

  const expr = clean.match(/(\d+)\s*([+\-*/x])\s*(\d+)/);
  if (!expr) return null;

  const a = Number(expr[1]);
  const rawOp = expr[2] === "x" ? "*" : expr[2];
  const b = Number(expr[3]);

  if (rawOp === "*") {
    const ans = String(a * b);
    const benda = a <= 10 && b <= 10 ? "🍎" : "🍬";
    const groupSample = a <= 6 && b <= 8 ? Array.from({ length: a }, () => benda.repeat(b)).join("   ") : `${a} kotak × ${b} ${benda}`;
    const prevSum = a > 1 ? a * b - b : 0;
    return {
      topic: "perkalian",
      question: `${a} × ${b}`,
      expectedAnswer: ans,
      reply: `Yuk kita pecahkan soal perkalian ${a} × ${b} sama-sama! Kak Bintang bimbing caranya ya, nanti kamu yang tebak hasil akhirnya! 😊`,
      visualExample: `${groupSample}\nBayangkan ada ${a} piring, dan setiap piring berisi ${b} buah ${benda === "🍎" ? "apel 🍎" : "permen 🍬"}.`,
      steps: [
        `Langkah 1: ${a} × ${b} artinya kita menjumlahkan angka ${b} sebanyak ${a} kali.`,
        a > 1
          ? `Langkah 2: Kalau ${a - 1} × ${b} saja hasilnya sudah ${prevSum}, sekarang tinggal kita tambahkan ${b} satu kali lagi (${prevSum} + ${b}).`
          : `Langkah 2: Angka ${b} hanya ada 1 kali.`,
        `Langkah 3: Yuk coba kamu hitung berapa hasil akhirnya dan ketik di bawah ya!`,
      ],
      hint: `Clue: Coba hitung ${prevSum} ditambah ${b}! Ketik angka jawabanmu di kolom chat ya!`,
      fullSolution: `${a} × ${b} = ${ans}`,
    };
  }

  if (rawOp === "/") {
    if (b === 0) {
      return {
        topic: "pembagian",
        question: `${a} ÷ 0`,
        expectedAnswer: "tidak bisa",
        reply: "Wah, dalam matematika suatu bilangan tidak bisa dibagi dengan 0 ya! Coba ganti angka pembaginya dengan angka selain 0 yuk 😊",
        visualExample: "🍬 Permen tidak bisa dibagikan ke 0 wadah.",
        steps: ["Gunakan angka pembagi mulai dari 1, 2, 3, dan seterusnya."],
        hint: "Coba tanya misalnya: 12 ÷ 3 atau 20 ÷ 4.",
        fullSolution: "Tidak terdefinisi",
      };
    }
    const ansNum = a / b;
    const ans = Number.isInteger(ansNum) ? String(ansNum) : ansNum.toFixed(2);
    return {
      topic: "pembagian",
      question: `${a} ÷ ${b}`,
      expectedAnswer: ans,
      reply: `Ayo kita cari hasil dari ${a} ÷ ${b} bersama-sama! Jangan takut salah, ikuti langkah mudah ini dulu yuk! 🌟`,
      visualExample: `🍬 Bayangkan kamu punya ${a} permen yang ingin dibagikan sama rata kepada ${b} orang temanmu.`,
      steps: [
        `Langkah 1: Pembagian adalah kebalikan dari perkalian.`,
        `Langkah 2: Coba pikirkan: ${b} dikali berapa ya yang hasilnya ${a}? (${b} × ... = ${a})`,
        `Langkah 3: Hitung kelipatan ${b} sampai bertemu angka ${a}, lalu ketik jawabanmu di chat!`,
      ],
      hint: `Clue: Coba hitung loncat kelipatan ${b}: ${b}, ${b * 2}, ${b * 3}... Ada di urutan ke berapa angka ${a}?`,
      fullSolution: `Karena ${b} × ${ans} = ${a}, maka ${a} ÷ ${b} = ${ans}.`,
    };
  }

  if (rawOp === "+") {
    const ans = String(a + b);
    const sA = a % 10;
    const sB = b % 10;
    return {
      topic: "penjumlahan",
      question: `${a} + ${b}`,
      expectedAnswer: ans,
      reply: `Siap! Yuk kita hitung ${a} + ${b} langkah demi langkah. Kamu yang tentukan hasil akhirnya ya! 🙌`,
      visualExample: `🍎 Kelompok pertama ada ${a} apel, lalu digabung lagi dengan ${b} apel.`,
      steps: [
        `Langkah 1: Jumlahkan angka SATUAN (paling kanan) dulu: ${sA} + ${sB} = ${sA + sB}.${
          sA + sB >= 10 ? ` (Tulis ${(sA + sB) % 10} di satuan, simpan 1 ke puluhan!)` : ""
        }`,
        `Langkah 2: Sekarang jumlahkan angka puluhan dan ratusannya beserta simpanannya.`,
        `Langkah 3: Menurutmu berapa hasil akhir dari ${a} + ${b}? Ketik jawabanmu yuk!`,
      ],
      hint: `Clue: Angka satuannya (paling belakang) adalah ${(sA + sB) % 10}. Kalau dekat dengan ${a + b - 1} + 1, berapa jawabannya?`,
      fullSolution: `${a} + ${b} = ${ans}`,
    };
  }

  if (rawOp === "-") {
    const ans = String(a - b);
    const sA = a % 10;
    const sB = b % 10;
    return {
      topic: "pengurangan",
      question: `${a} - ${b}`,
      expectedAnswer: ans,
      reply: `Yuk kita selesaikan pengurangan ${a} - ${b} pelan-pelan! Kak Bintang kasih panduannya ya 😊`,
      visualExample: `🧁 Mula-mula ada ${a} kue, lalu diambil sebanyak ${b} kue.`,
      steps: [
        sA >= sB
          ? `Langkah 1: Kurangkan angka SATUAN (paling kanan): ${sA} - ${sB} = ${sA - sB}.`
          : `Langkah 1: Karena satuan ${sA} lebih kecil dari ${sB}, pinjam 1 puluhan menjadi ${sA + 10} - ${sB} = ${sA + 10 - sB}.`,
        `Langkah 2: Lanjutkan kurangkan bagian puluhan dan ratusannya.`,
        `Langkah 3: Coba ketik berapa sisa akhirnya menurut hitunganmu!`,
      ],
      hint: `Clue: Angka paling belakang (satuan) dari jawabannya adalah ${Math.abs(a - b) % 10}. Yuk coba tebak hasil lengkapnya!`,
      fullSolution: `${a} - ${b} = ${ans}`,
    };
  }

  return null;
}

function solveSmartMath({
  message,
  userName = "Teman",
  topic = "",
  mode = "",
  pendingQuestion = null,
  materiList = [],
  soalList = [],
}) {
  const raw = String(message || "").trim();
  const lower = raw.toLowerCase();
  const activeTopicKey = detectTopic(raw, topic);
  const mod = TOPIC_MODULES[activeTopicKey] || TOPIC_MODULES.perkalian;

  // 0. Cek apakah di luar materi matematika SD MathVenture
  if (isOutOfScope(lower)) {
    return {
      reply: `Wah, pertanyaan yang menarik, ${userName}! 😊 Tapi Kak Bintang khusus menemani kamu belajar Matematika Kelas 3 SD di MathVenture.\n\nYuk kita pilih topik matematika yang seru seperti Perkalian ✖️, Pembagian ➗, Pecahan 🍕, atau Pengukuran 📏!`,
      visualExample: "🍎🍬🍕📏 Matematika itu ada di sekitar kita setiap hari lho!",
      steps: [
        "Klik salah satu tombol Pilih Materi di bagian atas.",
        "Atau ketik soal matematika yang ingin kita pecahkan bersama!",
      ],
      hint: "Coba klik topik 'Perkalian' atau 'Pecahan' di atas yuk!",
      topic: activeTopicKey,
      pendingQuestion: null,
      quiz: null,
      gamePrompt: "Kamu juga bisa bermain sambil belajar di bawah ini:",
      recommendedGames: ["spin", "flashcard", "matching"],
      source: "smart-math-guard",
    };
  }

  // 1. Mode Minta Petunjuk (Hint)
  if (
    mode === "hint" ||
    /^(minta\s+petunjuk|petunjuk|hint|clue|kasih\s+clue|bantuan\s+petunjuk|bingung|aku\s+bingung|susah)[?!.\s]*$/i.test(
      lower
    )
  ) {
    if (pendingQuestion && pendingQuestion.hint) {
      return {
        reply: `Tenang ${userName}, jangan menyerah ya! Kak Bintang kasih petunjuk (hint) tambahan untuk soal "${pendingQuestion.question}": 💡`,
        visualExample: pendingQuestion.visual || mod.visual,
        steps: [
          `Petunjuk Utama: ${pendingQuestion.hint}`,
          "Coba hitung pelan-pelan dari petunjuk di atas, lalu ketik angka jawabanmu di kolom chat ya!",
        ],
        hint: pendingQuestion.hint,
        topic: pendingQuestion.topic || activeTopicKey,
        pendingQuestion,
        quiz: null,
        gamePrompt: "",
        recommendedGames: [],
        source: "smart-math-hint",
      };
    }
    return {
      reply: `Ini petunjuk pintar untuk materi ${mod.label} ${mod.emoji}, ${userName}! 💡`,
      visualExample: mod.visual,
      steps: mod.steps,
      hint: "Ketik soal yang sedang kamu kerjakan, nanti Kak Bintang berikan clue langkah demi langkah tanpa langsung membocorkan jawabannya!",
      topic: activeTopicKey,
      pendingQuestion: null,
      quiz: null,
      gamePrompt: "",
      recommendedGames: [],
      source: "smart-math-hint",
    };
  }

  // 2. Cek apakah siswa sedang menjawab pendingQuestion (Soal yang sedang dibimbing)
  if (pendingQuestion && pendingQuestion.expectedAnswer) {
    const cleanUserAns = lower.replace(/[^0-9a-z/.,-]/g, "").trim();
    const expected = String(pendingQuestion.expectedAnswer).toLowerCase().trim();
    const acceptedList = Array.isArray(pendingQuestion.acceptedAnswers)
      ? pendingQuestion.acceptedAnswers.map((x) => String(x).toLowerCase().trim())
      : [expected];

    const isDirectNumberOrFraction =
      /^\d+(\/\d+)?(\s*(cm|m|kg|g|gram|menit|jam|apel|permen|kue|pohon|donat|potong))?$/i.test(raw) ||
      acceptedList.includes(lower) ||
      acceptedList.includes(cleanUserAns);

    if (isDirectNumberOrFraction && !/[+\-*×÷:]/.test(raw.replace(/\d+\/\d+/, ""))) {
      const userNumberOnly = raw.match(/\d+\/\d+|\d+/)?.[0] || cleanUserAns;
      const isCorrect =
        acceptedList.includes(userNumberOnly.toLowerCase()) ||
        acceptedList.includes(lower) ||
        userNumberOnly === expected;

      if (isCorrect) {
        return {
          reply: `🎉 Wah, HEBAT SEKALI ${userName}! Jawabanmu (${raw}) BENAR! 🌟\n\nKamu berhasil menemukan jawabannya sendiri! ${
            pendingQuestion.fullSolution || ""
          }`,
          visualExample: pendingQuestion.visual || mod.visual,
          steps: [
            "Kamu sudah mengikuti langkah-langkah dengan teliti!",
            "Mau lanjut coba Latihan Soal lagi atau Kuis Interaktif Pilihan Ganda?",
          ],
          hint: "",
          topic: pendingQuestion.topic || activeTopicKey,
          pendingQuestion: null,
          quiz: null,
          gamePrompt: `Karena kamu berhasil menjawab dengan benar, yuk kumpulkan bintang di game MathVenture!`,
          recommendedGames: ["spin", "flashcard", "matching"],
          source: "smart-math-verify-correct",
        };
      } else {
        return {
          reply: `Semangat ${userName}, jawaban "${raw}" hampir tepat tapi masih belum pas nih! 😊\nYuk kita cek lagi pelan-pelan menggunakan petunjuk di bawah ini:`,
          visualExample: pendingQuestion.visual || mod.visual,
          steps: [
            `Soal yang sedang kita kerjakan: ${pendingQuestion.question}`,
            `💡 Petunjuk (Clue): ${pendingQuestion.hint}`,
            "Ayo coba hitung sekali lagi dan ketik jawaban barumu ya!",
          ],
          hint: pendingQuestion.hint,
          topic: pendingQuestion.topic || activeTopicKey,
          pendingQuestion,
          quiz: null,
          gamePrompt: "",
          recommendedGames: [],
          source: "smart-math-verify-retry",
        };
      }
    }
  }

  // 3. Mode Kuis Interaktif (Pilihan Ganda + Feedback Langsung)
  if (mode === "quiz" || lower.includes("kuis interaktif") || lower.includes("pilihan ganda") || /^kuis/i.test(lower)) {
    const qPool = mod.quizList || TOPIC_MODULES.perkalian.quizList;
    const pickedQuiz = qPool[Math.floor(Math.random() * qPool.length)];
    return {
      reply: `🎯 Kuis Interaktif ${mod.label} ${mod.emoji} untuk ${userName}!\nBaca soalnya baik-baik, lalu klik salah satu tombol pilihan jawaban (A, B, C, atau D) di bawah ini ya!`,
      visualExample: pickedQuiz.visual,
      steps: [],
      hint: "Klik langsung salah satu pilihan A, B, C, atau D pada kartu kuis untuk melihat apakah jawabanmu benar!",
      topic: activeTopicKey,
      pendingQuestion: null,
      quiz: pickedQuiz,
      gamePrompt: "",
      recommendedGames: [],
      source: "smart-math-quiz",
    };
  }

  // 4. Mode Latihan Soal (AI membuatkan soal & membimbing tanpa langsung memberi jawaban)
  if (
    mode === "practice" ||
    lower.includes("latihan soal") ||
    lower.includes("buatkan soal") ||
    lower.includes("contoh soal") ||
    lower.includes("kasih soal")
  ) {
    const pPool = mod.practiceList || TOPIC_MODULES.perkalian.practiceList;
    const picked = pPool[Math.floor(Math.random() * pPool.length)];
    return {
      reply: `📝 Latihan Soal ${mod.label} ${mod.emoji} buat ${userName}:\n\n"${picked.question}"\n\nKak Bintang tidak langsung kasih tahu jawabannya ya supaya kamu bisa berlatih! Coba ketik jawabanmu di kolom chat, atau klik tombol "Minta Petunjuk (Hint)" kalau butuh bantuan! 😊`,
      visualExample: picked.visual,
      steps: mod.steps,
      hint: picked.hint,
      topic: activeTopicKey,
      pendingQuestion: {
        question: picked.question,
        expectedAnswer: picked.expectedAnswer,
        acceptedAnswers: picked.acceptedAnswers || [picked.expectedAnswer],
        hint: picked.hint,
        visual: picked.visual,
        fullSolution: picked.fullSolution,
        topic: activeTopicKey,
      },
      quiz: null,
      gamePrompt: "",
      recommendedGames: [],
      source: "smart-math-practice",
    };
  }

  // 5. Mode Pilih Materi atau Belajar dengan Contoh Visual
  if (
    mode === "topic" ||
    mode === "visual" ||
    lower.startsWith("pilih materi") ||
    lower.startsWith("belajar materi") ||
    lower.includes("contoh visual")
  ) {
    const firstPractice = mod.practiceList[0];
    return {
      reply: `Halo ${userName}! Yuk kita belajar materi ${mod.label} ${mod.emoji} dengan contoh benda sehari-hari!\n\n${mod.intro}`,
      visualExample: mod.visual,
      steps: [
        ...mod.steps,
        `Coba tantangan kecil ini yuk: ${firstPractice.question}`,
      ],
      hint: firstPractice.hint,
      topic: activeTopicKey,
      pendingQuestion: {
        question: firstPractice.question,
        expectedAnswer: firstPractice.expectedAnswer,
        acceptedAnswers: firstPractice.acceptedAnswers || [firstPractice.expectedAnswer],
        hint: firstPractice.hint,
        visual: firstPractice.visual,
        fullSolution: firstPractice.fullSolution,
        topic: activeTopicKey,
      },
      quiz: null,
      gamePrompt: "",
      recommendedGames: [],
      source: "smart-math-topic",
    };
  }

  // 6. Cek soal berhitung yang diketik anak -> Bimbing langkah demi langkah TANPA membocorkan jawaban akhir!
  const guided = buildGuidedArithmetic(raw);
  if (guided) {
    return {
      reply: guided.reply,
      visualExample: guided.visualExample,
      steps: guided.steps,
      hint: guided.hint,
      topic: guided.topic,
      pendingQuestion: {
        question: guided.question,
        expectedAnswer: guided.expectedAnswer,
        acceptedAnswers: [guided.expectedAnswer],
        hint: guided.hint,
        visual: guided.visualExample,
        fullSolution: guided.fullSolution,
        topic: guided.topic,
      },
      quiz: null,
      gamePrompt: "",
      recommendedGames: [],
      source: "smart-math-guided",
    };
  }

  // 7. Cek pertanyaan konversi pengukuran yang diketik anak (misal "5 meter berapa cm")
  const meterToCm = lower.match(/(\d+)\s*(?:meter|m)\s*(?:berapa|=|\s)\s*(?:sentimeter|cm)/i);
  if (meterToCm) {
    const mVal = Number(meterToCm[1]);
    const ans = String(mVal * 100);
    return {
      reply: `Yuk kita ubah ${mVal} meter menjadi sentimeter (cm) sama-sama, ${userName}! 📏\nKak Bintang kasih tahu rahasianya ya, nanti kamu yang hitung hasil akhirnya!`,
      visualExample: `📏 1 meter penggaris panjang = 100 cm.\nKalau ada ${mVal} meter, berarti ada ${mVal} kali 100 cm!`,
      steps: [
        "Langkah 1: Ingat bahwa 1 meter = 100 cm.",
        `Langkah 2: Kalikan angka ${mVal} dengan 100 (${mVal} × 100).`,
        "Langkah 3: Coba ketik berapa cm hasilnya di kolom chat!",
      ],
      hint: `Clue: Tambahkan dua angka nol (00) di belakang angka ${mVal}!`,
      topic: "pengukuran",
      pendingQuestion: {
        question: `${mVal} meter = ... cm`,
        expectedAnswer: ans,
        acceptedAnswers: [ans, `${ans}cm`, `${ans} cm`],
        hint: `Tambahkan dua angka nol di belakang angka ${mVal}!`,
        visual: `📏 ${mVal} × 100 cm`,
        fullSolution: `${mVal} meter = ${ans} cm.`,
        topic: "pengukuran",
      },
      quiz: null,
      gamePrompt: "",
      recommendedGames: [],
      source: "smart-math-guided-measure",
    };
  }

  // 8. Cek pertanyaan nilai tempat / uraikan angka (misal "Uraikan angka 456" atau "Angka 7 pada 372")
  const digitPlaceMatch = lower.match(/angka\s+(\d)\s+pada\s+(?:bilangan\s+)?(\d+)/i);
  if (digitPlaceMatch) {
    const digit = digitPlaceMatch[1];
    const fullNum = digitPlaceMatch[2];
    const idx = fullNum.indexOf(digit);
    const posFromRight = fullNum.length - 1 - idx;
    const placeName = posFromRight === 2 ? "ratusan" : posFromRight === 1 ? "puluhan" : "satuan";
    const placeVal = String(Number(digit) * Math.pow(10, Math.max(0, posFromRight)));
    return {
      reply: `Pertanyaan bagus, ${userName}! 🔢 Yuk kita cari tahu nilai tempat angka ${digit} pada bilangan ${fullNum}!\nKak Bintang kasih petunjuk posisinya dulu ya:`,
      visualExample: `📦 Bilangan ${fullNum} terdiri dari: ${fullNum.split("").join("  |  ")}`,
      steps: [
        "Langkah 1: Ingat urutan dari paling kanan: Satuan (kanan), Puluhan (tengah), Ratusan (kiri).",
        `Langkah 2: Perhatikan posisi angka ${digit} pada bilangan ${fullNum}.`,
        `Langkah 3: Menurutmu, angka ${digit} itu nilainya berapa ya? Coba ketik jawabanmu!`,
      ],
      hint: `Clue: Angka ${digit} berada di posisi ${placeName}, jadi kalikan ${digit} dengan ${Math.pow(10, Math.max(0, posFromRight))}!`,
      topic: "nilai_tempat",
      pendingQuestion: {
        question: `Nilai angka ${digit} pada ${fullNum}`,
        expectedAnswer: placeVal,
        acceptedAnswers: [placeVal, placeName, `${digit} ${placeName}`],
        hint: `Angka ${digit} menempati tempat ${placeName}.`,
        visual: `Bilangan ${fullNum}`,
        fullSolution: `Angka ${digit} pada ${fullNum} menempati nilai tempat ${placeName} dengan nilai ${placeVal}.`,
        topic: "nilai_tempat",
      },
      quiz: null,
      gamePrompt: "",
      recommendedGames: [],
      source: "smart-math-place",
    };
  }

  // 9. Sapaan / Default ramah anak
  return {
    reply: `Halo ${userName}! 👋 Aku Kak Bintang, AI Tutor Matematikamu di MathVenture!\n\nYuk pilih kegiatan belajar yang kamu suka hari ini:\n1️⃣ Pilih Materi di atas (Perkalian ✖️, Pembagian ➗, Pecahan 🍕, Pengukuran 📏)\n2️⃣ Ketik soal PR-mu, nanti Kak Bintang bimbing langkah demi langkah!\n3️⃣ Klik "Latihan Soal" atau "Kuis Interaktif" di bawah!`,
    visualExample: mod.visual,
    steps: [
      "Kak Bintang akan membimbingmu dengan contoh benda sehari-hari seperti apel 🍎, permen 🍬, dan pizza 🍕.",
      "Kalau ada soal yang sulit, kamu bisa klik tombol 'Minta Petunjuk (Hint)' kapan saja!",
    ],
    hint: "Klik salah satu topik materi di atas untuk mulai belajar yuk!",
    topic: activeTopicKey,
    pendingQuestion: null,
    quiz: null,
    gamePrompt: "Atau mainkan game matematika seru di bawah ini:",
    recommendedGames: ["spin", "flashcard", "matching"],
    source: "smart-math-welcome",
  };
}

async function askGeminiOrFallback({
  message,
  userName = "Teman",
  topic = "",
  mode = "",
  pendingQuestion = null,
  history = [],
  materiList = [],
  soalList = [],
}) {
  dotenv.config({ path: path.join(__dirname, ".env"), override: true });
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();

  const smartResult = solveSmartMath({
    message,
    userName,
    topic,
    mode,
    pendingQuestion,
    materiList,
    soalList,
  });

  // Untuk mode terstruktur (quiz pilihan ganda, verifikasi jawaban, latihan soal, hint),
  // atau bila tidak ada API key, gunakan hasil terstruktur Smart Math Tutor agar UI interaktif 100% akurat.
  if (
    !apiKey ||
    mode === "quiz" ||
    mode === "practice" ||
    mode === "hint" ||
    smartResult.source === "smart-math-verify-correct" ||
    smartResult.source === "smart-math-verify-retry" ||
    smartResult.source === "smart-math-guided" ||
    smartResult.source === "smart-math-guard"
  ) {
    return smartResult;
  }

  try {
    const historyText = Array.isArray(history)
      ? history
          .slice(-4)
          .map((h) => `${h.role === "user" ? userName : "Kak Bintang"}: ${h.text}`)
          .join("\n")
      : "";

    const systemInstruction = `Kamu adalah "Kak Bintang", AI Tutor Matematika Kelas 3 SD di aplikasi MathVenture.
Nama anak yang bertanya: ${userName}.

ATURAN WAJIB:
1. Bahasa ramah anak: Gunakan bahasa sederhana, ceria, hangat, dan mudah dipahami anak kelas 3 SD.
2. TIDAK LANGSUNG MEMBERIKAN JAWABAN: Jika anak menanyakan soal matematika, JANGAN langsung memberikan hasil akhirnya. Bimbing anak langkah demi langkah dan ajak anak menebak atau menghitung langkah terakhirnya sendiri.
3. Belajar dengan Contoh Visual: Selalu gunakan ilustrasi benda sehari-hari (seperti apel 🍎, permen 🍬, pizza 🍕, pensil ✏️, atau penggaris 📏).
4. Sesuai materi MathVenture: Hanya bahas matematika kelas 3 SD (Perkalian, Pembagian, Pecahan, Pengukuran, Penjumlahan, Pengurangan, Nilai Tempat).
5. Jangan gunakan format markdown bintang (**). Jawab ringkas maksimal 90 kata.`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemInstruction }],
        },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: historyText
                  ? `Riwayat singkat:\n${historyText}\n\nPertanyaan baru dari ${userName}: ${message}`
                  : String(message || ""),
              },
            ],
          },
        ],
      }),
      signal: AbortSignal.timeout(4500),
    });

    if (response.ok) {
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text && text.trim().length > 0) {
        return {
          ...smartResult,
          reply: text.trim().replace(/\*\*/g, ""),
          source: "gemini",
        };
      }
    }
  } catch {
    // Fallback ke Smart Math Tutor bila Gemini offline / limit
  }

  return smartResult;
}

module.exports = {
  askGeminiOrFallback,
  solveSmartMath,
  TOPIC_MODULES,
};
