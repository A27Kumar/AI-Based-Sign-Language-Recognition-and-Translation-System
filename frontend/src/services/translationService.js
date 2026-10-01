

const translationMap = {
  "again": "फिर से",
  "agree": "सहमत",
  "answer": "उत्तर",
  "attendance": "उपस्थिति",
  "book": "किताब",
  "break": "विराम",
  "careful": "सावधान",
  "change": "बदलना",
  "chat": "बातचीत",
  "congratulations": "बधाई हो",
  "email": "ईमेल",
  "file": "फ़ाइल",
  "good morning": "सुप्रभात",
  "happy birthday": "जन्मदिन मुबारक हो",
  "home": "घर",
  "how are you": "आप कैसे हैं?",
  "hungry": "भूखा",
  "i need help": "मुझे मदद चाहिए",
  "join": "शामिल होना",
  "keepsmile": "मुस्कुराते रहो",
  "meet": "मिलना",
  "mistake": "गलती",
  "open": "खोलना",
  "opinion": "राय",
  "pass": "उत्तीर्ण",
  "please": "कृपया",
  "practice": "अभ्यास",
  "pressure": "दबाव",
  "problem": "समस्या",
  "questions": "प्रश्न",
  "remember": "याद रखना",
  "seat": "सीट",
  "shift": "स्थान बदलना",
  "sick": "बीमार",
  "stop": "रुकना",
  "sun": "सूरज",
  "team": "टीम",
  "thirsty": "प्यासा",
  "this": "यह",
  "together": "साथ में",
  "understand": "समझना",
  "wait": "इंतज़ार करना",
  "where": "कहाँ",
  "write": "लिखना",
};

export const translateSign = (text) => {
  if (!text) {
    return "";
  }

  const normalizedText = text.trim().toLowerCase();

  return translationMap[normalizedText] || text;
};