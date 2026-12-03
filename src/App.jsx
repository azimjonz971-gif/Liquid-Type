import { useEffect, useRef, useState, useCallback } from "react";

const TEXT_BANK = {
  en: {
    easy: [
      "The sun is shining and the day is beautiful. Take a deep breath and enjoy every moment of life.",
      "Practice makes progress. Every small step brings you closer to your dreams.",
      "Good things take time. Stay focused and believe in yourself.",
      "The quick brown fox jumps over the lazy dog.",
      "Today is a perfect day to learn something new."
    ],
    medium: [
      "Technology is best when it brings people together and creates opportunities for everyone.",
      "Creativity is intelligence having fun. Great ideas often begin with a simple question.",
      "The future belongs to those who believe in the beauty of their dreams.",
      "Success is not final, failure is not fatal. It is the courage to continue that counts."
    ],
    hard: [
      "Developing real mastery in any discipline requires patience, consistent daily effort, and the willingness to learn from every single mistake along the journey toward excellence.",
      "When you focus completely on accuracy first, your fingers naturally build strong muscle memory, allowing your typing speed to increase effortlessly without unnecessary tension or errors.",
      "Great achievements rarely happen overnight because meaningful progress is built through quiet dedication, clear thinking, and steady improvement over weeks and months of practice.",
      "Modern digital craftsmanship depends on attention to small details, thoughtful design decisions, and the discipline to refine your work until every part feels smooth and effortless."
    ],
    words: [
      "flow", "speed", "focus", "rhythm", "liquid", "future", "design", "keyboard",
      "modern", "clean", "energy", "create", "build", "learn", "master", "pixel",
      "code", "logic", "cloud", "system", "dream", "bright", "smooth", "smart",
      "vision", "power", "swift", "light", "silent", "deep", "pure", "spark"
    ]
  },
  uz: {
    easy: [
      "Bugun havo juda chiroyli va quyoshli. Har bir daqiqadan unumli foydalaning.",
      "Mashq qilish mahoratga olib boradi. Har bir kichik qadam katta natija beradi.",
      "Yaxshi narsalar vaqt talab qiladi. Diqqatni jamlang va o‘zingizga ishoning.",
      "Bilim olish hech qachon kech emas. Har kuni yangi narsa o‘rganing.",
      "Tez va xatosiz yozish doimiy mashq orqali shakllanadi."
    ],
    medium: [
      "Texnologiya odamlarni birlashtirganda va hamma uchun yangi imkoniyatlar yaratganda eng foydali bo‘ladi.",
      "Katta g‘oyalar ko‘pincha oddiy savoldan boshlanadi va sabr bilan haqiqatga aylanadi.",
      "Kelajak o‘z orzularining go‘zalligiga ishongan va harakat qilgan insonlarga tegishli.",
      "Muvaffaqiyat bu yakun emas, mag‘lubiyat esa halokat emas. Eng muhimi davom etishdir."
    ],
    hard: [
      "Har qanday sohada haqiqiy mahoratga erishish uchun sabr, kundalik intizom va har bir xatodan to‘g‘ri xulosa chiqarib, to‘xtamasdan oldinga intilish talab etiladi.",
      "Avval har bir harfni aniq va xatosiz yozishga e’tibor qaratsangiz, barmoqlaringiz tabiiy ravishda harakatlarni eslab qoladi va tezligingiz o‘z-o‘zidan oshib boradi.",
      "Katta yutuqlar hech qachon bir kechada paydo bo‘lmaydi, chunki mustahkam natija uzoq vaqt davomida qilingan tinimsiz mehnat va chuqur diqqat evaziga quriladi.",
      "Zamonaviy dunyoda o‘z ustida muntazam ishlaydigan, yangi bilimlarni tez o‘zlashtiradigan va boshlagan ishini oxiriga yetkazadigan insonlar doimo muvaffaqiyatga erishadi."
    ],
    words: [
      "tezlik", "aniqlik", "harakat", "kelajak", "bilim", "dastur", "dizayn", "klaviatura",
      "maqsad", "natija", "fokus", "ritm", "oyna", "yorug", "kuch", "goya",
      "ishonch", "sabr", "yutuq", "tizim", "ekran", "tovush", "osmon", "quyosh",
      "ilm", "hunarmand", "ijod", "fikr", "qadam", "yangi", "toza", "erkin"
    ]
  },
  ru: {
    easy: [
      "Солнце ярко светит, и день прекрасен. Сделайте глубокий вдох и наслаждайтесь моментом.",
      "Практика ведет к прогрессу. Каждый маленький шаг приближает вас к вашей мечте.",
      "Хорошие вещи требуют времени. Сохраняйте фокус и верьте в себя.",
      "Сегодня отличный день, чтобы научиться чему-то новому и полезному.",
      "Скорость печати растет, когда вы сначала учитесь печатать без ошибок."
    ],
    medium: [
      "Технологии лучше всего работают тогда, когда объединяют людей и открывают новые возможности.",
      "Творчество — это интеллект, который получает удовольствие от поиска новых идей.",
      "Будущее принадлежит тем, кто верит в красоту своей мечты и действует каждый день.",
      "Успех не окончателен, неудача не фатальна. Важно лишь мужество продолжать путь."
    ],
    hard: [
      "Настоящее мастерство в любом деле формируется благодаря терпению, ежедневной практике и умению спокойно исправлять свои ошибки на пути к высокому результату.",
      "Когда вы сначала уделяете внимание точности каждого нажатия, пальцы постепенно запоминают расположение клавиш, и высокая скорость приходит легко и без лишнего напряжения.",
      "Большие достижения редко случаются за один день, потому что уверенный прогресс строится из регулярной работы, ясного мышления и постоянного стремления становиться лучше.",
      "В современном мире ценятся люди, которые умеют глубоко концентрироваться на задаче, быстро осваивать новые навыки и доводить начатые проекты до идеального состояния."
    ],
    words: [
      "скорость", "точность", "фокус", "ритм", "поток", "дизайн", "клавиша", "экран",
      "будущее", "мечта", "логика", "система", "свет", "тишина", "опыт", "знание",
      "проект", "идея", "шаг", "успех", "время", "энергия", "чистый", "умный",
      "стиль", "звук", "город", "ветер", "звезда", "сила", "путь", "мир"
    ]
  }
};

const KEYBOARD_LAYOUTS = {
  en: ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"],
  uz: ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"],
  ru: ["1234567890", "ЙЦУКЕНГШЩЗХЪ", "ФЫВАПРОЛДЖЭ", "ЯЧСМИТЬБЮ"]
};

function formatTime(s) {
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function generateText(lang, mode, level, customText) {
  if (mode === "custom" && customText.trim().length > 0) {
    return customText.trim();
  }
  if (mode === "words") {
    const pool = TEXT_BANK[lang].words;
    const count = level === "easy" ? 20 : level === "medium" ? 35 : 50;
    const result = [];
    for (let i = 0; i < count; i++) {
      result.push(pool[Math.floor(Math.random() * pool.length)]);
    }
    return result.join(" ");
  }
  const list = TEXT_BANK[lang][level];
  return list[Math.floor(Math.random() * list.length)];
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [mode, setMode] = useState("quotes");
  const [level, setLevel] = useState("easy");
  const [duration, setDuration] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [soundOn, setSoundOn] = useState(true);
  const [customText, setCustomText] = useState("");
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customDraft, setCustomDraft] = useState("");
  const [copied, setCopied] = useState(false);

  const [text, setText] = useState(() => generateText("en", "quotes", "easy", ""));
  const [typed, setTyped] = useState("");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [activeKey, setActiveKey] = useState(null);

  const [best, setBest] = useState(() => Number(localStorage.getItem("liquidBest") || 0));
  const [sessions, setSessions] = useState(() => Number(localStorage.getItem("liquidSessions") || 0));
  const [recentHistory, setRecentHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("liquidHistory") || "[]");
    } catch {
      return [];
    }
  });

  const [finalStats, setFinalStats] = useState({
    wpm: 0,
    rawWpm: 0,
    accuracy: 100,
    errors: 0,
    characters: 0,
    duration: 60
  });

  const inputRef = useRef(null);
  const audioCtxRef = useRef(null);
  const startTimeRef = useRef(0);
  const timerIntervalRef = useRef(null);
  const finishedRef = useRef(false);
  const typedRef = useRef("");
  const durationRef = useRef(60);

  typedRef.current = typed;
  durationRef.current = duration;

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(link);
    document.title = "Liquid Type — Typing Experience";

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const playClickSound = useCallback(
    (isError = false) => {
      if (!soundOn) return;
      try {
        if (!audioCtxRef.current) {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          audioCtxRef.current = new AudioContextClass();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") ctx.resume();

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = isError ? "sawtooth" : "triangle";
        osc.frequency.setValueAtTime(isError ? 160 : 520 + Math.random() * 80, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(isError ? 90 : 140, ctx.currentTime + 0.035);

        gain.gain.setValueAtTime(isError ? 0.06 : 0.045, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.035);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
      } catch {
        // Ignore audio errors if blocked
      }
    },
    [soundOn]
  );

  let errors = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] !== text[i]) errors++;
  }

  const elapsedNow = started ? Math.max((Date.now() - startTimeRef.current) / 1000, 0.1) : 0;
  const correctChars = Math.max(0, typed.length - errors);
  const wpm = elapsedNow ? Math.round(correctChars / 5 / (elapsedNow / 60)) : 0;
  const accuracy = typed.length
    ? Math.max(0, Math.round((correctChars / typed.length) * 100))
    : 100;

  const finishSession = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFinished(true);
    clearInterval(timerIntervalRef.current);
    if (inputRef.current) {
      inputRef.current.blur();
    }

    const currentTyped = typedRef.current;
    const currentDuration = durationRef.current;
    let currentErrors = 0;
    for (let i = 0; i < currentTyped.length; i++) {
      if (currentTyped[i] !== text[i]) currentErrors++;
    }

    const elapsed = Math.max((Date.now() - startTimeRef.current) / 1000, 1);
    const validChars = Math.max(0, currentTyped.length - currentErrors);
    const finalWpm = Math.round(validChars / 5 / (elapsed / 60));
    const rawWpm = Math.round(currentTyped.length / 5 / (elapsed / 60));
    const finalAccuracy = currentTyped.length
      ? Math.max(0, Math.round((validChars / currentTyped.length) * 100))
      : 100;

    setBest((prevBest) => {
      const nextBest = finalWpm > prevBest ? finalWpm : prevBest;
      localStorage.setItem("liquidBest", String(nextBest));
      return nextBest;
    });

    setSessions((prevSessions) => {
      const nextSessions = prevSessions + 1;
      localStorage.setItem("liquidSessions", String(nextSessions));
      return nextSessions;
    });

    const newEntry = {
      id: Date.now(),
      wpm: finalWpm,
      accuracy: finalAccuracy,
      lang: lang.toUpperCase(),
      mode,
      date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setRecentHistory((prev) => {
      const updated = [newEntry, ...prev].slice(0, 5);
      localStorage.setItem("liquidHistory", JSON.stringify(updated));
      return updated;
    });

    setFinalStats({
      wpm: finalWpm,
      rawWpm,
      accuracy: finalAccuracy,
      errors: currentErrors,
      characters: currentTyped.length,
      duration: Math.round(elapsed)
    });
  }, [text, lang, mode]);

  const restart = useCallback(
    (nextLang = lang, nextMode = mode, nextLevel = level, nextDuration = duration, nextCustom = customText) => {
      clearInterval(timerIntervalRef.current);
      const nextText = generateText(nextLang, nextMode, nextLevel, nextCustom);
      setText(nextText);
      setTyped("");
      typedRef.current = "";
      setRemaining(nextDuration);
      setStarted(false);
      setFinished(false);
      setCopied(false);
      finishedRef.current = false;
      startTimeRef.current = 0;
      if (inputRef.current) {
        inputRef.current.value = "";
        inputRef.current.focus();
      }
    },
    [lang, mode, level, duration, customText]
  );

  useEffect(() => {
    restart(lang, mode, level, duration, customText);
    return () => clearInterval(timerIntervalRef.current);
  }, []);

  function handleTyping(e) {
    if (finishedRef.current || showCustomModal) return;
    let value = e.target.value;

    if (!started && value.length > 0) {
      setStarted(true);
      startTimeRef.current = Date.now();
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = setInterval(() => {
        const rem = Math.max(
          0,
          durationRef.current - Math.floor((Date.now() - startTimeRef.current) / 1000)
        );
        setRemaining(rem);
        if (rem <= 0) {
          finishSession();
        }
      }, 100);
    }

    if (value.length > text.length) {
      value = value.slice(0, text.length);
      e.target.value = value;
    }

    if (value.length > typed.length) {
      const lastIndex = value.length - 1;
      const isWrong = value[lastIndex] !== text[lastIndex];
      playClickSound(isWrong);
    } else if (value.length < typed.length) {
      playClickSound(false);
    }

    setTyped(value);
    typedRef.current = value;

    if (value.length >= text.length) {
      finishSession();
    }
  }

  useEffect(() => {
    function onKeyDown(e) {
      if (showCustomModal) return;

      if (e.key === "Tab" || e.key === "Escape") {
        e.preventDefault();
        restart();
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length === 1 || e.key === "Backspace") {
        if (!finishedRef.current && inputRef.current) {
          inputRef.current.focus();
        }
      }
      const key = e.key === " " ? " " : e.key.toLowerCase();
      setActiveKey(key);
    }

    function onKeyUp() {
      setActiveKey(null);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
    };
  }, [restart, showCustomModal]);

  function handleSelectLang(newLang) {
    setLang(newLang);
    restart(newLang, mode, level, duration, customText);
  }

  function handleSelectMode(newMode) {
    if (newMode === "custom") {
      setCustomDraft(customText);
      setShowCustomModal(true);
      return;
    }
    setMode(newMode);
    restart(lang, newMode, level, duration, customText);
  }

  function handleSaveCustom() {
    if (!customDraft.trim()) return;
    setCustomText(customDraft.trim());
    setMode("custom");
    setShowCustomModal(false);
    restart(lang, "custom", level, duration, customDraft.trim());
  }

  function handleSelectLevel(newLevel) {
    setLevel(newLevel);
    restart(lang, mode, newLevel, duration, customText);
  }

  function handleSelectDuration(newDuration) {
    setDuration(newDuration);
    restart(lang, mode, level, newDuration, customText);
  }

  function copyResult() {
    const summary = `liquid.type — ${finalStats.wpm} WPM | ${finalStats.accuracy}% accuracy (${lang.toUpperCase()})`;
    navigator.clipboard?.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const progressPercent = duration > 0 ? (remaining / duration) * 100 : 100;
  const activeKeysLayout = KEYBOARD_LAYOUTS[lang] || KEYBOARD_LAYOUTS.en;

  return (
    <>
      <style>{`
        :root {
          --bg:#090a10;
          --glass:rgba(255,255,255,.055);
          --border:rgba(255,255,255,.10);
          --text:#f5f5fa;
          --muted:#898b9b;
          --blue:#8b9cff;
          --green:#74e5ad;
        }
        * {box-sizing:border-box}
        body {
          margin:0;
          min-height:100vh;
          font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;
          color:var(--text);
          background:
            radial-gradient(ellipse at 15% 5%,rgba(91,100,210,.19),transparent 42%),
            radial-gradient(ellipse at 90% 80%,rgba(112,65,190,.15),transparent 38%),
            var(--bg);
        }
        button {font:inherit;cursor:pointer;color:inherit}
        .app {max-width:1100px;margin:auto;padding:35px 25px 60px}
        header {display:flex;justify-content:space-between;align-items:center;margin-bottom:55px;gap:12px}
        .logo {font-size:23px;font-weight:800;letter-spacing:-1.3px}
        .logo span {color:var(--blue)}
        .header-actions {display:flex;align-items:center;gap:12px}
        .header-right {color:var(--muted);font-size:12px;letter-spacing:2px}
        .sound-btn {
          background:rgba(255,255,255,.05);
          border:1px solid var(--border);
          color:var(--text);
          padding:7px 13px;
          border-radius:10px;
          font-size:11px;
          transition:.2s;
        }
        .sound-btn:hover {border-color:var(--blue)}
        .hero {text-align:center;margin-bottom:40px}
        .eyebrow {font-size:11px;color:var(--blue);letter-spacing:3px;font-weight:700}
        h1 {font-size:clamp(42px,7vw,75px);letter-spacing:-5px;margin:15px 0 12px;font-weight:800}
        h1 span {background:linear-gradient(100deg,#fff,#a2aaff,#b8a0ff);background-clip:text;color:transparent}
        .subtitle {color:var(--muted);font-size:14px;line-height:1.7}
        .glass {
          background:var(--glass);
          border:1px solid var(--border);
          backdrop-filter:blur(25px);
          -webkit-backdrop-filter:blur(25px);
          border-radius:25px;
          box-shadow:0 20px 70px rgba(0,0,0,.2),inset 0 1px rgba(255,255,255,.04);
        }
        .controls {
          display:flex;justify-content:center;gap:10px;
          flex-wrap:wrap;margin-bottom:25px;
        }
        .control-group {
          display:flex;gap:4px;padding:5px;
          background:rgba(255,255,255,.045);
          border:1px solid var(--border);border-radius:13px;
        }
        .control-btn {
          border:0;background:transparent;color:var(--muted);
          padding:9px 14px;border-radius:9px;font-size:12px;
          transition:.2s;
        }
        .control-btn:disabled {opacity:.4;cursor:not-allowed}
        .control-btn.active {
          color:white;background:rgba(139,156,255,.2);
          box-shadow:inset 0 0 0 1px rgba(139,156,255,.2);
        }
        .stats {
          display:grid;grid-template-columns:repeat(4,1fr);
          gap:12px;margin-bottom:20px;
        }
        .stat {padding:20px;text-align:center}
        .stat-label {font-size:10px;letter-spacing:1.5px;color:var(--muted)}
        .stat-value {font-size:31px;font-weight:700;margin-top:9px;letter-spacing:-1.5px}
        .stat-value small {font-size:12px;color:var(--muted);letter-spacing:0}
        .test {padding:32px;margin-bottom:20px}
        .test-top {display:flex;justify-content:space-between;align-items:center;margin-bottom:25px}
        .test-label {font-size:11px;color:var(--muted);letter-spacing:1.5px}
        .timer {font-size:20px;font-weight:700;font-variant-numeric:tabular-nums}
        .progress {height:3px;background:rgba(255,255,255,.08);border-radius:10px;margin-bottom:30px;overflow:hidden}
        .progress-fill {height:100%;width:100%;background:linear-gradient(90deg,#8497ff,#c19cff);transition:width .2s}
        .text-display {
          font-size:clamp(19px,3vw,26px);line-height:1.95;
          letter-spacing:.3px;color:#777b8d;
          min-height:145px;overflow-wrap:anywhere;
          user-select:none;
        }
        .char {position:relative}
        .char.correct {color:#f5f5fa}
        .char.wrong {color:#ff777e;background:rgba(255,90,100,.12);border-radius:3px}
        .char.current {border-bottom:2px solid #a4b0ff}
        .test-actions {display:flex;justify-content:space-between;align-items:center;margin-top:28px;gap:10px}
        .hint {color:var(--muted);font-size:11px}
        .kbd-badge {
          background:rgba(255,255,255,.08);
          padding:2px 6px;
          border-radius:5px;
          color:#d3d6e8;
          font-size:10px;
        }
        .primary {
          border:0;padding:13px 24px;border-radius:13px;
          background:linear-gradient(120deg,#8498ff,#a58bff);
          color:#fff;font-weight:700;font-size:12px;
          box-shadow:0 5px 25px rgba(126,135,255,.2);
          transition:.2s;
        }
        .primary:hover {transform:translateY(-2px);filter:brightness(1.1)}
        .secondary {
          border:1px solid var(--border);
          padding:13px 20px;
          border-radius:13px;
          background:rgba(255,255,255,.05);
          color:#fff;
          font-weight:600;
          font-size:12px;
          transition:.2s;
        }
        .secondary:hover {background:rgba(255,255,255,.1)}
        .keyboard {padding:25px;margin-bottom:20px}
        .keyboard-title {font-size:10px;color:var(--muted);letter-spacing:2px;text-align:center;margin-bottom:20px}
        .key-row {display:flex;justify-content:center;gap:6px;margin-bottom:7px}
        .key {
          width:44px;height:43px;border-radius:8px;
          background:linear-gradient(145deg,#242735,#191c27);
          border:1px solid rgba(255,255,255,.08);
          display:flex;justify-content:center;align-items:center;
          color:#aeb1c2;font-size:11px;
          box-shadow:0 3px 0 #10121a;
          transition:.08s;
        }
        .key.active {
          background:rgba(130,150,255,.4);
          color:white;border-color:#a0adff;
          box-shadow:0 0 20px rgba(130,150,255,.25);
          transform:translateY(2px);
        }
        .key.space {width:280px}
        .footer {text-align:center;color:#646777;font-size:11px;margin-top:35px}
        #input {
          position:absolute;opacity:0;pointer-events:none;
        }
        .result {
          padding:35px;text-align:center;margin-bottom:20px;
        }
        .result h2 {font-size:28px;letter-spacing:-1px}
        .result-speed {font-size:65px;font-weight:800;color:#a3adff;margin:15px}
        .result-details {color:var(--muted);font-size:13px;line-height:2}
        .result-btns {display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:20px}
        .history {padding:24px;margin-top:20px}
        .history h3 {font-size:14px;margin-top:0}
        .history h4 {font-size:12px;color:var(--muted);margin:18px 0 8px;font-weight:600}
        .history-row {display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border);font-size:12px;color:var(--muted)}
        .history-row:last-child {border-bottom:0}
        .history-row strong {color:white}
        .modal-backdrop {
          position:fixed;inset:0;background:rgba(4,5,10,.78);
          backdrop-filter:blur(10px);
          display:flex;align-items:center;justify-content:center;
          padding:20px;z-index:50;
        }
        .modal-box {
          width:100%;max-width:520px;padding:28px;
          background:#11131f;border:1px solid var(--border);
          border-radius:22px;box-shadow:0 25px 80px rgba(0,0,0,.5);
        }
        .modal-box h3 {margin:0 0 10px;font-size:18px}
        .modal-box p {margin:0 0 15px;font-size:12px;color:var(--muted)}
        .modal-textarea {
          width:100%;min-height:130px;padding:14px;
          border-radius:14px;border:1px solid var(--border);
          background:rgba(255,255,255,.04);color:var(--text);
          font:inherit;font-size:14px;resize:vertical;outline:none;
        }
        .modal-textarea:focus {border-color:var(--blue)}
        .modal-actions {display:flex;justify-content:flex-end;gap:10px;margin-top:16px}
        @media(max-width:650px) {
          .app {padding:22px 13px}
          header {margin-bottom:38px}
          .header-right {display:none}
          h1 {letter-spacing:-3px}
          .stats {grid-template-columns:repeat(2,1fr)}
          .stat {padding:15px}
          .stat-value {font-size:26px}
          .test {padding:20px}
          .keyboard {padding:13px 5px}
          .key-row {gap:3px;margin-bottom:6px}
          .key {width:clamp(17px,6.3vw,36px);height:37px;font-size:9px}
          .key.space {width:180px}
          .hint {display:none}
          .control-btn {padding:8px 10px;font-size:11px}
        }
      `}</style>

      <div className="app">
        <header>
          <div className="logo">liquid<span>.</span>type</div>
          <div className="header-actions">
            <button
              type="button"
              className="sound-btn"
              onClick={() => setSoundOn((prev) => !prev)}
            >
              {soundOn ? "🔊 Sound: ON" : "🔇 Sound: OFF"}
            </button>
            <div className="header-right">TYPING EXPERIENCE</div>
          </div>
        </header>

        <section className="hero">
          <div className="eyebrow">MASTER YOUR FLOW</div>
          <h1>Find your <span>rhythm.</span></h1>
          <p className="subtitle">Every keystroke brings you closer to perfection.<br />Practice. Improve. Repeat.</p>
        </section>

        <div className="controls">
          <div className="control-group" id="languages">
            {[
              { id: "en", label: "EN" },
              { id: "uz", label: "UZ" },
              { id: "ru", label: "RU" }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`control-btn ${lang === item.id ? "active" : ""}`}
                onClick={() => handleSelectLang(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="control-group" id="modes">
            {[
              { id: "quotes", label: "Quotes" },
              { id: "words", label: "Words" },
              { id: "custom", label: "Custom" }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`control-btn ${mode === item.id ? "active" : ""}`}
                onClick={() => handleSelectMode(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="control-group" id="levels">
            {["easy", "medium", "hard"].map((lvl) => (
              <button
                key={lvl}
                type="button"
                disabled={mode === "custom"}
                className={`control-btn ${level === lvl && mode !== "custom" ? "active" : ""}`}
                onClick={() => handleSelectLevel(lvl)}
              >
                {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
              </button>
            ))}
          </div>

          <div className="control-group" id="durations">
            {[15, 30, 60, 120].map((t) => (
              <button
                key={t}
                type="button"
                className={`control-btn ${duration === t ? "active" : ""}`}
                onClick={() => handleSelectDuration(t)}
              >
                {t}s
              </button>
            ))}
          </div>
        </div>

        <div className="stats">
          <div className="glass stat">
            <div className="stat-label">WPM</div>
            <div className="stat-value" id="wpm">{wpm}</div>
          </div>
          <div className="glass stat">
            <div className="stat-label">ACCURACY</div>
            <div className="stat-value" id="accuracy">{accuracy}<small>%</small></div>
          </div>
          <div className="glass stat">
            <div className="stat-label">ERRORS</div>
            <div className="stat-value" id="errors">{errors}</div>
          </div>
          <div className="glass stat">
            <div className="stat-label">TIME</div>
            <div className="stat-value" id="time">{remaining}<small>s</small></div>
          </div>
        </div>

        {!finished ? (
          <div
            className="glass test"
            id="testBox"
            onClick={() => {
              if (!finishedRef.current && inputRef.current) inputRef.current.focus();
            }}
          >
            <div className="test-top">
              <div className="test-label">
                YOUR TYPING SESSION · {lang.toUpperCase()} · {mode.toUpperCase()}
              </div>
              <div className="timer" id="timer">{formatTime(remaining)}</div>
            </div>
            <div className="progress">
              <div className="progress-fill" id="progress" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="text-display" id="display">
              {[...text].map((char, i) => {
                let cls = "char";
                if (i < typed.length) {
                  cls += typed[i] === char ? " correct" : " wrong";
                } else if (i === typed.length) {
                  cls += " current";
                }
                return (
                  <span key={i} className={cls}>
                    {char}
                  </span>
                );
              })}
            </div>
            <input
              ref={inputRef}
              id="input"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              onChange={handleTyping}
            />
            <div className="test-actions">
              <div className="hint">
                Start typing to begin · Press <span className="kbd-badge">Tab</span> to restart
              </div>
              <button
                type="button"
                className="primary"
                id="restart"
                onClick={(e) => {
                  e.stopPropagation();
                  restart();
                }}
              >
                ↻ &nbsp; Restart
              </button>
            </div>
          </div>
        ) : (
          <div className="glass result" id="result">
            <div className="eyebrow">SESSION COMPLETED</div>
            <h2>Beautiful work.</h2>
            <div className="result-speed">
              <span id="finalWpm">{finalStats.wpm}</span> <small style={{ fontSize: "15px" }}>WPM</small>
            </div>
            <div className="result-details" id="finalDetails">
              Raw speed: {finalStats.rawWpm} WPM<br />
              Accuracy: {finalStats.accuracy}%<br />
              Errors: {finalStats.errors}<br />
              Characters: {finalStats.characters}<br />
              Time spent: {finalStats.duration} seconds
            </div>
            <div className="result-btns">
              <button type="button" className="primary" onClick={() => restart()}>
                Try again →
              </button>
              <button type="button" className="secondary" onClick={copyResult}>
                {copied ? "✓ Copied!" : "Copy result"}
              </button>
            </div>
          </div>
        )}

        <div className="glass keyboard">
          <div className="keyboard-title">VIRTUAL KEYBOARD ({lang.toUpperCase()})</div>
          <div id="keyboard">
            {activeKeysLayout.map((row, i) => (
              <div key={i} className="key-row">
                {row.split("").map((k) => {
                  const kLower = k.toLowerCase();
                  return (
                    <div
                      key={k}
                      className={`key ${activeKey === kLower ? "active" : ""}`}
                      data-key={kLower}
                    >
                      {k}
                    </div>
                  );
                })}
              </div>
            ))}
            <div className="key-row">
              <div
                className={`key space ${activeKey === " " ? "active" : ""}`}
                data-key=" "
              >
                SPACE
              </div>
            </div>
          </div>
        </div>

        <div className="glass history">
          <h3>Your progress</h3>
          <div id="history">
            <div className="history-row">
              <span>Personal best</span>
              <strong id="best">{best} WPM</strong>
            </div>
            <div className="history-row">
              <span>Sessions completed</span>
              <strong id="sessions">{sessions}</strong>
            </div>
          </div>

          {recentHistory.length > 0 && (
            <>
              <h4>Recent sessions</h4>
              {recentHistory.map((item) => (
                <div key={item.id} className="history-row">
                  <span>
                    {item.lang} · {item.mode} · {item.date}
                  </span>
                  <strong>
                    {item.wpm} WPM ({item.accuracy}%)
                  </strong>
                </div>
              ))}
            </>
          )}
        </div>

        <div className="footer">Designed for focus. Crafted for speed. ✦</div>
      </div>

      {showCustomModal && (
        <div className="modal-backdrop" onClick={() => setShowCustomModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>Custom Text</h3>
            <p>O‘zingiz mashq qilmoqchi bo‘lgan matnni kiriting:</p>
            <textarea
              className="modal-textarea"
              value={customDraft}
              onChange={(e) => setCustomDraft(e.target.value)}
              placeholder="Matnni shu yerga yozing yoki joylashtiring..."
              autoFocus
            />
            <div className="modal-actions">
              <button
                type="button"
                className="secondary"
                onClick={() => setShowCustomModal(false)}
              >
                Cancel
              </button>
              <button type="button" className="primary" onClick={handleSaveCustom}>
                Start Practice →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}