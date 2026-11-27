
"use client";

import { useState } from "react";
import Navigation from "./components/Navigation";

type Language = "en-IN" | "hi-IN" | "ta-IN" | "kn-IN" | "ml-IN" | "te-IN";

const languages = [
  { code: "en-IN", name: "English" },
  { code: "hi-IN", name: "हिन्दी (Hindi)" },
  { code: "ta-IN", name: "தமிழ் (Tamil)" },
  { code: "kn-IN", name: "ಕನ್ನಡ (Kannada)" },
  { code: "ml-IN", name: "മലയാളം (Malayalam)" },
  { code: "te-IN", name: "తెలుగు (Telugu)" },
];

type SpeechRecognitionResult = {
  transcript: string;
};

type SpeechRecognitionEvent = {
  results: ArrayLike<ArrayLike<SpeechRecognitionResult>>;
};

type SpeechRecognitionInstance = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechWindow = Window & {
  SpeechRecognition?: new () => SpeechRecognitionInstance;
  webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
};

export default function Home() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [medicineTaken, setMedicineTaken] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const [language, setLanguage] = useState<Language>("en-IN");

  function speak(message: string) {
    if (!("speechSynthesis" in window)) {
      setResponse(message);
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = language;
    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);
  }

  function handleCommand(command: string) {
    const text = command.toLowerCase();
    let answer = "";

    const medicineWords = [
      "medicine", "medicines", "tablet", "दवा", "दवाई",
      "மருந்து", "மருந்துகள்", "ಔಷಧಿ", "ಮದ್ದು",
      "മരുന്ന്", "మందులు", "ఔషధం"
    ];

    const takenWords = [
      "taken", "took", "ले ली", "खा ली",
      "எடுத்தேன்", "எடுத்துவிட்டேன்",
      "ತೆಗೆದುಕೊಂಡಿದ್ದೇನೆ", "ತೆಗೆದುಕೊಂಡೆ",
      "കഴിച്ചു", "എടുത്തു",
      "తీసుకున్నాను", "వేసుకున్నాను"
    ];

    const pressureWords = [
      "blood pressure", "pressure", "bp",
      "रक्तचाप", "बीपी",
      "ரத்த அழுத்தம்", "இரத்த அழுத்தம்",
      "ರಕ್ತದೊತ್ತಡ", "రక్తపోటు",
      "രക്തസമ്മർദ്ദം"
    ];

    const dizzyWords = [
      "dizzy", "dizziness", "चक्कर",
      "தலைசுற்றல்", "தலை சுற்றுகிறது",
      "ತಲೆಸುತ್ತು", "ತಲೆ ತಿರುಗುತ್ತಿದೆ",
      "തലകറക്കം", "తల తిరుగుతోంది"
    ];

    const hasMedicine = medicineWords.some(word =>
      text.includes(word)
    );

    const hasTaken = takenWords.some(word =>
      text.includes(word)
    );

    const hasPressure = pressureWords.some(word =>
      text.includes(word)
    );

    const hasDizziness = dizzyWords.some(word =>
      text.includes(word)
    );

    if (hasMedicine && hasTaken) {
      setMedicineTaken(true);

      const responses: Record<Language, string> = {
        "en-IN": "Your morning medicine has been recorded as confirmed by you.",
        "hi-IN": "आपकी सुबह की दवा लेने की पुष्टि दर्ज कर ली गई है।",
        "ta-IN": "நீங்கள் காலை மருந்தை எடுத்துக்கொண்டதாக பதிவு செய்யப்பட்டுள்ளது.",
        "kn-IN": "ನೀವು ಬೆಳಗಿನ ಔಷಧಿಯನ್ನು ತೆಗೆದುಕೊಂಡಿದ್ದೀರಿ ಎಂದು ದಾಖಲಿಸಲಾಗಿದೆ.",
        "ml-IN": "നിങ്ങൾ രാവിലെ മരുന്ന് കഴിച്ചതായി രേഖപ്പെടുത്തിയിട്ടുണ്ട്.",
        "te-IN": "మీరు ఉదయం మందు తీసుకున్నట్లు నమోదు చేయబడింది."
      };

      answer = responses[language];

    } else if (hasMedicine) {

      const responses: Record<Language, string> = {
        "en-IN": "Your sample schedule shows one morning medicine after breakfast and one evening medicine after dinner. Please follow your verified prescription.",
        "hi-IN": "आपके नमूना कार्यक्रम के अनुसार, एक दवा नाश्ते के बाद और दूसरी रात के खाने के बाद लेनी है। कृपया अपने डॉक्टर के लिखे नुस्खे का पालन करें।",
        "ta-IN": "உங்கள் மாதிரி அட்டவணையின்படி, காலை உணவுக்குப் பிறகும் இரவு உணவுக்குப் பிறகும் மருந்துகள் உள்ளன. உங்கள் மருத்துவர் வழங்கிய மருந்துச் சீட்டைப் பின்பற்றவும்.",
        "kn-IN": "ನಿಮ್ಮ ಮಾದರಿ ವೇಳಾಪಟ್ಟಿಯ ಪ್ರಕಾರ, ಬೆಳಗಿನ ಉಪಾಹಾರದ ನಂತರ ಮತ್ತು ರಾತ್ರಿ ಊಟದ ನಂತರ ಔಷಧಿಗಳಿವೆ. ವೈದ್ಯರು ನೀಡಿದ ಔಷಧಿ ಚೀಟಿಯನ್ನು ಅನುಸರಿಸಿ.",
        "ml-IN": "നിങ്ങളുടെ മാതൃകാ പട്ടികയിൽ പ്രഭാതഭക്ഷണത്തിന് ശേഷവും അത്താഴത്തിന് ശേഷവും മരുന്നുകളുണ്ട്. ഡോക്ടറുടെ കുറിപ്പടി പാലിക്കുക.",
        "te-IN": "మీ నమూనా షెడ్యూల్ ప్రకారం, అల్పాహారం తర్వాత మరియు రాత్రి భోజనం తర్వాత మందులు ఉన్నాయి. వైద్యుడు ఇచ్చిన ప్రిస్క్రిప్షన్‌ను అనుసరించండి."
      };

      answer = responses[language];

    } else if (hasPressure) {

      const responses: Record<Language, string> = {
        "en-IN": "Your latest sample blood pressure reading is 120 over 80. This is simulated prototype data, not a real measurement.",
        "hi-IN": "आपका नवीनतम नमूना रक्तचाप 120 बटा 80 है। यह केवल परीक्षण के लिए बनाया गया डेटा है।",
        "ta-IN": "உங்கள் சமீபத்திய மாதிரி இரத்த அழுத்தம் 120க்கு 80 ஆகும். இது உண்மையான அளவீடு அல்ல.",
        "kn-IN": "ನಿಮ್ಮ ಇತ್ತೀಚಿನ ಮಾದರಿ ರಕ್ತದೊತ್ತಡ 120 ಮೇಲೆ 80 ಆಗಿದೆ. ಇದು ನೈಜ ಅಳತೆಯಲ್ಲ.",
        "ml-IN": "നിങ്ങളുടെ ഏറ്റവും പുതിയ മാതൃകാ രക്തസമ്മർദ്ദം 120 ന് 80 ആണ്. ഇത് യഥാർത്ഥ അളവല്ല.",
        "te-IN": "మీ తాజా నమూనా రక్తపోటు 120 ఓవర్ 80. ఇది నిజమైన కొలత కాదు."
      };

      answer = responses[language];

    } else if (hasDizziness) {

      const responses: Record<Language, string> = {
        "en-IN": "I'm sorry you're feeling dizzy. Please inform your caregiver. If you have severe symptoms, fainting, chest pain or difficulty breathing, seek emergency medical help.",
        "hi-IN": "मुझे खेद है कि आपको चक्कर आ रहे हैं। कृपया अपने देखभालकर्ता को बताएं। गंभीर लक्षण होने पर तुरंत चिकित्सा सहायता लें।",
        "ta-IN": "உங்களுக்கு தலைசுற்றல் இருப்பதற்கு வருந்துகிறேன். உங்கள் பராமரிப்பாளரிடம் தெரிவிக்கவும். கடுமையான அறிகுறிகள் இருந்தால் உடனடியாக மருத்துவ உதவியை நாடவும்.",
        "kn-IN": "ನಿಮಗೆ ತಲೆಸುತ್ತು ಆಗುತ್ತಿರುವುದಕ್ಕೆ ವಿಷಾದಿಸುತ್ತೇನೆ. ನಿಮ್ಮ ಆರೈಕೆದಾರರಿಗೆ ತಿಳಿಸಿ. ತೀವ್ರ ಲಕ್ಷಣಗಳಿದ್ದರೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ.",
        "ml-IN": "തലകറക്കം അനുഭവപ്പെടുന്നതിൽ ഖേദിക്കുന്നു. നിങ്ങളുടെ പരിചാരകനെ അറിയിക്കുക. ഗുരുതരമായ ലക്ഷണങ്ങളുണ്ടെങ്കിൽ ഉടൻ വൈദ്യസഹായം തേടുക.",
        "te-IN": "మీకు తల తిరుగుతున్నందుకు బాధగా ఉంది. మీ సంరక్షకుడికి తెలియజేయండి. తీవ్రమైన లక్షణాలు ఉంటే వెంటనే వైద్య సహాయం పొందండి."
      };

      answer = responses[language];

    } else {

      const responses: Record<Language, string> = {
        "en-IN": "I didn't quite understand. Please ask me about your medicines, blood pressure or symptoms.",
        "hi-IN": "मुझे ठीक से समझ नहीं आया। कृपया अपनी दवाओं या स्वास्थ्य के बारे में पूछें।",
        "ta-IN": "எனக்குச் சரியாகப் புரியவில்லை. உங்கள் மருந்துகள் அல்லது உடல்நலம் பற்றி கேளுங்கள்.",
        "kn-IN": "ನನಗೆ ಸರಿಯಾಗಿ ಅರ್ಥವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಔಷಧಿಗಳು ಅಥವಾ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಕೇಳಿ.",
        "ml-IN": "എനിക്ക് വ്യക്തമായി മനസ്സിലായില്ല. നിങ്ങളുടെ മരുന്നുകളെക്കുറിച്ചോ ആരോഗ്യത്തെക്കുറിച്ചോ ചോദിക്കൂ.",
        "te-IN": "నాకు సరిగ్గా అర్థం కాలేదు. మీ మందులు లేదా ఆరోగ్యం గురించి అడగండి."
      };

      answer = responses[language];
    }

    setResponse(answer);
    speak(answer);
  }

  function startListening() {
    const browserWindow = window as SpeechWindow;
    const SpeechRecognition =
      browserWindow.SpeechRecognition ||
      browserWindow.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        "Speech recognition is not supported in this browser. Please try Chrome or use the text option."
      );
      return;
    }

    setVoiceError("");
    setTranscript("");
    setResponse("");

    const recognition = new SpeechRecognition();

    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setTranscript(spokenText);
      handleCommand(spokenText);
    };

    recognition.onerror = (event) => {
      setVoiceError(
        event.error === "not-allowed"
          ? "Microphone permission was denied. Please allow microphone access."
          : "Voice recognition encountered an issue. Please try again."
      );
    };

    recognition.onend = () => {
      setListening(false);
    };

    try {
      setListening(true);
      recognition.start();
    } catch {
      setListening(false);
      setVoiceError("Could not start the microphone. Please try again.");
    }
  }

  return (
    <main className="min-h-screen bg-[#F4F8F6] text-[#24463D]">

      <Navigation showDropdown />

      <section className="max-w-5xl mx-auto px-6 py-12">

        <p className="text-sm font-semibold text-[#57917D] uppercase tracking-widest">
          Your health, your companion
        </p>

        <h2 className="text-4xl font-bold mt-3">
          Welcome !
        </h2>

        <p className="text-gray-600 mt-3 text-lg">
          How are you feeling today?
        </p>

        <div className="mt-10 bg-white rounded-3xl shadow-sm p-10 text-center">

          <div className="text-5xl mb-5">🎙️</div>

          <h3 className="text-2xl font-semibold">
            Talk to CareSaathi
          </h3>

          <div className="mt-6">
            <label
              htmlFor="language"
              className="block text-sm font-semibold mb-2"
            >
              Choose your preferred language
            </label>

            <select
              id="language"
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value as Language)
              }
              className="border border-gray-300 rounded-xl px-4 py-3 bg-white text-gray-700"
            >
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <p className="text-gray-500 mt-2">
            Speak naturally in your preferred language.
          </p>

          <button
            onClick={startListening}
            disabled={listening}
            className="mt-7 px-10 py-4 rounded-full bg-[#267B67] text-white font-semibold hover:bg-[#1D6253] disabled:opacity-60 transition"
          >
            {listening ? "Listening..." : "🎤 Start Speaking"}
          </button>

          {listening && (
            <p className="mt-4 text-[#267B67]">
              I'm listening. Speak whenever you're ready.
            </p>
          )}

          {transcript && (
            <div className="mt-6 bg-[#F4F8F6] rounded-xl p-4 text-left">
              <p className="text-sm font-semibold">You said:</p>
              <p className="mt-2">{transcript}</p>
            </div>
          )}

          {response && (
            <div className="mt-4 bg-[#E2F1EB] rounded-xl p-4 text-left">
              <p className="text-sm font-semibold">CareSaathi:</p>
              <p className="mt-2">{response}</p>

              <button
                onClick={() => speak(response)}
                className="mt-3 text-sm font-semibold text-[#267B67]"
              >
                🔊 Repeat response
              </button>
            </div>
          )}

          {voiceError && (
            <p className="mt-4 text-sm text-red-600">
              {voiceError}
            </p>
          )}
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-6">
          Your Health at a Glance
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {[
            ["💊", "My Medicines", "View today's medication schedule", "/medicines"],
            ["❤️", "Health Readings", "Monitor your daily readings", "/health"],
            ["📋", "Symptom Journal", "Record how you are feeling", "/symptoms"],
            ["👨‍👩‍👧", "My Family", "Stay connected with caregivers", "/caregiver"],
          ].map(([icon, title, description, link]) => (

            <a
              key={title}
              href={link}
              className="block bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition"
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h4 className="text-xl font-semibold">{title}</h4>
              <p className="text-gray-500 mt-2">{description}</p>
              <p className="text-sm font-semibold text-[#267B67] mt-4">
                Open page →
              </p>
            </a>

          ))}

        </div>

        <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-semibold text-lg">Today's medication</h3>

          <p className="text-gray-500 mt-2">
            Morning medicine — After breakfast
          </p>

          <p className="mt-3 font-medium text-[#267B67]">
            {medicineTaken
              ? "✓ Confirmed by user"
              : "Awaiting confirmation"}
          </p>
        </div>

      </section>

      <footer className="text-center text-sm text-gray-500 py-8">
        CareSaathi © 2026 | Care that listens. Families that stay connected.
      </footer>

    </main>
  );
}
