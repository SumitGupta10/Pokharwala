// Hindi for the form error messages produced by src/lib/validate.js and the enquiry API.
// The validators stay in English (the server uses them too); forms translate at display time.
const map = {
  "Enter your full name": "अपना पूरा नाम लिखें",
  "Enter your name": "अपना नाम लिखें",
  "Enter a valid 10-digit mobile number": "सही 10 अंकों का मोबाइल नंबर लिखें",
  "Enter a valid email or leave it empty": "सही ईमेल लिखें या खाली छोड़ दें",
  "Enter house number, street and area": "मकान नंबर, गली और इलाका लिखें",
  "Enter your city, town or village": "अपना शहर, कस्बा या गाँव लिखें",
  "Enter your city": "अपना शहर लिखें",
  "Choose your state": "अपना राज्य चुनें",
  "Enter a valid 6-digit PIN code": "सही 6 अंकों का पिन कोड लिखें",
  "Enter a 6-digit PIN code or leave it empty": "6 अंकों का पिन कोड लिखें या खाली छोड़ दें",
  "Choose a grade": "ग्रेड चुनें",
  "Choose a valid date": "सही तारीख़ चुनें",
};

export function fieldError(message, lang) {
  if (lang !== "hi" || !message) return message;
  if (map[message]) return map[message];
  const qty = /^Enter a quantity of (\d+) kg or more$/.exec(message);
  if (qty) return `${qty[1]} किलो या उससे ज़्यादा मात्रा लिखें`;
  return message;
}
