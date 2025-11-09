# ============================================================
# app.py — Smart Nearby Legal Services Integration
# ============================================================

from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
from advisor_core import LegalAdvisorPro
from pdf_service import PDFGenerator
from maps_service import get_nearby_legal_services
from colorama import Fore, Style, init

# ---------------- INIT ----------------
init(autoreset=True)
advisor = LegalAdvisorPro()
pdf_maker = PDFGenerator()

app = Flask(__name__)
CORS(app)

print(f"{Fore.CYAN}\n⚖️  AI Legal Advisor — v15 (Hybrid Mode)")
print(f"{Fore.YELLOW}Dataset + Gemini Legal Reasoning Active (Flask API Mode)")
print(f"{Fore.WHITE}🚀 API Endpoints: /api/advice | /api/report | /api/nearby_legal_services | /api/document\n")


# ============================================================
# 🧠 SMART SERVICE DETECTION FUNCTION
# ============================================================

def detect_service_type(user_query: str) -> str:
    """Infer the type of legal service based on user's query text."""
    query = user_query.lower()

    if any(word in query for word in ["rape", "sexual", "molest", "assault", "harass"]):
        return "women police station"
    elif any(word in query for word in ["rob", "threat", "kill", "attack", "violence", "murder", "stolen", "fraud", "scam"]):
        return "police station"
    elif any(word in query for word in ["tenant", "property", "land", "dispute", "agreement", "contract", "lawyer"]):
        return "lawyer"
    elif any(word in query for word in ["court", "judge", "case", "trial", "petition", "bail"]):
        return "court"
    elif any(word in query for word in ["cyber", "hack", "online", "phishing", "digital", "facebook", "instagram"]):
        return "cyber crime police"
    elif any(word in query for word in ["legal aid", "help", "advice", "ngo"]):
        return "legal aid centre"
    else:
        return "lawyer"  # Default search if uncertain


# ============================================================
# 🌐 ROUTES
# ============================================================

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "AI Legal Advisor API Running 🚀",
        "version": "v15",
        "mode": "Hybrid (Dataset + Gemini)",
        "endpoints": [
            "/api/advice",
            "/api/report",
            "/api/nearby_legal_services"
        ]
    })


@app.route("/api/advice", methods=["POST"])
def api_advice():
    """Return structured legal advice in JSON format."""
    data = request.get_json(force=True)
    query = data.get("query", "").strip()
    if not query:
        return jsonify({"error": "Missing 'query'"}), 400

    print(f"\n{Fore.YELLOW}🔍 Processing API query: {query}{Style.RESET_ALL}\n")
    response = advisor.get_response(query, return_dict=True)

    if not response:
        return jsonify({"error": "Unable to process query"}), 500

    return jsonify(response)


@app.route("/api/report", methods=["POST"])
def api_report():
    """Generate a detailed legal PDF report."""
    data = request.get_json(force=True)
    query = data.get("query", "").strip()
    if not query:
        return jsonify({"error": "Missing 'query'"}), 400

    response = advisor.get_response(query, return_dict=True)
    if not response:
        return jsonify({"error": "No confident match"}), 404

    output_dir = os.path.join(os.path.dirname(__file__), "reports")
    os.makedirs(output_dir, exist_ok=True)
    pdf_path = os.path.join(output_dir, "AI_Legal_Report_v15.pdf")

    pdf_maker.generate_pdf_report(response, pdf_path)

    if not os.path.exists(pdf_path):
        return jsonify({"error": "PDF generation failed"}), 500

    print(f"📂 Sending PDF file: {pdf_path}")
    return send_file(pdf_path, as_attachment=True, download_name="AI_Legal_Report_v15.pdf", mimetype="application/pdf")


@app.route("/api/nearby_legal_services", methods=["GET"])
def api_nearby_services():
    """
    Smart API to fetch nearby legal services using user's real location.
    Automatically detects service type (police/lawyer/court) from query.
    """
    query_text = request.args.get("query", "legal help")
    lat = request.args.get("lat")
    lng = request.args.get("lng")

    if not lat or not lng:
        print("⚠️ No location provided — using Mumbai fallback.")
        location = "19.0760,72.8777"
    else:
        location = f"{lat},{lng}"

    service_type = detect_service_type(query_text)
    print(f"📡 Detected service: {service_type} | Location: {location}")

    results = get_nearby_legal_services(service_type, location)
    return jsonify(results)


# ============================================================
# 🧭 ENTRY POINT
# ============================================================

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5002))
    print(f"🌐 Flask API running at http://127.0.0.1:{port}")
    app.run(host="0.0.0.0", port=port, debug=False)
