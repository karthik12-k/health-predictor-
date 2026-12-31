from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
import os

# ── Paths to project hospital images ──────────────────────
ROOT = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(ROOT, "frontend", "src", "assets")
IMG_HERO     = os.path.join(ASSETS, "hospital-hero.jpg")
IMG_CARE     = os.path.join(ASSETS, "hospital-care.jpg")
IMG_MATERNAL = os.path.join(ASSETS, "hospital-maternal.jpg")
IMG_BG       = os.path.join(ASSETS, "hospital-bg.jpg")

# ── Colors ───────────────────────────────────────────────
C_PRIMARY    = RGBColor(0x06, 0x4e, 0x3b)  # Deep Emerald
C_SECONDARY  = RGBColor(0x10, 0xb9, 0x81)  # Emerald
C_ACCENT     = RGBColor(0x34, 0xd3, 0x99)  # Light Emerald
C_HIGHLIGHT  = RGBColor(0xfb, 0xbf, 0x24)  # Amber
C_DANGER     = RGBColor(0xef, 0x44, 0x44)  # Red
C_NAVY       = RGBColor(0x0f, 0x17, 0x2a)  # Dark Navy
C_WHITE      = RGBColor(0xff, 0xff, 0xff)
C_GRAY       = RGBColor(0xcb, 0xd5, 0xe1)
C_DARK       = RGBColor(0x06, 0x1a, 0x12)

W, H = Inches(13.33), Inches(7.5)

prs = Presentation()
prs.slide_width, prs.slide_height = W, H

def blank_slide():
    return prs.slides.add_slide(prs.slide_layouts[6])

def add_rect(slide, l, t, w, h, fill=None):
    s = slide.shapes.add_shape(1, l, t, w, h)
    s.line.width = Pt(0)
    if fill:
        s.fill.solid()
        s.fill.fore_color.rgb = fill
    else:
        s.fill.background()
    return s

def add_txt(slide, txt, l, t, w, h, sz=18, bold=False, col=C_WHITE, align=PP_ALIGN.LEFT, italic=False):
    tb = slide.shapes.add_textbox(l, t, w, h)
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.alignment = align
    r = p.add_run()
    r.text = str(txt)
    r.font.size = Pt(sz)
    r.font.bold = bold
    r.font.italic = italic
    r.font.color.rgb = col
    return tb

def add_img(slide, path, l, t, w, h):
    if os.path.exists(path):
        slide.shapes.add_picture(path, l, t, w, h)

# ──────────────────────────────────────────────────────────
# SLIDE 1: TITLE SLIDE
# ──────────────────────────────────────────────────────────
s = blank_slide()
add_img(s, IMG_HERO, 0, 0, W, H)
add_rect(s, 0, 0, W * 0.58, H, fill=C_DARK)
add_rect(s, 0, 0, Inches(0.14), H, fill=C_SECONDARY)

add_txt(s, "🏆 VISION X 2026 • Code Warriors (PH001)", Inches(0.65), Inches(0.75), Inches(6.5), Inches(0.45), sz=14, bold=True, col=C_HIGHLIGHT)
add_txt(s, "🏥 Health Predictor", Inches(0.65), Inches(1.7), Inches(7.0), Inches(1.3), sz=58, bold=True)
add_txt(s, '"Predict Before It\'s Critical"', Inches(0.65), Inches(3.05), Inches(6.5), Inches(0.55), sz=24, col=C_ACCENT, italic=True)
add_txt(s, "Offline-First Clinical AI, Multilingual Prescriptions & Home Remedies\nBuilt for India's 1.2 Million ASHA Workers & 600M Rural Citizens",
        Inches(0.65), Inches(4.0), Inches(6.3), Inches(1.0), sz=17, col=C_WHITE)

stats = [("11", "Languages"), ("23+", "Conditions"), ("<100ms", "Offline Scoring"), ("100%", "PWA Resilient")]
for i, (n, l) in enumerate(stats):
    xl = Inches(0.65 + i * 1.62)
    add_rect(s, xl, Inches(5.65), Inches(1.45), Inches(1.15), fill=C_PRIMARY)
    add_txt(s, n, xl, Inches(5.82), Inches(1.45), Inches(0.45), sz=22, bold=True, col=C_ACCENT, align=PP_ALIGN.CENTER)
    add_txt(s, l, xl, Inches(6.35), Inches(1.45), Inches(0.32), sz=11, col=C_WHITE, align=PP_ALIGN.CENTER)

# ──────────────────────────────────────────────────────────
# SLIDE 2: THE PROBLEM
# ──────────────────────────────────────────────────────────
s = blank_slide()
add_rect(s, 0, 0, W, H, fill=C_NAVY)
add_rect(s, 0, 0, W, Inches(0.12), fill=C_DANGER)

add_txt(s, "🔴 The Problem: Rural Healthcare Gaps", Inches(0.55), Inches(0.45), Inches(12), Inches(0.75), sz=36, bold=True)
add_txt(s, "Delayed screening, language barriers, and weak connectivity leave 600M+ rural citizens underserved.",
        Inches(0.55), Inches(1.2), Inches(12), Inches(0.4), sz=16, col=C_ACCENT, italic=True)

problems = [
    ("1.4 Million", "Preventable deaths yearly\nfrom late detection", C_DANGER),
    ("95% Paper", "Manual registers with no\ninstant risk scoring", C_HIGHLIGHT),
    ("30+ KM", "Average distance to an\nemergency hospital", C_SECONDARY),
    ("10+ Scripts", "Language barrier blocks\naccess to prescriptions", C_ACCENT)
]

for i, (n, l, c) in enumerate(problems):
    xl = Inches(0.55 + i * 3.1)
    add_rect(s, xl, Inches(2.2), Inches(2.85), Inches(2.4), fill=RGBColor(0x1e, 0x29, 0x3b))
    add_rect(s, xl, Inches(2.2), Inches(2.85), Inches(0.1), fill=c)
    add_txt(s, n, xl, Inches(2.65), Inches(2.85), Inches(0.75), sz=28, bold=True, col=c, align=PP_ALIGN.CENTER)
    add_txt(s, l, xl, Inches(3.55), Inches(2.85), Inches(0.7), sz=13, col=C_WHITE, align=PP_ALIGN.CENTER)

add_rect(s, Inches(0.55), Inches(5.15), Inches(12.2), Inches(1.5), fill=RGBColor(0x2d, 0x10, 0x10))
add_txt(s, "Old Flow: Paper Register  →  No Risk Score  →  Language Barrier  →  Delayed Referral",
        Inches(0.9), Inches(5.42), Inches(11.5), Inches(0.45), sz=19, bold=True, col=C_DANGER, align=PP_ALIGN.CENTER)
add_txt(s, "Our Goal: Bring instant hospital-grade triage, voice prescriptions & offline resilience to any smartphone.",
        Inches(0.9), Inches(6.05), Inches(11.5), Inches(0.4), sz=14, col=C_GRAY, align=PP_ALIGN.CENTER)

# ──────────────────────────────────────────────────────────
# SLIDE 3: CORE SOLUTION & NEW HOSPITAL UI
# ──────────────────────────────────────────────────────────
s = blank_slide()
add_rect(s, 0, 0, W, H, fill=C_PRIMARY)
add_img(s, IMG_CARE, Inches(7.7), Inches(1.1), Inches(5.1), Inches(3.8))
add_img(s, IMG_MATERNAL, Inches(7.7), Inches(5.05), Inches(5.1), Inches(2.05))

add_txt(s, "💡 Solution: Health Predictor — 'Pocket PHC'", Inches(0.55), Inches(0.4), Inches(12), Inches(0.75), sz=34, bold=True)
add_txt(s, "Clean hospital-themed UI/UX with interactive buttons, offline resilience & real-time triage.",
        Inches(0.55), Inches(1.12), Inches(7.0), Inches(0.4), sz=15, col=C_ACCENT, italic=True)

feats = [
    ("🧠 AI Risk Screening", "Heart, Diabetes & Anemia scoring + BMI & daily water target."),
    ("🎙️ 11-Language Voice AI", "Speak or type symptoms in En/Hi/Te/Mr/Bn/Ta/Kn/Or/Gu/Pa/Ml."),
    ("💊 Rx + Home Remedies", "Both generic/brand prescriptions & 80+ Indian remedies + TTS."),
    ("🪪 QR Card + PDF", "Scannable triage QR card & printable PDF for doctor handoff."),
    ("📈 Trends & Profiles", "Risk trend SVG charts + ASHA / family member switcher."),
    ("🔥 Heatmap & SMS SOS", "Cluster risk map, 108 dial bypass & pre-filled offline SMS.")
]

for i, (t, b) in enumerate(feats):
    row, col = i // 2, i % 2
    yl = Inches(1.95 + row * 1.65)
    xl = Inches(0.55 + col * 3.45)
    add_rect(s, xl, yl, Inches(3.25), Inches(1.42), fill=RGBColor(0x06, 0x5f, 0x46))
    add_txt(s, t, xl + Inches(0.14), yl + Inches(0.16), Inches(3.0), Inches(0.38), sz=14, bold=True, col=C_ACCENT)
    add_txt(s, b, xl + Inches(0.14), yl + Inches(0.58), Inches(2.98), Inches(0.72), sz=11.5, col=C_WHITE)

# ──────────────────────────────────────────────────────────
# SLIDE 4: MULTIMODAL AI & SMART FEATURES
# ──────────────────────────────────────────────────────────
s = blank_slide()
add_rect(s, 0, 0, W, H, fill=C_NAVY)
add_rect(s, 0, 0, W, Inches(0.12), fill=C_SECONDARY)

add_txt(s, "🚀 Standout Features & Clinical Safety", Inches(0.55), Inches(0.45), Inches(12), Inches(0.75), sz=36, bold=True)

innovations = [
    ("🔊 Multilingual Voice Read-Aloud (TTS)", "Every prescription & home remedy card can be read aloud in the patient's language."),
    ("📄 AI Report / Lab Test / Rx Explainer", "Upload blood reports, handwritten prescriptions, wounds, or X-rays for plain summaries."),
    ("⏰ Medicine & Follow-Up Reminders", "One-tap morning/night schedules saved locally with taken checkboxes & browser alerts."),
    ("📩 Zero-Data SMS Fallback + GPS", "Critical cases generate a pre-filled SMS alert with vitals, risks & Google Maps GPS link."),
    ("🔒 Security & Offline-First Storage", "API keys strictly via environment variables; patient records stay private in LocalStorage.")
]

for i, (t, b) in enumerate(innovations):
    xl = Inches(0.65)
    yl = Inches(1.55 + i * 1.1)
    add_rect(s, xl, yl, Inches(12.0), Inches(0.92), fill=RGBColor(0x1e, 0x29, 0x3b))
    add_rect(s, xl, yl, Inches(0.12), Inches(0.92), fill=C_HIGHLIGHT)
    add_txt(s, t, xl + Inches(0.28), yl + Inches(0.12), Inches(11.4), Inches(0.35), sz=17, bold=True, col=C_ACCENT)
    add_txt(s, b, xl + Inches(0.28), yl + Inches(0.48), Inches(11.4), Inches(0.34), sz=13, col=C_WHITE)

# ──────────────────────────────────────────────────────────
# SLIDE 5: TECHNICAL ARCHITECTURE
# ──────────────────────────────────────────────────────────
s = blank_slide()
add_rect(s, 0, 0, W, H, fill=C_PRIMARY)
add_img(s, IMG_BG, Inches(0.55), Inches(1.45), Inches(5.6), Inches(5.2))
add_rect(s, Inches(0.55), Inches(1.45), Inches(5.6), Inches(5.2), fill=RGBColor(0x06, 0x38, 0x2a))
add_txt(s, "Offline-First Architecture", Inches(0.85), Inches(1.85), Inches(5.0), Inches(0.5), sz=22, bold=True, col=C_ACCENT)
flow = [
    "1. React 19 + Vite PWA (Installable, Offline)",
    "2. Local Clinical CDSS + 11-Lang Symptom Matcher",
    "3. LocalStorage Profiles, Trends & Reminders",
    "4. Python Flask API + Gunicorn (Render Cloud)",
    "5. Gemini Vision API (Wound / X-Ray / Report OCR)",
    "6. Leaflet + OSM Routing + Risk Heatmap"
]
for i, step in enumerate(flow):
    add_txt(s, step, Inches(0.85), Inches(2.55 + i * 0.62), Inches(5.0), Inches(0.45), sz=14, col=C_WHITE)

add_txt(s, "🏗️ Technical Stack & Quality", Inches(0.55), Inches(0.42), Inches(12), Inches(0.75), sz=36, bold=True)

tech_grid = [
    ("Frontend", "React 19 + Vite + PWA", "Hospital UI, dynamic micro-interactions & Workbox SW."),
    ("Backend", "Python 3.10 + Flask", "23 diseases, 11-language NLP lookup & Gunicorn WSGI."),
    ("QR & Export", "qrcode.react + Print CSS", "Scannable triage QR cards & PDF reports."),
    ("Mapping", "Leaflet + OSM + Routing", "Live hospital routing & anonymized risk heatmap."),
    ("AI Vision", "Gemini 1.5 Flash", "Optional env-key OCR for wounds, X-rays & lab reports."),
    ("Quality", "0 ESLint Errors", "Clean build verified in 2s; automated Render auto-deploy.")
]

for i, (l, t, n) in enumerate(tech_grid):
    yl = Inches(1.45 + i * 0.9)
    add_rect(s, Inches(6.5), yl, Inches(6.3), Inches(0.78), fill=RGBColor(0x06, 0x5f, 0x46))
    add_rect(s, Inches(6.5), yl, Inches(0.1), Inches(0.78), fill=C_ACCENT)
    add_txt(s, l, Inches(6.72), yl + Inches(0.08), Inches(1.3), Inches(0.3), sz=10, col=C_HIGHLIGHT, bold=True)
    add_txt(s, t, Inches(6.72), yl + Inches(0.32), Inches(2.7), Inches(0.35), sz=13.5, bold=True)
    add_txt(s, n, Inches(9.35), yl + Inches(0.18), Inches(3.3), Inches(0.48), sz=10.5, col=C_GRAY)

# ──────────────────────────────────────────────────────────
# SLIDE 6: SOCIAL IMPACT & ROADMAP
# ──────────────────────────────────────────────────────────
s = blank_slide()
add_rect(s, 0, 0, W, H, fill=C_NAVY)
add_txt(s, "🌍 Social Impact & Scaling Roadmap", Inches(0.55), Inches(0.45), Inches(12), Inches(0.75), sz=36, bold=True)

metrics = [("SDG 3", "Good Health\n& Well-being"), ("SDG 10", "Reduced\nInequalities"), ("ABDM", "Ayushman Bharat\n& ASHA Ready")]
for i, (n, l) in enumerate(metrics):
    xl = Inches(0.55 + i * 4.25)
    add_rect(s, xl, Inches(1.55), Inches(3.9), Inches(2.1), fill=C_PRIMARY)
    add_txt(s, n, xl, Inches(1.9), Inches(3.9), Inches(0.75), sz=32, bold=True, col=C_HIGHLIGHT, align=PP_ALIGN.CENTER)
    add_txt(s, l, xl, Inches(2.75), Inches(3.9), Inches(0.65), sz=14, col=C_WHITE, align=PP_ALIGN.CENTER)

add_rect(s, Inches(0.55), Inches(4.15), Inches(12.2), Inches(2.4), fill=RGBColor(0x1e, 0x29, 0x3b))
add_txt(s, "Scaling Roadmap", Inches(0.85), Inches(4.35), Inches(4), Inches(0.4), sz=19, bold=True, col=C_ACCENT)
roadmap = [
    "Phase 1 (Live Now): Offline PWA, 11-language prescriptions/remedies, QR cards, SMS fallback & heatmap.",
    "Phase 2 (3-6 mo): ABHA Health ID sync, real district officer outbreak dashboards & WhatsApp bot.",
    "Phase 3 (6-12 mo): Native Android app, 22 official Indian languages & federated clinical ML training."
]
for i, text in enumerate(roadmap):
    add_txt(s, "•  " + text, Inches(0.85), Inches(4.9 + i * 0.5), Inches(11.6), Inches(0.4), sz=14, col=C_WHITE)

# ──────────────────────────────────────────────────────────
# SLIDE 7: LIVE DEMO & DEPLOYMENT
# ──────────────────────────────────────────────────────────
s = blank_slide()
add_rect(s, 0, 0, W, H, fill=C_DARK)
add_img(s, IMG_HERO, Inches(6.8), 0, Inches(6.53), H)

add_txt(s, "🏥 Health Predictor", Inches(0.7), Inches(1.4), Inches(6), Inches(1.0), sz=48, bold=True)
add_txt(s, '"Predict Before It\'s Critical"', Inches(0.7), Inches(2.5), Inches(6), Inches(0.55), sz=22, col=C_ACCENT, italic=True)

add_rect(s, Inches(0.7), Inches(3.55), Inches(5.65), Inches(2.25), fill=C_PRIMARY)
add_txt(s, "🚀 Live Deployment & Repo", Inches(0.95), Inches(3.75), Inches(5.15), Inches(0.45), sz=16, bold=True, col=C_HIGHLIGHT)
add_txt(s, "Live App:\nhttps://health-predictor-qyjq.onrender.com", Inches(0.95), Inches(4.25), Inches(5.2), Inches(0.65), sz=13, col=C_WHITE)
add_txt(s, "GitHub:\nhttps://github.com/karthik12-k/health-predictor-", Inches(0.95), Inches(4.95), Inches(5.2), Inches(0.65), sz=12.5, col=C_GRAY)

add_txt(s, "Built with ❤️ for Rural India by Team Code Warriors", Inches(0.7), Inches(6.35), Inches(6), Inches(0.4), sz=14, col=C_WHITE)

# ──────────────────────────────────────────────────────────
OUTPUT = os.path.join(ROOT, "Health_Predictor_Elite_Presentation.pptx")
prs.save(OUTPUT)
print(f"Saved: {OUTPUT}")
