# app.py
from flask import Flask, request, jsonify
from Bahar_classification import detect_best_bahr
from radeef_qafia import detect_radeef_multi, detect_qafiya_multi
from meter_model import predict_meter_lines
from rhyme_suggestions import suggest_rhymes

app = Flask(__name__)

@app.route('/analyze', methods=['POST'])
def analyze_poetry():
    data = request.json
    lines = data.get('lines', [])
    if not lines or len(lines) > 4:
        return jsonify({"error": "Provide 1–4 lines only"}), 400

    # ------------------ Meter prediction per line ------------------ #
    line_meters = predict_meter_lines(lines)

    # ------------------ Bahr detection ------------------ #
    merged_meter = "".join(line_meters)
    bahr_result = detect_best_bahr(merged_meter)

    # ------------------ Radeef & Qafiya ------------------ #
    radeef = detect_radeef_multi(lines)
    qafiya = detect_qafiya_multi(lines, radeef)

    # ------------------ Rhyme Suggestions ------------------ #
    rhyme_result = suggest_rhymes(lines, top_k=10)

    result = {
        "meter_patterns": line_meters,
        "Bahar": bahr_result["Bahar"],
        "Radeef": radeef,
        "Qafiya": qafiya,
        "Suggestions": rhyme_result["suggestions"]
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3000)
