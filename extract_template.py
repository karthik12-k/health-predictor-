import pptx
import json
import os

def extract_pptx_content(path):
    if not os.path.exists(path):
        return {"error": f"File not found: {path}"}
        
    presentation = pptx.Presentation(path)
    slides_content = []
    
    for i, slide in enumerate(presentation.slides):
        slide_info = {
            "slide_number": i + 1,
            "title": "",
            "text": []
        }
        
        if slide.shapes.title:
            slide_info["title"] = slide.shapes.title.text
            
        for shape in slide.shapes:
            if hasattr(shape, "text") and shape != slide.shapes.title:
                text = shape.text.strip()
                if text:
                    slide_info["text"].append(text)
                    
        slides_content.append(slide_info)
        
    return slides_content

if __name__ == "__main__":
    pptx_path = r"C:\Users\vatti\OneDrive\Desktop\CODE WARRIORS.pptx"
    output_path = "template_content.json"
    try:
        content = extract_pptx_content(pptx_path)
        with open(output_path, "w", encoding="utf-8") as f:
            json.dump(content, f, indent=2)
        print("Done")
    except Exception as e:
        print(f"Error: {e}")
