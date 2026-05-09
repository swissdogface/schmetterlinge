// screen-quiz.jsx – Interaktives Quiz

const QUIZ_LENGTH = 8;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuestions(kidsMode) {
  const pool = shuffle(window.BUTTERFLIES).slice(0, QUIZ_LENGTH);
  return pool.map(correct => {
    const wrong = shuffle(window.BUTTERFLIES.filter(b => b.id !== correct.id));
    const optCount = kidsMode ? 2 : 4;
    const options = shuffle([correct, ...wrong.slice(0, optCount - 1)]);
    return { correct, options };
  });
}

function QuizStart({ onStart, kidsMode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', padding: '32px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: 80, marginBottom: 16, lineHeight: 1 }}>🧠</div>
      <h1 style={{ fontSize: kidsMode ? 30 : 26, fontWeight: 800, color: '#1C1C1E', margin: '0 0 10px' }}>
        {kidsMode ? 'Kennst du die Schmetterlinge?' : 'Schmetterlings-Quiz'}
      </h1>
      <p style={{ fontSize: kidsMode ? 18 : 16, color: '#636366', lineHeight: 1.5, margin: '0 0 32px', maxWidth: 300 }}>
        {kidsMode
          ? `Schau dir die Bilder an und rate, welcher Schmetterling das ist. Du bekommst ${QUIZ_LENGTH} Fragen!`
          : `Erkennst du die Falter an ihrer Zeichnung? ${QUIZ_LENGTH} Fragen warten auf dich.`}
      </p>
      <button onClick={onStart} style={{
        background: '#1C1C1E', color: '#FFF', border: 'none', borderRadius: 100,
        padding: kidsMode ? '18px 48px' : '14px 40px', fontSize: kidsMode ? 20 : 17,
        fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 4px 20px rgba(0,0,0,0.18)',
        transition: 'transform 0.15s'
      }}
      onMouseDown={e => e.currentTarget.style.transform = 'scale(0.96)'}
      onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        {kidsMode ? 'Los geht\'s! 🦋' : 'Quiz starten'}
      </button>
      <div style={{ marginTop: 24, padding: '12px 20px', background: '#F2F2F7', borderRadius: 12, maxWidth: 280 }}>
        <div style={{ fontSize: kidsMode ? 14 : 12, color: '#8E8E93' }}>
          {kidsMode ? `${QUIZ_LENGTH} Fragen · ${kidsMode ? '2' : '4'} Antwortmöglichkeiten` : `${QUIZ_LENGTH} Fragen · 4 Antwortmöglichkeiten`}
        </div>
      </div>
    </div>
  );
}

function QuizResults({ score, total, onRestart, kidsMode }) {
  const pct = Math.round((score / total) * 100);
  const msg = pct >= 80
    ? { emoji: '🏆', text: kidsMode ? 'Wow, du bist super!' : 'Ausgezeichnet!', sub: kidsMode ? 'Du kennst die Schmetterlinge sehr gut!' : 'Du kennst dich wirklich gut mit Schmetterlingen aus.' }
    : pct >= 50
    ? { emoji: '😊', text: kidsMode ? 'Toll gemacht!' : 'Gut gemacht!', sub: kidsMode ? 'Du lernst die Schmetterlinge kennen!' : 'Du kennst schon einige Falter gut.' }
    : { emoji: '🌱', text: kidsMode ? 'Weiter üben!' : 'Noch Luft nach oben', sub: kidsMode ? 'Schau in der Galerie nach und versuche es nochmal!' : 'Schau in die Galerie und lern die Falter besser kennen.' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', padding: 32, textAlign: 'center' }}>
      <div style={{ fontSize: 72, lineHeight: 1, marginBottom: 16 }}>{msg.emoji}</div>
      <h1 style={{ fontSize: kidsMode ? 30 : 26, fontWeight: 800, color: '#1C1C1E', margin: '0 0 8px' }}>{msg.text}</h1>
      <p style={{ fontSize: kidsMode ? 18 : 16, color: '#636366', margin: '0 0 28px', maxWidth: 280, lineHeight: 1.5 }}>{msg.sub}</p>

      {/* Score circle */}
      <div style={{ position: 'relative', width: 140, height: 140, marginBottom: 28 }}>
        <svg width="140" height="140" viewBox="0 0 140 140" style={{ position: 'absolute', top: 0, left: 0 }}>
          <circle cx="70" cy="70" r="60" fill="none" stroke="#F2F2F7" strokeWidth="12"/>
          <circle cx="70" cy="70" r="60" fill="none" stroke="#34C759" strokeWidth="12"
            strokeDasharray={`${pct * 3.77} ${(100 - pct) * 3.77}`}
            strokeDashoffset="94.2" strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 1s ease' }}
          />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: kidsMode ? 36 : 32, fontWeight: 800, color: '#1C1C1E', lineHeight: 1 }}>{score}</div>
          <div style={{ fontSize: kidsMode ? 16 : 14, color: '#8E8E93' }}>von {total}</div>
        </div>
      </div>

      <button onClick={onRestart} style={{
        background: '#1C1C1E', color: '#FFF', border: 'none', borderRadius: 100,
        padding: kidsMode ? '18px 44px' : '14px 36px', fontSize: kidsMode ? 19 : 17,
        fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
      }}>
        {kidsMode ? 'Nochmal spielen! 🦋' : 'Nochmal spielen'}
      </button>
    </div>
  );
}

function QuizQuestion({ question, index, total, onAnswer, kidsMode }) {
  const { correct, options } = question;
  const [selected, setSelected] = React.useState(null);
  const [revealed, setRevealed] = React.useState(false);

  function handleSelect(b) {
    if (revealed) return;
    setSelected(b);
    setRevealed(true);
    setTimeout(() => onAnswer(b.id === correct.id), kidsMode ? 1800 : 1500);
  }

  const isCorrect = selected && selected.id === correct.id;

  return (
    <div style={{ padding: '20px 20px 24px' }}>
      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: kidsMode ? 15 : 13, color: '#8E8E93' }}>Frage {index + 1} von {total}</div>
        <div style={{ height: 4, flex: 1, margin: '0 16px', background: '#E5E5EA', borderRadius: 100, overflow: 'hidden' }}>
          <div style={{ height: '100%', background: '#34C759', width: `${((index + 1) / total) * 100}%`, borderRadius: 100, transition: 'width 0.4s' }} />
        </div>
      </div>

      {/* Illustration */}
      <div style={{ background: `linear-gradient(135deg, ${correct.color1}, ${correct.color2})`, borderRadius: 20, padding: '8px 0 0', marginBottom: 20, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.12)', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
          <div style={{ width: 240, height: 180 }}>
            <ButterflyIllustration id={correct.id} />
          </div>
        </div>
        {revealed && (
          <div style={{
            position: 'absolute', top: 12, right: 12, background: isCorrect ? '#34C759' : '#FF3B30',
            borderRadius: 100, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
          }}>
            {isCorrect ? '✓' : '✗'}
          </div>
        )}
      </div>

      <p style={{ fontSize: kidsMode ? 20 : 17, fontWeight: 700, color: '#1C1C1E', margin: '0 0 16px', textAlign: 'center' }}>
        {kidsMode ? 'Welcher Schmetterling ist das?' : 'Welcher Falter ist das?'}
      </p>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {options.map(b => {
          let bg = '#FFF', border = '1.5px solid #E5E5EA', color = '#1C1C1E';
          if (revealed) {
            if (b.id === correct.id) { bg = '#E8F9EE'; border = '2px solid #34C759'; color = '#1A7F3C'; }
            else if (b.id === selected?.id) { bg = '#FFF0EF'; border = '2px solid #FF3B30'; color = '#C0392B'; }
            else { bg = '#F9F9F9'; color = '#AEAEB2'; border = '1.5px solid #F0F0F0'; }
          }
          return (
            <button key={b.id} onClick={() => handleSelect(b)} style={{
              background: bg, border, borderRadius: 14, padding: kidsMode ? '16px 18px' : '13px 16px',
              textAlign: 'left', cursor: revealed ? 'default' : 'pointer', fontFamily: 'inherit',
              transition: 'all 0.25s', display: 'flex', alignItems: 'center', gap: 12
            }}
            onMouseDown={e => { if (!revealed) e.currentTarget.style.transform = 'scale(0.98)'; }}
            onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={{ width: 36, height: 28, flexShrink: 0 }}>
                <ButterflyIllustration id={b.id} />
              </div>
              <div>
                <div style={{ fontSize: kidsMode ? 18 : 16, fontWeight: 600, color, lineHeight: 1.2 }}>{b.name}</div>
                {!kidsMode && <div style={{ fontSize: 12, color: revealed ? color : '#8E8E93', fontStyle: 'italic' }}>{b.latin}</div>}
              </div>
              {revealed && b.id === correct.id && <div style={{ marginLeft: 'auto', fontSize: 20 }}>✓</div>}
            </button>
          );
        })}
      </div>

      {/* Feedback after reveal */}
      {revealed && (
        <div style={{
          marginTop: 14, padding: '12px 16px', borderRadius: 12,
          background: isCorrect ? '#E8F9EE' : '#FFF0EF',
          border: `1px solid ${isCorrect ? '#34C75944' : '#FF3B3044'}`
        }}>
          <div style={{ fontSize: kidsMode ? 16 : 14, color: '#1C1C1E', lineHeight: 1.5 }}>
            {isCorrect
              ? `${kidsMode ? '🎉 Richtig!' : '✓ Richtig!'} ${correct.funFact}`
              : `${kidsMode ? '❌ Das war der' : 'Das war:'} ${correct.name} (${correct.latin})`
            }
          </div>
        </div>
      )}
    </div>
  );
}

function Quiz({ kidsMode }) {
  const [phase, setPhase] = React.useState('start'); // start | playing | done
  const [questions, setQuestions] = React.useState([]);
  const [qIndex, setQIndex] = React.useState(0);
  const [score, setScore] = React.useState(0);

  function startQuiz() {
    setQuestions(buildQuestions(kidsMode));
    setQIndex(0);
    setScore(0);
    setPhase('playing');
  }

  function handleAnswer(correct) {
    if (correct) setScore(s => s + 1);
    if (qIndex + 1 >= questions.length) {
      setTimeout(() => setPhase('done'), 400);
    } else {
      setTimeout(() => setQIndex(i => i + 1), 400);
    }
  }

  return (
    <div style={{ background: '#F2F2F7', minHeight: '100%' }}>
      {/* Header bar */}
      <div style={{ background: '#FFF', padding: '16px 20px 14px', borderBottom: '1px solid #E5E5EA' }}>
        <h1 style={{ margin: 0, fontSize: kidsMode ? 22 : 20, fontWeight: 700, color: '#1C1C1E' }}>
          {phase === 'playing' ? `${score} / ${qIndex} Punkte` : '🧠 Quiz'}
        </h1>
      </div>

      {phase === 'start' && <QuizStart onStart={startQuiz} kidsMode={kidsMode} />}
      {phase === 'playing' && questions.length > 0 && (
        <QuizQuestion
          key={qIndex}
          question={questions[qIndex]}
          index={qIndex}
          total={questions.length}
          onAnswer={handleAnswer}
          kidsMode={kidsMode}
        />
      )}
      {phase === 'done' && (
        <QuizResults
          score={score}
          total={questions.length}
          onRestart={startQuiz}
          kidsMode={kidsMode}
        />
      )}
    </div>
  );
}

Object.assign(window, { Quiz });
