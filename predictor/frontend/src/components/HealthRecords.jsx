import React, { useState, useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { API_BASE_URL } from '../config'

function TrendChart({ screenings }) {
    const data = [...screenings].reverse().slice(-8)
    if (data.length === 0) return null

    const width = 620
    const height = 180
    const padX = 40
    const padY = 20
    const chartW = width - padX * 2
    const chartH = height - padY * 2

    const makePoints = (key) => data.map((item, idx) => {
        const x = data.length === 1 ? padX + chartW / 2 : padX + (idx / (data.length - 1)) * chartW
        const val = Number(item[key]?.percent ?? 0)
        const y = padY + chartH - (Math.min(100, Math.max(0, val)) / 100) * chartH
        return `${x.toFixed(1)},${y.toFixed(1)}`
    }).join(' ')

    const series = [
        { key: 'heart', label: 'Heart', color: '#dc2626' },
        { key: 'diabetes', label: 'Diabetes', color: '#d97706' },
        { key: 'anemia', label: 'Anemia', color: '#2563eb' }
    ]

    return (
        <div style={{ background: 'rgba(255,255,255,0.9)', border: '1px solid #d1fae5', borderRadius: '14px', padding: '1rem 1.2rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <strong style={{ color: '#1b4332', fontSize: '0.95rem' }}>📈 Risk Trend Over Time ({data.length} screening{data.length > 1 ? 's' : ''})</strong>
                <div style={{ display: 'flex', gap: '0.9rem', fontSize: '0.78rem', fontWeight: 700 }}>
                    {series.map(s => (
                        <span key={s.key} style={{ color: s.color }}>● {s.label}</span>
                    ))}
                </div>
            </div>
            <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
                {[0, 25, 50, 75, 100].map(pct => {
                    const y = padY + chartH - (pct / 100) * chartH
                    return (
                        <g key={pct}>
                            <line x1={padX} y1={y} x2={width - padX} y2={y} stroke="#e5e7eb" strokeDasharray="4 4" />
                            <text x={padX - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#6b7280">{pct}%</text>
                        </g>
                    )
                })}
                {series.map(s => (
                    <g key={s.key}>
                        {data.length > 1 && (
                            <polyline fill="none" stroke={s.color} strokeWidth="2.5" strokeLinejoin="round" points={makePoints(s.key)} />
                        )}
                        {data.map((item, idx) => {
                            const x = data.length === 1 ? padX + chartW / 2 : padX + (idx / (data.length - 1)) * chartW
                            const val = Number(item[s.key]?.percent ?? 0)
                            const y = padY + chartH - (Math.min(100, Math.max(0, val)) / 100) * chartH
                            return <circle key={idx} cx={x} cy={y} r="4" fill={s.color} stroke="#fff" strokeWidth="1.5" />
                        })}
                    </g>
                ))}
                {data.map((item, idx) => {
                    const x = data.length === 1 ? padX + chartW / 2 : padX + (idx / (data.length - 1)) * chartW
                    const label = new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
                    return <text key={idx} x={x} y={height - 4} textAnchor="middle" fontSize="9.5" fill="#6b7280">{label}</text>
                })}
            </svg>
        </div>
    )
}

function HealthRecords() {
    const [records, setRecords] = useState([])
    const [selectedProfile, setSelectedProfile] = useState('All')
    const [qrIndex, setQrIndex] = useState(null)

    useEffect(() => {
        const fetchLocalRecords = () => {
            const voiceRecords = JSON.parse(localStorage.getItem('health_predictor_records') || '[]').map(r => ({ ...r, type: 'Voice AI', profile: r.profile || 'Self' }))
            const screenRecords = JSON.parse(localStorage.getItem('health_predictor_history') || '[]').map(r => ({ ...r, type: 'Health Screening', profile: r.patient?.patientName?.trim() || 'Self' }))
            const all = [...voiceRecords, ...screenRecords].sort((a, b) => new Date(b.date) - new Date(a.date))
            setRecords(all)
        }

        fetchLocalRecords()
        const interval = setInterval(fetchLocalRecords, 5000)
        return () => clearInterval(interval)
    }, [])

    const profiles = ['All', ...Array.from(new Set(records.map(r => r.profile || 'Self')))]
    const filteredRecords = selectedProfile === 'All' ? records : records.filter(r => (r.profile || 'Self') === selectedProfile)
    const screeningRecords = filteredRecords.filter(r => r.type === 'Health Screening' && r.heart)

    const clearRecords = () => {
        if (window.confirm('Are you sure you want to clear all local health records?')) {
            localStorage.removeItem('health_predictor_records')
            localStorage.removeItem('health_predictor_history')
            setRecords([])
            setSelectedProfile('All')
        }
    }

    const handleSync = async (record) => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/predict`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(record.patient),
            })
            const data = await response.json()

            const history = JSON.parse(localStorage.getItem('health_predictor_history') || '[]')
            const updatedHistory = history.map(h => {
                if (h.date === record.date) {
                    return { ...data, date: h.date, patient: h.patient, status: 'synced' }
                }
                return h
            })
            localStorage.setItem('health_predictor_history', JSON.stringify(updatedHistory))

            const screenRecords = updatedHistory.map(r => ({ ...r, type: 'Health Screening', profile: r.patient?.patientName?.trim() || 'Self' }))
            const voiceRecords = JSON.parse(localStorage.getItem('health_predictor_records') || '[]').map(r => ({ ...r, type: 'Voice AI', profile: r.profile || 'Self' }))
            setRecords([...voiceRecords, ...screenRecords].sort((a, b) => new Date(b.date) - new Date(a.date)))

            alert('✅ Record Synced Successfully with AI Backend!')
        } catch {
            alert('❌ Sync Failed: Backend still unreachable. Please check your connection.')
        }
    }

    return (
        <div className="glass-card" style={{ maxWidth: '860px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.6rem' }}>
                <h2 style={{ margin: 0 }}>📁 Offline Health Records &amp; Profiles</h2>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button onClick={() => window.print()} className="btn" style={{ fontSize: '0.8rem', padding: '0.4rem 0.9rem' }}>🖨️ Print / PDF</button>
                    <button onClick={clearRecords} className="btn" style={{ background: '#e63946', fontSize: '0.8rem', padding: '0.4rem 0.9rem' }}>🗑️ Clear Records</button>
                </div>
            </div>

            <p style={{ opacity: 0.8, marginBottom: '1.2rem' }}>All patient &amp; family records are stored locally on this device for privacy and offline access.</p>

            {/* Family / ASHA Worker Profile Switcher */}
            {profiles.length > 1 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
                    <strong style={{ fontSize: '0.84rem', color: '#1b4332' }}>👥 Profile:</strong>
                    {profiles.map(p => (
                        <button
                            key={p}
                            type="button"
                            className="chip-btn"
                            onClick={() => setSelectedProfile(p)}
                            style={{
                                background: selectedProfile === p ? '#2d6a4f' : 'rgba(45,106,79,0.08)',
                                color: selectedProfile === p ? '#fff' : '#1b4332',
                                border: '1px solid rgba(45,106,79,0.3)',
                                borderRadius: '999px',
                                padding: '4px 12px',
                                fontSize: '0.8rem',
                                fontWeight: 700,
                                cursor: 'pointer'
                            }}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            )}

            {/* Health Risk Trend Chart */}
            {screeningRecords.length > 0 && <TrendChart screenings={screeningRecords} />}

            {filteredRecords.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', background: 'rgba(255,255,255,0.5)', borderRadius: '12px' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
                    <h3>No Records Found</h3>
                    <p>Start a health screening or voice check to generate local records.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {filteredRecords.map((r, i) => (
                        <div key={i} style={{ background: 'white', padding: '1.2rem', borderRadius: '12px', border: '1px solid #d8f3dc', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f0f0f0', paddingBottom: '0.8rem', marginBottom: '0.8rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                                <span style={{ fontWeight: 'bold', color: '#1b4332' }}>
                                    👤 {r.profile || 'Self'} • {new Date(r.date).toLocaleString()}
                                </span>
                                <span className="badge" style={{ background: r.type === 'Voice AI' ? '#4361ee' : '#2d6a4f', color: '#fff' }}>{r.type}</span>
                            </div>

                            {r.type === 'Voice AI' ? (
                                <>
                                    <div style={{ marginBottom: '0.8rem' }}>
                                        <strong style={{ color: '#555', fontSize: '0.9rem' }}>Symptoms Checked:</strong>
                                        <p style={{ fontStyle: 'italic', background: '#f8f9fa', padding: '0.5rem', borderRadius: '6px', marginTop: '0.3rem', fontSize: '0.95rem' }}>"{r.symptoms}"</p>
                                    </div>
                                    <div>
                                        <strong style={{ color: '#555', fontSize: '0.9rem' }}>Diagnosis:</strong>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                                            {r.diagnosis && r.diagnosis.map((d, idx) => (
                                                <div key={idx} style={{ background: d.triage === 'High' ? '#ffebee' : '#e8f5e9', border: `1px solid ${d.triage === 'High' ? '#ffcdd2' : '#c8e6c9'}`, padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem' }}>
                                                    <strong>{d.name}</strong> ({d.triage})
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                                        {['heart', 'diabetes', 'anemia'].map(key => r[key] && (
                                            <div key={key} style={{ padding: '0.5rem 1rem', borderRadius: '10px', background: r[key].color + '15', border: `1px solid ${r[key].color}40`, flex: 1, minWidth: '140px' }}>
                                                <strong style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#666' }}>{key}</strong>
                                                <div style={{ color: r[key].color, fontWeight: '800' }}>{r[key].level} ({r[key].percent}%)</div>
                                            </div>
                                        ))}
                                    </div>
                                    <div style={{ fontSize: '0.85rem', color: '#555', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        <div>
                                            <strong>Overall:</strong> <span style={{ color: r.overall_color === 'red' ? '#e63946' : '#2d6a4f', fontWeight: 'bold' }}>{r.overall_status}</span>
                                            {r.status === 'pending' && <span style={{ marginLeft: '10px', color: '#f4a261', fontWeight: 'bold' }}>⏳ SYNC PENDING</span>}
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                                            <button
                                                type="button"
                                                className="chip-btn"
                                                onClick={() => setQrIndex(qrIndex === i ? null : i)}
                                                style={{ background: '#0f766e', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.35rem 0.7rem', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
                                            >
                                                🪪 {qrIndex === i ? 'Hide QR' : 'QR Card'}
                                            </button>
                                            {r.status === 'pending' && (
                                                <button
                                                    onClick={() => handleSync(r)}
                                                    className="btn"
                                                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem', background: '#2d6a4f' }}
                                                >
                                                    🔄 Sync Now
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    {qrIndex === i && (
                                        <div style={{ marginTop: '0.8rem', padding: '0.8rem', background: '#f0fdf4', borderRadius: '10px', border: '1px solid #a7f3d0', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                                            <QRCodeSVG
                                                value={JSON.stringify({
                                                    patient: r.profile,
                                                    date: r.date,
                                                    status: r.overall_status,
                                                    heart: r.heart?.level,
                                                    diabetes: r.diabetes?.level,
                                                    anemia: r.anemia?.level
                                                })}
                                                size={86}
                                            />
                                            <div style={{ fontSize: '0.8rem', color: '#1b4332' }}>
                                                <strong>Scannable Doctor Summary</strong>
                                                <div>Scan to view triage risk scores for {r.profile}.</div>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default HealthRecords
