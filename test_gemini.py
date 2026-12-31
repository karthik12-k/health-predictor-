import os
import google.generativeai as genai

# Read key from environment variable GEMINI_API_KEY
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
if not GEMINI_API_KEY:
    raise SystemExit("Please set the GEMINI_API_KEY environment variable first.")
genai.configure(api_key=GEMINI_API_KEY)

try:
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content("Hello")
    print("SUCCESS: Gemini API is working!")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"FAILURE: Gemini API is NOT working! Error: {e}")
