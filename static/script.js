const sendBtn = document.getElementById("send-btn");
const micBtn = document.getElementById("mic-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

let currentAudio = null;
let isListening = false;

// =======================
// Add Chat Message
// =======================
function addMessage(text, sender) {

    const message = document.createElement("div");
    message.className = sender + "-message";
    message.innerText = text;

    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// =======================
// Send Message
// =======================
async function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") return;

    addMessage(message, "user");

    userInput.value = "";

    sendBtn.disabled = true;
    micBtn.disabled = true;

    try {

        // Stop previous audio
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        if (!response.ok) {
            throw new Error("Server Error");
        }

        const data = await response.json();

        addMessage(data.reply, "bot");

        // Play AI voice
        currentAudio = new Audio(data.audio);

        currentAudio.play();

        currentAudio.onended = () => {
            sendBtn.disabled = false;
            micBtn.disabled = false;
        };

    }
    catch (error) {

        console.log(error);

        addMessage("Something went wrong.", "bot");

        sendBtn.disabled = false;
        micBtn.disabled = false;
    }

}

// =======================
// Send Button
// =======================
sendBtn.addEventListener("click", sendMessage);

// =======================
// Enter Key
// =======================
userInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        sendMessage();
    }

});

// =======================
// Speech Recognition
// =======================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.interimResults = false;

    recognition.continuous = false;

    recognition.maxAlternatives = 1;

    micBtn.addEventListener("click", () => {

        if (isListening) return;

        isListening = true;

        micBtn.innerHTML = "🎙️";

        recognition.start();

    });

    recognition.onresult = function (event) {

        const transcript = event.results[0][0].transcript;

        userInput.value = transcript;

        isListening = false;

        micBtn.innerHTML = "🎤";

        sendMessage();

    };

    recognition.onerror = function () {

        isListening = false;

        micBtn.innerHTML = "🎤";

    };

    recognition.onend = function () {

        isListening = false;

        micBtn.innerHTML = "🎤";

    };

}
else {

    alert("Speech Recognition is not supported in this browser.");

}