// ============================================================
//  DATA SOAL KUIS (KOSAKATA BAHASA DAERAH)
// ============================================================
const quizData = [
  {
    q: 'Apa arti kata "<span class="local-word">Kula</span>" dalam bahasa Jawa Ngoko?',
    options: ['Kamu', 'Saya', 'Mereka', 'Kita'],
    correct: 1,
    explain: '"Kula" adalah bentuk halus untuk "Saya" dalam bahasa Jawa (krama inggil).'
  },
  {
    q: 'Bahasa Sunda "<span class="local-word">Wilujeng tepang</span>" artinya...',
    options: ['Selamat tinggal', 'Selamat berkenalan', 'Selamat makan', 'Selamat tidur'],
    correct: 1,
    explain: '"Wilujeng tepang" secara harfiah berarti "Selamat berkenalan" atau "Senang berjumpa".'
  },
  {
    q: 'Kata "<span class="local-word">Rahajeng semeng</span>" dalam bahasa Bali berarti...',
    options: ['Selamat sore', 'Selamat malam', 'Selamat pagi', 'Selamat siang'],
    correct: 2,
    explain: '"Rahajeng semeng" adalah sapaan pagi hari dalam bahasa Bali (setara dengan "Selamat pagi").'
  },
  {
    q: 'Bahasa Batak "<span class="local-word">Horas</span>" memiliki makna...',
    options: ['Salam damai dan sejahtera', 'Selamat bekerja', 'Ayo pergi', 'Terima kasih'],
    correct: 0,
    explain: '"Horas" adalah sapaan khas Batak yang bermakna doa keselamatan, damai, dan sejahtera.'
  },
  {
    q: 'Apa arti "<span class="local-word">Matur nuwun</span>" dalam bahasa Jawa?',
    options: ['Maaf', 'Terima kasih', 'Selamat datang', 'Permisi'],
    correct: 1,
    explain: '"Matur nuwun" adalah ungkapan terima kasih dalam bahasa Jawa (krama).'
  },
  {
    q: 'Bahasa Sunda "<span class="local-word">Hatur nuhun</span>" artinya sama dengan...',
    options: ['Terima kasih', 'Sama-sama', 'Selamat pagi', 'Apa kabar'],
    correct: 0,
    explain: '"Hatur nuhun" dalam Sunda berarti "Terima kasih". Mirip dengan "Matur nuwun" di Jawa.'
  },
  {
    q: 'Kata "<span class="local-word">Aji</span>" dalam bahasa Jawa Kuno sering berarti...',
    options: ['Raja / penguasa', 'Air', 'Api', 'Tanah'],
    correct: 0,
    explain: 'Dalam literatur Jawa kuno, "Aji" berarti raja atau penguasa, misalnya Aji Saka.'
  },
  {
    q: 'Bahasa Bali "<span class="local-word">Kenken kabare?</span>" adalah kalimat tanya untuk...',
    options: ['Apa kabar?', 'Mau ke mana?', 'Sudah makan?', 'Siapa nama?'],
    correct: 0,
    explain: '"Kenken kabare?" secara langsung berarti "Bagaimana kabarnya?" / "Apa kabar?" dalam bahasa Bali.'
  }
];

// ============================================================
//  DATA SOAL TERJEMAHAN
// ============================================================
const translateData = [
  {
    ind: '"Saya mau makan nasi."',
    target: 'Bahasa Jawa (Ngoko)',
    options: ['Aku arep mangan sega', 'Kula badhe nedha sekul', 'Aku mangan sega', 'Kula mangan sega'],
    correct: 2,
    explain: 'Bahasa Jawa Ngoko yang paling tepat: "Aku mangan sega" (aku=saya, mangan=makan, sega=nasi).'
  },
  {
    ind: '"Selamat sore, apa kabar?"',
    target: 'Bahasa Sunda',
    options: ['Wilujeng sonten, kumaha kabarna?', 'Wilujeng enjing, kumaha damang?', 'Wilujeng wengi, kumaha?', 'Wilujeng siang, damang?'],
    correct: 0,
    explain: '"Wilujeng sonten" = selamat sore, "kumaha kabarna?" = apa kabar? dalam bahasa Sunda.'
  },
  {
    ind: '"Terima kasih banyak."',
    target: 'Bahasa Bali',
    options: ['Matur suksma', 'Suksma banget', 'Matur nuwun sanget', 'Hatur nuhun pisan'],
    correct: 1,
    explain: '"Suksma banget" dalam bahasa Bali berarti "terima kasih banyak" (suksma=terima kasih, banget=sangat/banyak).'
  },
  {
    ind: '"Saya berasal dari Medan."',
    target: 'Bahasa Batak',
    options: ['Ahu sian Medan', 'Au sian Medan', 'Aku saka Medan', 'Kula saking Medan'],
    correct: 0,
    explain: 'Dalam bahasa Batak Toba, "Ahu" berarti saya, "sian" berarti dari. Jadi "Ahu sian Medan".'
  },
  {
    ind: '"Kami pergi ke pasar."',
    target: 'Bahasa Jawa Krama',
    options: ['Kawula tindak dhateng peken', 'Aku lunga menyang pasar', 'Kula kesah dhateng peken', 'Awak dewe lungo menyang pasar'],
    correct: 0,
    explain: 'Krama yang tepat: "Kawula tindak dhateng peken" (Kawula=saya/kami halus, tindak=pergi, dhateng=ke, peken=pasar).'
  }
];

// ============================================================
//  DATA AKSARA
// ============================================================
const aksaraData = [
  { char: 'ꦲ', name: 'Ha (Jawa)', desc: 'Aksara Jawa, bunyi "ha"' },
  { char: 'ᬳ', name: 'Ha (Bali)', desc: 'Aksara Bali, bunyi "ha"' },
  { char: 'ᯂ', name: 'Ha (Batak)', desc: 'Aksara Batak Toba, bunyi "ha"' },
  { char: 'ꦤ', name: 'Na (Jawa)', desc: 'Aksara Jawa, bunyi "na"' },
  { char: 'ᬦ', name: 'Na (Bali)', desc: 'Aksara Bali, bunyi "na"' },
  { char: 'ᯉ', name: 'Na (Batak)', desc: 'Aksara Batak, bunyi "na"' },
  { char: 'ꦕ', name: 'Ca (Jawa)', desc: 'Aksara Jawa, bunyi "ca"' },
  { char: 'ᬘ', name: 'Ca (Bali)', desc: 'Aksara Bali, bunyi "ca"' }
];

// ============================================================
//  STATE & DOM REFS
// ============================================================
// Quiz
let quizIndex = 0,
    quizScore = 0,
    quizAnswered = false;
// Translate
let transIndex = 0,
    transScore = 0,
    transAnswered = false;

const totalQuiz = quizData.length;
const totalTrans = translateData.length;

// DOM
const pages = {
  home: document.getElementById('pageHome'),
  quiz: document.getElementById('pageQuiz'),
  translate: document.getElementById('pageTranslate'),
  aksara: document.getElementById('pageAksara'),
  result: document.getElementById('pageResult')
};

const navBtns = document.querySelectorAll('.nav-item');

// ============================================================
//  NAVIGASI TAB
// ============================================================
function navigateTo(pageId) {
  Object.values(pages).forEach(p => p.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (target) target.classList.add('active');

  navBtns.forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.page === pageId) btn.classList.add('active');
  });
}

navBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    const pageId = this.dataset.page;
    if (pageId === 'pageQuiz') renderQuiz();
    if (pageId === 'pageTranslate') renderTranslate();
    if (pageId === 'pageAksara') renderAksara();
    if (pageId === 'pageHome') {
      pages.result.classList.remove('active');
    }
    navigateTo(pageId);
  });
});

// ============================================================
//  RENDER AKSARA
// ============================================================
function renderAksara() {
  const grid = document.getElementById('aksaraGrid');
  grid.innerHTML = '';
  aksaraData.forEach(item => {
    const div = document.createElement('div');
    div.className = 'aksara-card';
    div.innerHTML = `
      <div class="char">${item.char}</div>
      <div class="name">${item.name}</div>
      <div class="desc">${item.desc}</div>
    `;
    grid.appendChild(div);
  });
}

// ============================================================
//  RENDER QUIZ
// ============================================================
function renderQuiz() {
  if (quizIndex >= totalQuiz) {
    showFinalResult();
    return;
  }
  const q = quizData[quizIndex];
  document.getElementById('quizQuestion').innerHTML = q.q;
  const container = document.getElementById('quizOptions');
  container.innerHTML = '';
  document.getElementById('quizFeedback').classList.remove('show');
  document.getElementById('quizNextBtn').disabled = true;
  quizAnswered = false;

  q.options.forEach((opt, idx) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.textContent = `${String.fromCharCode(65 + idx)}. ${opt}`;
    div.dataset.idx = idx;
    div.addEventListener('click', () => selectQuizOption(idx));
    container.appendChild(div);
  });
}

function selectQuizOption(selectedIdx) {
  if (quizAnswered) return;
  const q = quizData[quizIndex];
  const options = document.querySelectorAll('#quizOptions .option');
  const isCorrect = (selectedIdx === q.correct);

  options.forEach(opt => opt.classList.add('disabled'));
  options.forEach((opt, idx) => {
    if (idx === q.correct) opt.classList.add('correct');
    if (idx === selectedIdx && !isCorrect) opt.classList.add('wrong');
  });

  if (isCorrect) quizScore++;
  document.getElementById('quizFeedbackText').textContent = q.explain;
  document.getElementById('quizFeedback').classList.add('show');
  quizAnswered = true;
  document.getElementById('quizNextBtn').disabled = false;
}

function nextQuiz() {
  quizIndex++;
  if (quizIndex < totalQuiz) {
    renderQuiz();
  } else {
    showFinalResult();
  }
}

// ============================================================
//  RENDER TRANSLATE
// ============================================================
function renderTranslate() {
  if (transIndex >= totalTrans) {
    showFinalResult();
    return;
  }
  const t = translateData[transIndex];
  document.getElementById('translateInd').textContent = t.ind;
  document.getElementById('translateTargetLang').textContent = `(Terjemahkan ke ${t.target})`;
  const container = document.getElementById('translateOptions');
  container.innerHTML = '';
  document.getElementById('translateFeedback').classList.remove('show');
  document.getElementById('translateNextBtn').disabled = true;
  transAnswered = false;

  t.options.forEach((opt, idx) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.textContent = `${String.fromCharCode(65 + idx)}. ${opt}`;
    div.dataset.idx = idx;
    div.addEventListener('click', () => selectTranslateOption(idx));
    container.appendChild(div);
  });
}

function selectTranslateOption(selectedIdx) {
  if (transAnswered) return;
  const t = translateData[transIndex];
  const options = document.querySelectorAll('#translateOptions .option');
  const isCorrect = (selectedIdx === t.correct);

  options.forEach(opt => opt.classList.add('disabled'));
  options.forEach((opt, idx) => {
    if (idx === t.correct) opt.classList.add('correct');
    if (idx === selectedIdx && !isCorrect) opt.classList.add('wrong');
  });

  if (isCorrect) transScore++;
  document.getElementById('translateFeedbackText').textContent = t.explain;
  document.getElementById('translateFeedback').classList.add('show');
  transAnswered = true;
  document.getElementById('translateNextBtn').disabled = false;
}

function nextTranslate() {
  transIndex++;
  if (transIndex < totalTrans) {
    renderTranslate();
  } else {
    showFinalResult();
  }
}

// ============================================================
//  HASIL AKHIR
// ============================================================
function showFinalResult() {
  Object.values(pages).forEach(p => p.classList.remove('active'));
  pages.result.classList.add('active');
  navBtns.forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.page === 'pageHome') btn.classList.add('active');
  });

  const total = totalQuiz + totalTrans;
  const totalScore = quizScore + transScore;
  document.getElementById('finalScoreDisplay').textContent = `${totalScore} / ${total}`;

  let msg = '';
  if (totalScore === total) msg = '🌟 Sempurna! Anda adalah Pahlawan Bahasa Daerah! Teruslah mendokumentasikan dan menulis!';
  else if (totalScore >= total * 0.8) msg = '👍 Hebat! Pengetahuan Anda sangat baik. Ajak teman-teman untuk belajar bahasa daerah!';
  else if (totalScore >= total * 0.6) msg = '📖 Bagus! Masih ada ruang untuk belajar. Coba ulangi lagi latihan kosakata dan terjemahan.';
  else msg = '💪 Jangan menyerah! Bahasa daerah adalah warisan. Pelajari perlahan, dan yang terpenting adalah niat melestarikannya.';
  document.getElementById('motivationMessage').innerHTML = `
    <strong>📖 Pesan Pelestarian:</strong><br />
    ${msg}
    <br /><br />
    <span style="font-size:0.9rem; background:#d9caba; padding:4px 14px; border-radius:40px; display:inline-block;">
      "Bahasa adalah jati diri bangsa."
    </span>
  `;
}

// ============================================================
//  RESET
// ============================================================
function resetAll() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  transIndex = 0;
  transScore = 0;
  transAnswered = false;
  pages.result.classList.remove('active');
  navigateTo('pageHome');
  renderQuiz();
  renderTranslate();
  renderAksara();
}

// ============================================================
//  INISIALISASI
// ============================================================
renderQuiz();
renderTranslate();
renderAksara();
navigateTo('pageHome');

console.log('🌏 Aplikasi Pelestarian Bahasa Daerah siap digunakan!');
console.log(`📚 ${totalQuiz} soal kuis + ${totalTrans} soal terjemahan.`);