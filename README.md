
# AI-Generated Portfolio Website from Resume

## 📌 Overview

This project is an **AI-powered web application** that automatically generates a **professional portfolio website** from a resume.
The system demonstrates an **end-to-end AI pipeline** that converts a resume into a structured website specification and then into complete frontend source code.

**Pipeline:**
**Resume → Structured Website Specification → HTML / CSS / JavaScript Website**

---

## 🎯 Problem Statement

Creating a personal portfolio website requires:

* Frontend development skills
* Design knowledge
* Manual formatting of professional details

Many users lack the time or expertise to build such websites.

**Solution:**
An AI-driven system that automatically transforms a resume into a fully functional portfolio website.

---

## 🚀 Features

* Upload resume in **PDF or DOCX** format
* Automatic resume text extraction
* AI-based conversion of resume into structured website content
* Frontend website generation using **HTML, CSS, and JavaScript**
* Live website preview inside Streamlit
* Downloadable **ZIP file** containing production-ready code

---

## 🏗️ System Architecture

1. **Streamlit UI** – Resume upload & output preview
2. **Resume Parser** – Extracts text from PDF/DOCX
3. **LLM Prompt Generator** – Converts resume into website specification
4. **LLM Code Generator** – Generates frontend website code
5. **ZIP Exporter** – Packages files for download

---

## 🧰 Tech Stack

| Layer                | Technology            |
| -------------------- | --------------------- |
| UI                   | Streamlit             |
| Programming Language | Python                |
| LLM Framework        | LangChain             |
| AI Model             | Google Gemini         |
| Resume Parsing       | PyPDF2, python-docx   |
| Frontend             | HTML, CSS, JavaScript |
| Packaging            | zipfile               |

---

## 🔄 Workflow

1. User uploads a resume via Streamlit
2. Resume text is extracted (PDF/DOCX)
3. LLM converts resume into a structured website specification
4. LLM generates HTML, CSS, and JavaScript code
5. Website is previewed inside the app
6. Website files are downloaded as a ZIP

---

## 📁 Project Structure

```
task/
│── main.py
│── index.html
│── style.css
│── script.js
│── website.zip
```

---

## ▶️ How to Run the Project

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/siddagovardhanreddy33/Portfolio-Website-from-resume-task.git
cd Portfolio-Website-from-resume-task/my_env/task
```

### 2️⃣ Create Virtual Environment

```bash
python -m venv my_env
my_env\Scripts\activate
```

### 3️⃣ Install Dependencies

```bash
pip install streamlit langchain langchain-google-genai python-dotenv PyPDF2 python-docx
```

### 4️⃣ Set Environment Variable

Create a `.env` file:

```
gemini=YOUR_GOOGLE_GEMINI_API_KEY
```

### 5️⃣ Run the Application

```bash
streamlit run main.py
```

---

## 🔮 Future Enhancements

* Multiple portfolio themes
* Advanced resume parsing using NLP/NER
* Profile image upload support
* Animated templates
* Automatic deployment to GitHub Pages or Netlify

---

## 📌 Use Cases

* Students creating portfolios
* Fresh graduates
* Job seekers
* Developers needing quick personal websites

---

## 👤 Author

**Govardhan Reddy Sidda**

🔗 GitHub:
[https://github.com/siddagovardhanreddy33](https://github.com/siddagovardhanreddy33)

---

## ⭐ Acknowledgements

* Google Gemini
* LangChain
* Streamlit
