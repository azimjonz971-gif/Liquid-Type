import { useEffect, useRef, useState, useCallback } from "react";

const TEXTS = {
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
    "Modern interfaces combine sophisticated typography, responsive layouts, and carefully crafted interactions.",
    "function calculateSpeed(characters, elapsed) { return Math.round(characters / 5 / (elapsed / 60)); }",
    "Design is not just what it looks like and feels like. Design is how it works.",
    "const creativity = innovation + curiosity; while (learning) { improve(); repeat(); }"
  ]
};

const KEYS = [
  "1234567890",
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];

function formatTime(s) {
  return "00:" + String(s).padStart(2, "0");
}

function getRandomText(level) {
  const list = TEXTS[level];
  return list[Math.floor(Math.random() * list.length)];
}

export default function App() {
  const [level, setLevel] = useState("easy");
  const [duration, setDuration] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [text, setText] = useState(() => getRandomText("easy"));
  const [typed, setTyped] = useState("");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [activeKey, setActiveKey] = useState(null);
  const [best, setBest] = useState(() => Number(localStorage.getItem("liquidBest") || 0));
  const [sessions, setSessions] = useState(() => Number(localStorage.getItem("liquidSessions") || 0));
  const [finalStats, setFinalStats] = useState({
    wpm: 0,
    accuracy: 100,
    errors: 0,
    characters: 0,
    duration: 60
  });

  const inputRef = useRef(null);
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

  let errors = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] !== text[i]) errors++;
  }

  const elapsedNow = started ? Math.max((Date.now() - startTimeRef.current) / 1000, 0.1) : 0;
  const wpm = elapsedNow ? Math.round(typed.length / 5 / (elapsedNow / 60)) : 0;
  const accuracy = typed.length
    ? Math.max(0, Math.round(((typed.length - errors) / typed.length) * 100))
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
    const finalWpm = Math.round(currentTyped.length / 5 / (elapsed / 60));
    const finalAccuracy = currentTyped.length
      ? Math.max(0, Math.round(((currentTyped.length - currentErrors) / currentTyped.length) * 100))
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

    setFinalStats({
      wpm: finalWpm,
      accuracy: finalAccuracy,
      errors: currentErrors,
      characters: currentTyped.length,
      duration: currentDuration
    });
  }, [text]);

  const restart = useCallback(
    (nextLevel = level, nextDuration = duration) => {
      clearInterval(timerIntervalRef.current);
      const nextText = getRandomText(nextLevel);
      setText(nextText);
      setTyped("");
      typedRef.current = "";
      setRemaining(nextDuration);
      setStarted(false);
      setFinished(false);
      finishedRef.current = false;
      startTimeRef.current = 0;
      if (inputRef.current) {
        inputRef.current.value = "";
        inputRef.current.focus();
      }
    },
    [level, duration]
  );

  useEffect(() => {
    restart(level, duration);
    return () => clearInterval(timerIntervalRef.current);
  }, []);

  function handleTyping(e) {
    if (finishedRef.current) return;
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

    setTyped(value);
    typedRef.current = value;

    if (value.length >= text.length) {
      finishSession();
    }
  }

  useEffect(() => {
    function onKeyDown(e) {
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
  }, []);

  function handleSelectLevel(newLevel) {
    setLevel(newLevel);
    restart(newLevel, duration);
  }

  function handleSelectDuration(newDuration) {
    setDuration(newDuration);
    restart(level, newDuration);
  }

  const progressPercent = duration > 0 ? (remaining / duration) * 100 : 100;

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
        header {display:flex;justify-content:space-between;align-items:center;margin-bottom:65px}
        .logo {font-size:23px;font-weight:800;letter-spacing:-1.3px}
        .logo span {color:var(--blue)}
        .header-right {color:var(--muted);font-size:12px;letter-spacing:2px}
        .hero {text-align:center;margin-bottom:45px}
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
          display:flex;justify-content:center;gap:12px;
          flex-wrap:wrap;margin-bottom:25px;
        }
        .control-group {
          display:flex;gap:5px;padding:5px;
          background:rgba(255,255,255,.045);
          border:1px solid var(--border);border-radius:13px;
        }
        .control-btn {
          border:0;background:transparent;color:var(--muted);
          padding:10px 17px;border-radius:9px;font-size:12px;
          transition:.2s;
        }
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
        }
        .char {position:relative}
        .char.correct {color:#f5f5fa}
        .char.wrong {color:#ff777e;background:rgba(255,90,100,.12);border-radius:3px}
        .char.current {border-bottom:2px solid #a4b0ff}
        .test-actions {display:flex;justify-content:space-between;align-items:center;margin-top:28px;gap:10px}
        .hint {color:var(--muted);font-size:11px}
        .primary {
          border:0;padding:13px 24px;border-radius:13px;
          background:linear-gradient(120deg,#8498ff,#a58bff);
          color:#fff;font-weight:700;font-size:12px;
          box-shadow:0 5px 25px rgba(126,135,255,.2);
          transition:.2s;
        }
        .primary:hover {transform:translateY(-2px);filter:brightness(1.1)}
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
        .history {padding:24px;margin-top:20px}
        .history h3 {font-size:14px}
        .history-row {display:flex;justify-content:space-between;padding:13px 0;border-bottom:1px solid var(--border);font-size:12px;color:var(--muted)}
        .history-row strong {color:white}
        @media(max-width:650px) {
          .app {padding:22px 13px}
          header {margin-bottom:45px}
          h1 {letter-spacing:-3px}
          .stats {grid-template-columns:repeat(2,1fr)}
          .stat {padding:15px}
          .stat-value {font-size:26px}
          .test {padding:20px}
          .keyboard {padding:13px 5px}
          .key-row {gap:3px;margin-bottom:6px}
          .key {width:clamp(19px,7vw,38px);height:37px;font-size:9px}
          .key.space {width:180px}
          .hint {display:none}
          .control-btn {padding:10px 12px}
        }
      `}</style>

      <div className="app">
        <header>
          <div className="logo">liquid<span>.</span>type</div>
          <div className="header-right">TYPING EXPERIENCE</div>
        </header>

        <section className="hero">
          <div className="eyebrow">MASTER YOUR FLOW</div>
          <h1>Find your <span>rhythm.</span></h1>
          <p className="subtitle">Every keystroke brings you closer to perfection.<br />Practice. Improve. Repeat.</p>
        </section>

        <div className="controls">
          <div className="control-group" id="levels">
            {["easy", "medium", "hard"].map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={`control-btn ${level === lvl ? "active" : ""}`}
                data-level={lvl}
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
                data-time={t}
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
              <div className="test-label">YOUR TYPING SESSION</div>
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
              <div className="hint">Start typing to begin your session</div>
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
              Accuracy: {finalStats.accuracy}%<br />
              Errors: {finalStats.errors}<br />
              Characters: {finalStats.characters}<br />
              Duration: {finalStats.duration} seconds
            </div>
            <br />
            <button type="button" className="primary" onClick={() => restart()}>
              Try again →
            </button>
          </div>
        )}

        <div className="glass keyboard">
          <div className="keyboard-title">VIRTUAL KEYBOARD</div>
          <div id="keyboard">
            {KEYS.map((row, i) => (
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
        </div>

        <div className="footer">Designed for focus. Crafted for speed. ✦</div>
      </div>
    </>
  );
}