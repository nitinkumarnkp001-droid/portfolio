from flask import Flask, render_template, send_from_directory
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)

certificates_data = [
    {
        "title": "Codec Internship",
        "description": "Certificate for completing Codec internship.",
        "image": "codec Internship Certificate (2).pdf"
    },
    {
        "title": "Web Development",
        "description": "Certificate for web development skill enhancement.",
        "image": "SC-BOT7CEHEW4.png"
    },
    {
        "title": "AI for Techies",
        "description": "Certificate for AI for Techies.",
        "image": "_AI_for_Techies_certificates.pdf"
    }
]


@app.route('/')
def home():
    return render_template(
        "index.html",
        name="Nitin Kumar",
        role="Python Developer | Web Developer | Computer Science Student",
        location="Nakur ,saharanpur, Uttar Pradesh, India,247342",
        linkedin="https://www.linkedin.com/in/nitin-kumar-b32644379",
        certificates=certificates_data
    )


@app.route('/certificates')
def certificates():
    return render_template(
        "certificates.html",
        name="Nitin Kumar",
        certificates=certificates_data
    )

@app.route('/view-resume')
def view_resume():
    return send_from_directory(
        os.path.join(app.static_folder, 'resume'),
        'resume.pdf',
        as_attachment=False
    )


@app.route('/download-resume')
def download_resume():
    return send_from_directory(
        os.path.join(app.static_folder, 'resume'),
        'resume.pdf',
        as_attachment=True,
        download_name='resume.pdf'
    )


if __name__ == "__main__":
    app.run(
        debug=True,
        port=int(os.getenv("PORT", 5000))
    )