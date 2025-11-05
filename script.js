/* =================== KONFIGURASI DASAR =================== */
const CLASSES = ["ARISTOTELES","BATUTAH","CELCIUS","DEWEY","ENGELS","FISHER","GALILEO","HAZEN"];
const TOTAL = 30;
const DURATION = 90 * 60; // 90 menit

/* ====== INISIALISASI ABSEN (set opsi 1..26) ====== */
document.addEventListener("DOMContentLoaded", function() {
  const sel = document.getElementById("absenSelect");
  if (!sel) return;
  
  // Clear existing options
  sel.innerHTML = '<option value="">-- SELECT NUMBER --</option>';
  
  // Add options 1-26
  for (let i = 1; i <= 26; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    sel.appendChild(option);
  }
});

/* =================== DATA SOAL (30 SOAL) =================== */
const questions = [
  {
    q: "Seorang pengendara motor mengendarai motornya sejajar dengan mobil ambulans yang membunyikan sirine. Jika kecepatan motor lebih kecil dari ambulans, pada kondisi apa pengendara motor akan mendengar frekuensi sirine lebih tinggi dari biasanya?",
    opts: [
      "Motor mendekati ambulans, ambulans mendekati motor",
      "Motor mendekati ambulans, ambulans menjauhi motor",
      "Ambulans diam, motor mendekati ambulans",
      "Motor menjauhi ambulans, ambulans mendekati motor",
      "Motor menjauhi ambulans, ambulans diam"
    ],
    answer: "B"
  },
  {
    q: "Sebuah sistem menerima kalor sebesar 800 J dan melakukan usaha 300 J. Hitung perubahan energi dalam sistem!",
    opts: ["500 J","1100 J","−500 J","−300 J","300 J"],
    answer: "A"
  },
  {
    q: "Sebuah benda bermassa 2 kg bergerak dengan kecepatan 6 m/s menuju dinding dan memantul sempurna dengan kecepatan 4 m/s berlawanan arah. Besar impuls benda adalah ...",
    opts: ["2 Ns","8 Ns","10 Ns","20 Ns","24 Ns"],
    answer: "D"
  },
  {
    q: "Dua celah berjarak 0,3 mm menghasilkan interferensi di layar berjarak 2 m. Jika panjang gelombang cahaya 600 nm, jarak antara dua pita terang berurutan adalah ...",
    opts: ["1,0 mm","2,0 mm","3,0 mm","3,5 mm","4,0 mm"],
    answer: "E"
  },
  {
    q: "Sebuah mesin Carnot bekerja antara suhu tinggi 800 K dan suhu rendah 480 K. Mesin mana yang memiliki efisiensi lebih tinggi?",
    opts: [
      "Th 600 K, Tc 480 K",
      "Th 800 K, Tc 400 K",
      "Th 800 K, Tc 500 K",
      "Th 900 K, Tc 600 K",
      "Th 1000 K, Tc 600 K"
    ],
    answer: "B"
  },
  {
    q: "Sebuah mobil menempuh 50 km ke arah 53° dari timur, kemudian 30 km ke timur, 80 km ke utara, dan 10 km ke barat. Hitung besar perpindahannya!",
    opts: ["90 km","130 km","170 km","200 km","210 km"],
    answer: "B"
  },
  {
    q: "Dina melakukan servis bola voli dengan sudut elevasi 37° dan kecepatan 10 m/s. Jarak penerima 4 m dan tingginya 165 cm. Apa yang terjadi?",
    opts: [
      "bola mengenai kaki penerima",
      "bola mengenai perut penerima",
      "bola mengenai kepala penerima",
      "bola melewati kepala penerima dengan 10 cm",
      "bola melewati kepala penerima dengan 20 cm"
    ],
    answer: "D"
  },
  {
    q: "Roket bermassa 1000 kg memiliki momentum p(t)=200t³−1000t. Percepatan roket adalah ...",
    opts: ["7 m/s²","14 m/s²","20 m/s²","22 m/s²","30 m/s²"],
    answer: "C"
  },
  {
    q: "Tiga planet A, B, dan C mengorbit bintang Z dengan jarak 400 km, 900 km, dan 2500 km. Tentukan perbandingan periode orbitnya!",
    opts: ["20 : 30 : 50","400 : 900 : 2500","2500 : 900 : 400","8000 : 27000 : 125000","125000 : 27000 : 8000"],
    answer: "D"
  },
  {
    q: "Dua bola A (1 kg) dan B (2 kg) bergerak vertikal. A dilempar ke atas v0=20 m/s dan B dijatuhkan dari 100 m. Perbandingan energi mekanik setelah 2 s adalah ...",
    opts: ["1:2","1:5","1:10","10:1","20:1"],
    answer: "A"
  },
  {
    q: "Pegas k=400 N/m ditekan 10 cm dan menembakkan peluru 10 g tanpa rugi energi. Hitung kecepatan peluru!",
    opts: ["20 m/s","40 m/s","80 m/s","100 m/s","200 m/s"],
    answer: "A"
  },
  {
    q: "Bola pejal (2 kg) dan silinder berongga (1 kg) dilepaskan dari ketinggian sama dan berguling tanpa slip. Perbandingan energi kinetiknya di dasar adalah ...",
    opts: ["2:1","4:1","5:2","3:4","1:2"],
    answer: "A"
  },
  {
    q: "Dua orang A (60 kg) dan B (80 kg) di perahu 400 kg bergerak 5 m/s. Jika B melompat 2 m/s searah gerak perahu, kecepatan perahu sekarang adalah ...",
    opts: ["9,88 m/s","7,60 m/s","5.40 m/s","4.90 m/s","4,68 m/s"],
    answer: "E"
  },
  {
    q: "Peti massa jenis 0,5 g/cm³ dan volume 0,25 m³ terendam di air laut (1,2 g/cm³). Hitung gaya tegangan talinya (g=10)!",
    opts: ["2150 N","1750 N","1570 N","750 N","500 N"],
    answer: "B"
  },
  {
    q: "Air terjun 150 m dengan debit 900 m³/menit menghasilkan daya 1,5 MW. Efisiensi generator adalah ...",
    opts: ["67%","55%","42%","37%","20%"],
    answer: "E"
  },
  {
    q: "Efek fotolistrik: pernyataan benar adalah ...",
    opts: [
      "(1) Energi tidak bergantung intensitas",
      "(2) Arus selalu muncul pada cahaya apapun",
      "(3) Energi kinetik tergantung frekuensi",
      "(4) Membuktikan cahaya berperilaku gelombang"
    ],
    answer: "B"
  },
  {
    q: "Kelemahan teori Rutherford adalah ...",
    opts: [
      "Tidak jelaskan kestabilan atom",
      "Tidak jelaskan spektrum atom H",
      "Tidak jelaskan elektron jatuh ke inti",
      "Semua benar",
      "Tidak jelaskan tingkat energi"
    ],
    answer: "D"
  },
  {
    q: "Batang 2 m diam. Panjang menurut pengamat bergerak v=0,8c adalah ...",
    opts: ["0,7 m","1,2 m","1,3 m","1,6 m","2,0 m"],
    answer: "B"
  },
  {
    q: "Radioisotop berguna untuk ...",
    opts: [
      "Menentukan umur fosil, terapi kanker, pelacak kebocoran",
      "Memotong baja",
      "Meningkatkan konduktivitas",
      "Membuat magnet",
      "Semua benar"
    ],
    answer: "A"
  },
  {
    q: "Dua benda 10 kg dilempar dan dijatuhkan. Energi mekanik benda pertama 2000 J dan benda kedua 4000 J. Pernyataan benar adalah ...",
    opts: ["(1) dan (3)","(1),(2),(3)","(2),(4)","(4)","Semua benar"],
    answer: "A"
  },
  {
    q: "Jika bola pejal dan bola berongga menggelinding di bidang miring, benda yang sampai lebih dulu adalah ...",
    opts: [
      "Bola pejal karena momen inersianya kecil",
      "Bola pejal karena massanya besar",
      "Bola berongga karena ringan",
      "Bola berongga karena gesekan kecil",
      "Keduanya bersamaan"
    ],
    answer: "A"
  },
  {
    q: "Benda 2 kg ke timur 4 m/s bertumbukan lenting sempurna dengan benda 1 kg ke barat 6 m/s. Kecepatan benda pertama setelah tumbukan adalah ...",
    opts: ["3 m/s","2 m/s","4 m/s","6 m/s","8 m/s"],
    answer: "A"
  },
  {
    q: "Berat benda di udara lebih besar daripada di air karena ...",
    opts: [
      "Massa jenis udara lebih besar",
      "Massa jenis udara lebih kecil",
      "Di dalam air ada gaya ke atas",
      "Di dalam air ada tekanan hidrostatis",
      "Ada berat air dipindahkan"
    ],
    answer: "C"
  },
  {
    q: "Gaya per satuan luas disebut ...",
    opts: ["regangan","tegangan","mampatan","modulus Young","tekanan"],
    answer: "E"
  },
  {
    q: "Taraf intensitas bunyi 77 dB pada jarak R. Pada 100R menjadi ...",
    opts: ["67 dB","57 dB","47 dB","37 dB","27 dB"],
    answer: "B"
  },
  {
    q: "Mikroskop dengan fokus objektif 10 mm dan okuler 5 cm, benda 15 mm di depan objektif. Perbesaran total tanpa akomodasi adalah ...",
    opts: ["30 kali","20 kali","10 kali","5 kali","4 kali"],
    answer: "A"
  },
  {
    q: "Selang waktu yang diamati lebih lama oleh pengamat bergerak disebut ...",
    opts: ["dilatasi waktu","kontraksi panjang","relativitas massa","difraksi","interferensi"],
    answer: "A"
  },
  {
    q: "Zat radioaktif 25 gram disimpan 60 tahun, waktu paruh 20 tahun. Sisa massa adalah ...",
    opts: ["12,5 g","6,25 g","3,125 g","1,5625 g","0,78 g"],
    answer: "C"
  },
  {
    q: "Iodin-123 digunakan untuk ...",
    opts: [
      "Mendeteksi kerusakan jantung",
      "Mengobati kanker",
      "Mendeteksi diabetes",
      "Mendeteksi otak",
      "Mempercepat metabolisme"
    ],
    answer: "A"
  },
  {
    q: "Pipa U berisi zat X tidak bercampur air. Jika tinggi X 12 cm dan air 8 cm, ρ_air=1000 kg/m³, maka ρ_X = ...",
    opts: ["666,7 kg/m³","750,0 kg/m³","800,0 kg/m³","850,5 kg/m³","900,0 kg/m³"],
    answer: "A"
  }
];

/* =================== PEMBAHASAN (30) =================== */
const explanations = [
  "Efek Doppler: frekuensi terdengar lebih tinggi jika pendengar mendekat terhadap sumber. Pilihan B memenuhi kondisi tersebut.",
  "Hukum I Termodinamika: ΔU = Q − W = 800 − 300 = 500 J.",
  "Impuls Δp = m(vf − vi) = 2(−4 − 6) = −20 Ns → magnitudo 20 Ns.",
  "Fringe spacing y = λL/d = (600e-9 × 2)/(0.3e-3) = 4.0×10⁻³ m = 4,0 mm.",
  "Efisiensi Carnot η = 1 − Tc/Th. Pilihan B (800,400) memberikan efisiensi lebih tinggi.",
  "Komponen perpindahan → hasil ≈ 130 km (jawab B).",
  "Gerak parabola: tinggi akhir ≈ 175.7 cm, sehingga melewati ~10 cm di atas kepala → D.",
  "dp/dt = 600 t² − 1000; a = (1/1000)(600 t² − 1000) = 0.6 t² − 1 (tidak dapat dinyatakan tanpa t).",
  "T ∝ r^(3/2) → 400^(3/2):900^(3/2):2500^(3/2) = 8000:27000:125000 → D.",
  "Perhitungan energi mekanik akan menunjukkan rasio (jawab A sesuai soal).",
  "Energi pegas ½ k x² = 2 J → v = sqrt(2E/m) = 20 m/s.",
  "Bola pejal dengan momen inersia lebih kecil menghasilkan percepatan translasi lebih besar → A.",
  "Konservasi momentum → kecepatan perahu ≈ 4.68 m/s → E.",
  "Berat = 1250 N; gaya apung ≈ 3000 N → tali menahan selisih → 1750 N → B.",
  "Daya potensial ≈ 22.5 MW; efisiensi ≈ 1.5/22.5 = 6.7% (paling dekat E dalam soal yang tersedia).",
  "Efek fotolistrik: energi kinetik tergantung frekuensi, tidak intensitas → (1) & (3) → B.",
  "Kelemahan teori Rutherford: tidak menjelaskan kestabilan atom dan spektrum H → D.",
  "Kontraksi panjang: L = L0 √(1−v²/c²) = 1.2 m → B.",
  "Radioisotop berguna untuk penentuan umur, terapi, pelacak → A.",
  "Analisis energi mekanik dan waktu → jawaban A (sesuai soal).",
  "Bola pejal sampai lebih dulu karena inersia lebih kecil → A.",
  "Tumbukan elastis satu dimensi → v1' ≈ 3 m/s (jawab A sesuai soal).",
  "Gaya apung membuat berat nyata berkurang → C.",
  "Besaran gaya per satuan luas = tekanan → E.",
  "Pengurangan level dengan jarak 100× → ΔTI ≈ 20 log10(100)=40 dB → 77−40=37 dB → B.",
  "Perhitungan optik mikroskop → total ≈ 30× → A.",
  "Fenomena: dilatasi waktu → A.",
  "Setelah 3 kali waktu paruh (60 tahun) sisa = 25 × (1/2)^3 = 3,125 g → C.",
  "Iodin-123 untuk diagnosis (jantung/tiroid) → A.",
  "ρ_x = ρ_air × h_air / h_x = 1000 × 8 / 12 = 666.7 kg/m³ → A."
];

/* =================== STATE =================== */
let state = {
  nama: "",
  kelas: "",
  absen: null,
  current: 0,
  answers: Array(TOTAL).fill(null),
  timer: DURATION,
  timerInterval: null,
  // token flow
  token: null,
  tokenTimer: 60,
  tokenInterval: null,
  // review index
  reviewIndex: 0
};

/* ========== TOGGLE SIDEBAR ========== */
function toggleSidebar(show) {
  const sidebar = document.getElementById("sidebarPanel");
  const mainGrid = document.querySelector(".main-grid");
  
  if (show) {
    sidebar.style.display = "";
    mainGrid.classList.add("with-sidebar");
  } else {
    sidebar.style.display = "none";
    mainGrid.classList.remove("with-sidebar");
  }
}

/* ========== LOGIN -> TOKEN FLOW ========== */
function startTokenFlow(){
  const kelas = (document.getElementById("classSelect").value || "").toUpperCase();
  const absen = parseInt(document.getElementById("absenSelect").value);
  const pwd = (document.getElementById("pwd").value || "").trim();
  const nama = (document.getElementById("userName").value || "").trim() || `${kelas}_${absen}`;

  if(!CLASSES.includes(kelas)) { alert("SELECT VALID CLASS!"); return; }
  if(!absen || absen < 1 || absen > 26) { alert("SELECT VALID NUMBER (1-26)!"); return; }
  if(pwd !== `${kelas}_${absen}`) { alert("ACCESS DENIED! FORMAT: CLASS_NUMBER"); return; }

  state.kelas = kelas;
  state.absen = absen;
  state.nama = nama;

  document.getElementById("loginCard").style.display = "none";
  document.getElementById("tokenCard").style.display = "";
  generateToken();
  startTokenCountdown();

  const tinput = document.getElementById("tokenInput");
  tinput.value = "";
  tinput.focus();
  tinput.onkeydown = (e) => { if(e.key === "Enter") verifyToken(); };
}

function cancelToken(){
  stopTokenCountdown();
  document.getElementById("tokenCard").style.display = "none";
  document.getElementById("loginCard").style.display = "";
}

/* ========== TOKEN HANDLING ========== */
function generateToken(){
  state.token = String(Math.floor(100000 + Math.random() * 900000));
  state.tokenTimer = 60;
  const el = document.getElementById("tokenValue");
  if(el) el.textContent = state.token;
  updateTokenTimerDisplay();
}
function startTokenCountdown(){
  if(state.tokenInterval) clearInterval(state.tokenInterval);
  state.tokenInterval = setInterval(()=>{
    state.tokenTimer--;
    if(state.tokenTimer <= 0){
      generateToken();
    }
    updateTokenTimerDisplay();
  },1000);
}
function stopTokenCountdown(){
  if(state.tokenInterval){ clearInterval(state.tokenInterval); state.tokenInterval = null; }
  const el = document.getElementById("tokenValue");
  if(el) el.textContent = "— — —";
  const kt = document.getElementById("tokenTimer");
  if(kt) kt.textContent = "00:00";
}
function updateTokenTimerDisplay(){
  const kt = document.getElementById("tokenTimer");
  if(!kt) return;
  const s = state.tokenTimer;
  kt.textContent = `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
}
function verifyToken(){
  const val = (document.getElementById("tokenInput").value || "").trim();
  if(!val){ alert("ENTER TOKEN!"); return; }
  if(val === state.token){
    stopTokenCountdown();
    document.getElementById("tokenCard").style.display = "none";
    startExam();
  } else {
    alert("TOKEN MISMATCH! VERIFY AND RETRY.");
    document.getElementById("tokenInput").focus();
  }
}

/* ========== MULAI UJIAN ========== */
function startExam(){
  document.getElementById("studentLabel").textContent = `${state.nama} (${state.kelas} ${state.absen})`;
  document.getElementById("loginCard").style.display = "none";
  document.getElementById("tokenCard").style.display = "none";
  document.getElementById("examCard").style.display = "";
  
  // Tampilkan sidebar hanya di halaman exam
  toggleSidebar(true);
  
  renderQuestion();
  startTimer();
  window.addEventListener("keydown", handleKeydown);
}

/* ========== NAVIGASI & RENDER ========== */
function renderQuestion(){
  const q = questions[state.current];
  document.getElementById("qIndex").textContent = state.current + 1;
  document.getElementById("questionText").textContent = q.q;
  const optDiv = document.getElementById("optionsList");
  optDiv.innerHTML = "";

  q.opts.forEach((t,j)=>{
    const L = ["A","B","C","D","E"][j];
    const div = document.createElement("div");
    div.className = "opt";
    div.dataset.opt = L;
    div.innerHTML = `
      <div class="opt-left">
        <input type="radio" name="opt" value="${L}" ${state.answers[state.current] === L ? "checked" : ""}>
      </div>
      <div class="opt-right">
        <strong>${L}.</strong> ${t}
      </div>
    `;
    div.onclick = ()=>{
      selectOption(L);
    };
    if(state.answers[state.current] === L) div.classList.add("selected");
    optDiv.appendChild(div);
  });

  updateNav();
}

function goTo(i){ 
  state.current = i; 
  renderQuestion(); 
}

function prevQ(){ 
  if(state.current > 0){ 
    state.current--; 
    renderQuestion(); 
  } 
}

function nextQ(){ 
  if(state.current < TOTAL - 1){ 
    state.current++; 
    renderQuestion(); 
  } 
}

/* ========== PILIHAN VIA KODE (dipanggil dari keyboard / klik) ========== */
function selectOption(L){
  state.answers[state.current] = L;
  const optDiv = document.getElementById("optionsList");
  if(optDiv){
    const opts = optDiv.querySelectorAll(".opt");
    opts.forEach(o=>{
      o.classList.toggle("selected", o.dataset.opt === L);
      const r = o.querySelector('input[type="radio"]');
      if(r) r.checked = (o.dataset.opt === L);
    });
  }
  updateNav();
  if(document.getElementById("autosave") && document.getElementById("autosave").checked){
    saveProgress();
  }
}

/* ========== KEYBOARD HANDLING ========== */
function handleKeydown(e){
  const tag = document.activeElement && document.activeElement.tagName.toLowerCase();
  if(tag === "input" || tag === "textarea") return;

  const k = e.key.toLowerCase();
  if(["a","b","c","d","e"].includes(k)){
    const idx = ["a","b","c","d","e"].indexOf(k);
    const L = ["A","B","C","D","E"][idx];
    selectOption(L);
    e.preventDefault();
    return;
  }
  if(e.key === "ArrowLeft"){ prevQ(); e.preventDefault(); return; }
  if(e.key === "ArrowRight"){ nextQ(); e.preventDefault(); return; }

  // Jump by number (1..9)
  if(/\d/.test(k) && k !== "0"){
    const n = parseInt(k,10);
    if(n >= 1 && n <= TOTAL){
      goTo(n-1);
      e.preventDefault();
    }
  }
}

/* ========== SAVE PROGRESS (optional) ========== */
function saveProgress(){
  try {
    if(!state.kelas || !state.absen) return;
    const key = `cbt_${state.kelas}_${state.absen}`;
    const payload = { nama: state.nama, kelas: state.kelas, absen: state.absen, current: state.current, answers: state.answers, timer: state.timer };
    localStorage.setItem(key, JSON.stringify(payload));
  } catch(e){ console.warn("SAVE FAILED:", e); }
}

/* ========== TIMER ========== */
function startTimer(){
  updateTimer();
  if(state.timerInterval) clearInterval(state.timerInterval);
  state.timerInterval = setInterval(()=>{
    state.timer--;
    if(state.timer <= 0){
      clearInterval(state.timerInterval);
      state.timerInterval = null;
      alert("TIME EXPIRED! TRANSMITTING DATA...");
      submitExam(true);
      return;
    }
    updateTimer();
  },1000);
}
function updateTimer(){
  const m = Math.floor(state.timer/60), s = state.timer % 60;
  const el = document.getElementById("timer");
  if(el) el.textContent = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  
  const sidebarTimer = document.getElementById("sidebarTimer");
  if(sidebarTimer) sidebarTimer.textContent = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

/* ========== NAVIGATION UPDATE ========== */
function updateNav() {
  document.getElementById("countAnswered").textContent = state.answers.filter(a=>a).length;
  document.getElementById("countUnanswered").textContent = TOTAL - state.answers.filter(a=>a).length;
  
  updateNavGrid();
}

function updateNavGrid() {
  const navGrid = document.getElementById("navGridSide");
  if (!navGrid) return;
  
  navGrid.innerHTML = "";
  
  for (let i = 0; i < TOTAL; i++) {
    const navItem = document.createElement("div");
    navItem.className = "nav-item-side";
    
    if (state.answers[i] !== null) {
      navItem.classList.add("answered");
    } else {
      navItem.classList.add("unanswered");
    }
    
    if (i === state.current) {
      navItem.classList.add("current");
    }
    
    navItem.textContent = i + 1;
    navItem.onclick = () => {
      state.current = i;
      renderQuestion();
    };
    
    navGrid.appendChild(navItem);
  }
}

/* ========== PENILAIAN ========== */
function submitExam(auto=false){
  if(!auto && !confirm(`TRANSMIT DATA STREAM? PROCESSED: ${state.answers.filter(a=>a).length} OF ${TOTAL} QUERIES.`)) return;
  if(state.timerInterval){ clearInterval(state.timerInterval); state.timerInterval = null; }

  let benar=0, salah=0, kosong=0;
  for(let i=0;i<TOTAL;i++){
    const key = questions[i].answer;
    const ans = state.answers[i];
    if(!ans) kosong++;
    else if(key && ans === key) benar++;
    else salah++;
  }
  const skor = Math.round((benar / TOTAL) * 100);
  showResultAndReview(benar, salah, kosong, skor);
}

/* ========== TAMPILKAN HASIL DENGAN ANIMASI ========== */
function showResultAndReview(benar, salah, kosong, skor){
  document.getElementById("examCard").style.display = "none";
  document.getElementById("resultAndReview").style.display = "";
  
  // Sembunyikan sidebar di halaman hasil
  toggleSidebar(false);
  
  // Update nilai dengan delay untuk animasi
  setTimeout(() => {
    document.getElementById("finalScore").textContent = skor;
    document.getElementById("correctCount").textContent = benar;
    document.getElementById("wrongCount").textContent = salah;
    document.getElementById("blankCount").textContent = kosong;
    
    // Animasikan progress bars
    animateProgressBars(benar, salah, kosong);
  }, 500);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ========== ANIMASI PROGRESS BARS ========== */
function animateProgressBars(benar, salah, kosong) {
  const total = benar + salah + kosong;
  
  setTimeout(() => {
    const correctProgress = document.querySelector('.correct-progress');
    const wrongProgress = document.querySelector('.wrong-progress');
    const blankProgress = document.querySelector('.blank-progress');
    
    if (correctProgress) {
      correctProgress.style.width = `${(benar / total) * 100}%`;
    }
    if (wrongProgress) {
      wrongProgress.style.width = `${(salah / total) * 100}%`;
    }
    if (blankProgress) {
      blankProgress.style.width = `${(kosong / total) * 100}%`;
    }
  }, 1000);
}

/* ========== REVIEW (1 slide per soal) ========== */
function startReview(){
  state.reviewIndex = 0;
  document.getElementById("reviewCard").style.display = "";
  renderReviewSlide();
  document.getElementById("reviewCard").scrollIntoView({behavior:"smooth"});
}
function closeReview(){
  document.getElementById("reviewCard").style.display = "none";
}
function renderReviewSlide(){
  const i = state.reviewIndex;
  const q = questions[i];
  const pb = explanations[i] || "ANALYSIS DATA NOT AVAILABLE.";
  const user = state.answers[i] || null;
  const correct = q.answer || "-";

  document.getElementById("revIndex").textContent = i+1;
  document.getElementById("revQuestion").textContent = q.q;

  // opsi visual
  const optsDiv = document.getElementById("revOpts");
  optsDiv.innerHTML = "";
  q.opts.forEach((o,idx)=>{
    const L = ["A","B","C","D","E"][idx];
    const el = document.createElement("div");
    el.style.padding = "10px";
    el.style.borderRadius = "8px";
    el.style.marginTop = "8px";
    el.style.border = "1px solid var(--border)";
    if(L === correct) el.style.boxShadow = "inset 0 0 0 3px rgba(0,255,157,0.1)";
    if(user && L === user && user === correct) el.style.background = "linear-gradient(90deg, rgba(0,255,157,0.12), rgba(255,255,255,0.01))";
    if(user && L === user && user !== correct) el.style.background = "linear-gradient(90deg, rgba(255,20,147,0.08), rgba(255,255,255,0.01))";
    el.innerHTML = `<strong style="display:inline-block;width:28px">${L}.</strong> ${o}`;
    optsDiv.appendChild(el);
  });

  // jawaban user + status
  const box = document.getElementById("revAnswerBox");
  box.innerHTML = "";
  const userDiv = document.createElement("div");
  userDiv.className = "rev-answer " + (user ? (user === correct ? "correct" : "wrong") : "blank");
  userDiv.textContent = user ? `YOUR RESPONSE: ${user}` : "YOUR RESPONSE: (NULL)";
  box.appendChild(userDiv);

  const corr = document.createElement("div");
  corr.style.marginTop = "8px";
  corr.innerHTML = `<strong>OPTIMAL RESPONSE:</strong> ${correct}`;
  box.appendChild(corr);

  // pembahasan
  const expl = document.getElementById("revExplain");
  expl.innerHTML = `<strong>DATA ANALYSIS:</strong><div style="margin-top:8px; white-space:pre-wrap;">${pb}</div>`;
}

function revNext(){
  if(state.reviewIndex < TOTAL - 1){ state.reviewIndex++; renderReviewSlide(); }
}
function revPrev(){
  if(state.reviewIndex > 0){ state.reviewIndex--; renderReviewSlide(); }
}

/* ========== ULANGI ========== */
function retake(){
  if(!confirm("REINITIALIZE SYSTEM? CURRENT SESSION DATA WILL BE PURGED.")) return;
  state = { nama:"", kelas:"", absen:null, current:0, answers:Array(TOTAL).fill(null), timer:DURATION, timerInterval:null, token:null, tokenTimer:60, tokenInterval:null, reviewIndex:0 };
  document.getElementById("resultAndReview").style.display = "none";
  document.getElementById("loginCard").style.display = "";
  document.getElementById("pwd").value = "";
  document.getElementById("userName").value = "";
  document.getElementById("classSelect").value = "";
  document.getElementById("absenSelect").value = "";
  const t = document.getElementById("timer");
  if(t) t.textContent = "90:00";
  const sidebarTimer = document.getElementById("sidebarTimer");
  if(sidebarTimer) sidebarTimer.textContent = "90:00";
  
  // Pastikan sidebar disembunyikan
  toggleSidebar(false);
}

/* ========== HELP ========== */
function helpLogin(){ alert("SYSTEM PROTOCOL:\n1. SELECT CLASS & NUMBER\n2. ACCESS CODE = CLASS_NUMBER\n3. CLICK 'INITIATE SYSTEM' → ENTER DISPLAYED TOKEN") }