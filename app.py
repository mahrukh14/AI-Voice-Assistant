from flask import Flask, render_template, request, jsonify
from modules.llm import get_ai_response
from modules.tts import text_to_speech
import os
app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()

        user_message = data.get("message", "").strip()

        if not user_message:
            return jsonify({"error": "Empty message"}), 400

        # AI Response
        ai_reply = get_ai_response(user_message)

        # Convert response to speech
        audio_file = text_to_speech(ai_reply)

        return jsonify({
            "reply": ai_reply,
            "audio": audio_file
        })

    except Exception as e:
        return jsonify({
            "reply": f"Error: {str(e)}"
        }), 500






if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)