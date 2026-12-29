# Nitin Kumar — Personal Developer Portfolio

A responsive personal portfolio web application built with **Python** and **Flask**, showcasing my projects, certificates, skills, and downloadable resume.

🌐 **Live Demo:** [https://onrender.com](https://portfolio-lnrm.onrender.com)

---

## ✨ Features
- **Responsive Design:** Clean, modern layout built with HTML5, CSS3, and JavaScript.
- **Resume Viewer & Download:** View my resume directly in the browser or download a PDF copy in one click.
- **Certificates & Projects Showcase:** Dedicated sections highlighting technical certifications and development work.
- **Production-Ready Deployment:** Hosted live on Render using Gunicorn.

---

## 🛠️ Tech Stack
- **Backend:** Python, Flask, Gunicorn
- **Frontend:** HTML5, CSS3, JavaScript
- **Deployment:** GitHub & Render

---

## 📁 Project Structure
```text
portfolio/
├── app.py                  # Main Flask application & routes
├── requirements.txt        # Python dependencies
├── .gitignore              # Ignored environment and system files
├── static/
│   ├── css/                # Stylesheets
│   ├── js/                 # Frontend scripts
│   ├── images/             # Profile photo & certificates
│   └── resume/             # Resume PDF
└── templates/
    └── index.html          # Main portfolio template
```

---

## 🚀 Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd portfolio
   ```

2. **Create and activate a virtual environment:**
   ```bash
   python -m venv .venv
   # On Windows:
   .venv\Scripts\activate
   # On macOS/Linux:
   source .venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the app:**
   ```bash
   python app.py
   ```
   Open `http://127.0.0.1:5000` in your browser.
