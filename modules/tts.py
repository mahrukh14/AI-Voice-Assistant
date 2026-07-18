from gtts import gTTS
import os
import uuid

def text_to_speech(text):

    # Create audio folder if it doesn't exist
    audio_folder = os.path.join("static", "audio")
    os.makedirs(audio_folder, exist_ok=True)

    # Generate a unique filename
    filename = f"{uuid.uuid4().hex}.mp3"

    audio_path = os.path.join(audio_folder, filename)

    # Convert text to speech
    tts = gTTS(text=text, lang="en")
    tts.save(audio_path)

    # Return path for browser
    return f"/static/audio/{filename}"