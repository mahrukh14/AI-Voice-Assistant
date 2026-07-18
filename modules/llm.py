import os
from pathlib import Path
from groq import Groq
from dotenv import load_dotenv

# Explicitly load .env from the project root
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

def get_ai_response(user_message):

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",

        messages=[
            {
                "role": "system",
                "content": (
                    "You are a helpful AI Voice Assistant. "
                    "Give short, clear, and friendly answers."
                )
            },
            {
                "role": "user",
                "content": user_message
            }
        ],

        temperature=0.7,
        max_tokens=250
    )

    return response.choices[0].message.content.strip()