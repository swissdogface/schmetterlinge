// screen-info.jsx – Tipps, Kalender, Mitmachen

const MONTHS_FULL = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const MONTHS_SHORT = ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];

// ─── KALENDER ──────────────────────────────────────────────────────────────
function Kalender({ onSelectButterfly, kidsMode }) {
  const [activeMonth, setActiveMonth] = React.useState(new Date().getMonth()); // 0-indexed

  const active = window.BUTTERFLIES.filter(b => b.flightMonths.includes(activeMonth + 1));
  const inactive = window.BUTTERFLIES.filter(b => !b.flightMonths.includes(activeMonth + 1));

  return (
    <div style={{ background: '#F2F2F7', minHeight: '100%' }}>
      <div style={{ background: '#FFF', padding: '16px 20px 0', borderBottom: '1px solid #E5E5EA' }}>
        <h1 style={{ margin: '0 0 14px', fontSize: kidsMode ? 24 : 20, fontWeight: 700, color: '#1C1C1E' }}>📅 Flugkalender</h1>
        {/* Month selector */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 14, scrollbarWidth: 'none' }}>
          {MONTHS_SHORT.map((m, i) => (
            <button key={m} onClick={() => setActiveMonth(i)} style={{
              flexShrink: 0, minWidth: 44, padding: '8px 10px', borderRadius: 12, border: 'none',
              cursor: 'pointer', fontFamily: 'inherit', fontSize: kidsMode ? 14 : 12, fontWeight: 600,
              background: activeMonth === i ? '#1C1C1E' : '#F2F2F7',
              color: activeMonth === i ? '#FFF' : '#636366',
              transition: 'all 0.2s'
            }}>{m}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 20px' }}>
        {/* Month header */}
        <div style={{ marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: kidsMode ? 22 : 18, fontWeight: 700, color: '#1C1C1E' }}>
            {MONTHS_FULL[activeMonth]}
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: kidsMode ? 16 : 14, color: '#636366' }}>
            {active.length === 0
              ? 'In diesem Monat fliegt kein Falter in unserer Liste.'
              : `${active.length} Falter ${kidsMode ? 'fliegt/fliegen jetzt!' : 'auf dem Flügel'}`}
          </p>
        </div>

        {/* Visual year strip */}
        <div style={{ background: '#FFF', borderRadius: 16, padding: '14px 16px', marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: kidsMode ? 14 : 12, fontWeight: 600, color: '#8E8E93', marginBottom: 10 }}>JAHRESÜBERSICHT</div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ borderCollapse: 'separate', borderSpacing: '3px 3px', minWidth: '100%' }}>
              <thead>
                <tr>
                  <td style={{ fontSize: 10, color: '#8E8E93', paddingRight: 6, whiteSpace: 'nowrap', minWidth: 80 }}></td>
                  {MONTHS_SHORT.map((m, i) => (
                    <td key={m} style={{ fontSize: 10, textAlign: 'center', color: i === activeMonth ? '#1C1C1E' : '#C7C7CC', fontWeight: i === activeMonth ? 700 : 400, minWidth: 20 }}>{m}</td>
                  ))}
                </tr>
              </thead>
              <tbody>
                {window.BUTTERFLIES.map(b => (
                  <tr key={b.id}>
                    <td style={{ fontSize: 10, color: '#636366', whiteSpace: 'nowrap', paddingRight: 6, cursor: 'pointer' }} onClick={() => onSelectButterfly(b)}>
                      {b.name.length > 14 ? b.name.slice(0, 13) + '…' : b.name}
                    </td>
                    {Array.from({length: 12}, (_, i) => (
                      <td key={i}>
                        <div style={{
                          width: 18, height: 14, borderRadius: 3,
                          background: b.flightMonths.includes(i + 1) ? b.color1 : '#F0F0F0',
                          border: i === activeMonth ? '2px solid #1C1C1E' : 'none',
                          transition: 'background 0.2s'
                        }}/>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Active butterflies */}
        {active.length > 0 && (
          <>
            <h3 style={{ margin: '0 0 10px', fontSize: kidsMode ? 17 : 15, fontWeight: 700, color: '#34C759' }}>✓ Jetzt zu sehen</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              {active.map(b => (
                <button key={b.id} onClick={() => onSelectButterfly(b)} style={{
                  background: '#FFF', border: 'none', borderRadius: 14, padding: '12px 14px',
                  display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', fontFamily: 'inherit',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)', textAlign: 'left'
                }}>
                  <div style={{ width: 48, height: 36, flexShrink: 0 }}><ButterflyIllustration id={b.id} /></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: kidsMode ? 16 : 14, fontWeight: 600, color: '#1C1C1E' }}>{b.name}</div>
                    <div style={{ fontSize: 12, color: '#636366', fontStyle: 'italic' }}>{b.latin}</div>
                  </div>
                  <div style={{ width: 10, height: 10, borderRadius: 100, background: '#34C759' }} />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}

// ─── TIPPS ──────────────────────────────────────────────────────────────────
const TIPPS = [
  { icon: '🌸', title: 'Blühende Pflanzen', text: 'Pflanze heimische Wildblumen: Lavendel, Distel, Flockenblume, Margerite, Schafgarbe. Sie bieten Nektar für viele Falter.' },
  { icon: '🌿', title: 'Brennnesseln lassen', text: 'Die Brennnessel ist Wirtspflanze für Tagpfauenauge, Kleinen Fuchs, Admiral und Landkärtchen. Lass eine Ecke stehen!' },
  { icon: '✂️', title: 'Weniger mähen', text: 'Mäh Wiesen und Wegränder nicht überall und nicht zu früh. Abgestufte Mahd schützt Raupen, Puppen und Eier.' },
  { icon: '🚫', title: 'Keine Pestizide', text: 'Verzichte im Garten auf Insektizide und Herbizide. Sie töten nicht nur Schädlinge, sondern auch Schmetterlinge.' },
  { icon: '🍂', title: 'Totholz und Laub', text: 'Lasse Komposthaufen, Totholz und Laubhaufen liegen. Dort überwintern Falter, Raupen und Puppen.' },
  { icon: '🌳', title: 'Hecken pflanzen', text: 'Einheimische Hecken mit Faulbaum, Kreuzdorn, Schlehe und Weißdorn bieten Lebensraum und Nahrung.' },
  { icon: '💧', title: 'Feuchte Bereiche', text: 'Bachufer und feuchte Wiesen nicht entwässern. Sie sind Lebensraum für seltene Falter wie den Mädesüss-Perlmutterfalter.' },
  { icon: '☀️', title: 'Sonnenplätze schaffen', text: 'Schmetterlinge brauchen warme, windgeschützte Plätze zum Aufwärmen. Flache Steine und südexponierte Böschungen helfen.' },
];

function Tipps({ kidsMode }) {
  return (
    <div style={{ background: '#F2F2F7', minHeight: '100%' }}>
      <div style={{ background: '#FFF', padding: '16px 20px 16px', borderBottom: '1px solid #E5E5EA' }}>
        <h1 style={{ margin: 0, fontSize: kidsMode ? 24 : 20, fontWeight: 700, color: '#1C1C1E' }}>🌿 Lebensraum schützen</h1>
      </div>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #1A7F3C, #34C759)', padding: '24px 20px', margin: 0 }}>
        <h2 style={{ color: '#FFF', fontSize: kidsMode ? 22 : 18, fontWeight: 700, margin: '0 0 8px' }}>
          {kidsMode ? 'Was kannst du tun?' : 'Schmetterlinge brauchen uns'}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: kidsMode ? 17 : 15, margin: 0, lineHeight: 1.5 }}>
          {kidsMode
            ? 'Schmetterlinge verschwinden, weil viele Blumen und wilde Pflanzen fehlen. Aber du kannst helfen!'
            : 'In den letzten 50 Jahren sind viele Schmetterlingsarten in der Schweiz seltener geworden. Mit einfachen Massnahmen kannst du helfen.'}
        </p>
      </div>

      <div style={{ padding: '16px 20px' }}>
        {/* Tip cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {TIPPS.map((t, i) => (
            <div key={i} style={{ background: '#FFF', borderRadius: 16, padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 28, lineHeight: 1, flexShrink: 0 }}>{t.icon}</div>
              <div>
                <div style={{ fontSize: kidsMode ? 17 : 15, fontWeight: 700, color: '#1C1C1E', marginBottom: 4 }}>{t.title}</div>
                <div style={{ fontSize: kidsMode ? 15 : 13, color: '#3C3C43', lineHeight: 1.55 }}>{t.text}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ background: '#E8F9EE', borderRadius: 16, padding: '18px 20px', marginTop: 16, border: '1px solid #34C75944', textAlign: 'center' }}>
          <div style={{ fontSize: kidsMode ? 17 : 15, fontWeight: 700, color: '#1A7F3C', marginBottom: 6 }}>
            {kidsMode ? '🦋 Mach mit!' : 'Jetzt aktiv werden'}
          </div>
          <div style={{ fontSize: kidsMode ? 15 : 13, color: '#1C1C1E', lineHeight: 1.5 }}>
            {kidsMode
              ? 'Erzähle deiner Familie und deinen Freunden, wie wichtig Schmetterlinge sind!'
              : 'Melde deine Beobachtungen in der Mitmachen-Seite und trage zur Forschung bei.'}
          </div>
        </div>
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}

// ─── MITMACHEN ───────────────────────────────────────────────────────────────
function Mitmachen({ kidsMode }) {
  const [form, setForm] = React.useState({ butterfly: '', count: 1, location: '', date: new Date().toISOString().slice(0, 10), note: '' });
  const [submitted, setSubmitted] = React.useState(false);
  const [sightings, setSightings] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('bf_sightings') || '[]'); } catch { return []; }
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.butterfly) return;
    const b = window.BUTTERFLIES.find(b => b.id === form.butterfly);
    const entry = { ...form, name: b?.name || form.butterfly, id: Date.now() };
    const updated = [entry, ...sightings].slice(0, 20);
    setSightings(updated);
    localStorage.setItem('bf_sightings', JSON.stringify(updated));
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ butterfly: '', count: 1, location: '', date: new Date().toISOString().slice(0, 10), note: '' }); }, 2500);
  }

  return (
    <div style={{ background: '#F2F2F7', minHeight: '100%' }}>
      <div style={{ background: '#FFF', padding: '16px 20px 16px', borderBottom: '1px solid #E5E5EA' }}>
        <h1 style={{ margin: 0, fontSize: kidsMode ? 24 : 20, fontWeight: 700, color: '#1C1C1E' }}>🔭 Mitmachen</h1>
      </div>

      <div style={{ padding: '16px 20px' }}>
        {/* Intro */}
        <div style={{ background: 'linear-gradient(135deg, #0050C8, #4090FF)', borderRadius: 16, padding: '18px 20px', marginBottom: 16, color: '#FFF' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: kidsMode ? 20 : 17, fontWeight: 700 }}>
            {kidsMode ? 'Du bist Schmetterlingsforscher!' : 'Citizen Science'}
          </h2>
          <p style={{ margin: 0, fontSize: kidsMode ? 16 : 14, lineHeight: 1.5, opacity: 0.95 }}>
            {kidsMode
              ? 'Wenn du einen Schmetterling siehst, kannst du ihn hier eintragen. Forscher nutzen solche Beobachtungen, um Schmetterlinge zu schützen!'
              : 'Trage deine Beobachtungen ein. Schmetterlingszählungen helfen Forschenden zu verstehen, wie es den Faltern geht.'}
          </p>
        </div>

        {/* Form */}
        <div style={{ background: '#FFF', borderRadius: 16, padding: '18px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: 16 }}>
          <h3 style={{ margin: '0 0 14px', fontSize: kidsMode ? 18 : 16, fontWeight: 700, color: '#1C1C1E' }}>
            {kidsMode ? '📝 Beobachtung eintragen' : 'Beobachtung eintragen'}
          </h3>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div style={{ fontSize: 56, marginBottom: 10 }}>🎉</div>
              <div style={{ fontSize: kidsMode ? 20 : 17, fontWeight: 700, color: '#34C759' }}>
                {kidsMode ? 'Super! Danke für deine Beobachtung!' : 'Gespeichert! Danke!'}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {[
                { label: kidsMode ? 'Welcher Schmetterling?' : 'Art', type: 'select', key: 'butterfly', required: true },
                { label: kidsMode ? 'Wie viele hast du gesehen?' : 'Anzahl', type: 'number', key: 'count' },
                { label: kidsMode ? 'Wo warst du?' : 'Ort', type: 'text', key: 'location', placeholder: 'z.B. Garten, Wiese, Park…' },
                { label: kidsMode ? 'Wann?' : 'Datum', type: 'date', key: 'date' },
              ].map(field => (
                <div key={field.key} style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: kidsMode ? 15 : 13, fontWeight: 600, color: '#636366', marginBottom: 6 }}>{field.label}</label>
                  {field.type === 'select' ? (
                    <select value={form[field.key]} onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))} required style={{
                      width: '100%', padding: '11px 14px', borderRadius: 12, border: '1.5px solid #E5E5EA',
                      fontSize: kidsMode ? 17 : 15, fontFamily: 'inherit', background: '#F2F2F7', outline: 'none', boxSizing: 'border-box'
                    }}>
                      <option value="">Schmetterling auswählen…</option>
                      {window.BUTTERFLIES.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  ) : (
                    <input type={field.type} value={form[field.key]}
                      onChange={e => setForm(f => ({ ...f, [field.key]: field.type === 'number' ? Math.max(1, parseInt(e.target.value) || 1) : e.target.value }))}
                      placeholder={field.placeholder || ''} min={field.type === 'number' ? 1 : undefined}
                      style={{ width: '100%', padding: '11px 14px', borderRadius: 12, border: '1.5px solid #E5E5EA', fontSize: kidsMode ? 17 : 15, fontFamily: 'inherit', background: '#F2F2F7', outline: 'none', boxSizing: 'border-box' }}
                    />
                  )}
                </div>
              ))}
              <button type="submit" disabled={!form.butterfly} style={{
                width: '100%', padding: kidsMode ? '16px' : '13px', background: form.butterfly ? '#1C1C1E' : '#C7C7CC',
                color: '#FFF', border: 'none', borderRadius: 12, fontSize: kidsMode ? 18 : 16, fontWeight: 700,
                cursor: form.butterfly ? 'pointer' : 'not-allowed', fontFamily: 'inherit', transition: 'background 0.2s'
              }}>
                {kidsMode ? 'Eintragen! 🦋' : 'Beobachtung speichern'}
              </button>
            </form>
          )}
        </div>

        {/* Past sightings */}
        {sightings.length > 0 && (
          <div>
            <h3 style={{ margin: '0 0 10px', fontSize: kidsMode ? 17 : 15, fontWeight: 700, color: '#1C1C1E' }}>
              {kidsMode ? '📋 Deine Beobachtungen' : 'Deine letzten Beobachtungen'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {sightings.slice(0, 5).map(s => {
                const b = window.BUTTERFLIES.find(b => b.id === s.butterfly);
                return (
                  <div key={s.id} style={{ background: '#FFF', borderRadius: 12, padding: '12px 14px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', gap: 12, alignItems: 'center' }}>
                    {b && <div style={{ width: 40, height: 30, flexShrink: 0 }}><ButterflyIllustration id={b.id} /></div>}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: kidsMode ? 15 : 14, fontWeight: 600, color: '#1C1C1E' }}>{s.name}</div>
                      <div style={{ fontSize: 12, color: '#8E8E93' }}>{s.count}× · {s.location || '–'} · {s.date}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}

Object.assign(window, { Kalender, Tipps, Mitmachen });
