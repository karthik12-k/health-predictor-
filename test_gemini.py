import os
import google.generativeai as genai

# Use the key from app_utf8_clean.py
GEMINI_API_KEY = "AIzaSyCFqIz14Mq9EFVYFBCRAlzWHAVxsO2_JlE"
genai.configure(api_key=GEMINI_API_KEY)

try:
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content("Hello")
    print("SUCCESS: Gemini API is working!")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"FAILURE: Gemini API is NOT working! Error: {e}")
