const path = require("node:path");
const dotenv = require("dotenv");

const SATUAN_WORDS = [
  "",
  "Satu",
  "Dua",
  "Tiga",
  "Empat",
  "Lima",
  "Enam",
  "Tujuh",
  "Delapan",
  "Sembilan",
  "Sepuluh",
  "Sebelas",
];

function terbilang(n) {
  const num = Math.abs(Math.trunc(n));
  if (num === 0) return "Nol";
  if (num < 12) return SATUAN_WORDS[num];
  if (num < 20) return `${terbilang(num - 10)} Belas`;
  if (num < 100) {
    const puluh = Math.trunc(num / 10);
    const sisa = num % 10;
    return `${terbilang(puluh)} Puluh${sisa > 0 ? ` ${terbilang(sisa)}` : ""}`;
  }
  if (num < 200) {
    const sisa = num - 100;
    return `Seratus${sisa > 0 ? ` ${terbilang(sisa)}` : ""}`;
  }
  if (num < 1000) {
    const ratus = Math.trunc(num / 100);
    const sisa = num % 100;
    return `${terbilang(ratus)} Ratus${sisa > 0 ? ` ${terbilang(sisa)}` : ""}`;
  }
  if (num < 2000) {
    const sisa = num - 1000;
    return `Seribu${sisa > 0 ? ` ${terbilang(sisa)}` : ""}`;
  }
  if (num < 1000000) {
    const ribu = Math.trunc(num / 1000);
    const sisa = num % 1000;
    return `${terbilang(ribu)} Ribu${sisa > 0 ? ` ${terbilang(sisa)}` : ""}`;
  }
  return String(num);
}

function uraikanNilaiTempat(num) {
  const n = Math.abs(Math.trunc(num));
  const ribuan = Math.trunc((n % 10000) / 1000);
  const ratusan = Math.trunc((n % 1000) / 100);
  const puluhan = Math.trunc((n % 100) / 10);
  const satuan = n % 10;

  const steps = [];
  if (ribuan > 0) steps.push(`${ribuan} ribuan = ${ribuan * 1000}`);
  if (n >= 100) steps.push(`${ratusan} ratusan = ${ratusan * 100}`);
  if (n >= 10) steps.push(`${puluhan} puluhan = ${puluhan * 10}`);
  steps.push(`${satuan} satuan = ${satuan}`);
  return { ribuan, ratusan, puluhan, satuan, steps };
}

function solveSmartMath({ message, userName = "Teman", materiList = [], soalList = [] }) {
  const raw = String(message || "").trim();
  const lower = raw.toLowerCase();

  // 1. Cek percakapan sehari-hari ("mau tanya", "halo", "makasih", "paham", dll.)
  if (
    /^(mau\s+tanya|boleh\s+tanya|kak\s+mau\s+tanya|aku\s+mau\s+tanya|tanya\s+dong|kak\s+tanya|bisa\s+bantu|bantuin\s+dong|tolong\s+bantu|kak\s+bintang|kak)[?!.\s]*$/i.test(
      lower
    )
  ) {
    return {
      reply: `Boleh banget, ${userName}! 😊 Kamu mau tanya soal matematika atau materi apa hari ini?\n\nLangsung ketik saja soalnya di sini ya (misalnya: "235 + 148", "Angka 7 pada 372", atau "Apa itu bilangan ganjil?"), nanti Kak Bintang bantu jelaskan langkah-langkahnya!`,
      steps: [],
      gamePrompt: "",
      recommendedGames: [],
      source: "smart-math-chat",
    };
  }

  if (/^(halo|hai|hi|hello|selamat\s+(pagi|siang|sore|malam)|assalamualaikum|p)[?!.\s]*$/i.test(lower)) {
    return {
      reply: `Halo juga, ${userName}! 👋 Semangat belajarnya hari ini! Ada soal matematika yang lagi kamu kerjakan atau materi yang ingin kamu tanyakan ke Kak Bintang?`,
      steps: [],
      gamePrompt: "",
      recommendedGames: [],
      source: "smart-math-chat",
    };
  }

  if (
    /^(makasih|terima\s*kasih|thanks|oke|ok|okey|siap|paham|udah\s+paham|aku\s+paham|ngerti|mengerti|mantap|keren)[?!.\s]*$/i.test(
      lower
    )
  ) {
    return {
      reply: `Sama-sama, ${userName}! Senang banget bisa bantu kamu belajar matematika! 🌟\n\nKarena kamu sudah makin paham, sekarang waktunya uji kemampuanmu lewat permainan seru di bawah ini yuk!`,
      steps: [],
      gamePrompt: `Ayo pilih salah satu game di bawah ini dan raih skor 100, ${userName}!`,
      recommendedGames: ["spin", "flashcard", "matching"],
      source: "smart-math-chat",
    };
  }

  // 2. Cek apakah cocok dengan soal di database MySQL
  for (const s of soalList) {
    const qClean = String(s.pertanyaan || "")
      .replace(/\.\.\.\??/g, "")
      .replace(/=/g, "")
      .trim()
      .toLowerCase();
    if (qClean.length >= 3 && lower.includes(qClean)) {
      return {
        reply: `Halo ${userName}! Aku bantu jawab soal itu ya:\n\n📌 Soal: ${s.pertanyaan}\n✅ Jawaban yang benar adalah: ${s.jawaban}`,
        steps: [
          `Soal ini termasuk dalam materi: ${s.materiJudul || "Matematika SD"}`,
          `Kunci jawaban: ${s.jawaban}`,
        ],
        gamePrompt: "Sekarang kamu sudah tahu jawabannya! Yuk coba kerjakan soal lainnya lewat game seru di bawah ini!",
        recommendedGames: ["spin", "flashcard", "matching"],
        source: "smart-math-db",
      };
    }
  }

  // 3. Cek pertanyaan nilai tempat spesifik: "angka 7 pada 372"
  const digitPlaceMatch = lower.match(/angka\s+(\d)\s+pada\s+(?:bilangan\s+)?(\d+)/i);
  if (digitPlaceMatch) {
    const digit = digitPlaceMatch[1];
    const fullNum = digitPlaceMatch[2];
    const len = fullNum.length;
    const idx = fullNum.indexOf(digit);
    if (idx !== -1) {
      const posFromRight = len - 1 - idx;
      const placeNames = ["Satuan", "Puluhan", "Ratusan", "Ribuan"];
      const placeName = placeNames[posFromRight] || "Bilangan";
      const placeVal = Number(digit) * Math.pow(10, posFromRight);
      return {
        reply: `Pada bilangan ${fullNum}, angka ${digit} menempati nilai tempat ${placeName} dengan nilai ${placeVal}!`,
        steps: [
          `Bilangan ${fullNum} dibaca: ${terbilang(Number(fullNum))}`,
          ...uraikanNilaiTempat(Number(fullNum)).steps,
          `Jadi angka ${digit} bernilai ${placeName} (${placeVal}).`,
        ],
        gamePrompt: `Keren kan ${userName}? Yuk uji pemahaman Nilai Tempat kamu di Flash Card atau Menjodohkan!`,
        recommendedGames: ["flashcard", "matching", "spin"],
        source: "smart-math",
      };
    }
  }

  // 4. Cek operasi hitung matematika (+, -, x, *, :, /, tambah, kurang, kali, bagi)
  const normalizedMath = lower
    .replace(/ditambah|tambah/g, "+")
    .replace(/dikurang|kurangi|kurang/g, "-")
    .replace(/dikali|kali|×/g, "*")
    .replace(/dibagi|bagi|÷|:/g, "/");

  const mathExprMatch = normalizedMath.match(/(\d+)\s*([+\-*/x])\s*(\d+)/);
  if (mathExprMatch) {
    const a = Number(mathExprMatch[1]);
    const op = mathExprMatch[2] === "x" ? "*" : mathExprMatch[2];
    const b = Number(mathExprMatch[3]);
    let result = 0;
    let opSymbol = op;
    let steps = [];

    if (op === "+") {
      result = a + b;
      opSymbol = "+";
      const aU = uraikanNilaiTempat(a);
      const bU = uraikanNilaiTempat(b);
      steps = [
        `Jumlahkan satuan dulu: ${aU.satuan} + ${bU.satuan} = ${aU.satuan + bU.satuan}`,
        `Jumlahkan puluhan: ${aU.puluhan * 10} + ${bU.puluhan * 10} = ${(aU.puluhan + bU.puluhan) * 10}`,
      ];
      if (a >= 100 || b >= 100) {
        steps.push(`Jumlahkan ratusan: ${aU.ratusan * 100} + ${bU.ratusan * 100} = ${(aU.ratusan + bU.ratusan) * 100}`);
      }
      steps.push(`Total semuanya: ${a} + ${b} = ${result} (${terbilang(result)})`);
    } else if (op === "-") {
      result = a - b;
      opSymbol = "-";
      const aU = uraikanNilaiTempat(a);
      const bU = uraikanNilaiTempat(b);
      steps = [
        `Kurangkan mulai dari satuan (kanan): ${aU.satuan} dikurangi ${bU.satuan}${
          aU.satuan < bU.satuan ? " (pinjam 1 puluhan dari sebelah kiri)" : ""
        }`,
        `Lanjutkan kurangkan puluhan dan ratusannya secara bersusun.`,
        `Hasil akhirnya: ${a} - ${b} = ${result} (${result >= 0 ? terbilang(result) : `Minus ${terbilang(result)}`})`,
      ];
    } else if (op === "*") {
      result = a * b;
      opSymbol = "×";
      steps = [
        `${a} × ${b} artinya menjumlahkan angka ${b} sebanyak ${a} kali (atau sebaliknya).`,
        `Hasil perkalian: ${a} × ${b} = ${result} (${terbilang(result)})`,
      ];
    } else if (op === "/") {
      opSymbol = "÷";
      if (b === 0) {
        return {
          reply: "Wah, bilangan tidak bisa dibagi dengan angka 0 ya! Coba bagi dengan angka selain 0 😊",
          steps: [],
          gamePrompt: "Yuk coba soal hitung seru di Spin Game!",
          recommendedGames: ["spin", "flashcard"],
          source: "smart-math",
        };
      }
      result = Number((a / b).toFixed(2));
      steps = [
        `Pembagian adalah kebalikan dari perkalian: berapa dikali ${b} yang hasilnya ${a}?`,
        `Karena ${result} × ${b} = ${a}, maka ${a} ÷ ${b} = ${result}.`,
      ];
    }

    return {
      reply: `Hasil dari ${a} ${opSymbol} ${b} adalah ${result} (dibaca: ${terbilang(result)})! 🎉`,
      steps,
      gamePrompt: `Hebat ${userName}! Karena kamu barusan belajar berhitung, yuk langsung coba main Spin Game atau Flash Card!`,
      recommendedGames: ["spin", "flashcard", "matching"],
      source: "smart-math",
    };
  }

  // 5. Cek soal cerita matematika (ada 2 angka + kata kunci cerita seperti beli, lagi, jumlah, total, sisa, diberikan, pecah, masing-masing)
  const allNumbers = (raw.match(/\d+/g) || []).map(Number);
  if (allNumbers.length === 2) {
    const [n1, n2] = allNumbers;
    if (/total|jumlah|beli\s+lagi|dapat\s+lagi|ditambah|gabung|semuanya/i.test(lower)) {
      const res = n1 + n2;
      return {
        reply: `Dari soal cerita tersebut, kita jumlahkan ${n1} + ${n2} = ${res} (dibaca: ${terbilang(res)})! 🎉`,
        steps: [
          `Angka pertama: ${n1}`,
          `Ditambah angka kedua: ${n2}`,
          `Total: ${n1} + ${n2} = ${res}`,
        ],
        gamePrompt: `Pintar sekali ${userName}! Yuk lanjut asah kemampuan berhitungmu di Spin Game atau Flash Card!`,
        recommendedGames: ["spin", "flashcard", "matching"],
        source: "smart-math",
      };
    }
    if (/sisa|diberikan|hilang|pecah|dimakan|dijual|diambil|selisih/i.test(lower)) {
      const res = n1 - n2;
      return {
        reply: `Dari soal cerita tersebut, kita kurangkan ${n1} - ${n2} = ${res} (dibaca: ${terbilang(res)})! ✨`,
        steps: [
          `Jumlah awal: ${n1}`,
          `Dikurangi: ${n2}`,
          `Sisa: ${n1} - ${n2} = ${res}`,
        ],
        gamePrompt: `Mantap ${userName}! Yuk coba tantangan berhitung lainnya di Spin Game atau Flash Card!`,
        recommendedGames: ["spin", "flashcard", "matching"],
        source: "smart-math",
      };
    }
    if (/masing-masing|setiap\s+kotak|setiap\s+anak|kantong/i.test(lower)) {
      const res = n1 * n2;
      return {
        reply: `Dari soal cerita tersebut, kita kalikan ${n1} × ${n2} = ${res} (dibaca: ${terbilang(res)})! 🌟`,
        steps: [
          `Banyak wadah/kelompok: ${n1}`,
          `Isi masing-masing: ${n2}`,
          `Total: ${n1} × ${n2} = ${res}`,
        ],
        gamePrompt: `Keren ${userName}! Yuk uji kemampuanmu di Spin Game!`,
        recommendedGames: ["spin", "flashcard", "matching"],
        source: "smart-math",
      };
    }
  }

  // 6. Cek perbandingan atau mengurutkan beberapa angka (jika ada >= 2 angka di pesan)
  if (allNumbers.length >= 2) {
    if (allNumbers.length === 2 && !lower.includes("urut")) {
      const [n1, n2] = allNumbers;
      const sign = n1 > n2 ? ">" : n1 < n2 ? "<" : "=";
      const word = n1 > n2 ? "lebih besar daripada" : n1 < n2 ? "lebih kecil daripada" : "sama besar dengan";
      return {
        reply: `Perbandingan antara ${n1} dan ${n2}:\n${n1} ${sign} ${n2} (${n1} ${word} ${n2})!`,
        steps: [
          `Lihat nilai tempat terbesarnya dulu (ratusan/puluhan).`,
          `${n1} = ${uraikanNilaiTempat(n1).steps.join(" + ")}`,
          `${n2} = ${uraikanNilaiTempat(n2).steps.join(" + ")}`,
          `Kesimpulan: ${n1} ${sign} ${n2}`,
        ],
        gamePrompt: `Yuk latih ketelitianmu membandingkan dan memasangkan angka di game Menjodohkan!`,
        recommendedGames: ["matching", "spin", "flashcard"],
        source: "smart-math",
      };
    }

    const sortedAsc = [...allNumbers].sort((x, y) => x - y);
    const sortedDesc = [...allNumbers].sort((x, y) => y - x);
    return {
      reply: `Ini urutan bilangannya ya, ${userName}! ✨\n• Dari terkecil ke terbesar: ${sortedAsc.join(", ")}\n• Dari terbesar ke terkecil: ${sortedDesc.join(", ")}`,
      steps: [
        "Bandingkan angka ratusan terlebih dahulu.",
        "Jika ratusannya sama, bandingkan angka puluhan lalu satuannya.",
        `Urutan terkecil → terbesar: ${sortedAsc.join(" < ")}`,
      ],
      gamePrompt: "Sekarang kamu makin paham urutan bilangan! Yuk coba main Spin Game atau Menjodohkan!",
      recommendedGames: ["matching", "spin", "flashcard"],
      source: "smart-math",
    };
  }

  // 7. Jika ada 1 angka saja (uraikan nilai tempat, ganjil/genap, & cara membaca)
  if (allNumbers.length === 1) {
    const n = allNumbers[0];
    const u = uraikanNilaiTempat(n);
    const parity = n % 2 === 0 ? "Bilangan Genap (habis dibagi 2)" : "Bilangan Ganjil (tidak habis dibagi 2)";
    return {
      reply: `Mari kita bedah bilangan ${n}!\n📖 Dibaca: ${terbilang(n)}\n🔢 Jenis: ${parity}`,
      steps: [
        `Uraian nilai tempat dari ${n}:`,
        ...u.steps,
        `Jika dijumlahkan: ${u.steps.map((s) => s.split(" = ")[1]).join(" + ")} = ${n}`,
      ],
      gamePrompt: `Seru kan mengenal bilangan? Yuk tes kemampuanmu di Flash Card atau Spin Game!`,
      recommendedGames: ["flashcard", "spin", "matching"],
      source: "smart-math",
    };
  }

  // 8. Cek pertanyaan konsep matematika populer (ganjil/genap, nilai tempat, penjumlahan, pengurangan, geometri, materi database)
  for (const m of materiList) {
    const judulLower = String(m.judul || "").toLowerCase();
    if (judulLower && lower.includes(judulLower)) {
      return {
        reply: `📚 Materi: ${m.judul}\n\n${m.deskripsi}`,
        steps: [
          `Tips belajar ${m.judul}: perhatikan nilai tempat angka (ratusan, puluhan, satuan) dengan teliti ya!`,
        ],
        gamePrompt: `Setelah membaca penjelasan ${m.judul}, yuk langsung praktikkan di game kuis kita!`,
        recommendedGames: ["spin", "flashcard", "matching"],
        source: "smart-math-db",
      };
    }
  }

  if (lower.includes("ganjil") || lower.includes("genap")) {
    return {
      reply: `🔢 Bilangan Ganjil & Genap:\n• Bilangan Ganjil adalah bilangan yang tidak habis dibagi 2 (angka satuannya 1, 3, 5, 7, 9). Contoh: 1, 3, 5, 17, 29.\n• Bilangan Genap adalah bilangan yang habis dibagi 2 (angka satuannya 0, 2, 4, 6, 8). Contoh: 2, 4, 6, 18, 30.`,
      steps: [
        "Untuk tahu suatu angka ganjil atau genap, cukup lihat angka paling belakang (satuan)-nya saja!",
      ],
      gamePrompt: `Yuk uji kecepatanmu menebak angka di Spin Game atau Flash Card!`,
      recommendedGames: ["spin", "flashcard", "matching"],
      source: "smart-math",
    };
  }

  if (lower.includes("nilai tempat") || lower.includes("ratusan") || lower.includes("puluhan") || lower.includes("satuan")) {
    return {
      reply: `📚 Nilai Tempat Bilangan:\nSetiap angka pada bilangan punya tempatnya masing-masing dari kanan ke kiri:\n• Paling kanan = Satuan (contoh: 6)\n• Tengah = Puluhan (contoh: 50)\n• Kiri = Ratusan (contoh: 400)\nSehingga 400 + 50 + 6 = 456!`,
      steps: [
        "Coba ketik angka berapa saja di chat ini (misalnya 372), nanti Kak Bintang uraikan nilai tempatnya!",
      ],
      gamePrompt: "Atau langsung coba permainan Menjodohkan dan Flash Card di bawah ini yuk!",
      recommendedGames: ["flashcard", "matching", "spin"],
      source: "smart-math",
    };
  }

  if (lower.includes("geometri") || lower.includes("bangun datar") || lower.includes("segitiga") || lower.includes("persegi") || lower.includes("lingkaran")) {
    return {
      reply: `📐 Bentuk Geometri (Bangun Datar):\n• Persegi: punya 4 sisi yang sama panjang.\n• Persegi Panjang: punya 2 pasang sisi berhadapan yang sama panjang.\n• Segitiga: punya 3 sisi dan 3 titik sudut.\n• Lingkaran: berbentuk bulat melengkung dengan 1 sisi lengkung.`,
      steps: [
        "Hitung jumlah sisi dan pojok (sudut) untuk mengenali nama bangun datarnya!",
      ],
      gamePrompt: "Yuk lanjut asah kemampuan matematikamu lewat game seru di bawah ini!",
      recommendedGames: ["matching", "spin", "flashcard"],
      source: "smart-math",
    };
  }

  // 9. Cek jika murid minta latihan soal / tebak soal
  if (lower.includes("soal") || lower.includes("latihan") || lower.includes("kuis") || lower.includes("game")) {
    const sample =
      soalList.length > 0
        ? soalList[Math.floor(Math.random() * soalList.length)]
        : { pertanyaan: "235 + 148 = ...", jawaban: "383", materiJudul: "Penjumlahan" };
    return {
      reply: `Siap ${userName}! Coba perhatikan contoh soal dari materi ${sample.materiJudul || "Matematika"} ini:\n\n❓ Soal: ${sample.pertanyaan}\n💡 Kunci Jawaban: ${sample.jawaban}`,
      steps: [
        "Kamu juga bisa mengetik soal matematika apa saja di chat ini (contoh: 456, atau 235 + 148).",
        "Atau langsung mainkan 3 mode permainan interaktif di aplikasi!",
      ],
      gamePrompt: "Ayo pilih game favoritmu di bawah ini untuk mulai mengumpulkan skor bintang!",
      recommendedGames: ["spin", "flashcard", "matching"],
      source: "smart-math",
    };
  }

  // 10. Pertanyaan lain yang belum menyebutkan angka/topik spesifik
  return {
    reply: `Kak Bintang siap membantu kamu, ${userName}! 😊\nSupaya Kak Bintang bisa menghitung atau menjelaskannya dengan tepat, coba tulis angkanya atau topik matematikanya ya!\n\nContoh yang bisa kamu ketik:\n• "245 + 138 berapa?"\n• "502 - 267"\n• "Uraikan angka 472"\n• "Apa itu bilangan ganjil?"`,
    steps: [],
    gamePrompt: "Sambil belajar, kamu juga bisa mencoba permainan kuis interaktif di bawah ini:",
    recommendedGames: ["spin", "flashcard", "matching"],
    source: "smart-math",
  };
}

async function askGeminiOrFallback({ message, userName = "Teman", materiList = [], soalList = [] }) {
  // Reload .env agar perubahan GEMINI_API_KEY langsung terbaca tanpa harus restart server
  dotenv.config({ path: path.join(__dirname, ".env"), override: true });
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  const fallbackResult = solveSmartMath({ message, userName, materiList, soalList });

  if (!apiKey) {
    return fallbackResult;
  }

  try {
    const materiSummary = materiList
      .slice(0, 8)
      .map((m) => `- ${m.judul}: ${m.deskripsi}`)
      .join("\n");
    const soalSummary = soalList
      .slice(0, 10)
      .map((s) => `- Soal: ${s.pertanyaan} -> Jawaban: ${s.jawaban}`)
      .join("\n");

    const systemInstruction = `Kamu adalah "Kak Bintang AI", asisten guru matematika SD (kelas 2-4 SD) yang ramah, ceria, dan sabar di aplikasi MathVenture.
Nama siswa yang bertanya: ${userName}.
Daftar Materi di Database Guru:
${materiSummary || "- Mengenal Bilangan, Nilai Tempat, Penjumlahan, Pengurangan"}
Daftar Contoh Soal di Database Guru:
${soalSummary || "- 235 + 148 = 383"}

Aturan menjawab:
1. Jawab pertanyaan atau sapaan siswa secara natural, ramah, dan langsung ke intinya dengan bahasa Indonesia yang mudah dipahami anak SD.
2. Jika siswa bertanya soal matematika, jelaskan cara menghitungnya langkah demi langkah lalu di akhir ajak siswa mencoba game di aplikasi MathVenture (Spin Game, Flash Card, atau Menjodohkan).
3. Jangan gunakan tanda bintang markdown (**). Jawab singkat dan jelas (maksimal 100 kata).`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(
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
            parts: [{ text: String(message || "") }],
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
          reply: text.trim().replace(/\*\*/g, ""),
          steps: fallbackResult.steps,
          gamePrompt:
            fallbackResult.gamePrompt ||
            `Yuk ${userName}, coba juga uji kemampuanmu di game seru MathVenture di bawah ini!`,
          recommendedGames: ["spin", "flashcard", "matching"],
          source: "gemini",
        };
      }
    }
  } catch {
    // Jika Gemini sedang high demand (503) atau timeout, gunakan Smart Math AI bawaan
  }

  return fallbackResult;
}

module.exports = {
  askGeminiOrFallback,
  solveSmartMath,
};
