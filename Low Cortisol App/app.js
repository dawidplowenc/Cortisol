// =========================================================================
// 1. DANE STARTOWE (5 PYTAŃ + 1 SCHEMAT IMAGE OCCLUSION)
// =========================================================================
const DEFAULT_QUESTIONS = [
    {
        id: "q_robbins_1",
        subject: "Patologia (Robbins)",
        chapter: "Uszkodzenie i adaptacja komórki",
        question: "58-letni mężczyzna z wieloletnim, źle kontrolowanym nadciśnieniem tętniczym zmarł z powodu nagłego zatrzymania krążenia. W badaniu sekcyjnym stwierdzono koncentryczny przerost lewej komory serca (grubość ściany 2,2 cm). Który z poniższych mechanizmów molekularnych odgrywa kluczową rolę w tej adaptacji kardiomiocytów?",
        options: [
            "Aktywacja kaspazy-3 prowadząca do kontrolowanej fragmentacji DNA",
            "Indukcja czynników transkrypcyjnych (m.in. NFAT, GATA4) i powrót do płodowego programu ekspresji genów",
            "Zwiększona proliferacja dojrzałych kardiomiocytów w fazie S cyklu komórkowego",
            "Autofagia organelli komórkowych z udziałem kompleksu mTORC1",
            "Metaplazja płaskonabłonkowa śródbłonka wsierdzia"
        ],
        correct: 1,
        explanation: "Przerost (hipertrofia) mięśnia sercowego w odpowiedzi na przeciążenie ciśnieniowe wynika ze zwiększonej syntezy białek strukturalnych i powrotu do płodowego programu genowego (m.in. ekspresja łańcuchów ciężkich beta-miozyny i ANP) za pośrednictwem szlaków kalcyneuryna/NFAT oraz PI3K/AKT. Kardiomiocyty są komórkami trwałymi i nie ulegają hiperplazji."
    },
    {
        id: "q_robbins_2",
        subject: "Patologia (Robbins)",
        chapter: "Uszkodzenie i adaptacja komórki",
        question: "W przebiegu ostrego niedokrwienia mięśnia sercowego pierwszym punktem krytycznym, który decyduje o przejściu uszkodzenia odwracalnego w nieodwracalne (martwicę), jest:",
        options: [
            "Obrzęk mitochondriów o niskiej amplitudzie i zanik mikrokosmków",
            "Utrata integralności błony komórkowej z masywnym napływem wapnia i uwolnieniem enzymów lizosomalnych",
            "Spadek wewnątrzkomórkowego pH w wyniku glikolizy beztlenowej",
            "Odłączenie rybosomów od szorstkiej siateczki śródplazmatycznej",
            "Tworzenie ciałek apoptotycznych fagocytowanych przez sąsiednie komórki"
        ],
        correct: 1,
        explanation: "Według Robbinsa dwiema głównymi cechami nieodwracalnego uszkodzenia komórki są niezdolność do odwrócenia dysfunkcji mitochondriów oraz głębokie zaburzenia ciągłości błony komórkowej, co prowadzi do napływu Ca2+ i ucieczki enzymów wewnątrzkomórkowych (np. troponin)."
    },
    {
        id: "q_robbins_3",
        subject: "Patologia (Robbins)",
        chapter: "Zapalenia ostre i przewlekłe",
        question: "Podczas ostrej reakcji zapalnej w naczyniach mikrokrążenia dochodzi do toczenia się (rolling) leukocytów po powierzchni komórek śródbłonka. Za ten etap rekrutacji leukocytów odpowiadają przede wszystkim:",
        options: [
            "Integryny (LFA-1, Mac-1) wiążące się z cząsteczkami ICAM-1",
            "Selektyny (E, P, L) oddziałujące ze sialilowanymi oligosacharydami (np. Sialyl-Lewis X)",
            "Cząstka PECAM-1 (CD31) w połączeniach międzykomórkowych śródbłonka",
            "Składnik dopełniacza C5a oraz leukotrien B4 (LTB4)",
            "Białko ostrej fazy CRP aktywujące drogę klasyczną dopełniacza"
        ],
        correct: 1,
        explanation: "Toczenie się (rolling) jest mediowane przez słabe, odwracalne wiązania między selektynami (selektyna P i E na śródbłonku, selektyna L na leukocytach) a ich glikoproteinowymi ligandami. Silna adhezja zależy od integryn (ICAM-1/VCAM-1), a diapedeza od PECAM-1 (CD31)."
    },
    {
        id: "q_pharm_1",
        subject: "Fizjologia i Farmakologia",
        chapter: "Kanalik bliższy i diuretyki",
        question: "U pacjenta przyjmującego przewlekle acetazolamid z powodu jaskry rozwinęła się kwasica metaboliczna. Który z poniższych mechanizmów najlepiej tłumaczy rozwój zaburzeń równowagi kwasowo-zasadowej po zastosowaniu inhibitorów anhydrazy węglanowej?",
        options: [
            "Bezpośrednie blokowanie pompy H+/K+-ATPazy w komórkach wstawkowych typu A",
            "Zahamowanie reabsorpcji NaHCO3 w kanaliku bliższym i utrata wodorowęglanów z moczem prowadząca do kwasicy hiperchloremicznej",
            "Nasilenie wydalania jonów amonowych (NH4+) przy jednoczesnym zatrzymaniu chlorków",
            "Zwiększenie aldosteronozależnej sekrecji protonów w cewce zbiorczej",
            "Wzrost luki anionowej osocza powyżej 25 mEq/l wskutek kumulacji kwasów organicznych"
        ],
        correct: 1,
        explanation: "Inhibitory anhydrazy węglanowej (acetazolamid) hamują enzym w rąbku szczoteczkowym (CA IV) i cytoplazmie (CA II) komórek kanalika bliższego. Uniemożliwia to odzyskiwanie przefiltrowanego HCO3-, który ucieka z moczem (alkalizacja moczu), a nerki zatrzymują Cl-, wywołując hiperchloremiczną kwasicę metaboliczną z prawidłową luką anionową."
    },
    {
        id: "q_pharm_2",
        subject: "Fizjologia i Farmakologia",
        chapter: "Kanalik bliższy i diuretyki",
        question: "Dapagliflozyna i empagliflozyna stanowią jeden z głównych filarów terapii przewlekłej niewydolności serca. Ich bezpośredni punkt uchwytu w nefronie to:",
        options: [
            "Kotransporter Na+/K+/2Cl- (NKCC2) w grubym ramieniu wstępującym pętli Henlego",
            "Kotransporter sodowo-glukozowy typu 2 (SGLT2) w początkowym odcinku kanalika bliższego",
            "Receptor mineralokortykoidowy (MR) w komórkach głównych cewki zbiorczej",
            "Kanały sodowe nabłonkowe (ENaC) w kanaliku łączącym",
            "Wymiennik Na+/H+ (NHE3) w pętli Henlego"
        ],
        correct: 1,
        explanation: "Flozyny to selektywne inhibitory kotransportera SGLT2 w kanaliku proksymalnym (segmenty S1/S2). Powodują glikozurię i łagodną diurezę osmotyczną oraz wywierają silne działanie kardio- i nefroprotekcyjne."
    }
];

function createDemoDiagram() {
    const svgMarkup = `
        <svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">
            <rect width="800" height="420" fill="#060f21"/>
            <rect x="40" y="40" width="210" height="340" rx="14" fill="#0c1c38" stroke="#f59e0b" stroke-width="2"/>
            <text x="145" y="75" font-family="sans-serif" font-size="15" font-weight="bold" fill="#fbbf24" text-anchor="middle">Światło kanalika</text>
            <rect x="280" y="40" width="280" height="340" rx="14" fill="#0c1c38" stroke="#38bdf8" stroke-width="2"/>
            <text x="420" y="75" font-family="sans-serif" font-size="15" font-weight="bold" fill="#38bdf8" text-anchor="middle">Komórka kanalika bliższego</text>
            <rect x="590" y="40" width="170" height="340" rx="14" fill="#0c1c38" stroke="#f43f5e" stroke-width="2"/>
            <text x="675" y="75" font-family="sans-serif" font-size="15" font-weight="bold" fill="#fb7185" text-anchor="middle">Krew (kapilara)</text>
            <circle cx="265" cy="145" r="26" fill="#f59e0b"/>
            <text x="265" y="150" font-family="sans-serif" font-size="13" font-weight="bold" fill="#040914" text-anchor="middle">NHE3</text>
            <rect x="75" y="215" width="140" height="44" rx="8" fill="#071329" stroke="#38bdf8"/>
            <text x="145" y="242" font-family="sans-serif" font-size="14" font-weight="bold" fill="#f8fafc" text-anchor="middle">CA IV (rąbek)</text>
            <rect x="340" y="215" width="160" height="44" rx="8" fill="#071329" stroke="#38bdf8"/>
            <text x="420" y="242" font-family="sans-serif" font-size="14" font-weight="bold" fill="#f8fafc" text-anchor="middle">CA II (cytoplazma)</text>
            <rect x="515" y="300" width="120" height="44" rx="20" fill="#38bdf8"/>
            <text x="575" y="327" font-family="sans-serif" font-size="14" font-weight="bold" fill="#040914" text-anchor="middle">Na+ / HCO3-</text>
        </svg>
    `;
    return [{
        id: "io_demo_1",
        subject: "Fizjologia i Farmakologia",
        chapter: "Kanalik bliższy i diuretyki",
        title: "Reabsorpcja HCO3- i wymiennik NHE3 (schemat)",
        imageData: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgMarkup),
        rects: [
            { x: 0.295, y: 0.275, w: 0.072, h: 0.135 },
            { x: 0.090, y: 0.505, w: 0.182, h: 0.115 },
            { x: 0.422, y: 0.505, w: 0.205, h: 0.115 },
            { x: 0.640, y: 0.705, w: 0.158, h: 0.115 }
        ]
    }];
}

// =========================================================================
// 2. STAN APLIKACJI I KLUCZE PAMIĘCI
// =========================================================================
const STORAGE_KEYS = {
    THEME: "cortisol_theme_v1",
    QUESTIONS: "cortisol_questions_v1",
    DIAGRAMS: "cortisol_diagrams_v1",
    PROGRESS: "cortisol_progress_v1"
};
const LETTERS = ["A", "B", "C", "D", "E"];

let questions = [];
let diagrams = [];
let progress = {};

let state = {
    view: "subjects",
    selectedSubject: null,
    selectedChapter: null,
    shuffleQuiz: true,
    activeCreatorTab: "json",

    quizPool: [],
    quizModeTitle: "",
    currentIndex: 0,
    selectedOption: null,
    sessionCorrect: 0,
    sessionWrongIds: [],
    quizFinished: false,

    browseSearch: "",
    browseFilter: "all",
    browseRevealAll: true,
    revealedMap: {},

    ioCards: [],
    ioIndex: 0,
    ioRevealed: false,
    ioKnownCount: 0,
    ioRepeatCards: [],
    ioFinished: false
};

let singleQuestionImageData = null;
let quickImgTargetQuestionId = null;
let quickImgTempData = null;

let ioEditor = {
    imageData: null,
    rects: [],
    isDrawing: false,
    startX: 0,
    startY: 0,
    currentRectEl: null
};

// =========================================================================
// 3. INICJALIZACJA I SYNCHRONIZACJA Z ./baza.json
// =========================================================================
async function initApp() {
    initTheme();
    loadLocalData();
    setupGlobalListeners();
    render();
    await syncFromServerJson(false);
}

function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === "light") document.documentElement.classList.remove("dark");
    else document.documentElement.classList.add("dark");
}

function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.classList.contains("dark");
    html.classList.toggle("dark", !isDark);
    localStorage.setItem(STORAGE_KEYS.THEME, isDark ? "light" : "dark");
}

function loadLocalData() {
    try {
        const rawQ = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
        const rawD = localStorage.getItem(STORAGE_KEYS.DIAGRAMS);
        const rawP = localStorage.getItem(STORAGE_KEYS.PROGRESS);

        const parsedQ = rawQ ? JSON.parse(rawQ) : null;
        const parsedD = rawD ? JSON.parse(rawD) : null;

        if (Array.isArray(parsedQ) && parsedQ.length > 0) {
            questions = parsedQ;
        } else {
            questions = [...DEFAULT_QUESTIONS];
            saveQuestions();
        }

        if (Array.isArray(parsedD) && parsedD.length > 0) {
            diagrams = parsedD;
        } else {
            diagrams = createDemoDiagram();
            saveDiagrams();
        }

        progress = rawP ? JSON.parse(rawP) : {};
    } catch (e) {
        questions = [...DEFAULT_QUESTIONS];
        diagrams = createDemoDiagram();
        progress = {};
    }
}

function saveQuestions() {
    try { localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions)); }
    catch (e) { showToast("Przekroczono limit pamięci przeglądarki! Wyeksportuj baza.json.", "error"); }
}

function saveDiagrams() {
    try { localStorage.setItem(STORAGE_KEYS.DIAGRAMS, JSON.stringify(diagrams)); }
    catch (e) { showToast("Przekroczono limit pamięci dla obrazów! Wyeksportuj baza.json.", "error"); }
}

function saveProgress() {
    try { localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress)); } catch (e) {}
}

async function syncFromServerJson(manualTrigger = false) {
    try {
        const res = await fetch("./baza.json?t=" + Date.now(), { cache: "no-store" });
        if (!res.ok) {
            if (manualTrigger) showToast("Nie znaleziono pliku ./baza.json obok aplikacji.", "info");
            return;
        }
        const data = await res.json();
        const stats = mergeIncomingDatabase(data);
        if (stats.addedQuestions > 0 || stats.addedDiagrams > 0) {
            render();
            showToast(`Zaktualizowano bazę (+${stats.addedQuestions} pytań, +${stats.addedDiagrams} schematów)`, "success");
        } else if (manualTrigger) {
            showToast("Twoja baza jest już w pełni aktualna.", "info");
        }
    } catch (err) {
        if (manualTrigger) showToast("Tryb lokalny (brak połączenia z ./baza.json).", "info");
    }
}

function mergeIncomingDatabase(parsed, forcedSubject = "", forcedChapter = "") {
    let incomingQ = Array.isArray(parsed) ? parsed : (parsed?.questions || []);
    let incomingD = Array.isArray(parsed?.diagrams) ? parsed.diagrams : [];

    const existingQSet = new Set(questions.map(q => normalizeText(q.question)));
    const existingDSet = new Set(diagrams.map(d => normalizeText(`${d.subject}::${d.chapter}::${d.title}`)));

    let addedQuestions = 0, duplicateQuestions = 0, addedDiagrams = 0;

    incomingQ.forEach((item, idx) => {
        if (!item || typeof item.question !== "string" || !Array.isArray(item.options) || item.options.length < 2) return;
        const norm = normalizeText(item.question);
        if (existingQSet.has(norm)) { duplicateQuestions++; return; }

        let correctIdx = typeof item.correct === "number" ? item.correct : 0;
        if (typeof item.correct === "string") {
            const pos = LETTERS.indexOf(item.correct.trim().toUpperCase());
            correctIdx = pos !== -1 ? pos : (parseInt(item.correct, 10) || 0);
        }
        if (correctIdx < 0 || correctIdx >= item.options.length) correctIdx = 0;

        questions.push({
            id: item.id || ("q_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6) + "_" + idx),
            subject: forcedSubject || (item.subject && item.subject.trim()) || "Ogólny",
            chapter: forcedChapter || (item.chapter && item.chapter.trim()) || "Bez działu",
            question: item.question.trim(),
            imageData: item.imageData || null,
            options: item.options.map(o => String(o).trim()),
            correct: correctIdx,
            explanation: item.explanation ? String(item.explanation).trim() : ""
        });
        existingQSet.add(norm);
        addedQuestions++;
    });

    incomingD.forEach((diag, idx) => {
        if (!diag || !diag.imageData || !Array.isArray(diag.rects) || diag.rects.length === 0) return;
        const key = normalizeText(`${diag.subject}::${diag.chapter}::${diag.title}`);
        if (existingDSet.has(key)) return;

        diagrams.push({
            id: diag.id || ("io_" + Date.now() + "_" + idx),
            subject: forcedSubject || (diag.subject && diag.subject.trim()) || "Schematy IO",
            chapter: forcedChapter || (diag.chapter && diag.chapter.trim()) || "Bez działu",
            title: (diag.title && diag.title.trim()) || "Schemat",
            imageData: diag.imageData,
            rects: diag.rects
        });
        existingDSet.add(key);
        addedDiagrams++;
    });

    if (addedQuestions > 0) saveQuestions();
    if (addedDiagrams > 0) saveDiagrams();
    return { addedQuestions, duplicateQuestions, addedDiagrams };
}

// =========================================================================
// 4. KOMPRESJA OBRAZÓW
// =========================================================================
function compressImageFile(file, maxWidth = 1200, quality = 0.82) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                let w = img.width, h = img.height;
                if (w > maxWidth) {
                    h = Math.round((h * maxWidth) / w);
                    w = maxWidth;
                }
                const canvas = document.createElement("canvas");
                canvas.width = w;
                canvas.height = h;
                canvas.getContext("2d").drawImage(img, 0, 0, w, h);
                resolve(canvas.toDataURL("image/jpeg", quality));
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// =========================================================================
// 5. MODAL DODAWANIA MATERIAŁÓW (ZAKŁADKI)
// =========================================================================
function openCreatorHub(tab = "json") {
    const modal = document.getElementById("creator-hub-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    const sub = state.selectedSubject || "";
    const ch = state.selectedChapter || "";
    document.getElementById("override-subject").value = sub;
    document.getElementById("override-chapter").value = ch;
    document.getElementById("sq-subject").value = sub;
    document.getElementById("sq-chapter").value = ch;
    document.getElementById("io-subject").value = sub;
    document.getElementById("io-chapter").value = ch;

    switchCreatorTab(tab);
}

function closeCreatorHub() {
    const modal = document.getElementById("creator-hub-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

function switchCreatorTab(tab) {
    state.activeCreatorTab = tab;
    ["json", "single", "io"].forEach(t => {
        const btn = document.getElementById(`tab-btn-${t}`);
        const panel = document.getElementById(`tab-panel-${t}`);
        if (t === tab) {
            btn.className = "hud-tab hud-tab-active px-4 py-2.5 rounded-t-xl font-semibold transition";
            panel.classList.remove("hidden");
        } else {
            btn.className = "hud-tab px-4 py-2.5 rounded-t-xl font-semibold transition";
            panel.classList.add("hidden");
        }
    });
}

async function handleSingleQuestionImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    singleQuestionImageData = await compressImageFile(file);
    updateSingleQuestionImagePreview();
    event.target.value = "";
}

function updateSingleQuestionImagePreview() {
    const wrap = document.getElementById("sq-image-preview-wrap");
    const img = document.getElementById("sq-image-preview");
    const clearBtn = document.getElementById("sq-clear-img-btn");
    if (singleQuestionImageData) {
        img.src = singleQuestionImageData;
        wrap.classList.remove("hidden");
        wrap.classList.add("flex");
        clearBtn.classList.remove("hidden");
    } else {
        wrap.classList.add("hidden");
        wrap.classList.remove("flex");
        clearBtn.classList.add("hidden");
    }
}

function clearSingleQuestionImage() {
    singleQuestionImageData = null;
    updateSingleQuestionImagePreview();
}

function saveSingleQuestion() {
    const subject = document.getElementById("sq-subject").value.trim();
    const chapter = document.getElementById("sq-chapter").value.trim();
    const questionText = document.getElementById("sq-question").value.trim();
    const explanation = document.getElementById("sq-explanation").value.trim();

    const rawOpts = [0, 1, 2, 3, 4].map(i => document.getElementById(`sq-opt-${i}`).value.trim());
    const options = rawOpts.filter(o => o.length > 0);
    const selectedRadio = document.querySelector('input[name="sq-correct"]:checked');
    let correctIdx = selectedRadio ? parseInt(selectedRadio.value, 10) : 0;

    if (!subject || !chapter || !questionText) {
        showToast("Uzupełnij Przedmiot, Dział i Treść pytania!", "error");
        return;
    }
    if (options.length < 2) {
        showToast("Podaj przynajmniej 2 odpowiedzi!", "error");
        return;
    }
    if (correctIdx >= options.length) correctIdx = 0;

    questions.push({
        id: "q_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        subject,
        chapter,
        question: questionText,
        imageData: singleQuestionImageData,
        options,
        correct: correctIdx,
        explanation
    });

    saveQuestions();
    document.getElementById("sq-question").value = "";
    document.getElementById("sq-explanation").value = "";
    [0, 1, 2, 3, 4].forEach(i => document.getElementById(`sq-opt-${i}`).value = "");
    clearSingleQuestionImage();

    closeCreatorHub();
    render();
    showToast("Dodano pytanie do bazy!", "success");
}

// --- Szybkie podpinanie obrazka pod pytanie z Bazy Scroll ---
function openQuickImgModal(qId) {
    quickImgTargetQuestionId = qId;
    const q = questions.find(item => item.id === qId);
    quickImgTempData = q?.imageData || null;
    renderQuickImgPreview();
    const modal = document.getElementById("quick-img-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeQuickImgModal() {
    quickImgTargetQuestionId = null;
    quickImgTempData = null;
    const modal = document.getElementById("quick-img-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

function renderQuickImgPreview() {
    const img = document.getElementById("quick-img-preview");
    const placeholder = document.getElementById("quick-img-placeholder");
    const remBtn = document.getElementById("quick-img-remove-btn");
    if (quickImgTempData) {
        img.src = quickImgTempData;
        img.classList.remove("hidden");
        placeholder.classList.add("hidden");
        remBtn.classList.remove("hidden");
    } else {
        img.classList.add("hidden");
        placeholder.classList.remove("hidden");
        remBtn.classList.add("hidden");
    }
}

async function handleQuickImgFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    quickImgTempData = await compressImageFile(file);
    renderQuickImgPreview();
    event.target.value = "";
}

function saveQuickImgToQuestion() {
    const q = questions.find(item => item.id === quickImgTargetQuestionId);
    if (q) {
        q.imageData = quickImgTempData;
        saveQuestions();
        render();
        showToast("Zaktualizowano obrazek w pytaniu!", "success");
    }
    closeQuickImgModal();
}

function removeQuickImgFromQuestion() {
    quickImgTempData = null;
    saveQuickImgToQuestion();
}

function openQuestionLightbox(qId) {
    const q = questions.find(item => item.id === qId);
    if (!q || !q.imageData) return;
    document.getElementById("lightbox-img").src = q.imageData;
    const lb = document.getElementById("lightbox-modal");
    lb.classList.remove("hidden");
    lb.classList.add("flex");
}

function closeLightbox() {
    const lb = document.getElementById("lightbox-modal");
    lb.classList.add("hidden");
    lb.classList.remove("flex");
}

// =========================================================================
// 6. NAWIGACJA I WIDOKI
// =========================================================================
function navigateEncoded(view, encodedSub = null, encodedCh = null) {
    const sub = encodedSub !== null ? decodeURIComponent(encodedSub) : null;
    const ch = encodedCh !== null ? decodeURIComponent(encodedCh) : null;
    navigateTo(view, sub, ch);
}

function navigateTo(view, subject = null, chapter = null) {
    state.view = view;
    if (subject !== null) state.selectedSubject = subject;
    if (chapter !== null) state.selectedChapter = chapter;
    if (view === "subjects") { state.selectedSubject = null; state.selectedChapter = null; }
    else if (view === "chapters") { state.selectedChapter = null; }
    window.scrollTo({ top: 0, behavior: "smooth" });
    render();
}

function render() {
    const container = document.getElementById("app-container");
    updateDatalists();
    switch (state.view) {
        case "subjects": container.innerHTML = renderSubjectsView(); break;
        case "chapters": container.innerHTML = renderChaptersView(); break;
        case "chapter_hub": container.innerHTML = renderChapterHubView(); break;
        case "quiz": container.innerHTML = renderQuizView(); break;
        case "browse": container.innerHTML = renderBrowseView(); break;
        case "io_study": container.innerHTML = renderIoStudyView(); break;
    }
}

function renderSubjectsView() {
    const subjectsMap = {};
    questions.forEach(q => {
        if (!subjectsMap[q.subject]) subjectsMap[q.subject] = { name: q.subject, chapters: new Set(), qCount: 0, dCount: 0, mastered: 0, wrong: 0 };
        const s = subjectsMap[q.subject];
        s.chapters.add(q.chapter);
        s.qCount++;
        if (progress[q.id]?.status === "mastered") s.mastered++;
        if (progress[q.id]?.status === "wrong") s.wrong++;
    });
    diagrams.forEach(d => {
        if (!subjectsMap[d.subject]) subjectsMap[d.subject] = { name: d.subject, chapters: new Set(), qCount: 0, dCount: 0, mastered: 0, wrong: 0 };
        subjectsMap[d.subject].chapters.add(d.chapter);
        subjectsMap[d.subject].dCount++;
    });

    const list = Object.values(subjectsMap);
    const totalMastered = questions.filter(q => progress[q.id]?.status === "mastered").length;
    const totalWrong = questions.filter(q => progress[q.id]?.status === "wrong").length;

    return `
        <div class="space-y-6">
            <!-- Górny panel statystyk -->
            <div class="hud-panel hud-corners rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h2 class="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Przedmioty</h2>
                    <p class="text-sm text-slate-500 dark:text-sky-200/65 mt-0.5">Wybierz przedmiot, aby otworzyć działy, testy A–E oraz schematy Image Occlusion</p>
                </div>
                <div class="flex flex-wrap gap-2.5 text-xs sm:text-sm">
                    <div class="hud-subpanel px-3.5 py-2 rounded-xl">
                        <span class="text-slate-500 dark:text-slate-400">Pytania:</span>
                        <strong class="font-mono text-slate-900 dark:text-sky-400 ml-1">${questions.length}</strong>
                    </div>
                    <div class="px-3.5 py-2 rounded-xl bg-sky-500/15 border border-sky-500/30">
                        <span class="text-sky-700 dark:text-sky-300">Schematy IO:</span>
                        <strong class="font-mono text-sky-900 dark:text-sky-300 ml-1">${diagrams.length}</strong>
                    </div>
                    <div class="px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30">
                        <span class="text-emerald-700 dark:text-emerald-300">Opanowane:</span>
                        <strong class="font-mono text-emerald-700 dark:text-emerald-400 ml-1">${totalMastered}</strong>
                    </div>
                    <div class="px-3.5 py-2 rounded-xl bg-rose-500/15 border border-rose-500/30">
                        <span class="text-rose-700 dark:text-rose-300">Błędne:</span>
                        <strong class="font-mono text-rose-700 dark:text-rose-400 ml-1">${totalWrong}</strong>
                    </div>
                </div>
            </div>

            ${list.length === 0 ? `
                <div class="hud-panel rounded-2xl p-10 text-center max-w-lg mx-auto space-y-3">
                    <p class="font-display text-lg font-bold">Brak materiałów w bazie</p>
                    <p class="text-sm text-slate-500 dark:text-slate-400">Dodaj pytania z Gemini lub przywróć zestaw startowy.</p>
                    <button onclick="confirmRestoreDefault()" class="hud-btn-cyan px-4 py-2 rounded-xl text-xs font-bold">Załaduj zestaw startowy</button>
                </div>
            ` : `
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    ${list.map(sub => {
                        const pct = sub.qCount > 0 ? Math.round((sub.mastered / sub.qCount) * 100) : 0;
                        return `
                            <div onclick="navigateEncoded('chapters', '${encodeURIComponent(sub.name)}')" class="hud-panel hud-hover hud-corners group rounded-2xl p-6 cursor-pointer flex flex-col justify-between">
                                <div>
                                    <div class="flex items-center justify-between text-xs">
                                        <span class="hud-badge-cyan px-2.5 py-1 rounded-lg font-semibold">
                                            ${sub.chapters.size} ${pluralize(sub.chapters.size, 'dział', 'działy', 'działów')}
                                        </span>
                                        <span class="text-slate-400 group-hover:text-amber-400 font-semibold transition">Otwórz →</span>
                                    </div>
                                    <h3 class="font-display text-lg font-bold text-slate-900 dark:text-white mt-3.5 group-hover:text-sky-400 transition">
                                        ${escapeHtml(sub.name)}
                                    </h3>
                                </div>

                                <div class="mt-6 space-y-3">
                                    <div class="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                                        <span>Opanowanie pytań: <strong class="font-mono text-slate-900 dark:text-white">${pct}%</strong></span>
                                        <span class="font-mono">${sub.mastered} / ${sub.qCount}</span>
                                    </div>
                                    <div class="hud-progress-track w-full h-2 rounded-full overflow-hidden">
                                        <div class="hud-progress-fill h-full rounded-full transition-all duration-300" style="width: ${pct}%"></div>
                                    </div>
                                    <div class="flex justify-between pt-2.5 border-t border-slate-200/70 dark:border-sky-500/20 text-xs text-slate-500 dark:text-slate-400">
                                        <span>Pytania: <strong class="font-mono text-slate-800 dark:text-slate-200">${sub.qCount}</strong>${sub.dCount > 0 ? ` • Schematy: <strong class="font-mono text-sky-400">${sub.dCount}</strong>` : ""}</span>
                                        ${sub.wrong > 0 ? `<span class="text-rose-400 font-semibold">${sub.wrong} błędnych</span>` : ""}
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join("")}
                </div>
            `}
        </div>
    `;
}

function renderChaptersView() {
    const sub = state.selectedSubject;
    const chaptersMap = {};
    questions.filter(q => q.subject === sub).forEach(q => {
        if (!chaptersMap[q.chapter]) chaptersMap[q.chapter] = { name: q.chapter, qCount: 0, dCount: 0, mastered: 0, wrong: 0, flagged: 0 };
        const c = chaptersMap[q.chapter];
        c.qCount++;
        const p = progress[q.id];
        if (p?.status === "mastered") c.mastered++;
        if (p?.status === "wrong") c.wrong++;
        if (p?.flagged) c.flagged++;
    });
    diagrams.filter(d => d.subject === sub).forEach(d => {
        if (!chaptersMap[d.chapter]) chaptersMap[d.chapter] = { name: d.chapter, qCount: 0, dCount: 0, mastered: 0, wrong: 0, flagged: 0 };
        chaptersMap[d.chapter].dCount++;
    });

    return `
        <div class="space-y-6">
            <div class="flex items-center gap-2 text-sm">
                <button onclick="navigateTo('subjects')" class="text-slate-500 dark:text-slate-400 hover:text-sky-400 font-medium transition">Przedmioty</button>
                <span class="text-slate-500">/</span>
                <span class="font-bold text-slate-900 dark:text-sky-300">${escapeHtml(sub)}</span>
            </div>

            <div class="hud-panel hud-corners rounded-2xl p-5 sm:p-6">
                <h2 class="font-display text-2xl font-bold text-slate-900 dark:text-white">${escapeHtml(sub)}</h2>
                <p class="text-sm text-slate-500 dark:text-sky-200/65 mt-0.5">Wybierz dział, aby uruchomić test A–E, powtórkę błędnych lub schematy Image Occlusion</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${Object.values(chaptersMap).map(ch => {
                    const pct = ch.qCount > 0 ? Math.round((ch.mastered / ch.qCount) * 100) : 0;
                    return `
                        <div onclick="navigateEncoded('chapter_hub', '${encodeURIComponent(sub)}', '${encodeURIComponent(ch.name)}')" class="hud-panel hud-hover hud-corners group rounded-2xl p-5 sm:p-6 cursor-pointer flex flex-col justify-between gap-4">
                            <div>
                                <div class="flex items-start justify-between gap-3">
                                    <h3 class="font-display text-lg font-bold group-hover:text-sky-400 transition">${escapeHtml(ch.name)}</h3>
                                    <span class="text-xs font-semibold text-slate-400 group-hover:text-amber-400 shrink-0 transition">Otwórz →</span>
                                </div>
                                <div class="flex flex-wrap gap-2 mt-3 text-xs">
                                    <span class="hud-subpanel px-2.5 py-1 rounded-lg font-medium">${ch.qCount} ${pluralize(ch.qCount, 'pytanie', 'pytania', 'pytań')}</span>
                                    ${ch.dCount > 0 ? `<span class="hud-badge-cyan px-2.5 py-1 rounded-lg font-medium">${ch.dCount} ${pluralize(ch.dCount, 'schemat IO', 'schematy IO', 'schematów IO')}</span>` : ""}
                                    ${ch.wrong > 0 ? `<span class="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30 font-medium">${ch.wrong} błędnych</span>` : ""}
                                    ${ch.flagged > 0 ? `<span class="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30 font-medium">★ ${ch.flagged}</span>` : ""}
                                </div>
                            </div>
                            <div class="space-y-1.5">
                                <div class="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                                    <span>Postęp: <strong class="font-mono text-slate-800 dark:text-slate-200">${pct}%</strong></span>
                                    <span class="font-mono">${ch.mastered}/${ch.qCount}</span>
                                </div>
                                <div class="hud-progress-track w-full h-2 rounded-full overflow-hidden">
                                    <div class="hud-progress-fill h-full rounded-full" style="width: ${pct}%"></div>
                                </div>
                            </div>
                        </div>
                    `;
                }).join("")}
            </div>
        </div>
    `;
}

function renderChapterHubView() {
    const sub = state.selectedSubject;
    const ch = state.selectedChapter;
    const chQ = questions.filter(q => q.subject === sub && q.chapter === ch);
    const chD = diagrams.filter(d => d.subject === sub && d.chapter === ch);

    const masteredQ = chQ.filter(q => progress[q.id]?.status === "mastered").length;
    const wrongQ = chQ.filter(q => progress[q.id]?.status === "wrong").length;
    const flaggedQ = chQ.filter(q => !!progress[q.id]?.flagged).length;
    const ioCardsCount = chD.reduce((acc, d) => acc + d.rects.length, 0);

    return `
        <div class="space-y-6">
            <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
                <div class="flex flex-wrap items-center gap-2">
                    <button onclick="navigateTo('subjects')" class="text-slate-500 dark:text-slate-400 hover:text-sky-400 font-medium transition">Przedmioty</button>
                    <span class="text-slate-500">/</span>
                    <button onclick="navigateEncoded('chapters', '${encodeURIComponent(sub)}')" class="text-slate-500 dark:text-slate-400 hover:text-sky-400 font-medium transition">${escapeHtml(sub)}</button>
                    <span class="text-slate-500">/</span>
                    <span class="font-bold text-slate-900 dark:text-sky-300">${escapeHtml(ch)}</span>
                </div>
                <label class="hud-subpanel inline-flex items-center gap-2 cursor-pointer px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium select-none">
                    <input type="checkbox" ${state.shuffleQuiz ? "checked" : ""} onchange="state.shuffleQuiz = this.checked" class="w-4 h-4 rounded accent-sky-500">
                    <span>Tasuj pytania</span>
                </label>
            </div>

            <div class="hud-panel hud-corners rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <span class="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">${escapeHtml(sub)}</span>
                    <h2 class="font-display text-2xl font-bold mt-0.5">${escapeHtml(ch)}</h2>
                    <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Pytania: <strong class="font-mono text-slate-800 dark:text-slate-200">${chQ.length}</strong> •
                        Opanowane: <strong class="font-mono text-emerald-400">${masteredQ}</strong> •
                        Schematy IO: <strong class="font-mono text-sky-400">${chD.length}</strong> (${ioCardsCount} zasłon)
                    </p>
                </div>
                <div class="flex flex-wrap gap-2 text-xs font-semibold">
                    <button onclick="openCreatorHub('single')" class="hud-btn-ghost px-3.5 py-2 rounded-xl transition">+ Pytanie z obrazkiem</button>
                    <button onclick="openCreatorHub('io')" class="hud-btn-cyan px-3.5 py-2 rounded-xl transition">+ Schemat IO</button>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <!-- 1. Test A-E -->
                <button onclick="startQuiz('all')" ${chQ.length === 0 ? "disabled" : ""} class="hud-btn-amber hud-hover text-left p-6 rounded-2xl flex flex-col justify-between gap-4 ${chQ.length === 0 ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}">
                    <div class="flex justify-between w-full items-center">
                        <span class="w-9 h-9 rounded-xl bg-slate-950/15 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </span>
                        <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-950/15">${chQ.length} pytań</span>
                    </div>
                    <div>
                        <h3 class="font-display text-lg font-bold">Test A–E (Wszystkie pytania)</h3>
                        <p class="text-xs font-medium text-slate-950/85 mt-1">Rozwiązuj pełną pulę z natychmiastowymi wyjaśnieniami i podglądem zdjęć.</p>
                    </div>
                </button>

                <!-- 2. Powtórka błędnych -->
                <button onclick="startQuiz('wrong')" ${wrongQ === 0 ? "disabled" : ""} class="hud-panel hud-hover text-left p-6 rounded-2xl ${wrongQ > 0 ? "!border-rose-500/60 cursor-pointer" : "opacity-50 cursor-not-allowed"} flex flex-col justify-between gap-4">
                    <div class="flex justify-between w-full items-center">
                        <span class="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        </span>
                        <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg ${wrongQ > 0 ? "bg-rose-500 text-white" : "bg-slate-800 text-slate-400"}">Błędy: ${wrongQ}</span>
                    </div>
                    <div>
                        <h3 class="font-display text-lg font-bold">Powtórka błędnych</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Poprawna odpowiedź usuwa pytanie z puli błędów.</p>
                    </div>
                </button>

                <!-- 3. Oflagowane -->
                <button onclick="startQuiz('flagged')" ${flaggedQ === 0 ? "disabled" : ""} class="hud-panel hud-hover text-left p-6 rounded-2xl ${flaggedQ > 0 ? "!border-amber-500/60 cursor-pointer" : "opacity-50 cursor-not-allowed"} flex flex-col justify-between gap-4">
                    <div class="flex justify-between w-full items-center">
                        <span class="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center text-lg">★</span>
                        <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg ${flaggedQ > 0 ? "bg-amber-500/20 text-amber-300" : "bg-slate-800 text-slate-400"}">${flaggedQ} oznaczonych</span>
                    </div>
                    <div>
                        <h3 class="font-display text-lg font-bold">Oflagowane ★</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Pytania oznaczone gwiazdką podczas nauki.</p>
                    </div>
                </button>

                <!-- 4. Image Occlusion -->
                <button onclick="startIoSession()" ${chD.length === 0 ? "disabled" : ""} class="hud-panel hud-hover text-left p-6 rounded-2xl ${chD.length > 0 ? "!border-sky-400/60 cursor-pointer" : "opacity-50 cursor-not-allowed"} flex flex-col justify-between gap-4">
                    <div class="flex justify-between w-full items-center">
                        <span class="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </span>
                        <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg ${chD.length > 0 ? "bg-sky-400 text-slate-950" : "bg-slate-800 text-slate-400"}">${chD.length} ${pluralize(chD.length, 'schemat', 'schematy', 'schematów')} (${ioCardsCount})</span>
                    </div>
                    <div>
                        <h3 class="font-display text-lg font-bold">Image Occlusion (Schematy)</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Zasłanianie struktur na rycinach (Hide All, Guess One).</p>
                    </div>
                </button>

                <!-- 5. Przegląd bazy -->
                <button onclick="startBrowse()" ${chQ.length === 0 ? "disabled" : ""} class="hud-panel hud-hover text-left p-6 rounded-2xl flex flex-col justify-between gap-4 md:col-span-2 ${chQ.length === 0 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}">
                    <div class="flex justify-between w-full items-center">
                        <span class="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                            </svg>
                        </span>
                        <span class="hud-badge-cyan text-xs font-semibold px-2.5 py-1 rounded-lg">Active Recall + Edycja zdjęć</span>
                    </div>
                    <div>
                        <h3 class="font-display text-lg font-bold">Przegląd bazy (Scroll)</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Wszystkie pytania jedno pod drugim z możliwością ukrywania odpowiedzi oraz szybkiego dopinania obrazków (Ctrl+V).</p>
                    </div>
                </button>
            </div>
        </div>
    `;
}

// =========================================================================
// 7. QUIZ A-E
// =========================================================================
function startQuiz(mode) {
    const chQ = questions.filter(q => q.subject === state.selectedSubject && q.chapter === state.selectedChapter);
    let pool = mode === "wrong" ? chQ.filter(q => progress[q.id]?.status === "wrong")
             : mode === "flagged" ? chQ.filter(q => !!progress[q.id]?.flagged)
             : [...chQ];

    if (pool.length === 0) return;
    if (state.shuffleQuiz) pool = shuffleArray(pool);

    state.view = "quiz";
    state.quizPool = pool;
    state.quizModeTitle = mode === "wrong" ? "Powtórka błędnych" : mode === "flagged" ? "Oflagowane ★" : "Test A–E";
    state.currentIndex = 0;
    state.selectedOption = null;
    state.sessionCorrect = 0;
    state.sessionWrongIds = [];
    state.quizFinished = false;
    render();
}

function renderQuizView() {
    if (state.quizFinished) {
        const total = state.quizPool.length;
        const pct = total > 0 ? Math.round((state.sessionCorrect / total) * 100) : 0;
        return `
            <div class="hud-panel hud-corners max-w-lg mx-auto rounded-2xl p-8 text-center space-y-6 mt-4">
                <div class="font-display text-5xl font-bold ${pct >= 70 ? "text-emerald-400" : "text-amber-400"}">${pct}%</div>
                <div>
                    <h2 class="font-display text-2xl font-bold">Sesja zakończona</h2>
                    <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Poprawne odpowiedzi: <strong class="font-mono text-slate-900 dark:text-white">${state.sessionCorrect} / ${total}</strong></p>
                </div>
                <div class="flex flex-col sm:flex-row justify-center gap-3 text-sm">
                    ${state.sessionWrongIds.length > 0 ? `
                        <button onclick="retrySessionMistakes()" class="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold">Powtórz błędne (${state.sessionWrongIds.length})</button>
                    ` : ""}
                    <button onclick="navigateEncoded('chapter_hub', '${encodeURIComponent(state.selectedSubject)}', '${encodeURIComponent(state.selectedChapter)}')" class="hud-btn-ghost px-5 py-3 rounded-xl font-semibold">Wróć do działu</button>
                </div>
            </div>
        `;
    }

    const q = state.quizPool[state.currentIndex];
    const total = state.quizPool.length;
    const answered = state.selectedOption !== null;
    const isFlagged = !!progress[q.id]?.flagged;

    return `
        <div class="max-w-3xl mx-auto space-y-4">
            <div class="flex items-center justify-between text-sm">
                <button onclick="navigateEncoded('chapter_hub', '${encodeURIComponent(state.selectedSubject)}', '${encodeURIComponent(state.selectedChapter)}')" class="text-slate-500 dark:text-slate-400 hover:text-sky-400 font-medium">← Wróć do działu</button>
                <div class="flex gap-2 font-mono text-xs font-bold">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">✓ ${state.sessionCorrect}</span>
                    <span class="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-400 border border-rose-500/30">✕ ${state.sessionWrongIds.length}</span>
                </div>
            </div>

            <div class="hud-panel p-4 rounded-2xl space-y-2">
                <div class="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span class="text-sky-600 dark:text-sky-400">${state.quizModeTitle}</span>
                    <span class="font-mono text-slate-900 dark:text-white">Pytanie ${state.currentIndex + 1} / ${total}</span>
                </div>
                <div class="hud-progress-track w-full h-2 rounded-full overflow-hidden">
                    <div class="hud-progress-fill h-full transition-all duration-300" style="width: ${Math.round(((state.currentIndex + 1) / total) * 100)}%"></div>
                </div>
            </div>

            <div class="hud-panel hud-corners rounded-2xl p-6 sm:p-8 space-y-6">
                <div class="flex items-start justify-between gap-4">
                    <div class="text-base sm:text-lg font-medium leading-relaxed">${escapeHtml(q.question)}</div>
                    <button onclick="toggleFlagQuestion('${q.id}')" class="shrink-0 px-3 py-1.5 rounded-xl border text-xs font-bold transition ${isFlagged ? "bg-amber-500/20 border-amber-500 text-amber-400" : "border-slate-300 dark:border-sky-500/25 text-slate-400 hover:border-amber-500/50"}">
                        ${isFlagged ? "★ Oflagowane" : "☆ Oflaguj"}
                    </button>
                </div>

                ${q.imageData ? `
                    <div class="flex flex-col items-center bg-slate-950/90 p-3 rounded-xl border border-sky-500/30">
                        <img src="${q.imageData}" onclick="openQuestionLightbox('${q.id}')" title="Kliknij, aby powiększyć" class="max-h-72 rounded-lg cursor-zoom-in object-contain">
                        <span class="text-[11px] text-sky-300/70 mt-1.5">Kliknij obraz, aby powiększyć</span>
                    </div>
                ` : ""}

                <div class="space-y-2.5">
                    ${q.options.map((opt, idx) => {
                        let style = "hud-option-default";
                        let badge = "bg-slate-100 dark:bg-sky-500/15 text-slate-600 dark:text-sky-300 border border-slate-200 dark:border-sky-500/30";
                        if (answered) {
                            if (idx === q.correct) {
                                style = "hud-option-correct text-emerald-950 dark:text-emerald-100";
                                badge = "bg-emerald-500 text-slate-950";
                            } else if (idx === state.selectedOption) {
                                style = "hud-option-wrong text-rose-950 dark:text-rose-100";
                                badge = "bg-rose-500 text-white";
                            } else {
                                style = "hud-option-default opacity-45";
                            }
                        }
                        return `
                            <button onclick="selectAnswer(${idx})" ${answered ? "disabled" : ""} class="hud-option w-full text-left p-4 rounded-xl border flex items-start gap-3.5 ${style}">
                                <span class="w-7 h-7 rounded-lg font-mono flex items-center justify-center text-xs font-bold shrink-0 ${badge}">${LETTERS[idx] || idx + 1}</span>
                                <span class="text-sm sm:text-base flex-1 pt-0.5">${escapeHtml(opt)}</span>
                            </button>
                        `;
                    }).join("")}
                </div>

                ${answered ? `
                    <div class="hud-subpanel p-4 rounded-xl space-y-1.5">
                        <div class="text-xs font-bold ${state.selectedOption === q.correct ? "text-emerald-400" : "text-rose-400"}">
                            ${state.selectedOption === q.correct ? "✓ Poprawna odpowiedź" : "✕ Błędna odpowiedź — prawidłowa to " + LETTERS[q.correct]}
                        </div>
                        <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtml(q.explanation || "Brak dodatkowego wyjaśnienia.")}</p>
                    </div>
                    <div class="flex justify-end">
                        <button onclick="nextQuestion()" class="hud-btn-amber px-6 py-3 rounded-xl text-sm font-bold transition">
                            ${state.currentIndex + 1 < total ? "Następne pytanie →" : "Zakończ i zobacz wynik"}
                        </button>
                    </div>
                ` : ""}
            </div>
        </div>
    `;
}

// =========================================================================
// 8. PRZEGLĄD BAZY (SCROLL) + DODAWANIE OBRAZKÓW DO PYTAŃ
// =========================================================================
function startBrowse() {
    state.view = "browse";
    state.browseSearch = "";
    state.browseFilter = "all";
    state.browseRevealAll = true;
    state.revealedMap = {};
    render();
}

function updateBrowseSearch(val) {
    state.browseSearch = val;
    const listContainer = document.getElementById("browse-questions-list");
    if (listContainer) {
        listContainer.innerHTML = buildBrowseCardsHtml();
    } else {
        render();
    }
}

function setBrowseFilter(filter) {
    state.browseFilter = filter;
    render();
}

function toggleSingleBrowseReveal(qId) {
    state.revealedMap[qId] = !state.revealedMap[qId];
    const listContainer = document.getElementById("browse-questions-list");
    if (listContainer) listContainer.innerHTML = buildBrowseCardsHtml();
    else render();
}

function buildBrowseCardsHtml() {
    const sub = state.selectedSubject;
    const ch = state.selectedChapter;
    const allCh = questions.filter(q => q.subject === sub && q.chapter === ch);
    const qStr = state.browseSearch.trim().toLowerCase();

    const filtered = allCh.filter(q => {
        const p = progress[q.id];
        if (state.browseFilter === "wrong" && p?.status !== "wrong") return false;
        if (state.browseFilter === "flagged" && !p?.flagged) return false;
        if (!qStr) return true;
        return q.question.toLowerCase().includes(qStr) ||
               q.options.some(o => o.toLowerCase().includes(qStr)) ||
               (q.explanation || "").toLowerCase().includes(qStr);
    });

    if (filtered.length === 0) {
        return `<div class="hud-panel rounded-2xl p-8 text-center text-sm text-slate-500">Brak pytań spełniających wybrane kryteria.</div>`;
    }

    return filtered.map((q, idx) => {
        const isRevealed = state.browseRevealAll || !!state.revealedMap[q.id];
        const p = progress[q.id] || {};
        return `
            <div class="hud-panel rounded-2xl p-5 sm:p-6 space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div class="flex items-center gap-2">
                        <span class="font-mono text-sky-400 font-bold">#${idx + 1}</span>
                        ${p.status === "wrong" ? `<span class="px-2 py-0.5 rounded bg-rose-500/15 text-rose-400 font-semibold">Błędne</span>` : ""}
                        ${p.status === "mastered" ? `<span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-semibold">Opanowane</span>` : ""}
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="openQuickImgModal('${q.id}')" class="hud-btn-cyan px-3 py-1.5 rounded-lg font-semibold transition">
                            ${q.imageData ? "Zmień obrazek" : "+ Obrazek (Ctrl+V)"}
                        </button>
                        <button onclick="deleteQuestion('${q.id}')" title="Usuń pytanie" class="px-2.5 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400">✕</button>
                        ${!state.browseRevealAll ? `
                            <button onclick="toggleSingleBrowseReveal('${q.id}')" class="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-400 font-bold">
                                ${isRevealed ? "Ukryj" : "Odsłoń"}
                            </button>
                        ` : ""}
                    </div>
                </div>

                <p class="text-base font-medium leading-relaxed">${escapeHtml(q.question)}</p>

                ${q.imageData ? `
                    <div class="flex justify-center bg-slate-950 p-3 rounded-xl border border-sky-500/25">
                        <img src="${q.imageData}" onclick="openQuestionLightbox('${q.id}')" class="max-h-56 rounded-lg cursor-zoom-in object-contain">
                    </div>
                ` : ""}

                <div class="space-y-2">
                    ${q.options.map((opt, optIdx) => {
                        const ok = isRevealed && optIdx === q.correct;
                        return `
                            <div class="px-3.5 py-2.5 rounded-xl border text-sm flex items-start gap-3 ${ok ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-950 dark:text-emerald-100 font-medium" : "border-slate-200 dark:border-sky-500/15 text-slate-600 dark:text-slate-400"}">
                                <span class="font-mono text-xs font-bold pt-0.5 ${ok ? "text-emerald-400" : "text-sky-500"}">${LETTERS[optIdx] || optIdx + 1}.</span>
                                <span class="flex-1">${escapeHtml(opt)}</span>
                            </div>
                        `;
                    }).join("")}
                </div>

                ${isRevealed && q.explanation ? `
                    <div class="p-4 rounded-xl bg-sky-500/10 border border-sky-500/25 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <strong class="text-sky-600 dark:text-sky-400">Wyjaśnienie: </strong>${escapeHtml(q.explanation)}
                    </div>
                ` : ""}
            </div>
        `;
    }).join("");
}

function renderBrowseView() {
    const sub = state.selectedSubject;
    const ch = state.selectedChapter;

    return `
        <div class="max-w-4xl mx-auto space-y-5">
            <div class="flex items-center justify-between text-sm">
                <button onclick="navigateEncoded('chapter_hub', '${encodeURIComponent(sub)}', '${encodeURIComponent(ch)}')" class="text-slate-500 dark:text-slate-400 hover:text-sky-400 font-medium">← Wróć do działu</button>
                <button onclick="startQuiz('all')" class="hud-btn-amber px-4 py-2 rounded-xl text-xs sm:text-sm font-bold">Uruchom Test A–E →</button>
            </div>

            <div class="hud-panel p-5 rounded-2xl space-y-4">
                <div class="flex flex-col lg:flex-row gap-3">
                    <input type="text" value="${escapeHtml(state.browseSearch)}" oninput="updateBrowseSearch(this.value)" placeholder="Szukaj po słowach kluczowych..." class="hud-input flex-1 px-4 py-2.5 rounded-xl text-sm">
                    <div class="flex flex-wrap gap-2 text-xs">
                        <button onclick="setBrowseFilter('all')" class="px-3 py-2 rounded-xl font-semibold border transition ${state.browseFilter === 'all' ? 'bg-sky-500 text-slate-950 border-sky-400' : 'hud-btn-ghost'}">Wszystkie</button>
                        <button onclick="setBrowseFilter('wrong')" class="px-3 py-2 rounded-xl font-semibold border transition ${state.browseFilter === 'wrong' ? 'bg-rose-600 text-white border-rose-500' : 'hud-btn-ghost'}">Błędne</button>
                        <button onclick="setBrowseFilter('flagged')" class="px-3 py-2 rounded-xl font-semibold border transition ${state.browseFilter === 'flagged' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'hud-btn-ghost'}">★ Oflagowane</button>
                        <button onclick="state.browseRevealAll = !state.browseRevealAll; state.revealedMap = {}; render();" class="px-4 py-2 rounded-xl font-bold transition ${state.browseRevealAll ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/35" : "hud-btn-cyan"}">
                            ${state.browseRevealAll ? "Odpowiedzi: widoczne" : "Ukryj odpowiedzi (Active Recall)"}
                        </button>
                    </div>
                </div>
            </div>

            <div id="browse-questions-list" class="space-y-4">
                ${buildBrowseCardsHtml()}
            </div>
        </div>
    `;
}

function deleteQuestion(qId) {
    openConfirmModal("Usunąć to pytanie?", "Operacja usunie pytanie z lokalnej bazy.", () => {
        questions = questions.filter(q => q.id !== qId);
        saveQuestions();
        render();
        showToast("Usunięto pytanie.", "info");
    });
}

// =========================================================================
// 9. IMAGE OCCLUSION (NAUKA & RYSOWANIE)
// =========================================================================
function startIoSession() {
    const chD = diagrams.filter(d => d.subject === state.selectedSubject && d.chapter === state.selectedChapter);
    if (chD.length === 0) return;

    let cards = [];
    chD.forEach(diag => {
        diag.rects.forEach((_, rectIdx) => {
            cards.push({ diagramId: diag.id, title: diag.title, imageData: diag.imageData, rects: diag.rects, targetRectIdx: rectIdx });
        });
    });
    if (state.shuffleQuiz) cards = shuffleArray(cards);

    state.view = "io_study";
    state.ioCards = cards;
    state.ioIndex = 0;
    state.ioRevealed = false;
    state.ioKnownCount = 0;
    state.ioRepeatCards = [];
    state.ioFinished = false;
    render();
}

function renderIoStudyView() {
    if (state.ioFinished) {
        return `
            <div class="hud-panel hud-corners max-w-lg mx-auto rounded-2xl p-8 text-center space-y-6 mt-4">
                <div class="font-display text-3xl font-bold text-sky-400">Schematy przerobione!</div>
                <p class="text-sm text-slate-500 dark:text-slate-400">Opanowane za pierwszym razem: <strong class="font-mono text-white">${state.ioKnownCount} / ${state.ioCards.length}</strong></p>
                <div class="flex flex-col sm:flex-row justify-center gap-3 text-sm">
                    ${state.ioRepeatCards.length > 0 ? `
                        <button onclick="state.ioCards = shuffleArray(state.ioRepeatCards); state.ioIndex = 0; state.ioRevealed = false; state.ioKnownCount = 0; state.ioRepeatCards = []; state.ioFinished = false; render();" class="hud-btn-amber px-5 py-3 rounded-xl font-bold">Powtórz niepewne (${state.ioRepeatCards.length})</button>
                    ` : ""}
                    <button onclick="navigateEncoded('chapter_hub', '${encodeURIComponent(state.selectedSubject)}', '${encodeURIComponent(state.selectedChapter)}')" class="hud-btn-ghost px-5 py-3 rounded-xl font-semibold">Wróć do działu</button>
                </div>
            </div>
        `;
    }

    const card = state.ioCards[state.ioIndex];
    return `
        <div class="max-w-4xl mx-auto space-y-4">
            <div class="flex items-center justify-between text-sm">
                <button onclick="navigateEncoded('chapter_hub', '${encodeURIComponent(state.selectedSubject)}', '${encodeURIComponent(state.selectedChapter)}')" class="text-slate-500 dark:text-slate-400 hover:text-sky-400 font-medium">← Wróć do działu</button>
                <span class="font-mono text-xs text-sky-400 font-bold">${escapeHtml(card.title)} (${state.ioIndex + 1}/${state.ioCards.length})</span>
            </div>

            <div class="hud-panel hud-corners rounded-2xl p-4 sm:p-6 flex flex-col items-center space-y-5">
                <div id="io-study-stage" onclick="if(!state.ioRevealed){state.ioRevealed=true;render();}" class="relative inline-block max-w-full cursor-pointer rounded-xl overflow-hidden border border-sky-400/40">
                    <img src="${card.imageData}" class="block max-h-[60vh] w-auto max-w-full pointer-events-none">
                    <div class="absolute inset-0">
                        ${card.rects.map((r, rIdx) => {
                            const isTarget = rIdx === card.targetRectIdx;
                            if (isTarget && state.ioRevealed) {
                                return `<div style="left:${r.x*100}%; top:${r.y*100}%; width:${r.w*100}%; height:${r.h*100}%;" class="absolute border-2 border-emerald-400 bg-emerald-400/15"></div>`;
                            }
                            if (isTarget && !state.ioRevealed) {
                                return `<div style="left:${r.x*100}%; top:${r.y*100}%; width:${r.w*100}%; height:${r.h*100}%;" class="absolute bg-amber-500 border-2 border-white flex items-center justify-center text-slate-950 font-mono font-bold text-xs animate-pulse">?</div>`;
                            }
                            return `<div style="left:${r.x*100}%; top:${r.y*100}%; width:${r.w*100}%; height:${r.h*100}%;" class="absolute bg-slate-900/95 border border-slate-700"></div>`;
                        }).join("")}
                    </div>
                </div>

                <div class="w-full max-w-md text-sm">
                    ${!state.ioRevealed ? `
                        <button onclick="state.ioRevealed=true;render();" class="hud-btn-amber w-full py-3.5 rounded-xl font-bold transition">Odsłoń strukturę (Spacja)</button>
                    ` : `
                        <div class="grid grid-cols-2 gap-3">
                            <button onclick="gradeIoCard(false)" class="py-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-400 font-bold">✕ Powtórz jeszcze raz</button>
                            <button onclick="gradeIoCard(true)" class="py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold">✓ Umiem (Enter)</button>
                        </div>
                    `}
                </div>
            </div>
        </div>
    `;
}

function gradeIoCard(known) {
    if (known) state.ioKnownCount++;
    else state.ioRepeatCards.push(state.ioCards[state.ioIndex]);
    if (state.ioIndex + 1 < state.ioCards.length) {
        state.ioIndex++;
        state.ioRevealed = false;
    } else {
        state.ioFinished = true;
    }
    render();
}

async function handleIoImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    loadCompressedIoImage(await compressImageFile(file));
    event.target.value = "";
}

function loadCompressedIoImage(dataUrl) {
    ioEditor.imageData = dataUrl;
    ioEditor.rects = [];
    document.getElementById("io-preview-img").src = dataUrl;
    document.getElementById("io-empty-dropzone").classList.add("hidden");
    document.getElementById("io-editor-stage").classList.remove("hidden");
    renderIoEditorRects();
}

function setupIoDrawingEvents() {
    const stage = document.getElementById("io-editor-stage");
    const overlay = document.getElementById("io-rects-overlay");

    const getPos = (cx, cy) => {
        const r = stage.getBoundingClientRect();
        return {
            x: Math.max(0, Math.min(1, (cx - r.left) / r.width)),
            y: Math.max(0, Math.min(1, (cy - r.top) / r.height))
        };
    };

    const start = (cx, cy) => {
        if (!ioEditor.imageData) return;
        const p = getPos(cx, cy);
        ioEditor.isDrawing = true;
        ioEditor.startX = p.x;
        ioEditor.startY = p.y;
        const el = document.createElement("div");
        el.className = "absolute bg-sky-400/50 border-2 border-sky-300 pointer-events-none";
        el.style.left = (p.x * 100) + "%";
        el.style.top = (p.y * 100) + "%";
        overlay.appendChild(el);
        ioEditor.currentRectEl = el;
    };

    const move = (cx, cy) => {
        if (!ioEditor.isDrawing || !ioEditor.currentRectEl) return;
        const p = getPos(cx, cy);
        ioEditor.currentRectEl.style.left = (Math.min(ioEditor.startX, p.x) * 100) + "%";
        ioEditor.currentRectEl.style.top = (Math.min(ioEditor.startY, p.y) * 100) + "%";
        ioEditor.currentRectEl.style.width = (Math.abs(p.x - ioEditor.startX) * 100) + "%";
        ioEditor.currentRectEl.style.height = (Math.abs(p.y - ioEditor.startY) * 100) + "%";
    };

    const end = (cx, cy) => {
        if (!ioEditor.isDrawing) return;
        ioEditor.isDrawing = false;
        if (ioEditor.currentRectEl) { ioEditor.currentRectEl.remove(); ioEditor.currentRectEl = null; }
        const p = getPos(cx, cy);
        const w = Math.abs(p.x - ioEditor.startX);
        const h = Math.abs(p.y - ioEditor.startY);
        if (w > 0.015 && h > 0.015) {
            ioEditor.rects.push({
                x: Number(Math.min(ioEditor.startX, p.x).toFixed(4)),
                y: Number(Math.min(ioEditor.startY, p.y).toFixed(4)),
                w: Number(w.toFixed(4)),
                h: Number(h.toFixed(4))
            });
            renderIoEditorRects();
        }
    };

    stage.addEventListener("mousedown", e => start(e.clientX, e.clientY));
    window.addEventListener("mousemove", e => move(e.clientX, e.clientY));
    window.addEventListener("mouseup", e => end(e.clientX, e.clientY));

    stage.addEventListener("touchstart", e => {
        if (e.touches.length === 1) { e.preventDefault(); start(e.touches[0].clientX, e.touches[0].clientY); }
    }, { passive: false });
    stage.addEventListener("touchmove", e => {
        if (ioEditor.isDrawing && e.touches.length === 1) { e.preventDefault(); move(e.touches[0].clientX, e.touches[0].clientY); }
    }, { passive: false });
    stage.addEventListener("touchend", e => {
        if (ioEditor.isDrawing && e.changedTouches.length > 0) end(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
    });
}

function renderIoEditorRects() {
    document.getElementById("io-rects-overlay").innerHTML = ioEditor.rects.map((r, i) => `
        <div style="left:${r.x*100}%; top:${r.y*100}%; width:${r.w*100}%; height:${r.h*100}%;" class="absolute bg-amber-500/80 border border-white flex items-center justify-center text-slate-950 font-mono font-bold text-xs">${i + 1}</div>
    `).join("");
    document.getElementById("io-rect-counter").textContent = `Zasłony: ${ioEditor.rects.length}`;
}

function undoLastIoRect() { ioEditor.rects.pop(); renderIoEditorRects(); }
function clearIoRects() { ioEditor.rects = []; renderIoEditorRects(); }

function saveIoDiagram() {
    const subject = document.getElementById("io-subject").value.trim();
    const chapter = document.getElementById("io-chapter").value.trim();
    const title = document.getElementById("io-title").value.trim();
    if (!subject || !chapter || !title || !ioEditor.imageData || ioEditor.rects.length === 0) {
        showToast("Uzupełnij pola, wgraj obrazek i zaznacz przynajmniej 1 zasłonę!", "error");
        return;
    }
    diagrams.push({
        id: "io_" + Date.now(),
        subject, chapter, title,
        imageData: ioEditor.imageData,
        rects: [...ioEditor.rects]
    });
    saveDiagrams();
    ioEditor.imageData = null;
    ioEditor.rects = [];
    document.getElementById("io-empty-dropzone").classList.remove("hidden");
    document.getElementById("io-editor-stage").classList.add("hidden");
    closeCreatorHub();
    render();
    showToast(`Zapisano schemat „${title}”!`, "success");
}

// =========================================================================
// 10. GLOBALNE WKLEJANIE CTRL+V, SKRÓTY, IMPORT/EKSPORT
// =========================================================================
function setupGlobalListeners() {
    document.addEventListener("paste", async (e) => {
        const items = e.clipboardData?.items;
        if (!items) return;
        let imageFile = null;
        for (const item of items) {
            if (item.type.startsWith("image/")) { imageFile = item.getAsFile(); break; }
        }
        if (!imageFile) return;

        if (!document.getElementById("quick-img-modal").classList.contains("hidden")) {
            quickImgTempData = await compressImageFile(imageFile);
            renderQuickImgPreview();
            showToast("Wklejono obrazek ze schowka!", "success");
            return;
        }

        if (!document.getElementById("creator-hub-modal").classList.contains("hidden")) {
            if (state.activeCreatorTab === "io") {
                loadCompressedIoImage(await compressImageFile(imageFile));
                showToast("Wklejono obrazek do schematu!", "success");
            } else if (state.activeCreatorTab === "single") {
                singleQuestionImageData = await compressImageFile(imageFile);
                updateSingleQuestionImagePreview();
                showToast("Wklejono obrazek do pytania!", "success");
            }
        }
    });

    document.addEventListener("keydown", (e) => {
        const tag = e.target.tagName.toLowerCase();
        if (tag === "input" || tag === "textarea") return;
        if (!document.getElementById("creator-hub-modal").classList.contains("hidden")) return;

        if (state.view === "quiz" && !state.quizFinished) {
            const key = e.key.toUpperCase();
            if (state.selectedOption === null) {
                const idx = LETTERS.indexOf(key) !== -1 ? LETTERS.indexOf(key) : ["1","2","3","4","5"].indexOf(key);
                if (idx !== -1 && idx < state.quizPool[state.currentIndex].options.length) {
                    e.preventDefault(); selectAnswer(idx);
                }
            } else if (e.key === "Enter" || e.key === " ") {
                e.preventDefault(); nextQuestion();
            }
        } else if (state.view === "io_study" && !state.ioFinished) {
            if (!state.ioRevealed && (e.key === " " || e.key === "Enter")) { e.preventDefault(); state.ioRevealed = true; render(); }
            else if (state.ioRevealed && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); gradeIoCard(true); }
        }
    });

    setupIoDrawingEvents();
}

function selectAnswer(idx) {
    if (state.selectedOption !== null) return;
    const q = state.quizPool[state.currentIndex];
    state.selectedOption = idx;
    const prev = progress[q.id] || { flagged: false, attempts: 0 };
    if (idx === q.correct) {
        state.sessionCorrect++;
        progress[q.id] = { ...prev, status: "mastered", attempts: prev.attempts + 1 };
    } else {
        state.sessionWrongIds.push(q.id);
        progress[q.id] = { ...prev, status: "wrong", attempts: prev.attempts + 1 };
    }
    saveProgress();
    render();
}

function nextQuestion() {
    if (state.currentIndex + 1 < state.quizPool.length) { state.currentIndex++; state.selectedOption = null; }
    else { state.quizFinished = true; }
    render();
}

function retrySessionMistakes() {
    const set = new Set(state.sessionWrongIds);
    state.quizPool = shuffleArray(questions.filter(q => set.has(q.id)));
    state.currentIndex = 0; state.selectedOption = null; state.sessionCorrect = 0; state.sessionWrongIds = []; state.quizFinished = false;
    render();
}

function toggleFlagQuestion(qId) {
    const prev = progress[qId] || { status: null, flagged: false, attempts: 0 };
    progress[qId] = { ...prev, flagged: !prev.flagged };
    saveProgress();
    render();
}

function insertExampleJson() {
    document.getElementById("json-paste-area").value = JSON.stringify([{
        subject: "Patologia (Robbins)",
        chapter: "Uszkodzenie i adaptacja komórki",
        question: "Który typ martwicy jest charakterystyczny dla zawału mięśnia sercowego?",
        options: ["Martwica rozpływna", "Martwica skrzepowa", "Martwica serowata", "Martwica tłuszczowa", "Martwica włóknikowata"],
        correct: 1,
        explanation: "Niedokrwienie narządów miąższowych (poza OUN) powoduje martwicę skrzepową."
    }], null, 2);
}

function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { document.getElementById("json-paste-area").value = ev.target.result; };
    reader.readAsText(file, "UTF-8");
    e.target.value = "";
}

function processPastedJson() {
    let raw = document.getElementById("json-paste-area").value.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    if (!raw) return showToast("Wklej kod JSON!", "error");
    try {
        const parsed = JSON.parse(raw);
        const stats = mergeIncomingDatabase(parsed, document.getElementById("override-subject").value.trim(), document.getElementById("override-chapter").value.trim());
        closeCreatorHub();
        render();
        showToast(`Dodano: ${stats.addedQuestions} pytań, ${stats.addedDiagrams} schematów`, "success");
    } catch (e) {
        showToast("Błędny format JSON! Sprawdź nawiasy.", "error");
    }
}

function exportDatabase() {
    const payload = { app: "Cortisol", exportedAt: new Date().toISOString(), questions, diagrams };
    const a = document.createElement("a");
    a.href = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
    a.download = "baza.json";
    document.body.appendChild(a); a.click(); a.remove();
    showToast("Pobrano plik baza.json!", "success");
}

function openSettingsModal() {
    document.getElementById("settings-stats-text").textContent = `Pytania w bazie: ${questions.length} • Schematy Image Occlusion: ${diagrams.length}`;
    const m = document.getElementById("settings-modal"); m.classList.remove("hidden"); m.classList.add("flex");
}
function closeSettingsModal() { const m = document.getElementById("settings-modal"); m.classList.add("hidden"); m.classList.remove("flex"); }

function confirmResetProgress() {
    closeSettingsModal();
    openConfirmModal("Wyzerować postępy?", "Pytania zostają, statystyki są czyszczone.", () => { progress = {}; saveProgress(); render(); showToast("Wyczyszczono postępy.", "info"); });
}
function confirmRestoreDefault() {
    closeSettingsModal();
    openConfirmModal("Przywrócić zestaw startowy?", "Zastąpi lokalnie wgrane materiały domyślnym zestawem przykładowym.", () => {
        questions = [...DEFAULT_QUESTIONS]; diagrams = createDemoDiagram(); progress = {};
        saveQuestions(); saveDiagrams(); saveProgress(); navigateTo("subjects");
        showToast("Przywrócono zestaw startowy.", "info");
    });
}

function openConfirmModal(title, msg, cb) {
    document.getElementById("confirm-title").textContent = title;
    document.getElementById("confirm-message").textContent = msg;
    document.getElementById("confirm-action-btn").onclick = () => { closeConfirmModal(); cb(); };
    const m = document.getElementById("confirm-modal"); m.classList.remove("hidden"); m.classList.add("flex");
}
function closeConfirmModal() { const m = document.getElementById("confirm-modal"); m.classList.add("hidden"); m.classList.remove("flex"); }

function updateDatalists() {
    const subs = [...new Set([...questions.map(q => q.subject), ...diagrams.map(d => d.subject)])];
    const chs = [...new Set([...questions.map(q => q.chapter), ...diagrams.map(d => d.chapter)])];
    document.getElementById("subjects-datalist").innerHTML = subs.map(s => `<option value="${escapeHtml(s)}">`).join("");
    document.getElementById("chapters-datalist").innerHTML = chs.map(c => `<option value="${escapeHtml(c)}">`).join("");
}

function shuffleArray(arr) {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
    return c;
}
function normalizeText(s) { return String(s).toLowerCase().replace(/\s+/g, " ").trim(); }
function escapeHtml(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"); }
function pluralize(n, o, f, m) { if (n === 1) return o; const m10 = n % 10, m100 = n % 100; return (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) ? f : m; }
function showToast(msg, type = "info") {
    const t = document.createElement("div");
    const colors = { success: "bg-emerald-600 text-white", error: "bg-rose-600 text-white", info: "bg-slate-900 text-sky-300 border border-sky-400/50 shadow-[0_0_20px_rgba(56,189,248,0.25)]" };
    t.className = `px-4 py-3 rounded-xl shadow-xl text-xs sm:text-sm font-semibold pointer-events-auto transition-opacity duration-300 ${colors[type]}`;
    t.textContent = msg;
    document.getElementById("toast-container").appendChild(t);
    setTimeout(() => { t.style.opacity = "0"; setTimeout(() => t.remove(), 300); }, 3200);
}

window.addEventListener("DOMContentLoaded", initApp);