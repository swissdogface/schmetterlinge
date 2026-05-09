// screen-galerie.jsx – Galerie + Detailansicht

function Galerie({ onSelect, kidsMode }) {
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState('alle');
  const families = ['alle', 'Edelfalter', 'Weißlinge', 'Augenfalter', 'Bläulinge', 'Ritterfalter'];
  const filtered = window.BUTTERFLIES.filter(b => {
    const q = search.toLowerCase();
    const matchSearch = !q || b.name.toLowerCase().includes(q) || b.latin.toLowerCase().includes(q);
    const matchFamily = filter === 'alle' || b.family === filter;
    return matchSearch && matchFamily;
  });

  return (
    <div style={{ background: '#F2F2F7', minHeight: '100%' }}>
      {/* Header */}
      <div style={{ background: '#FFF', padding: '16px 20px 0', borderBottom: '1px solid #E5E5EA' }}>
        <h1 style={{ margin: '0 0 12px', fontSize: kidsMode ? 26 : 22, fontWeight: 700, color: '#1C1C1E' }}>
          🦋 Schmetterlinge
        </h1>
        {/* Search */}
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 15, color: '#8E8E93' }}>🔍</span>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Name oder Art suchen…"
            style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px 10px 36px', borderRadius: 12, border: '1px solid #E5E5EA', fontSize: kidsMode ? 17 : 15, background: '#F2F2F7', outline: 'none', fontFamily: 'inherit' }}
          />
        </div>
        {/* Family filter pills */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 14, scrollbarWidth: 'none' }}>
          {families.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              flexShrink: 0, padding: '6px 14px', borderRadius: 100, border: 'none', cursor: 'pointer',
              background: filter === f ? '#1C1C1E' : '#F2F2F7',
              color: filter === f ? '#FFF' : '#1C1C1E',
              fontSize: kidsMode ? 15 : 13, fontWeight: filter === f ? 600 : 400, fontFamily: 'inherit',
              transition: 'all 0.2s'
            }}>{f}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ padding: 16, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12 }}>
        {filtered.map(b => (
          <button key={b.id} onClick={() => onSelect(b)} style={{
            background: '#FFF', border: 'none', borderRadius: 16, overflow: 'hidden',
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)', cursor: 'pointer', textAlign: 'left', padding: 0,
            transition: 'transform 0.15s, box-shadow 0.15s'
          }}
          onMouseDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
          onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
          onTouchStart={e => e.currentTarget.style.transform = 'scale(0.97)'}
          onTouchEnd={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            {/* Illustration */}
            <div style={{ background: `linear-gradient(135deg, ${b.color1}, ${b.color2})`, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 8 }}>
              <div style={{ width: 120, height: 90 }}>
                <ButterflyIllustration id={b.id} />
              </div>
            </div>
            {/* Info */}
            <div style={{ padding: '10px 12px 12px' }}>
              <div style={{ fontSize: kidsMode ? 15 : 13, fontWeight: 700, color: '#1C1C1E', lineHeight: 1.2, marginBottom: 2 }}>{b.name}</div>
              <div style={{ fontSize: kidsMode ? 13 : 11, color: '#636366', fontStyle: 'italic', marginBottom: 6 }}>{b.latin}</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11, background: b.rarityLevel === 0 ? '#E8F9EE' : '#FFF3E0', color: b.rarityLevel === 0 ? '#1A7F3C' : '#E65100', padding: '2px 8px', borderRadius: 100, fontWeight: 500 }}>
                  {b.rarity}
                </span>
                <span style={{ fontSize: 11, background: '#F2F2F7', color: '#636366', padding: '2px 8px', borderRadius: 100 }}>
                  {b.wingspan}
                </span>
              </div>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 40, color: '#8E8E93' }}>
            Kein Schmetterling gefunden 🔍
          </div>
        )}
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}

const MONTHS = ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];

function ButterflyDetail({ butterfly: b, onBack, kidsMode }) {
  const [tab, setTab] = React.useState('info');
  const tabs = [{ id: 'info', label: 'Info' }, { id: 'leben', label: 'Leben' }, { id: 'schutz', label: 'Schutz' }];

  return (
    <div style={{ background: '#F2F2F7', minHeight: '100%' }}>
      {/* Hero */}
      <div style={{ background: `linear-gradient(160deg, ${b.color1}, ${b.color2})`, padding: '0 0 24px', position: 'relative' }}>
        <button onClick={onBack} style={{
          position: 'absolute', top: 16, left: 16, background: 'rgba(0,0,0,0.2)', border: 'none',
          borderRadius: 100, width: 36, height: 36, cursor: 'pointer', color: '#FFF', fontSize: 18,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>←</button>
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 20 }}>
          <div style={{ width: 200, height: 150 }}>
            <ButterflyIllustration id={b.id} />
          </div>
        </div>
        <div style={{ padding: '0 20px', color: b.textColor }}>
          <h1 style={{ margin: '8px 0 4px', fontSize: kidsMode ? 30 : 26, fontWeight: 800 }}>{b.name}</h1>
          <div style={{ fontSize: kidsMode ? 16 : 14, opacity: 0.85, fontStyle: 'italic', marginBottom: 4 }}>{b.latin}</div>
          <div style={{ fontSize: kidsMode ? 15 : 13, opacity: 0.8 }}>{b.family} · {b.wingspan} Spannweite</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: '#FFF', display: 'flex', borderBottom: '1px solid #E5E5EA' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, padding: '12px 4px', border: 'none', background: 'transparent', cursor: 'pointer',
            fontSize: kidsMode ? 16 : 14, fontWeight: tab === t.id ? 700 : 400, fontFamily: 'inherit',
            color: tab === t.id ? b.color1 : '#636366',
            borderBottom: tab === t.id ? `2.5px solid ${b.color1}` : '2.5px solid transparent',
            transition: 'all 0.2s'
          }}>{t.label}</button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ padding: '16px 20px' }}>
        {tab === 'info' && (
          <div>
            {/* Fun fact card */}
            <div style={{ background: `linear-gradient(135deg, ${b.color1}22, ${b.color2}22)`, border: `1px solid ${b.color1}44`, borderRadius: 16, padding: '14px 16px', marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: b.color1, marginBottom: 6 }}>💡 Wusstest du?</div>
              <div style={{ fontSize: kidsMode ? 16 : 14, color: '#1C1C1E', lineHeight: 1.5 }}>{b.funFact}</div>
            </div>
            {/* Description */}
            <div style={{ background: '#FFF', borderRadius: 16, padding: '16px', marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <p style={{ margin: 0, fontSize: kidsMode ? 17 : 15, color: '#1C1C1E', lineHeight: 1.65 }}>
                {kidsMode ? b.kidDesc : b.desc}
              </p>
            </div>
            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { label: 'Flügelspannweite', value: b.wingspan },
                { label: 'Häufigkeit', value: b.rarity },
                { label: 'Generationen', value: `${b.generations}×  pro Jahr` },
                { label: 'Überwinterung', value: b.overwinters },
              ].map(({ label, value }) => (
                <div key={label} style={{ background: '#FFF', borderRadius: 12, padding: '12px 14px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: 11, color: '#8E8E93', marginBottom: 4, fontWeight: 500 }}>{label}</div>
                  <div style={{ fontSize: kidsMode ? 15 : 14, fontWeight: 600, color: '#1C1C1E' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'leben' && (
          <div>
            {/* Flight calendar */}
            <div style={{ background: '#FFF', borderRadius: 16, padding: '16px', marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <h3 style={{ margin: '0 0 14px', fontSize: kidsMode ? 17 : 15, fontWeight: 700 }}>📅 Flugzeit</h3>
              <div style={{ display: 'flex', gap: 3 }}>
                {MONTHS.map((m, i) => {
                  const active = b.flightMonths.includes(i + 1);
                  return (
                    <div key={m} style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ height: 28, background: active ? b.color1 : '#F2F2F7', borderRadius: 6, marginBottom: 4, transition: 'background 0.2s' }} />
                      <div style={{ fontSize: 9, color: active ? b.color1 : '#C7C7CC', fontWeight: active ? 700 : 400 }}>{m}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            {/* Habitat */}
            <div style={{ background: '#FFF', borderRadius: 16, padding: '16px', marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <h3 style={{ margin: '0 0 10px', fontSize: kidsMode ? 17 : 15, fontWeight: 700 }}>🌿 Lebensraum</h3>
              <p style={{ margin: 0, fontSize: kidsMode ? 16 : 14, color: '#3C3C43', lineHeight: 1.5 }}>{b.habitat}</p>
            </div>
            {/* Food plants */}
            <div style={{ background: '#FFF', borderRadius: 16, padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <h3 style={{ margin: '0 0 10px', fontSize: kidsMode ? 17 : 15, fontWeight: 700 }}>🐛 Raupe frisst</h3>
              <p style={{ margin: '0 0 12px', fontSize: kidsMode ? 16 : 14, color: '#3C3C43', lineHeight: 1.5 }}>{b.foodPlant}</p>
              <h3 style={{ margin: '0 0 10px', fontSize: kidsMode ? 17 : 15, fontWeight: 700 }}>🌸 Falter trinkt Nektar von</h3>
              <p style={{ margin: 0, fontSize: kidsMode ? 16 : 14, color: '#3C3C43', lineHeight: 1.5 }}>{b.nectarPlants}</p>
            </div>
          </div>
        )}

        {tab === 'schutz' && (
          <div>
            <div style={{ background: '#E8F9EE', borderRadius: 16, padding: '16px', marginBottom: 12, border: '1px solid #34C75944' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#1A7F3C', marginBottom: 8 }}>🌱 Was du tun kannst</div>
              <p style={{ margin: 0, fontSize: kidsMode ? 17 : 15, color: '#1C1C1E', lineHeight: 1.65 }}>{b.tip}</p>
            </div>
            {b.migrant && (
              <div style={{ background: '#FFF3E0', borderRadius: 16, padding: '16px', marginBottom: 12, border: '1px solid #FF950044' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#E65100', marginBottom: 8 }}>✈️ Wanderfalter</div>
                <p style={{ margin: 0, fontSize: kidsMode ? 16 : 14, color: '#1C1C1E', lineHeight: 1.5 }}>
                  Dieser Schmetterling ist ein Wanderfalter. Er kommt jedes Jahr aus wärmeren Regionen zu uns.
                </p>
              </div>
            )}
            <div style={{ background: '#FFF', borderRadius: 16, padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#636366', marginBottom: 12 }}>ALLGEMEINE TIPPS</div>
              {[
                'Keine Pestizide und Herbizide im Garten verwenden',
                'Wildblumenwiesen anlegen oder bestehende schonen',
                'Brennnesseln als wichtige Wirtspflanze stehen lassen',
                'Komposthaufen und tote Holzstücke als Verstecke belassen',
              ].map((tip, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 10, alignItems: 'flex-start' }}>
                  <div style={{ width: 22, height: 22, borderRadius: 100, background: '#E8F9EE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 13 }}>✓</div>
                  <div style={{ fontSize: kidsMode ? 15 : 13, color: '#3C3C43', lineHeight: 1.5 }}>{tip}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}

Object.assign(window, { Galerie, ButterflyDetail });
