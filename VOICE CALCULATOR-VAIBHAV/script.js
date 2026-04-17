// Speech Recognition Object
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = "en-US";

// Start listening
function startRecognition() {
    document.getElementById("voice").style.display = "block"; // ✅ SHOW GIF
    document.getElementById("wave").style.display = "flex";
    document.querySelector("button").classList.add("glow");
    document.getElementById("spokenText").innerText = "🎧 Listening...";

    recognition.start();
}

// When speech is recognized
recognition.onresult = function (event) {
    let speechText = event.results[0][0].transcript.toLowerCase();
    document.getElementById("spokenText").innerText = "You said: " + speechText;

    let result = calculate(speechText);

    if (result !== null && result !== "Invalid") {
        document.getElementById("result").innerText = "Result: " + result;
        speakResult("The result is " + result);
    } else {
        document.getElementById("result").innerText = "Result: Invalid expression";
        speakResult("Sorry, I could not understand");
    }
    document.getElementById("voice").style.display = "none"; // ✅ HIDE GIF

    stopEffects();
};


recognition.onerror = stopEffects;
recognition.onend = stopEffects;

function stopEffects() {
    document.getElementById("voice").style.display = "none";
    document.getElementById("wave").style.display = "none";
    document.querySelector("button").classList.remove("glow");
}

// CORE CALCULATION LOGIC main calculation function

function calculate(text) {
    try {
        // Normalize
        text = text.replace(/x/g, "*");
        text = text.replace(/times|multiply/g, "*");
        text = text.replace(/plus|add/g, "+");
        text = text.replace(/minus|subtract/g, "-");
        text = text.replace(/divide|divided by|by/g, "/");
        text = text.replace(/mod|modulus/g, "%");
        text = text.replace(/power|power of |to the power of/g, "**");

            // CUBE & CUBE ROOT 
        text = text.replace(/cube root of (\d+(\.\d+)?)/g, "Math.cbrt($1)");
        text = text.replace(/cube root (\d+(\.\d+)?)/g, "Math.cbrt($1)");
        text = text.replace(/cube of (\d+(\.\d+)?)/g, "Math.pow($1,3)");
        text = text.replace(/cube (\d+(\.\d+)?)/g, "Math.pow($1,3)");
        text = text.replace(/(\d+(\.\d+)?) cube/g, "Math.pow($1,3)");

        // Square
        text = text.replace(/square of (\d+(\.\d+)?)/g, "Math.pow($1,2)");
        text = text.replace(/square (\d+(\.\d+)?)/g, "Math.pow($1,2)");
        text = text.replace(/(\d+(\.\d+)?) square/g, "Math.pow($1,2)");
        // Square root handling
        text = text.replace(/square root of (\d+(\.\d+)?)/g, "Math.sqrt($1)");
        text = text.replace(/square root (\d+(\.\d+)?)/g, "Math.sqrt($1)");
        text = text.replace(/sqrt (\d+(\.\d+)?)/g, "Math.sqrt($1)");

        // Remove unwanted characters (SECURITY)
        if (!/^[0-9+\-*/().% Mathsqrt**]+$/.test(text.replace(/\s/g, ""))) {
            return "Invalid";
        }

        // Evaluate
        let result = eval(text);

        // Handle NaN / Infinity
        if (isNaN(result) || !isFinite(result)) return "Invalid";

        return Number(result.toFixed(6));

    } catch (e) {
        return "Invalid";
    }
}

// TEXT TO SPEECH voice output
function speakResult(message) {
    let speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-US";
    window.speechSynthesis.cancel(); // stop overlapping speech
    window.speechSynthesis.speak(speech);
}
