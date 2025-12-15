import streamlit as st
from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv
import os
import zipfile
from PyPDF2 import PdfReader
import docx



load_dotenv()
os.environ["GOOGLE_API_KEY"] = os.getenv("gemini")


st.title("AI Resume → Portfolio Website Generator")

uploaded_file = st.file_uploader(
    "Upload your Resume (PDF or DOCX)",
    type=["pdf", "docx"]
)


def extract_resume_text(file):
    text = ""
    if file.type == "application/pdf":
        reader = PdfReader(file)
        for page in reader.pages:
            text += page.extract_text()
    else:
        document = docx.Document(file)
        for para in document.paragraphs:
            text += para.text + "\n"
    return text



if st.button("Generate Website") and uploaded_file:

    resume_text = extract_resume_text(uploaded_file)

    model = ChatGoogleGenerativeAI(model="gemini-2.5-flash")


    messages_prompt = [
        ("system",
         "You are a resume analyzer. Convert resume text into a structured website specification."),
        ("user",
         f"""
         From the resume below, extract:
         - Name
         - About
         - Skills
         - Experience
         - Projects
         - Education
         - Achievements
         - Modern portfolio design style

         Resume:
         {resume_text}
         """)
    ]

    website_spec = model.invoke(messages_prompt).content



    messages_code = [
        ("system",
         "You are an expert frontend developer."),
        ("user",
         f"""
         Create a portfolio website using the specification below.

         Output STRICTLY in this format:
         --html--
         HTML CODE
         --html--
         --css--
         CSS CODE
         --css--
         --js--
         JAVASCRIPT CODE
         --js--

         Specification:
         {website_spec}
         """)
    ]

    response = model.invoke(messages_code).content


    html_code = response.split("--html--")[1].split("--html--")[0]
    css_code = response.split("--css--")[1].split("--css--")[0]
    js_code = response.split("--js--")[1].split("--js--")[0]

    with open("index.html", "w", encoding="utf-8") as f:
        f.write(html_code)

    with open("style.css", "w", encoding="utf-8") as f:
        f.write(css_code)

    with open("script.js", "w", encoding="utf-8") as f:
        f.write(js_code)


    with zipfile.ZipFile("portfolio_website.zip", "w") as zipf:
        zipf.write("index.html")
        zipf.write("style.css")
        zipf.write("script.js")


    st.subheader("Website Preview")
    st.components.v1.html(html_code, height=600, scrolling=True)


    with open("portfolio_website.zip", "rb") as f:
        st.download_button(
            "Download Website ZIP",
            data=f,
            file_name="portfolio_website.zip",
            mime="application/zip"
        )

    st.success("Portfolio website generated successfully!")
