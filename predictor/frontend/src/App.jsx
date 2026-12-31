import React from 'react'
import ScreeningTool from './components/ScreeningTool'
import Dashboard from './components/Dashboard'
import Results from './components/Results'
import DiseaseLookup from './components/DiseaseLookup'
import WoundAnalyzer from './components/WoundAnalyzer'
import MaternalHealth from './components/MaternalHealth'
import VoiceSymptomChecker from './components/VoiceSymptomChecker'
import HealthRecords from './components/HealthRecords'
import EmergencyAlert from './components/EmergencyAlert'
import { translations } from './translations'
import { API_BASE_URL } from './config'
import hospitalBg from './assets/hospital-bg.jpg'
import hospitalHero from './assets/hospital-hero.jpg'
import hospitalCare from './assets/hospital-care.jpg'
import hospitalMaternal from './assets/hospital-maternal.jpg'

function App() {
  const [lang, setLang] = React.useState('en')
  const t = translations[lang]
  const [view, setView] = React.useState('home')
  const [predictionData, setPredictionData] = React.useState(null)
  const [loading, setLoading] = React.useState(false)

  // --- Background Auto-Sync ---
  React.useEffect(() => {
    const syncOfflineRecords = async () => {
      const history = JSON.parse(localStorage.getItem('health_predictor_history') || '[]')
      const unsynced = history.filter(h => h.status === 'pending_sync')

      for (const record of unsynced) {
        await attemptAutoSync(record)
      }
    }

    const interval = setInterval(syncOfflineRecords, 10000)
    return () => clearInterval(interval)
  }, [])

  const attemptAutoSync = async (record) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record.patient),
      })
      
      if (response.ok) {
        const data = await response.json()
        const history = JSON.parse(localStorage.getItem('health_predictor_history') || '[]')
        const updatedHistory = history.map(h => {
          if (h.date === record.date) {
            // Merge AI results & remove pending status
            return { ...data, date: h.date, patient: h.patient, status: 'synced' }
          }
          return h
        })
        localStorage.setItem('health_predictor_history', JSON.stringify(updatedHistory))
        console.log(`✅ Health Predictor Sync: Record from ${new Date(record.date).toLocaleTimeString()} synced.`)
      }
    } catch {
      // Background fail is silent - it will retry next interval
    }
  }

    const calculateOfflineRisk = (data) => {
      const age = parseFloat(data.age || 0)
      const weight = parseFloat(data.weight || 0)
      const systolic = parseFloat(data.systolic || 0)
      const diastolic = parseFloat(data.diastolic || 0)
      const glucose = parseFloat(data.glucose || 0)
      const hemoglobin = parseFloat(data.hemoglobin || 0)

      // Heart Risk Logic
      let heartScore = 10
      if (systolic > 140) heartScore += 30
      if (diastolic > 90) heartScore += 20
      if (age > 50) heartScore += 15
      heartScore = Math.min(heartScore, 95)
      const heartLevel = heartScore > 70 ? "High" : (heartScore > 40 ? "Moderate" : "Low")
      const heartColor = heartScore > 70 ? "red" : (heartScore > 40 ? "yellow" : "green")

      // Diabetes Logic
      let diabetesScore = 15
      if (glucose > 140) diabetesScore += 40
      if (glucose > 180) diabetesScore += 30
      if (weight > 80) diabetesScore += 10
      if (weight > 100) diabetesScore += 10
      diabetesScore = Math.min(diabetesScore, 95)
      const diabetesLevel = diabetesScore > 70 ? "High" : (diabetesScore > 40 ? "Moderate" : "Low")
      const diabetesColor = diabetesScore > 70 ? "red" : (diabetesScore > 40 ? "yellow" : "green")

      // Anemia Logic
      let anemiaScore = 10
      if (hemoglobin < 12) anemiaScore += 40
      if (hemoglobin < 10) anemiaScore += 40
      anemiaScore = Math.min(anemiaScore, 95)
      const anemiaLevel = anemiaScore > 70 ? "High" : (anemiaScore > 40 ? "Moderate" : "Low")
      const anemiaColor = anemiaScore > 70 ? "red" : (anemiaScore > 40 ? "yellow" : "green")

      return {
        heart: { level: heartLevel, percent: heartScore, color: heartColor, why: `Offline: Based on BP ${systolic}/${diastolic} and age ${age}.` },
        diabetes: { level: diabetesLevel, percent: diabetesScore, color: diabetesColor, why: `Offline: Based on Glucose ${glucose}mg/dL.` },
        anemia: { level: anemiaLevel, percent: anemiaScore, color: anemiaColor, why: `Offline: Based on Hb ${hemoglobin}g/dL.` },
        overall_status: (heartLevel === "High" || diabetesLevel === "High" || anemiaLevel === "High") ? "Critical" : "Stable",
        overall_color: (heartLevel === "High" || diabetesLevel === "High" || anemiaLevel === "High") ? "red" : "green",
        recommendations: ["OFFLINE MODE: AI Prediction based on local clinical rules.", "Connect to internet for full Gemini Vision analysis."],
        prescriptions: [],
        hospitals: [],
        nutrition: [],
        schemes: [],
        isOffline: true
      }
    }

    const handlePredict = async (formData) => {
      setLoading(true)
      try {
        const response = await fetch(`${API_BASE_URL}/api/predict`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
        const data = await response.json()
        const enriched = { ...data, patient: formData }
        setPredictionData(enriched)
        setView('results')

        const history = JSON.parse(localStorage.getItem('health_predictor_history') || '[]')
        history.unshift({ ...enriched, date: new Date().toISOString(), status: 'synced' })
        localStorage.setItem('health_predictor_history', JSON.stringify(history.slice(0, 50)))

      } catch (error) {
        console.error('Error fetching prediction:', error)
        // Advanced Local CDSS Fallback
        const offlineResult = { ...calculateOfflineRisk(formData), patient: formData }
        
        const history = JSON.parse(localStorage.getItem('health_predictor_history') || '[]')
        history.unshift({ ...offlineResult, date: new Date().toISOString(), status: 'pending' })
        localStorage.setItem('health_predictor_history', JSON.stringify(history.slice(0, 50)))
        
        setPredictionData(offlineResult)
        setView('results')
        alert('Offline Mode: Using local clinical scoring. Data will sync when online.')
      } finally {
        setLoading(false)
      }
    }

  return (
    <div className="App" style={{
      minHeight: '100vh',
      position: 'relative',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <style>{`
        .hospital-page-bg {
          position: fixed;
          inset: 0;
          z-index: 0;
          background-image:
            linear-gradient(180deg, rgba(244, 253, 248, 0.76) 0%, rgba(235, 249, 243, 0.84) 100%),
            url(${hospitalBg});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          pointer-events: none;
        }
        .hospital-hero-card {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          min-height: 390px;
          display: flex;
          align-items: center;
          background-image:
            linear-gradient(95deg, rgba(255, 255, 255, 0.94) 0%, rgba(244, 253, 248, 0.86) 44%, rgba(16, 48, 38, 0.22) 100%),
            url(${hospitalHero});
          background-size: cover;
          background-position: center right;
          box-shadow: 0 20px 50px rgba(27, 67, 50, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.85);
          padding: 3rem;
          margin-bottom: 2rem;
          text-align: left;
        }
        .hospital-hero-content {
          max-width: 560px;
          position: relative;
          z-index: 2;
        }
        .hospital-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(45, 106, 79, 0.12);
          color: #1b4332;
          font-weight: 700;
          font-size: 0.82rem;
          padding: 0.4rem 0.9rem;
          border-radius: 999px;
          margin-bottom: 1.1rem;
          border: 1px solid rgba(45, 106, 79, 0.22);
        }
        .hospital-services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.4rem;
        }
        .service-photo-card {
          background: rgba(255, 255, 255, 0.92);
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(167, 243, 208, 0.65);
          box-shadow: 0 10px 28px rgba(27, 67, 50, 0.1);
          cursor: pointer;
          text-align: left;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          padding: 0;
          font-family: inherit;
        }
        .service-photo-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 40px rgba(27, 67, 50, 0.18);
        }
        .service-photo-card img {
          width: 100%;
          height: 175px;
          object-fit: cover;
          display: block;
        }
        .service-photo-body {
          padding: 1.2rem 1.35rem 1.4rem;
        }
        .service-photo-body h3 {
          margin: 0 0 0.4rem;
          font-size: 1.12rem;
          color: #1b4332;
        }
        .service-photo-body p {
          margin: 0;
          font-size: 0.9rem;
          color: #4b6b5c;
          line-height: 1.5;
        }
        @media (max-width: 768px) {
          .hospital-hero-card {
            padding: 2rem 1.4rem;
            min-height: 320px;
            background-image:
              linear-gradient(180deg, rgba(255, 255, 255, 0.93) 0%, rgba(244, 253, 248, 0.88) 70%, rgba(16, 48, 38, 0.3) 100%),
              url(${hospitalHero});
          }
        }
      `}</style>

      {/* Soft Hospital Atrium Backdrop */}
      <div className="hospital-page-bg"></div>

      <nav style={{ position: 'sticky', top: 0, zIndex: 200 }}>
        <div className="logo">🏥 {t.title}</div>
        <div className="nav-links">
          <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--primary)', background: 'white', fontWeight: 'bold' }}>
            <option value="en">English (Global)</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="te">తెలుగు (Telugu)</option>
            <option value="mr">मराठी (Marathi)</option>
            <option value="bn">বাংলা (Bengali)</option>
            <option value="ta">தமிழ் (Tamil)</option>
            <option value="kn">ಕನ್ನಡ (Kannada)</option>
            <option value="or">ଓଡ଼ିଆ (Odia)</option>
            <option value="gu">ગુજરાતી (Gujarati)</option>
            <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
          </select>
          <button onClick={() => setView('home')} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>{t.home}</button>
          <button onClick={() => setView('dashboard')} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>{t.dashboard}</button>
          <button onClick={() => setView('voiceCheck')} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>{t.voice_ai}</button>
          <button onClick={() => setView('records')} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>{t.records}</button>
          <button onClick={() => setView('lookup')} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>{t.medicine}</button>
          <button onClick={() => setView('woundScan')} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>{t.wound}</button>
          <button onClick={() => setView('maternal')} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>{t.maternal}</button>
        </div>
      </nav>

      <main className="container">
        {view === 'home' && (
          <div>
            <section className="hospital-hero-card">
              <div className="hospital-hero-content">
                <div className="hospital-badge">🏥 Clinical AI &amp; Rural Hospital Support</div>
                <h1 style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.3rem)', marginBottom: '1rem', color: '#1b4332', lineHeight: 1.12 }}>
                  {t.title} — {t.tagline}
                </h1>
                <p style={{ fontSize: '1.1rem', color: '#345747', marginBottom: '1.8rem', lineHeight: 1.65 }}>
                  {t.description}
                </p>
                <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
                  <button className="btn" onClick={() => setView('screening')} style={{ padding: '0.95rem 1.8rem', fontSize: '1rem' }}>
                    🩺 {t.start_screening}
                  </button>
                  <button
                    className="btn"
                    onClick={() => setView('dashboard')}
                    style={{ background: 'rgba(255,255,255,0.9)', color: '#1b4332', border: '1.5px solid #2d6a4f', boxShadow: 'none' }}
                  >
                    🏥 {t.dashboard}
                  </button>
                </div>
              </div>
            </section>

            <section className="hospital-services-grid">
              <button type="button" className="service-photo-card" onClick={() => setView('screening')}>
                <img src={hospitalCare} alt="Doctor consulting patient in modern clinic" />
                <div className="service-photo-body">
                  <h3>🩺 {t.start_screening}</h3>
                  <p>Assess heart disease, diabetes, and anemia risk in seconds with offline-ready clinical scoring.</p>
                </div>
              </button>

              <button type="button" className="service-photo-card" onClick={() => setView('maternal')}>
                <img src={hospitalMaternal} alt="Modern maternal care and diagnostics room" />
                <div className="service-photo-body">
                  <h3>{t.maternal}</h3>
                  <p>Antenatal risk assessment, nutrition guidance, and emergency warning signs for mothers.</p>
                </div>
              </button>

              <button type="button" className="service-photo-card" onClick={() => setView('dashboard')}>
                <img src={hospitalHero} alt="Modern community hospital exterior" />
                <div className="service-photo-body">
                  <h3>🏥 {t.dashboard}</h3>
                  <p>Track village-level screenings, high-risk referrals, and nearby primary health centers.</p>
                </div>
              </button>
            </section>
          </div>
        )}

        {view === 'screening' && (
          <ScreeningTool onPredict={handlePredict} loading={loading} t={t} onCancel={() => setView('home')} />
        )}

        {view === 'results' && predictionData && (
          <Results data={predictionData} t={t} onBack={() => setView('screening')} />
        )}

        {view === 'dashboard' && (
          <Dashboard t={t} />
        )}

        {view === 'lookup' && (
          <DiseaseLookup t={t} />
        )}

        {view === 'woundScan' && (
          <WoundAnalyzer t={t} />
        )}

        {view === 'maternal' && (
          <MaternalHealth t={t} />
        )}

        {view === 'voiceCheck' && (
          <VoiceSymptomChecker t={t} />
        )}

        {view === 'records' && (
          <HealthRecords t={t} />
        )}
      </main>

      {/* Floating Emergency SOS */}
      <EmergencyAlert />

      <footer style={{ textAlign: 'center', padding: '2rem', color: '#777', marginTop: 'auto' }}>
        &copy; 2026 Health Predictor. Designed for Rural Empowerment.
      </footer>
    </div>
  )
}

export default App
