/* ============================================================
   SMANPAT CareerBot — logika aplikasi
   ============================================================ */

/* Semua kredensial dan system instruction ada di server: /api/chat.js */

const FALLBACK_MESSAGE =
  "⚠️ Catatan Sistem: Server AI sedang mengalami lonjakan trafik sementara. Silakan gunakan tombol Tabel Komparasi 5 Profesi di atas untuk melihat data instan!";

/* ---------- 5 bidang profesi ---------- */
const FIELDS = [
  {
    id: "teknologi", num: "Bidang 01", title: "Teknologi & Kecerdasan Buatan",
    desc: "AI Engineer, Data Scientist, Cybersecurity Analyst, Cloud Architect, dan Fullstack Developer.",
    jurusan: "Teknik Informatika, Sistem Informasi, Ilmu Komputer"
  },
  {
    id: "kesehatan", num: "Bidang 02", title: "Kesehatan & Medis Modern",
    desc: "Ahli Biomedis, Dokter Spesialis Telemedicine, Ahli Gizi Presisi Digital, dan Bioteknologi Medis.",
    jurusan: "Pendidikan Dokter, Farmasi, Bioteknologi, Gizi"
  },
  {
    id: "bisnis", num: "Bidang 03", title: "Bisnis Digital & Finansial",
    desc: "Digital Product Manager, Fintech Analyst, Growth Marketer, dan Konsultan ESG Keberlanjutan Bisnis.",
    jurusan: "Manajemen, Ekonomi, Akuntansi, Bisnis Digital"
  },
  {
    id: "pendidikan", num: "Bidang 04", title: "Pendidikan & Pengembangan Diri",
    desc: "EdTech Instructional Designer, Konselor Karir Digital, Guru Inovatif STEM, dan Gamification Specialist.",
    jurusan: "Pendidikan, Psikologi, Komunikasi, Ilmu Sosial"
  },
  {
    id: "lingkungan", num: "Bidang 05", title: "Lingkungan & Energi Hijau",
    desc: "Renewable Energy Engineer, Ahli Smart Urban Farming (IoT), dan Spesialis Sirkular Ekonomi Daur Ulang.",
    jurusan: "Teknik Lingkungan, Agronomi, Geografi, Fisika"
  }
];

/* ---------- Kuis minat ---------- */
const QUIZ = [
  {
    question: "Aktivitas apa di waktu luang yang paling membuatmu bersemangat?",
    subtitle: "Pilih satu yang paling menggambarkan dirimu.",
    options: [
      ["Mencoba aplikasi baru, mengutak-atik kode atau gawai", "Penasaran dengan cara kerja teknologi, sistem komputer, dan AI.", "teknologi"],
      ["Membaca tentang anatomi tubuh, virus, atau eksperimen sains", "Suka mengamati bagaimana organ tubuh bekerja dan tertarik di lab sains.", "kesehatan"],
      ["Memikirkan ide jualan, strategi promosi, atau tren pasar", "Tertarik membuat produk laris dan mengelola keuangan.", "bisnis"],
      ["Membantu teman memahami pelajaran atau berdiskusi sosial", "Senang saat melihat orang lain berkembang dan memahami hal baru.", "pendidikan"],
      ["Merawat tanaman, mengamati cuaca, dan peduli sampah/polusi", "Gelisah melihat kerusakan alam dan ingin menciptakan bumi yang bersih.", "lingkungan"]
    ]
  },
  {
    question: "Jika kamu diberi tugas proyek akhir semester di sekolah, peran apa yang kamu pilih?",
    subtitle: "Temukan kekuatan alamimu dalam tim.",
    options: [
      ["Spesialis Teknis & Sistem", "Menyusun alur kerja teknis, automasi, atau pembuatan program.", "teknologi"],
      ["Peneliti Data & Keabsahan Informasi", "Mengumpulkan data riset faktual, mengecek kebenaran materi secara ilmiah.", "kesehatan"],
      ["Manajer Proyek & Presenter Utama", "Mengatur timeline kerja, membagi tugas, dan meyakinkan guru saat presentasi.", "bisnis"],
      ["Desainer Modul & Pembuat Suasana Belajar", "Mendesain infografis materi yang mudah dipahami semua orang.", "pendidikan"],
      ["Inovator Solusi Lapangan & Ramah Lingkungan", "Memastikan materi proyek menggunakan bahan ramah lingkungan dan berdampak nyata.", "lingkungan"]
    ]
  },
  {
    question: "Tantangan dunia mana yang paling ingin kamu selesaikan di masa depan?",
    subtitle: "Masa depanmu berkaitan erat dengan masalah yang ingin kamu atasi.",
    options: [
      ["Keamanan data dan otomatisasi cerdas yang adil untuk manusia", "Membangun teknologi yang mempermudah hidup tanpa mengancam privasi.", "teknologi"],
      ["Pengobatan penyakit langka dan akses kesehatan yang terjangkau", "Menciptakan obat baru atau sistem kesehatan digital bagi pelosok.", "kesehatan"],
      ["Kesenjangan ekonomi dan akses permodalan bagi usaha kecil", "Membangun startup yang membuka lapangan kerja dan ekonomi digital inklusif.", "bisnis"],
      ["Kualitas pendidikan yang belum merata di seluruh Indonesia", "Menjadikan proses belajar menyenangkan dan dapat diakses anak di mana pun.", "pendidikan"],
      ["Pemanasan global, krisis iklim, dan sampah plastik di laut", "Menerapkan energi surya dan memulihkan ekosistem bumi yang rusak.", "lingkungan"]
    ]
  },
  {
    question: "Tipe lingkungan kerja impianmu nanti setelah lulus kuliah seperti apa?",
    subtitle: "Setiap profesi memiliki dinamika suasana kerja yang khas.",
    options: [
      ["Kantor teknologi modern atau remote fleksibel", "Fokus memecahkan kode, merancang software, dan kolaborasi online.", "teknologi"],
      ["Laboratorium modern atau rumah sakit dengan alat diagnostik canggih", "Berjas lab, menganalisis sampel, dan membantu kesembuhan pasien.", "kesehatan"],
      ["Gedung korporat dinamis, ruang meeting kreatif, atau startup", "Bertemu klien penting, mempresentasikan strategi, dan mengelola portofolio.", "bisnis"],
      ["Studio konten edukasi atau ruang konsultasi nyaman", "Berinteraksi tatap muka, memfasilitasi workshop, membimbing anak muda.", "pendidikan"],
      ["Lapangan terbuka dan lab simulasi energi", "Terjun langsung ke alam, memeriksa sensor lingkungan, dan menguji panel surya.", "lingkungan"]
    ]
  },
  {
    question: "Ketika menghadapi masalah yang belum pernah kamu temui, apa reaksi pertamamu?",
    subtitle: "Refleksi gaya berpikir saat menghadapi ketidakpastian.",
    options: [
      ["Mencari dokumentasi, menguraikan masalah langkah demi langkah", "Menggunakan algoritma berpikir dan logika sebab-akibat.", "teknologi"],
      ["Mengumpulkan data ilmiah dan menguji hipotesis", "Mengutamakan bukti klinis atau faktual yang valid.", "kesehatan"],
      ["Menimbang untung-rugi dan mencari solusi paling efektif", "Melihat peluang di tengah tantangan dan bertindak cerdas.", "bisnis"],
      ["Mendengarkan sudut pandang orang lain dan berdiskusi", "Mengedepankan empati dan pendekatan humanis.", "pendidikan"],
      ["Mencari solusi berkelanjutan yang tidak menimbulkan masalah baru", "Memikirkan dampak jangka panjang bagi bumi dan masyarakat.", "lingkungan"]
    ]
  }
];

/* ---------- Jawaban instan ---------- */
const QUICK_REPLIES = [
  {
    num: "01", label: "1. Info Jurusan Kuliah",
    html: `<h4>Info Jurusan Kuliah</h4>
      <p>Halo, Sobat SMANPAT. Ini peta singkat pilihan jurusan selepas SMA:</p>
      <p><strong>Saintek — IPA</strong></p>
      <ul><li>Teknik Informatika / Ilmu Komputer</li><li>Teknik Elektro, Mesin, Sipil, Arsitektur</li><li>Kedokteran, Farmasi, Kesehatan Masyarakat</li><li>Matematika, Fisika, Kimia, Biologi</li></ul>
      <p><strong>Soshum — IPS</strong></p>
      <ul><li>Manajemen, Ekonomi, Akuntansi</li><li>Hukum, Ilmu Politik, Hubungan Internasional</li><li>Komunikasi, Jurnalistik, Hubungan Masyarakat</li><li>Pendidikan, Psikologi, Sosiologi, Pariwisata</li></ul>
      <div class="tip"><strong>Cara pilih</strong> — campuran hal yang kamu suka, pelajaran yang kuat, dan prospek kerjanya. Masih ragu? Coba kuis minat atau ngobrol dengan guru BK.</div>`
  },
  {
    num: "02", label: "2. Profesi IT & Teknologi",
    html: `<h4>Profesi IT &amp; Teknologi</h4>
      <p>Dunia teknologi itu luas, Sobat SMANPAT. Ini jalur-jalur yang paling umum:</p>
      <ul><li><strong>AI Engineer</strong> — membangun sistem cerdas. Skill: Python, logika, matematika.</li><li><strong>Data Scientist</strong> — mengolah data jadi keputusan. Skill: SQL, Python, statistik.</li><li><strong>Cybersecurity Analyst</strong> — menjaga keamanan sistem. Skill: jaringan, ketelitian, etika.</li><li><strong>Cloud Architect</strong> — merancang infrastruktur aplikasi. Skill: Linux, Docker, cloud.</li><li><strong>Fullstack Developer</strong> — membangun aplikasi dari depan sampai belakang. Skill: HTML, JavaScript, basis data.</li></ul>
      <div class="tip"><strong>Mulai sekarang</strong> — belajar dasar coding, bikin proyek kecil, dan ikut ekstrakurikuler IT &amp; Robotika di sekolah.</div>`
  },
  {
    num: "03", label: "3. Jalur Soshum & Diplomat",
    html: `<h4>Jalur Soshum &amp; Diplomat</h4>
      <p>Untuk Sobat SMANPAT yang nyaman dengan komunikasi, hukum, dan isu masyarakat:</p>
      <ul><li>Ilmu Hukum — pengacara, notaris, staf hukum</li><li>Hubungan Internasional — diplomat, analis kebijakan, staf kedutaan</li><li>Ilmu Politik — analis, konsultan, ASN</li><li>Komunikasi / Jurnalistik — wartawan, content strategist, PR</li><li>Pendidikan — guru, dosen, tenaga pendidik</li></ul>
      <p><strong>Bekal jadi diplomat</strong></p>
      <ul><li>Bahasa asing aktif, terutama Inggris</li><li>Percaya diri, kemampuan bicara dan negosiasi</li><li>Paham isu dunia, sejarah, dan budaya</li></ul>
      <div class="tip"><strong>Latihan dari sekarang</strong> — ikut debat, English Club, OSIS/MPK, dan biasakan baca berita internasional.</div>`
  },
  {
    num: "04", label: "4. Tabel 5 Profesi Resmi",
    html: `<h4>Komparasi 5 Profesi</h4>
      <p>Berikut komparasi lima profesi, Sobat SMANPAT.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Profesi</th><th>Bidang</th><th>Jurusan pendukung</th><th>Skill utama</th><th>Prospek karier</th></tr></thead>
        <tbody>
          <tr><td><strong>AI Engineer</strong></td><td>Teknologi</td><td>Teknik Informatika</td><td>Python, logika, matematika</td><td>Startup, teknologi, riset</td></tr>
          <tr><td><strong>Dokter</strong></td><td>Kesehatan</td><td>Pendidikan Dokter</td><td>Biologi, kimia, empati</td><td>Rumah sakit, klinik</td></tr>
          <tr><td><strong>Data Analyst</strong></td><td>Bisnis</td><td>Statistika, Ekonomi</td><td>Excel, SQL, visualisasi</td><td>Bank, e-commerce, riset</td></tr>
          <tr><td><strong>Guru / Dosen</strong></td><td>Pendidikan</td><td>Pendidikan, Psikologi</td><td>Komunikasi, kesabaran</td><td>Sekolah, universitas</td></tr>
          <tr><td><strong>Diplomat</strong></td><td>Internasional</td><td>Hubungan Internasional, Hukum</td><td>Bahasa asing, negosiasi</td><td>Kemenlu, kedutaan</td></tr>
        </tbody>
      </table></div>
      <div class="tip"><strong>Cara pakai</strong> — cocokkan minat kamu dengan kolom skill utama, lalu tanya lebih lanjut lewat kolom di bawah.</div>`
  }
];

/* ---------- Data panduan jurusan ---------- */
const JALUR = [
  ["Jalur Prestasi", "SNBP (Seleksi Nasional Berdasarkan Prestasi)", "Penilaian utama dari rata-rata nilai rapor semester 1–5 serta portofolio sertifikat lomba resmi (OSN, FLS2N, O2SN, dsb).", ["Jaga nilai rapor stabil meningkat dari kelas 10.", "Ikuti lomba resmi tingkat kabupaten/provinsi."]],
  ["Jalur Tes UTBK", "SNBT (Seleksi Nasional Berdasarkan Tes)", "Ujian Tulis Berbasis Komputer menguji Tes Potensi Skolastik, Literasi Bahasa Indonesia & Inggris, dan Penalaran Matematika.", ["Latihan soal penalaran logika & literasi sejak kelas 11.", "Ikuti try out berkala dan evaluasi kelemahan subtes."]],
  ["Mandiri & Vokasi", "Seleksi Mandiri & Sarjana Terapan (D4)", "Jalur seleksi oleh masing-masing kampus (contoh: SIMAK UI, UTMBK IPB, SM ITB). Program D4 menawarkan 70% praktik kerja siap industri.", ["Pertimbangkan program D4 untuk skill terapan tinggi.", "Perhatikan jadwal pendaftaran mandiri tiap kampus."]]
];

const RUMPUN = [
  ["1. Sains & Teknologi", "Matematika Tingkat Lanjut, Fisika, Informatika (TIK), Kimia."],
  ["2. Medis & Hayati", "Biologi, Kimia, Matematika Tingkat Lanjut, Sosiologi."],
  ["3. Bisnis & Manajemen", "Ekonomi, Matematika Tingkat Lanjut, Sosiologi, Geografi."],
  ["4. Sosial Humaniora & Hukum", "Sosiologi, Bahasa Inggris Lanjutan, Sejarah Tingkat Lanjut, Ekonomi."]
];

const EKSKUL = [
  ["KIR (Karya Ilmiah Remaja)", "Riset sains, eksperimen lab, lomba LKTI nasional."],
  ["IT & Robotika", "Coding, pembuatan web, logika pemrograman."],
  ["PMR (Palang Merah Remaja)", "Pertolongan pertama medis, empati kesehatan."],
  ["English Club & Debat", "Public speaking dan komunikasi global."],
  ["OSIS & MPK", "Manajemen acara, kepemimpinan, negosiasi."],
  ["Pecinta Alam & Adiwiyata", "Konservasi lingkungan dan daur ulang sekolah."]
];

/* ---------- DOM ---------- */
const tfStage = document.getElementById("tfStage");
const tfBar = document.getElementById("tfBar");
const tfStep = document.getElementById("tfStep");
const tfBack = document.getElementById("tfBack");
const resetEl = document.getElementById("resetBtn");
const copyEl = document.getElementById("copyBtn");
const themeEl = document.getElementById("themeBtn");
const homeBtn = document.getElementById("homeBtn");
const tabsEl = document.getElementById("tabs");
const pageTitle = document.getElementById("pageTitle");
const appEl = document.getElementById("app");
const loaderEl = document.getElementById("loader");
const mapGrid = document.getElementById("mapGrid");
const quizStage = document.getElementById("quizStage");
const quizBar = document.getElementById("quizBar");
const quizStep = document.getElementById("quizStep");
const quizBack = document.getElementById("quizBack");
const jalurGrid = document.getElementById("jalurGrid");
const rumpunGrid = document.getElementById("rumpunGrid");
const ekskulGrid = document.getElementById("ekskulGrid");
const guideSearch = document.getElementById("guideSearch");
const guideCount = document.getElementById("guideCount");

let isThinking = false;
let tfScreen = "intro";
let tfTopic = null;
let tfDraft = "";
let tfTranscript = [];
let quizIndex = 0;
let quizAnswers = [];

/* ---------- Helper ---------- */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function formatAiText(text) {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
}

function timeNow() {
  return new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

function tfResetScroll() {
  requestAnimationFrame(() => { tfStage.scrollTop = 0; });
}

/* ---------- Navigasi ---------- */
function showTab(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === "page-" + id);
  });
  tabsEl.querySelectorAll("button").forEach(btn => {
    const active = btn.dataset.tab === id;
    btn.classList.toggle("active", active);
    if (active) pageTitle.textContent = btn.querySelector(".label").textContent;
  });
  if (id === "chat") tfResetScroll();
}

tabsEl.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => showTab(btn.dataset.tab));
});

document.querySelectorAll("[data-goto]").forEach(btn => {
  btn.addEventListener("click", () => showTab(btn.dataset.goto));
});

homeBtn.addEventListener("click", () => showTab("hero"));

/* ---------- Alur Typeform ---------- */
const TF_DETAIL_QUESTION = {
  "01": "Ceritakan minatmu atau pelajaran favoritmu. Nanti saya bantu cocokkan dengan jurusan kuliah.",
  "02": "Bidang IT mana yang paling kamu minati? Ceritakan sedikit tentang dirimu.",
  "03": "Apa yang paling kamu minati dari bidang Soshum atau komunikasi?"
};

let tfLastQuestion = "";

function tfSetProgress(step, total) {
  tfStep.textContent = String(step).padStart(2, "0") + " / " + String(total).padStart(2, "0");
  tfBar.style.width = ((step / total) * 100) + "%";
}

function tfCard(html) {
  tfStage.replaceChildren();
  const card = el("div", "tf-card enter");
  card.innerHTML = html;
  tfStage.appendChild(card);
  tfResetScroll();
  return card;
}

function tfButtons(card, withRetry) {
  const row = el("div", "tf-actions");

  if (withRetry) {
    const retry = el("button", "tf-btn tf-btn-primary", "Coba lagi");
    retry.type = "button";
    retry.addEventListener("click", () => tfThinking(tfLastQuestion));
    row.appendChild(retry);
  }

  const again = el("button", withRetry ? "tf-btn" : "tf-btn tf-btn-primary", "Tanya lagi");
  again.type = "button";
  again.addEventListener("click", tfIntro);
  row.appendChild(again);

  const home = el("button", "tf-btn", "Kembali ke Beranda");
  home.type = "button";
  home.addEventListener("click", () => showTab("hero"));
  row.appendChild(home);

  card.appendChild(row);
}

function tfIntro() {
  tfScreen = "intro";
  tfTopic = null;
  tfSetProgress(1, 3);
  tfBack.disabled = true;

  const card = tfCard(`
    <h2 class="tf-q">Halo, Sobat SMANPAT.<br />Apa yang ingin kamu bahas hari ini?</h2>
    <p class="tf-hint">Pilih satu topik, atau tulis pertanyaanmu sendiri di bawah.</p>
  `);

  const options = el("div", "tf-options");
  const keys = ["A", "B", "C", "D"];

  QUICK_REPLIES.forEach((item, index) => {
    const btn = el("button", "tf-option");
    btn.type = "button";
    btn.append(el("span", "tf-key", keys[index]), el("span", "tf-option-label", item.label));
    btn.addEventListener("click", () => tfChoose(item));
    options.appendChild(btn);
  });
  card.appendChild(options);

  const form = el("form", "tf-input-row");
  const input = el("input");
  input.type = "text";
  input.placeholder = "Atau tulis pertanyaanmu…";
  input.maxLength = 1000;
  input.setAttribute("aria-label", "Tulis pertanyaan");
  const submit = el("button", "tf-submit", "Kirim");
  submit.type = "submit";
  const keyHint = el("span", "tf-enter", "Enter ↵");
  form.append(input, submit, keyHint);

  form.addEventListener("submit", event => {
    event.preventDefault();
    const value = input.value.trim();
    if (value) processQuestion(value);
  });

  card.appendChild(form);
  input.focus();
}

function tfChoose(item) {
  if (isThinking) return;
  tfTranscript.push({ role: "user", text: item.label });

  if (item.num === "04") {
    tfInstant(item);
    return;
  }

  tfTopic = item;
  tfDetail();
}

function tfDetail() {
  tfScreen = "detail";
  tfSetProgress(2, 3);
  tfBack.disabled = false;

  const question = TF_DETAIL_QUESTION[tfTopic.num] || "Ceritakan pertanyaanmu supaya saya bisa membantu dengan lebih tepat.";

  const card = tfCard(`
    <h2 class="tf-q">${question}</h2>
    <p class="tf-hint">Jawabanmu akan saya pakai untuk menyusun penjelasan yang lebih relevan.</p>
  `);

  const form = el("form", "tf-input-row");
  const input = el("textarea");
  input.rows = 2;
  input.placeholder = "Tulis jawabanmu di sini…";
  input.maxLength = 1000;
  input.setAttribute("aria-label", "Jawaban kamu");
  const submit = el("button", "tf-submit", "Lanjut");
  submit.type = "submit";
  form.append(input, el("span", "tf-enter", "Enter ↵"), submit);

  form.addEventListener("submit", event => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) { input.focus(); return; }
    tfDraft = value;
    tfTranscript.push({ role: "user", text: value });

    const prompt = "Halo CareerBot! Saya memilih topik " + tfTopic.label + ". " + value +
      ". Tolong jelaskan singkat, berikan jurusan kuliah yang cocok, skill yang perlu dilatih, dan langkah awal di SMAN 4 Cibinong.";
    tfThinking(prompt);
  });

  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit(submit);
    }
  });

  card.appendChild(form);
  input.focus();
}

function tfInstant(item) {
  tfScreen = "answer";
  tfSetProgress(3, 3);
  tfBack.disabled = false;
  tfTranscript.push({ role: "assistant", text: item.label + " — jawaban instan ditampilkan." });

  const card = tfCard(`
    <div class="tf-answer">
      <div class="tf-answer-body">${item.html}</div>
    </div>
  `);
  tfButtons(card, false);
}

function tfAnswer(text, isError) {
  tfScreen = "answer";
  tfSetProgress(3, 3);
  tfBack.disabled = false;
  tfTranscript.push({ role: "assistant", text: text });

  const body = isError
    ? '<div class="tf-note"><span>Catatan</span> ' + escapeHtml(text) + '</div>'
    : '<div class="tf-answer-body">' + formatAiText(text) + '</div>' +
      '<div class="tf-note"><span>Catatan</span> AI juga bisa salah, tolong dicek dua kali, ya, Sobat.</div>';

  const card = tfCard(`
    <div class="tf-answer">
      ${body}
    </div>
  `);
  tfButtons(card, isError);
}

async function tfThinking(question) {
  tfScreen = "thinking";
  tfLastQuestion = question;
  tfSetProgress(3, 3);
  tfBack.disabled = true;

  tfCard(`
    <div class="tf-typing"><span></span><span></span><span></span></div>
    <p class="tf-hint">CareerBot sedang menyusun jawaban…</p>
  `);

  isThinking = true;
  try {
    const answer = await askGemini(question);
    tfAnswer(answer, false);
  } catch (error) {
    console.error("[CareerBot] Gagal memanggil Gemini:", error);
    tfAnswer(FALLBACK_MESSAGE, true);
  } finally {
    isThinking = false;
  }
}

tfBack.addEventListener("click", () => {
  if (isThinking) return;
  tfIntro();
});

/* ---------- AI via proxy Vercel (key tidak pernah dikirim ke browser) ---------- */
async function askGemini(question) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  let response;
  try {
    response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
      signal: controller.signal
    });
  } catch (error) {
    clearTimeout(timeout);
    if (error.name === "AbortError") throw new Error("Request timeout");
    throw error;
  } finally {
    clearTimeout(timeout);
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const err = new Error(data?.error || "Server AI sedang sibuk");
    err.code = response.status;
    throw err;
  }

  if (!data?.text) throw new Error("Respons AI kosong");
  return data.text;
}

/* Dipakai tombol di Peta Profesi, Kuis, dan input bebas */
function processQuestion(question) {
  const text = String(question || "").trim();
  if (!text || isThinking) return;
  showTab("chat");
  tfTranscript.push({ role: "user", text });
  tfThinking(text);
}

/* ---------- Peta profesi ---------- */
FIELDS.forEach(field => {
  const card = el("div", "card");

  const head = el("button", "card-head");
  head.type = "button";
  head.innerHTML =
    '<span class="card-copy"><span class="card-tag">' + field.num + '</span>' +
    '<h3>' + field.title + '</h3><p>' + field.desc + '</p></span>' +
    '<span class="card-chevron"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>';

  const body = el("div", "card-body");
  const list = el("ul", "map-list");
  field.desc.split(", ").forEach(profesi => list.appendChild(el("li", "", profesi)));
  body.append(list);
  body.appendChild(el("p", "", "Jurusan pendukung: " + field.jurusan));

  const btn = el("button", "tf-btn tf-btn-primary card-action", "Tanyakan profesi ini ke CareerBot →");
  btn.type = "button";
  btn.addEventListener("click", () => {
    processQuestion("Halo CareerBot! Saya tertarik dengan bidang " + field.title +
      ". Jelaskan tugas sehari-hari, jurusan kuliah yang cocok, skill yang harus dilatih, dan prospek karirnya.");
  });
  body.appendChild(btn);

  head.addEventListener("click", () => {
    const wasOpen = card.classList.contains("open");
    mapGrid.querySelectorAll(".card.open").forEach(c => c.classList.remove("open"));
    if (!wasOpen) card.classList.add("open");
  });

  card.append(head, body);
  mapGrid.appendChild(card);
});

/* ---------- Kuis minat ---------- */
function renderQuiz() {
  const current = Math.min(quizIndex + 1, QUIZ.length);
  quizStep.textContent = String(current).padStart(2, "0") + " / " + String(QUIZ.length).padStart(2, "0");
  quizBar.style.width = ((quizIndex / QUIZ.length) * 100) + "%";
  quizBack.disabled = quizIndex === 0;
  quizBack.onclick = () => {
    if (quizIndex === 0) return;
    quizAnswers.pop();
    quizIndex--;
    renderQuiz();
  };

  quizStage.replaceChildren();

  if (quizIndex < QUIZ.length) {
    const item = QUIZ[quizIndex];
    const card = el("div", "tf-card enter");
    card.innerHTML =
      '<h2 class="tf-q">' + item.question + '</h2>' +
      '<p class="tf-hint">' + item.subtitle + '</p>';

    const options = el("div", "tf-options");
    const keys = ["A", "B", "C", "D", "E"];

    item.options.forEach(([label, desc, category], index) => {
      const btn = el("button", "tf-option");
      btn.type = "button";
      const copy = el("span", "tf-option-copy");
      copy.append(el("span", "tf-option-label", label), el("span", "tf-option-desc", desc));
      btn.append(el("span", "tf-key", keys[index]), copy);
      btn.addEventListener("click", () => {
        quizAnswers.push(category);
        quizIndex++;
        renderQuiz();
      });
      options.appendChild(btn);
    });

    card.appendChild(options);
    card.appendChild(el("div", "tf-footnote", "Pilih satu jawaban — atau tekan angka 1–5"));
    quizStage.appendChild(card);
    return;
  }

  quizBar.style.width = "100%";

  const counts = {};
  quizAnswers.forEach(c => { counts[c] = (counts[c] || 0) + 1; });
  const winner = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] || "teknologi";
  const field = FIELDS.find(f => f.id === winner) || FIELDS[0];

  const card = el("div", "tf-card enter");
  card.innerHTML =
    '<div class="tf-answer">' +
      '<h2 class="tf-q tf-result-q">' + field.title + '</h2>' +
      '<p class="tf-hint">' + field.desc + '</p>' +
      '<div class="tf-note"><span>Jurusan</span> ' + field.jurusan + '</div>' +
    '</div>';

  const actions = el("div", "tf-actions");

  const ask = el("button", "tf-btn tf-btn-primary", "Tanya lebih lanjut ke CareerBot →");
  ask.type = "button";
  ask.addEventListener("click", () => {
    processQuestion("Berdasarkan kuis minat saya, bidang yang paling cocok adalah " + field.title +
      ". Bantu jelaskan jurusan kuliah, langkah persiapan di SMAN 4 Cibinong, dan prospek karirnya.");
  });

  const again = el("button", "tf-btn", "Ulangi kuis");
  again.type = "button";
  again.addEventListener("click", () => { quizIndex = 0; quizAnswers = []; renderQuiz(); });

  actions.append(ask, again);
  card.appendChild(actions);
  quizStage.appendChild(card);
}

/* Jawab kuis dengan tombol angka 1–5 */
document.addEventListener("keydown", event => {
  if (!document.getElementById("page-quiz").classList.contains("active")) return;
  if (quizIndex >= QUIZ.length || isThinking) return;

  const choice = Number(event.key);
  if (choice >= 1 && choice <= QUIZ[quizIndex].options.length) {
    quizAnswers.push(QUIZ[quizIndex].options[choice - 1][2]);
    quizIndex++;
    renderQuiz();
  }
});

/* ---------- Panduan jurusan ---------- */
function guideCard(tag, title, summary, bodyHtml, prompt) {
  const card = el("div", "card");

  const head = el("button", "card-head");
  head.type = "button";
  head.innerHTML =
    '<span class="card-copy">' +
    (tag ? '<span class="card-tag">' + tag + '</span>' : '') +
    '<h3>' + title + '</h3><p>' + summary + '</p></span>' +
    '<span class="card-chevron"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>';

  const body = el("div", "card-body");
  body.innerHTML = bodyHtml;

  const btn = el("button", "tf-btn card-action", "Tanyakan ke CareerBot →");
  btn.type = "button";
  btn.addEventListener("click", () => processQuestion(prompt));
  body.appendChild(btn);

  head.addEventListener("click", () => {
    const wasOpen = card.classList.contains("open");
    document.querySelectorAll("#page-guide .card.open").forEach(c => c.classList.remove("open"));
    if (!wasOpen) card.classList.add("open");
  });

  card.append(head, body);
  return card;
}

JALUR.forEach(([tag, title, desc, tips]) => {
  jalurGrid.appendChild(guideCard(
    tag, title, desc,
    '<ul>' + tips.map(t => "<li>" + t + "</li>").join("") + '</ul>',
    "Jelaskan " + title + " dan tips mempersiapkannya untuk siswa SMAN 4 Cibinong."
  ));
});

RUMPUN.forEach(([title, desc]) => {
  rumpunGrid.appendChild(guideCard(
    "", title, "Klik untuk melihat mata pelajaran kunci.",
    '<p><strong>Mata pelajaran kunci:</strong> ' + desc + '</p>',
    "Saya tertarik dengan rumpun " + title + ". Jurusan kuliah apa yang paling cocok?"
  ));
});

EKSKUL.forEach(([title, desc]) => {
  ekskulGrid.appendChild(guideCard(
    "", title, desc,
    '<p>' + desc + '</p><p>Aktif di ekstrakurikuler membantu mengasah soft skills dan memperkuat portofolio.</p>',
    "Apa manfaat ekstrakurikuler " + title + " untuk pendaftaran kuliah?"
  ));
});

function filterGuide() {
  const query = guideSearch.value.trim().toLowerCase();
  let found = 0;
  document.querySelectorAll("#page-guide .card").forEach(card => {
    const match = !query || card.textContent.toLowerCase().includes(query);
    card.hidden = !match;
    if (match) found++;
  });
  guideCount.textContent = query ? found + " hasil" : "";
}
guideSearch.addEventListener("input", filterGuide);

/* ---------- Aksi header ---------- */
resetEl.addEventListener("click", () => {
  if (isThinking) return;
  tfTranscript = [];
  tfLastQuestion = "";
  tfIntro();
  showTab("chat");
});

const copyIcon = copyEl.innerHTML;

copyEl.addEventListener("click", async () => {
  const text = tfTranscript
    .map(item => (item.role === "user" ? "Kamu" : "CareerBot") + ": " + item.text)
    .join("\n\n");
  try {
    await navigator.clipboard.writeText(text);
  } catch (_) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  copyEl.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  setTimeout(() => { copyEl.innerHTML = copyIcon; }, 1200);
});

const MOON_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>';
const SUN_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  themeEl.innerHTML = theme === "dark" ? SUN_ICON : MOON_ICON;
  const label = theme === "dark" ? "Mode terang" : "Mode gelap";
  themeEl.title = label;
  themeEl.setAttribute("aria-label", label);
}
let savedTheme = "light";
try { savedTheme = localStorage.getItem("smanpat-theme") || "light"; } catch (_) {}
applyTheme(savedTheme);

themeEl.addEventListener("click", () => {
  const next = document.body.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("smanpat-theme", next); } catch (_) {}
});

/* ---------- Init ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
tfIntro();
renderQuiz();
showTab("hero");

/* Loading muncul saat halaman dibuka dan setiap kali di-refresh */
setTimeout(() => {
  loaderEl.classList.add("done");
  appEl.classList.add("ready");
  appEl.removeAttribute("aria-hidden");
}, 850);
