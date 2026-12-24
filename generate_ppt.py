import pptx
from pptx.util import Inches, Pt
import os

def replace_text_in_pptx(template_path, output_path, replacements):
    prs = pptx.Presentation(template_path)
    
    # Text replacements in existing slides
    for slide in prs.slides:
        for shape in slide.shapes:
            if not shape.has_text_frame:
                continue
                
            for paragraph in shape.text_frame.paragraphs:
                for run in paragraph.runs:
                    for key, value in replacements.items():
                        if key in run.text:
                            run.text = run.text.replace(key, value)
                            
        # Also check tables
        for shape in slide.shapes:
            if shape.has_table:
                for row in shape.table.rows:
                    for cell in row.cells:
                        for paragraph in cell.text_frame.paragraphs:
                            for run in paragraph.runs:
                                for key, value in replacements.items():
                                    if key in run.text:
                                        run.text = run.text.replace(key, value)
    
    # Add a new Slide 8: Pilot Roadmap & Scaling Strategy
    # Using a layout that exists (usually layout 6 is blank or 1 is title-content)
    slide_layout = prs.slide_layouts[1] # Content layout
    roadmap_slide = prs.slides.add_slide(slide_layout)
    
    # Set title
    title_placeholder = roadmap_slide.shapes.title
    title_placeholder.text = "0 8 \u00b7 P I L O T  R O A D M A P"
    
    # Add body content
    body_shape = roadmap_slide.placeholders[1]
    tf = body_shape.text_frame
    tf.text = "Scaling the Impact Across Rural India"
    
    # Detailed roadmap points
    p1 = tf.add_paragraph()
    p1.text = "Phase 1: Local Pilot (Months 1-2)"
    p1.level = 0
    p1_sub = tf.add_paragraph()
    p1_sub.text = "Deploy to 3 initial PHCs in Narsapur, training 50+ ASHA workers on offline CDSS basics."
    p1_sub.level = 1
    
    p2 = tf.add_paragraph()
    p2.text = "Phase 2: Regional Expansion (Months 3-5)"
    p2.level = 0
    p2_sub = tf.add_paragraph()
    p2_sub.text = "Scale to 20+ pilot PHC deployments across the state; finalize continuous learning data flow."
    p2_sub.level = 1
    
    p3 = tf.add_paragraph()
    p3.text = "Phase 3: Integration & Validation (Months 6-9)"
    p3.level = 0
    p3_sub = tf.add_paragraph()
    p3_sub.text = "Integrate with ABHA Digital Mission and validate the 30% referral reduction target."
    p3_sub.level = 1
    
    p4 = tf.add_paragraph()
    p4.text = "Phase 4: National Deployment (Year 1+)"
    p4.level = 0
    p4_sub = tf.add_paragraph()
    p4_sub.text = "Partner with the Ayushman Bharat Digital Mission to equip ASHA workers nationwide."
    p4_sub.level = 1

    prs.save(output_path)

if __name__ == "__main__":
    template = r"C:\Users\vatti\OneDrive\Desktop\CODE WARRIORS.pptx"
    output = r"C:\Users\vatti\OneDrive\Desktop\Health_Predictor_Final_v2.pptx"
    
    replacements = {
        "JANARAKSHA AI": "HEALTH PREDICTOR",
        "[ Write your project's primary objective here in 2\u20133 concise sentences. What problem are you solving? Who benefits from it? What is the key goal? ]": 
            "To reduce preventable mortality at under-resourced rural Primary Health Centres by equipping paramedical staff with an offline-capable AI diagnostic assistant that improves triage accuracy and guides appropriate referral decisions.",
        "Core Feature #1": "AI Risk Scoring",
        "Describe the primary functionality. What can the user do? How does it work?": 
            "Predicts risks for Heart, Diabetes, and Pregnancy using custom clinical logic, 48% faster than manual methods.",
        "Core Feature #2": "X-Ray & Wound Vision",
        "Describe a key technical feature, such as real-time processing, AI integration, etc.": 
            "Uses Gemini 1.5 Flash for instant fracture screening and infection detection via camera input.",
        "Core Feature #3": "Offline-First PWA",
        "Describe data management, storage, or retrieval features of your system.": 
            "100% risk scoring works without internet; syncs data automatically when signal is restored.",
        "Core Feature #4": "SMS Fallback Bridge",
        "Describe any cloud, API, or connectivity features your solution provides.": 
            "Encodes critical metrics into encrypted SMS for alerts in 'Dark Zones' with zero internet connectivity.",
        "Core Feature #5": "Multilingual AI Voice",
        "Describe AI/ML capabilities, smart automation, or analytics functions.": 
            "Interactive voice feedback in Hindi, Telugu, and English to bridge literacy gaps for ASHA workers.",
        "Any additional features planned if time permits during the hackathon.": 
            "80+ Home Remedy Engine for cultural alignment with local Ayurvedic practices.",
        "React.js / Vue.js / Angular": "React 18 / PWA",
        "Node.js / Python (Flask/FastAPI)": "Python (Flask)",
        "MySQL / PostgreSQL (SQL)": "SQLite / LocalStorage",
        "OpenAI API / HuggingFace": "Google Gemini 1.5 Flash",
        "AWS / GCP / Azure": "Service Workers (Offline First)",
        "Working Prototype\nA fully functional MVP demonstrating core features within 36 hours.": 
            "Working Prototype: Fully functional offline CDSS app for low-cost Android devices.",
        "Measurable Impact\nDemonstrate quantifiable improvement over current approaches.": 
            "Impact: \u226540% improvement in diagnostic accuracy; 30% reduction in inappropriate referrals.",
        "Deployable Product\nCode hosted on GitHub, with live demo URL and documentation.": 
            "Ready: Source code, demo video, and ASHA training module fully prepared.",
        "Competition Readiness\nPolished pitch deck, demo video, and presentation prepared.": 
            "Vision: Aligned with Ayushman Bharat/ABHA for national-level scalability.",
        "[ Summarize your project in 2\u20133 sentences. Restate the problem, how your solution addresses it, and the value it brings to users and society. ]": 
            "Health Predictor empowers 1.2M ASHA workers with clinical-grade diagnostics in zero-connectivity areas. By bridging the gap between rural villages and specialized hospitals, we fulfill the vision of a Healthy and Prosperous India.",
        "Our solution directly addresses [problem] using [approach].": 
            "Our solution solves the rural connectivity gap using offline-first AI and SMS fallback.",
        "The project introduces [unique aspect] not found in existing solutions.": 
            "Includes first-of-its-kind offline vision for wounds and cultural alignment via traditional medicine.",
        "Post-hackathon, this can scale to [market / real-world deployment].": 
            "Scalable to 150,000+ PHCs across India via the Ayushman Bharat Digital Mission."
    }
    
    try:
        replace_text_in_pptx(template, output, replacements)
        print(f"Success: {output}")
    except Exception as e:
        print(f"Error: {e}")
