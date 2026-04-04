import { useState, useEffect } from 'react'

function App() {
  const [basvurular, setBasvurular] = useState([]);
  const [yeniSirket, setYeniSirket] = useState('');
  const [yeniPozisyon, setYeniPozisyon] = useState('');
  const [yeniPlatform, setYeniPlatform] = useState('');
  const [yeniTarih, setYeniTarih] = useState('');
  const [yeniNot, setYeniNot] = useState('');

  const [duzenlenenNotId, setDuzenlenenNotId] = useState(null);
  const [geciciNot, setGeciciNot] = useState('');
  const [acikMenuId, setAcikMenuId] = useState(null);

  const API_URL = "http://51.20.4.217:5000/api/Applications";

  const verileriGetir = () => {
    fetch(API_URL).then(res => res.json()).then(data => setBasvurular(data));
  };

  useEffect(() => { verileriGetir(); }, []);

  const basvuruEkle = (e) => {
    e.preventDefault();
    const veri = { 
      companyName: yeniSirket, role: yeniPozisyon, platform: yeniPlatform, 
      deadline: yeniTarih, notes: yeniNot, status: "Başvuruldu" 
    };

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(veri)
    }).then(() => {
      setYeniSirket(''); setYeniPozisyon(''); setYeniPlatform(''); setYeniTarih(''); setYeniNot('');
      verileriGetir();
    });
  };

  const durumGuncelle = (id, yeniDurum, mevcutVeri) => {
    fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...mevcutVeri, status: yeniDurum })
    }).then(() => { setAcikMenuId(null); verileriGetir(); });
  };

  const notuGuncelle = (id, mevcutVeri) => {
    fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...mevcutVeri, notes: geciciNot })
    }).then(() => { setDuzenlenenNotId(null); verileriGetir(); });
  };

  const sil = (id) => {
    if(window.confirm("Bu başvuruyu silmek istediğine emin misin?")) {
      fetch(`${API_URL}/${id}`, { method: 'DELETE' }).then(() => verileriGetir());
    }
  };

  // --- DURUM RENKLERİ VE STİLLERİ ---
  const getStatusInfo = (status) => {
    switch(status) {
      case 'Test Aşamasında': return { color: '#00d2ff', grad: 'linear-gradient(45deg, #00d2ff, #3a7bd5)' };
      case 'Mülakat Aşamasında': return { color: '#a8ff78', grad: 'linear-gradient(45deg, #a8ff78, #00b09b)' };
      case 'Reddedildi': return { color: '#ff416c', grad: 'linear-gradient(45deg, #ff416c, #ff4b2b)' };
      default: return { color: '#f8ff00', grad: 'linear-gradient(45deg, #f8ff00, #fbb034)' };
    }
  };

  const formatDeadline = (dateString) => {
    if (!dateString) return null;
    const deadlineDate = new Date(dateString);
    const now = new Date();
    now.setHours(0,0,0,0);
    deadlineDate.setHours(0,0,0,0);
    const formattedDate = deadlineDate.toLocaleDateString('tr-TR');
    const diffDays = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24));
    return { 
      formattedDate, 
      text: diffDays > 0 ? `(${diffDays} gün kaldı)` : (diffDays === 0 ? "(Bugün!)" : "(Bitti)") 
    };
  };

  return (
    <div style={{ padding: '20px 40px', backgroundColor: '#0f0f12', minHeight: '100vh', color: '#e0e0e0', fontFamily: 'Arial' }}>
      
      {/* BAŞLIK */}
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', margin: '0 0 25px 0', background: 'linear-gradient(to right, #646cff, #af40ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', padding: '10px 0' }}>
        Kariyer Yolculuğum
      </h1>

      {/* FORM ALANI */}
      <div style={{ background: '#1c1c24', padding: '25px', borderRadius: '20px', marginBottom: '35px', border: '1px solid #333' }}>
        <h3 style={{ textAlign: 'center', color: '#646cff', marginBottom: '20px', marginTop: 0 }}>Yeni Fırsat Ekle</h3>
        <form onSubmit={basvuruEkle} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
            <div style={{ flex: '1', minWidth: '180px' }}><label style={labelStyle}>Şirket Adı</label><input value={yeniSirket} onChange={e => setYeniSirket(e.target.value)} required style={inputStyle} /></div>
            <div style={{ flex: '1', minWidth: '180px' }}><label style={labelStyle}>Pozisyon</label><input value={yeniPozisyon} onChange={e => setYeniPozisyon(e.target.value)} required style={inputStyle} /></div>
            <div style={{ flex: '1', minWidth: '180px' }}><label style={labelStyle}>Platform</label><input value={yeniPlatform} onChange={e => setYeniPlatform(e.target.value)} required style={inputStyle} /></div>
            <div style={{ flex: '1', minWidth: '180px' }}><label style={labelStyle}>Son Tarih</label><input type="date" value={yeniTarih} onChange={e => setYeniTarih(e.target.value)} style={inputStyle} /></div>
          </div>
          <div style={{ width: '100%' }}><label style={labelStyle}>Notlar</label><textarea value={yeniNot} onChange={e => setYeniNot(e.target.value)} style={{ ...inputStyle, height: '70px', resize: 'none' }} /></div>
          <button type="submit" style={gradientButtonStyle}>Ekle</button>
        </form>
      </div>

      {/* LİSTELEME ALANI */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {basvurular.map(b => {
          const d = formatDeadline(b.deadline);
          const sInfo = getStatusInfo(b.status);
          
          return (
            <div key={b.id} style={{ background: '#1c1c24', borderRadius: '15px', padding: '25px', borderLeft: `6px solid ${sInfo.color}`, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              
              {/* TOMBİŞ X (Sağ Üstte Çakılı) */}
              <button onClick={() => sil(b.id)} style={tombisXStyle}>×</button>
              
              <div style={{ flex: '1', paddingRight: '40px' }}>
                <h2 style={{ margin: '0 0 10px 0' }}>{b.companyName}</h2>
                <div style={{ display: 'flex', gap: '20px', fontSize: '0.95rem', color: '#bbb' }}>
                  <span>Pozisyon: <strong>{b.role}</strong></span>
                  <span>Platform: <strong>{b.platform}</strong></span>
                  {d && <span>Deadline: <strong>{d.formattedDate}</strong> <span style={{ color: '#ff4b2b', fontWeight: 'bold' }}>{d.text}</span></span>}
                </div>
                
                <div style={{ marginTop: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {duzenlenenNotId === b.id ? (
                    <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
                      <input value={geciciNot} onChange={e => setGeciciNot(e.target.value)} style={inputStyle} />
                      <button onClick={() => notuGuncelle(b.id, b)} style={{ background: 'linear-gradient(45deg, #a8ff78, #00b09b)', color: '#000', border: 'none', borderRadius: '8px', padding: '8px 15px', cursor: 'pointer', fontWeight: 'bold' }}>Bitti</button>
                    </div>
                  ) : (
                    <div style={{ background: '#252530', padding: '10px', borderRadius: '8px', fontSize: '0.9rem', width: '95%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontStyle: 'italic', color: '#aaa' }}>{b.notes || "Not eklenmemiş..."}</span>
                      <span onClick={() => { setDuzenlenenNotId(b.id); setGeciciNot(b.notes || ''); }} style={{ cursor: 'pointer', opacity: 0.6, fontSize: '1.2rem' }}>✎</span>
                    </div>
                  )}
                </div>
              </div>

              {/* DURUM SEÇİCİ */}
              <div style={{ position: 'relative', marginTop: '20px' }}>
                <div onClick={() => setAcikMenuId(acikMenuId === b.id ? null : b.id)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 15px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', border: '1px solid #333' }}>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: sInfo.grad }}></span>
                  <span style={{ color: sInfo.color, fontWeight: 'bold', fontSize: '1rem' }}>{b.status}</span>
                </div>
                {acikMenuId === b.id && (
                  <div style={dropdownStyle}>
                    {['Başvuruldu', 'Test Aşamasında', 'Mülakat Aşamasında', 'Reddedildi'].map(s => (
                      <div key={s} onClick={() => durumGuncelle(b.id, s, b)} style={{ padding: '12px', cursor: 'pointer', borderBottom: '1px solid #333', color: '#fff', fontSize: '0.9rem' }}>{s}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  )
}

const labelStyle = { display: 'block', marginBottom: '8px', fontSize: '0.95rem', color: '#888', fontWeight: '600' };
const inputStyle = { width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #333', backgroundColor: '#252530', color: '#fff', outline: 'none', boxSizing: 'border-box' };
const gradientButtonStyle = { padding: '15px', borderRadius: '12px', border: 'none', background: 'linear-gradient(45deg, #646cff, #af40ff)', color: 'white', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.1rem', marginTop: '10px' };
const dropdownStyle = { position: 'absolute', top: '50px', right: '0', background: '#1c1c24', border: '1px solid #333', borderRadius: '10px', zIndex: 100, width: '180px', boxShadow: '0 10px 20px rgba(0,0,0,0.5)' };
const tombisXStyle = { position: 'absolute', top: '10px', right: '15px', background: 'none', border: 'none', color: '#ff4b2b', fontSize: '2.2rem', cursor: 'pointer', fontWeight: '900', lineHeight: '1', padding: '0' };

export default App