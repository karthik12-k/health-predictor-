"""
Generate a classic, executive, hospital-grade presentation deck:
  Health_Predictor_Elite_Presentation.pptx

Typography: Georgia (serif headings) + Calibri (clean sans-serif body)
Palette:    Deep Forest (#133A2E), Medical Teal (#1F6E61), Antique Gold (#B4924F),
            Ivory Canvas (#F8FAF9), White Cards (#FFFFFF), Charcoal Ink (#22292F)
"""

import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

# ── Paths ─────────────────────────────────────────────────────────────────────
ROOT = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(ROOT, "frontend", "src", "assets")
IMG_HERO     = os.path.join(ASSETS, "hospital-hero.jpg")
IMG_CARE     = os.path.join(ASSETS, "hospital-care.jpg")
IMG_MATERNAL = os.path.join(ASSETS, "hospital-maternal.jpg")
OUTPUT       = os.path.join(ROOT, "Health_Predictor_Elite_Presentation.pptx")

# ── Classic Palette ───────────────────────────────────────────────────────────
C_FOREST   = RGBColor(0x13, 0x3A, 0x2E)  # Primary deep forest green
C_TEAL     = RGBColor(0x1F, 0x6E, 0x61)  # Secondary muted medical teal
C_GOLD     = RGBColor(0xB4, 0x92, 0x4F)  # Refined antique gold accent
C_IVORY    = RGBColor(0xF8, 0xFA, 0xF9)  # Soft clinical ivory background
C_WHITE    = RGBColor(0xFF, 0xFF, 0xFF)
C_INK      = RGBColor(0x22, 0x29, 0x2F)  # Primary charcoal text
C_MUTED    = RGBColor(0x5C, 0x6B, 0x73)  # Secondary muted slate text
C_BORDER   = RGBColor(0xD8, 0xE2, 0xDE)  # Subtle hairline border
C_TINT     = RGBColor(0xEE, 0xF4, 0xF1)  # Soft green-gray tint
C_WARN_BG  = RGBColor(0xFA, 0xF1, 0xF0)  # Very muted blush tint
C_WARN     = RGBColor(0x8C, 0x2D, 0x2D)  # Classic burgundy alert ink
C_SOFT_WHT = RGBColor(0xE6, 0xEE, 0xEB)

FONT_SERIF = "Georgia"
FONT_SANS  = "Calibri"

W, H = Inches(13.333), Inches(7.5)
TOTAL_SLIDES = 7

prs = Presentation()
prs.slide_width = W
prs.slide_height = H


# ── Helpers ───────────────────────────────────────────────────────────────────
def blank_slide(bg_color=C_IVORY):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = bg_color
    return slide


def rect(slide, l, t, w, h, fill_color=None, border_color=None, border_pt=0.75):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, l, t, w, h)
    if fill_color is not None:
        shape.fill.solid()
        shape.fill.fore_color.rgb = fill_color
    else:
        shape.fill.background()
    if border_color is not None:
        shape.line.color.rgb = border_color
        shape.line.width = Pt(border_pt)
    else:
        shape.line.fill.background()
    return shape


def text_box(slide, text, l, t, w, h, font=FONT_SANS, size=14, bold=False,
             italic=False, color=C_INK, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP,
             line_spacing=1.18):
    tb = slide.shapes.add_textbox(l, t, w, h)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = valign
    tf.margin_left = Inches(0)
    tf.margin_right = Inches(0)
    tf.margin_top = Inches(0)
    tf.margin_bottom = Inches(0)
    lines = str(text).split("\n")
    for idx, line in enumerate(lines):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line_spacing
        r = p.add_run()
        r.text = line
        r.font.name = font
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.italic = italic
        r.font.color.rgb = color
    return tb


def add_picture_cover(slide, path, l, t, w, h):
    if os.path.exists(path):
        slide.shapes.add_picture(path, l, t, width=w, height=h)


def add_chrome(slide, section_kicker, title, slide_num, subtitle=None):
    # Top accent bar + fine gold rule
    rect(slide, 0, 0, W, Inches(0.11), fill_color=C_FOREST)
    rect(slide, 0, Inches(0.11), W, Inches(0.03), fill_color=C_GOLD)

    # Kicker
    text_box(slide, section_kicker.upper(), Inches(0.75), Inches(0.38),
             Inches(10), Inches(0.28), font=FONT_SANS, size=10, bold=True, color=C_GOLD)

    # Serif title
    text_box(slide, title, Inches(0.75), Inches(0.65), Inches(11.8), Inches(0.62),
             font=FONT_SERIF, size=29, bold=True, color=C_FOREST)

    if subtitle:
        text_box(slide, subtitle, Inches(0.75), Inches(1.22), Inches(11.8), Inches(0.34),
                 font=FONT_SANS, size=13, italic=True, color=C_MUTED)
        rule_y = Inches(1.62)
    else:
        rule_y = Inches(1.34)

    # Classic hairline divider
    rect(slide, Inches(0.75), rule_y, Inches(11.83), Inches(0.015), fill_color=C_BORDER)
    rect(slide, Inches(0.75), rule_y, Inches(1.1), Inches(0.03), fill_color=C_GOLD)

    # Footer divider + running footer
    rect(slide, Inches(0.75), Inches(6.98), Inches(11.83), Inches(0.012), fill_color=C_BORDER)
    text_box(slide, "Health Predictor   |   VISION X 2026   |   Team Code Warriors (PH001)",
             Inches(0.75), Inches(7.06), Inches(9.0), Inches(0.28),
             font=FONT_SANS, size=9.5, color=C_MUTED)
    text_box(slide, f"{slide_num:02d} / {TOTAL_SLIDES:02d}",
             Inches(10.8), Inches(7.06), Inches(1.78), Inches(0.28),
             font=FONT_SANS, size=9.5, bold=True, color=C_FOREST, align=PP_ALIGN.RIGHT)


# ──────────────────────────────────────────────────────────────────────────────
# SLIDE 1: CLASSIC TITLE SLIDE
# ──────────────────────────────────────────────────────────────────────────────
s = blank_slide(C_FOREST)
# Right architectural photograph with slim gold seam
add_picture_cover(s, IMG_HERO, Inches(6.45), 0, Inches(6.883), H)
rect(s, Inches(6.45), 0, Inches(0.07), H, fill_color=C_GOLD)

# Left panel typography
text_box(s, "VISION X 2026  •  NATIONAL HACKATHON  •  PROBLEM CODE PH001",
         Inches(0.8), Inches(1.25), Inches(5.3), Inches(0.32),
         font=FONT_SANS, size=9.5, bold=True, color=C_GOLD)

rect(s, Inches(0.8), Inches(1.68), Inches(1.0), Inches(0.04), fill_color=C_GOLD)

text_box(s, "Health\nPredictor", Inches(0.8), Inches(1.98), Inches(5.2), Inches(1.75),
         font=FONT_SERIF, size=50, bold=True, color=C_WHITE, line_spacing=1.08)

text_box(s, "“Predict Before It’s Critical”", Inches(0.8), Inches(3.88), Inches(5.2), Inches(0.45),
         font=FONT_SERIF, size=18, italic=True, color=C_SOFT_WHT)

text_box(s, "An offline-first clinical screening, multilingual prescription,\nand hospital triage platform designed for India’s rural\nprimary healthcare network and ASHA workers.",
         Inches(0.8), Inches(4.52), Inches(5.1), Inches(1.1),
         font=FONT_SANS, size=14, color=C_SOFT_WHT, line_spacing=1.35)

# Bottom metadata strip inside left panel
rect(s, Inches(0.8), Inches(6.05), Inches(4.8), Inches(0.015), fill_color=RGBColor(0x3B, 0x62, 0x55))
text_box(s, "TEAM CODE WARRIORS\n11 Languages  •  23 Conditions  •  Offline-First PWA",
         Inches(0.8), Inches(6.22), Inches(4.9), Inches(0.65),
         font=FONT_SANS, size=11, color=C_GOLD, line_spacing=1.35)


# ──────────────────────────────────────────────────────────────────────────────
# SLIDE 2: EXECUTIVE SUMMARY & PROBLEM STATEMENT
# ──────────────────────────────────────────────────────────────────────────────
s = blank_slide()
add_chrome(s, "01  |  Problem Statement",
           "Addressing the Rural Healthcare Access Gap", 2,
           "Delayed screening, connectivity constraints, and language barriers hinder early intervention for over 600 million citizens.")

kpis = [
    ("1.4M", "Preventable Deaths", "Estimated annual mortality linked to delayed detection and late referrals."),
    ("95%", "Paper-Based Workflow", "Frontline workers rely on manual registers without automated risk scoring."),
    ("30+ km", "Distance to ER Care", "Average travel distance to the nearest emergency-capable facility."),
    ("10+ Scripts", "Language Barrier", "Patients struggle to interpret English-only prescriptions and warnings."),
]

card_w = Inches(2.74)
gap = Inches(0.29)
for i, (num, label, desc) in enumerate(kpis):
    x = Inches(0.75) + i * (card_w + gap)
    rect(s, x, Inches(2.0), card_w, Inches(2.15), fill_color=C_WHITE, border_color=C_BORDER)
    rect(s, x, Inches(2.0), card_w, Inches(0.06), fill_color=C_TEAL if i % 2 == 0 else C_GOLD)
    text_box(s, num, x + Inches(0.22), Inches(2.28), card_w - Inches(0.44), Inches(0.65),
             font=FONT_SERIF, size=32, bold=True, color=C_FOREST)
    text_box(s, label, x + Inches(0.22), Inches(2.96), card_w - Inches(0.44), Inches(0.32),
             font=FONT_SANS, size=12.5, bold=True, color=C_INK)
    text_box(s, desc, x + Inches(0.22), Inches(3.3), card_w - Inches(0.44), Inches(0.72),
             font=FONT_SANS, size=10.8, color=C_MUTED, line_spacing=1.28)

# Pathway Comparison Panel
rect(s, Inches(0.75), Inches(4.52), Inches(11.83), Inches(2.12), fill_color=C_WHITE, border_color=C_BORDER)
text_box(s, "CARE PATHWAY COMPARISON", Inches(1.05), Inches(4.72), Inches(6), Inches(0.28),
         font=FONT_SANS, size=10, bold=True, color=C_GOLD)

# Old pathway
rect(s, Inches(1.05), Inches(5.1), Inches(1.55), Inches(0.5), fill_color=C_WARN_BG, border_color=RGBColor(0xE2, 0xC6, 0xC4))
text_box(s, "CURRENT FLOW", Inches(1.05), Inches(5.1), Inches(1.55), Inches(0.5),
         font=FONT_SANS, size=10, bold=True, color=C_WARN, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)

old_steps = ["Paper Register", "No Risk Score", "Language Barrier", "Delayed Referral"]
for i, st in enumerate(old_steps):
    sx = Inches(2.85 + i * 2.42)
    rect(s, sx, Inches(5.1), Inches(2.1), Inches(0.5), fill_color=C_WARN_BG, border_color=RGBColor(0xE2, 0xC6, 0xC4))
    text_box(s, st, sx, Inches(5.1), Inches(2.1), Inches(0.5),
             font=FONT_SANS, size=11.5, bold=True, color=C_WARN, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    if i < len(old_steps) - 1:
        text_box(s, "›", sx + Inches(2.1), Inches(5.1), Inches(0.32), Inches(0.5),
                 font=FONT_SANS, size=18, bold=True, color=C_MUTED, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)

# New pathway
rect(s, Inches(1.05), Inches(5.82), Inches(1.55), Inches(0.5), fill_color=C_FOREST)
text_box(s, "OUR SOLUTION", Inches(1.05), Inches(5.82), Inches(1.55), Inches(0.5),
         font=FONT_SANS, size=10, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)

new_steps = ["Digital Intake", "Instant AI Triage", "Voice Rx + Remedies", "SMS / GPS Dispatch"]
for i, st in enumerate(new_steps):
    sx = Inches(2.85 + i * 2.42)
    rect(s, sx, Inches(5.82), Inches(2.1), Inches(0.5), fill_color=C_TINT, border_color=C_TEAL, border_pt=0.9)
    text_box(s, st, sx, Inches(5.82), Inches(2.1), Inches(0.5),
             font=FONT_SANS, size=11.5, bold=True, color=C_FOREST, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    if i < len(new_steps) - 1:
        text_box(s, "›", sx + Inches(2.1), Inches(5.82), Inches(0.32), Inches(0.5),
                 font=FONT_SANS, size=18, bold=True, color=C_TEAL, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)


# ──────────────────────────────────────────────────────────────────────────────
# SLIDE 3: CORE PLATFORM CAPABILITIES
# ──────────────────────────────────────────────────────────────────────────────
s = blank_slide()
add_chrome(s, "02  |  Proposed Solution",
           "Core Platform Capabilities", 3,
           "A unified, hospital-themed progressive web application built for clarity, accessibility, and zero-connectivity reliability.")

features = [
    ("01", "Clinical Risk Screening", "Real-time scoring for heart disease, diabetes, and anemia with BMI and daily hydration targets."),
    ("02", "11-Language Symptom AI", "Voice and text lookup supporting English, Hindi, Telugu, Marathi, Bengali, Tamil, Kannada, Odia, Gujarati, Punjabi, and Malayalam."),
    ("03", "Prescriptions & Remedies", "Generic/brand dosage tables paired with 80+ traditional Indian home remedies and safety warnings."),
    ("04", "QR Health Card & PDF", "Generates a scannable digital triage card and print-ready PDF report for immediate doctor handoff."),
    ("05", "Trends & Family Profiles", "Multi-line SVG risk trend charts and ASHA / family profile switching stored privately on-device."),
    ("06", "Heatmap & Emergency SOS", "Anonymized cluster risk map, one-tap 108/102/112 dialing, and pre-filled offline SMS alerts."),
]

fw, fh = Inches(3.7), Inches(1.42)
for i, (num, title, desc) in enumerate(features):
    col, row = i % 2, i // 2
    x = Inches(0.75 + col * 3.92)
    y = Inches(1.98 + row * 1.62)
    rect(s, x, y, fw, fh, fill_color=C_WHITE, border_color=C_BORDER)
    rect(s, x, y, Inches(0.06), fh, fill_color=C_FOREST if (i % 3 == 0) else C_TEAL)
    text_box(s, num, x + Inches(0.2), y + Inches(0.16), Inches(0.45), Inches(0.26),
             font=FONT_SANS, size=10, bold=True, color=C_GOLD)
    text_box(s, title, x + Inches(0.2), y + Inches(0.38), fw - Inches(0.36), Inches(0.34),
             font=FONT_SERIF, size=14, bold=True, color=C_FOREST)
    text_box(s, desc, x + Inches(0.2), y + Inches(0.74), fw - Inches(0.36), Inches(0.6),
             font=FONT_SANS, size=10.4, color=C_MUTED, line_spacing=1.24)

# Right framed photography
rect(s, Inches(8.62), Inches(1.98), Inches(3.96), Inches(4.66), fill_color=C_WHITE, border_color=C_BORDER)
add_picture_cover(s, IMG_CARE, Inches(8.74), Inches(2.1), Inches(3.72), Inches(2.8))
add_picture_cover(s, IMG_MATERNAL, Inches(8.74), Inches(5.0), Inches(3.72), Inches(1.18))
text_box(s, "Clinical consultation & maternal care interfaces designed to foster patient trust.",
         Inches(8.78), Inches(6.24), Inches(3.64), Inches(0.34),
         font=FONT_SANS, size=9.2, italic=True, color=C_MUTED, align=PP_ALIGN.CENTER)


# ──────────────────────────────────────────────────────────────────────────────
# SLIDE 4: MULTIMODAL AI & PATIENT SAFETY
# ──────────────────────────────────────────────────────────────────────────────
s = blank_slide()
add_chrome(s, "03  |  Innovation & Safety",
           "Multimodal Diagnostics, Accessibility & Security", 4,
           "Designed around real field conditions: low literacy, intermittent signal, and strict data privacy.")

rows = [
    ("01", "Multilingual Voice Read-Aloud (TTS)",
     "Every prescription and home remedy card includes a Listen control that reads dosage instructions, brands, warnings, and remedies aloud in the patient’s selected language."),
    ("02", "AI Report, Prescription & Vision Explainer",
     "Single upload interface supports wound/skin inspection, X-ray fracture triage, and plain-language summaries of lab reports or handwritten doctor prescriptions."),
    ("03", "Medication & Follow-Up Reminders",
     "One-tap schedule builder converts prescribed medicines into morning/night reminders saved locally, with completion tracking and browser notification prompts."),
    ("04", "Zero-Data SMS Emergency Fallback",
     "When connectivity is unavailable, critical screenings produce a pre-filled SMS alert carrying patient vitals, risk percentages, and a Google Maps GPS link."),
    ("05", "Privacy & Environment-Managed Secrets",
     "No Aadhaar required; patient records reside in client-side storage. API keys are read strictly from server environment variables with safe offline fallbacks."),
]

for i, (num, heading, body) in enumerate(rows):
    y = Inches(1.98 + i * 0.96)
    rect(s, Inches(0.75), y, Inches(11.83), Inches(0.82), fill_color=C_WHITE, border_color=C_BORDER)
    rect(s, Inches(0.75), y, Inches(0.68), Inches(0.82), fill_color=C_FOREST if i % 2 == 0 else C_TEAL)
    text_box(s, num, Inches(0.75), y, Inches(0.68), Inches(0.82),
             font=FONT_SERIF, size=16, bold=True, color=C_GOLD if i % 2 == 0 else C_WHITE,
             align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    text_box(s, heading, Inches(1.68), y + Inches(0.11), Inches(10.6), Inches(0.28),
             font=FONT_SERIF, size=14, bold=True, color=C_FOREST)
    text_box(s, body, Inches(1.68), y + Inches(0.41), Inches(10.65), Inches(0.36),
             font=FONT_SANS, size=11, color=C_MUTED, line_spacing=1.18)


# ──────────────────────────────────────────────────────────────────────────────
# SLIDE 5: TECHNICAL ARCHITECTURE
# ──────────────────────────────────────────────────────────────────────────────
s = blank_slide()
add_chrome(s, "04  |  Technical Architecture",
           "Resilient System Design & Technology Stack", 5,
           "Lightweight, offline-capable architecture deployed seamlessly on Render with automated GitHub CI/CD.")

# Top horizontal 4-box architecture flow
arch_nodes = [
    ("CLIENT LAYER", "React 19 + Vite PWA", "Installable app, Service Worker caching & responsive hospital UI."),
    ("OFFLINE ENGINE", "Local CDSS & i18n", "Risk scoring, 11-lang matcher, QR cards & LocalStorage profiles."),
    ("API BACKEND", "Python 3.10 + Flask", "23-disease lookup, maternal screener & Gunicorn WSGI server."),
    ("CLOUD SERVICES", "Gemini & OpenStreetMap", "Optional vision OCR, live routing & risk cluster heatmap."),
]
bw = Inches(2.68)
bgap = Inches(0.37)
for i, (k, name, desc) in enumerate(arch_nodes):
    x = Inches(0.75) + i * (bw + bgap)
    rect(s, x, Inches(2.0), bw, Inches(1.42), fill_color=C_FOREST if i % 2 == 0 else C_TEAL)
    rect(s, x, Inches(2.0), bw, Inches(0.05), fill_color=C_GOLD)
    text_box(s, k, x + Inches(0.18), Inches(2.16), bw - Inches(0.36), Inches(0.24),
             font=FONT_SANS, size=8.8, bold=True, color=C_GOLD)
    text_box(s, name, x + Inches(0.18), Inches(2.42), bw - Inches(0.36), Inches(0.34),
             font=FONT_SERIF, size=14.5, bold=True, color=C_WHITE)
    text_box(s, desc, x + Inches(0.18), Inches(2.8), bw - Inches(0.36), Inches(0.52),
             font=FONT_SANS, size=10.2, color=C_SOFT_WHT, line_spacing=1.2)
    if i < 3:
        text_box(s, "→", x + bw, Inches(2.0), bgap, Inches(1.42),
                 font=FONT_SANS, size=20, bold=True, color=C_GOLD,
                 align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)

# Classic styled Technology Table
table_shape = s.shapes.add_table(7, 3, Inches(0.75), Inches(3.82), Inches(11.83), Inches(2.82))
table = table_shape.table
table.columns[0].width = Inches(2.5)
table.columns[1].width = Inches(3.5)
table.columns[2].width = Inches(5.83)

table_data = [
    ("LAYER", "TECHNOLOGY", "RESPONSIBILITY"),
    ("Frontend & PWA", "React 19, Vite, Workbox", "Hospital-themed UI, dynamic micro-interactions & offline precaching"),
    ("Backend API", "Python 3.10, Flask, Gunicorn", "REST scoring, 11-language disease lookup, maternal risk & alerts"),
    ("AI & Vision", "Google Gemini 1.5 Flash", "Multimodal wound analysis, X-ray screening & report/Rx OCR (env key)"),
    ("GIS & Routing", "Leaflet, OpenStreetMap", "Patient GPS detection, hospital routing & risk heatmap clusters"),
    ("Export & Charts", "qrcode.react, Inline SVG", "Scannable triage QR cards, printable PDF & risk trend visualizations"),
    ("Code Quality", "ESLint 9, Render Auto-Deploy", "0 lint errors, verified 2s production build & automated GitHub deploy"),
]

for r_idx, row_vals in enumerate(table_data):
    for c_idx, val in enumerate(row_vals):
        cell = table.cell(r_idx, c_idx)
        cell.vertical_anchor = MSO_ANCHOR.MIDDLE
        cell.margin_left = Inches(0.16)
        cell.margin_right = Inches(0.12)
        cell.margin_top = Inches(0.05)
        cell.margin_bottom = Inches(0.05)
        cell.fill.solid()
        if r_idx == 0:
            cell.fill.fore_color.rgb = C_FOREST
        elif r_idx % 2 == 1:
            cell.fill.fore_color.rgb = C_WHITE
        else:
            cell.fill.fore_color.rgb = C_TINT

        p = cell.text_frame.paragraphs[0]
        p.alignment = PP_ALIGN.LEFT
        run = p.add_run()
        run.text = val
        run.font.name = FONT_SANS
        if r_idx == 0:
            run.font.size = Pt(10)
            run.font.bold = True
            run.font.color.rgb = C_GOLD
        else:
            run.font.size = Pt(11)
            run.font.bold = (c_idx == 0)
            run.font.color.rgb = C_FOREST if c_idx == 0 else C_INK


# ──────────────────────────────────────────────────────────────────────────────
# SLIDE 6: SOCIAL IMPACT & SCALING ROADMAP
# ──────────────────────────────────────────────────────────────────────────────
s = blank_slide()
add_chrome(s, "05  |  Impact & Roadmap",
           "Alignment with Public Health Goals & Scaling Plan", 6,
           "Built to complement national digital health missions and empower frontline community workers.")

pillars = [
    ("SDG 3", "Good Health & Well-Being", "Reduces preventable morbidity from hypertension, diabetes, anemia, and maternal complications."),
    ("SDG 10", "Reduced Inequalities", "Delivers urban-grade triage guidance and regional-language prescriptions to underserved villages."),
    ("ABDM", "Ayushman Bharat Ready", "Designed for integration with ABHA health IDs, NHM protocols, and ASHA digitization programs."),
]
pw = Inches(3.75)
pgap = Inches(0.29)
for i, (tag, heading, desc) in enumerate(pillars):
    x = Inches(0.75) + i * (pw + pgap)
    rect(s, x, Inches(2.0), pw, Inches(1.95), fill_color=C_WHITE, border_color=C_BORDER)
    rect(s, x, Inches(2.0), pw, Inches(0.06), fill_color=C_GOLD if i == 1 else C_FOREST)
    text_box(s, tag, x + Inches(0.25), Inches(2.22), pw - Inches(0.5), Inches(0.5),
             font=FONT_SERIF, size=28, bold=True, color=C_TEAL)
    text_box(s, heading, x + Inches(0.25), Inches(2.76), pw - Inches(0.5), Inches(0.32),
             font=FONT_SANS, size=12.5, bold=True, color=C_FOREST)
    text_box(s, desc, x + Inches(0.25), Inches(3.12), pw - Inches(0.5), Inches(0.7),
             font=FONT_SANS, size=10.8, color=C_MUTED, line_spacing=1.28)

# 3-Phase Horizontal Roadmap
rect(s, Inches(0.75), Inches(4.32), Inches(11.83), Inches(2.3), fill_color=C_WHITE, border_color=C_BORDER)
text_box(s, "IMPLEMENTATION ROADMAP", Inches(1.05), Inches(4.54), Inches(6), Inches(0.28),
         font=FONT_SANS, size=10, bold=True, color=C_GOLD)

# Connecting timeline bar
rect(s, Inches(1.1), Inches(5.06), Inches(11.1), Inches(0.03), fill_color=C_BORDER)

phases = [
    ("PHASE 1  •  LIVE NOW", "Core Platform & Pilot",
     "Offline PWA, 11-language prescriptions & remedies, TTS read-aloud, QR triage cards, SMS fallback, and risk heatmap deployed on Render."),
    ("PHASE 2  •  3–6 MONTHS", "Regional Integration",
     "ABHA Health ID integration, district health officer outbreak dashboards, WhatsApp bot alerts, and 108 ambulance dispatch API."),
    ("PHASE 3  •  6–12 MONTHS", "National Scale",
     "Native Android build, expansion to all 22 official Indian languages, NHA facility registry, and federated clinical ML models."),
]
for i, (tag, heading, desc) in enumerate(phases):
    px = Inches(1.05 + i * 3.85)
    # Dot marker
    dot = s.shapes.add_shape(MSO_SHAPE.OVAL, px, Inches(4.97), Inches(0.2), Inches(0.2))
    dot.fill.solid()
    dot.fill.fore_color.rgb = C_FOREST if i == 0 else C_GOLD
    dot.line.fill.background()

    text_box(s, tag, px + Inches(0.3), Inches(4.94), Inches(3.2), Inches(0.26),
             font=FONT_SANS, size=9.2, bold=True, color=C_TEAL)
    text_box(s, heading, px, Inches(5.32), Inches(3.45), Inches(0.34),
             font=FONT_SERIF, size=14.5, bold=True, color=C_FOREST)
    text_box(s, desc, px, Inches(5.7), Inches(3.45), Inches(0.76),
             font=FONT_SANS, size=10.3, color=C_MUTED, line_spacing=1.25)


# ──────────────────────────────────────────────────────────────────────────────
# SLIDE 7: CLOSING & LIVE DEMONSTRATION
# ──────────────────────────────────────────────────────────────────────────────
s = blank_slide(C_IVORY)
rect(s, 0, 0, W, Inches(0.11), fill_color=C_FOREST)
rect(s, 0, Inches(0.11), W, Inches(0.03), fill_color=C_GOLD)

add_picture_cover(s, IMG_MATERNAL, Inches(7.1), Inches(0.14), Inches(6.233), Inches(7.36))
rect(s, Inches(7.05), Inches(0.14), Inches(0.06), Inches(7.36), fill_color=C_GOLD)

text_box(s, "LIVE DEMONSTRATION  •  VISION X 2026",
         Inches(0.85), Inches(1.25), Inches(5.8), Inches(0.3),
         font=FONT_SANS, size=10, bold=True, color=C_GOLD)

text_box(s, "Thank You", Inches(0.85), Inches(1.68), Inches(5.8), Inches(0.95),
         font=FONT_SERIF, size=48, bold=True, color=C_FOREST)

text_box(s, "Health Predictor — “Predict Before It’s Critical”",
         Inches(0.85), Inches(2.68), Inches(5.8), Inches(0.45),
         font=FONT_SERIF, size=17, italic=True, color=C_TEAL)

rect(s, Inches(0.85), Inches(3.32), Inches(1.1), Inches(0.04), fill_color=C_GOLD)

# Clean link box
rect(s, Inches(0.85), Inches(3.68), Inches(5.7), Inches(1.98), fill_color=C_WHITE, border_color=C_BORDER)
rect(s, Inches(0.85), Inches(3.68), Inches(0.07), Inches(1.98), fill_color=C_FOREST)

text_box(s, "LIVE APPLICATION", Inches(1.18), Inches(3.92), Inches(5.1), Inches(0.24),
         font=FONT_SANS, size=9.2, bold=True, color=C_GOLD)
text_box(s, "https://health-predictor-qyjq.onrender.com", Inches(1.18), Inches(4.16), Inches(5.2), Inches(0.34),
         font=FONT_SANS, size=13.5, bold=True, color=C_FOREST)

text_box(s, "SOURCE REPOSITORY", Inches(1.18), Inches(4.72), Inches(5.1), Inches(0.24),
         font=FONT_SANS, size=9.2, bold=True, color=C_GOLD)
text_box(s, "https://github.com/karthik12-k/health-predictor-", Inches(1.18), Inches(4.96), Inches(5.2), Inches(0.34),
         font=FONT_SANS, size=12.5, bold=True, color=C_INK)

text_box(s, "Team Code Warriors  •  Problem Code PH001\nBuilt for Rural Healthcare Empowerment in India",
         Inches(0.85), Inches(6.15), Inches(5.7), Inches(0.65),
         font=FONT_SANS, size=11.5, color=C_MUTED, line_spacing=1.35)


prs.save(OUTPUT)
print(f"Saved classic deck: {OUTPUT}")
