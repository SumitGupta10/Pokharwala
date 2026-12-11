// Hindi text for products and categories, keyed by product slug / category id.
// The database keeps English; pages swap in these strings when the visitor picks हिंदी.
// A product missing here simply shows in English.
import { translator } from "./i18n";

const ROASTED = ["भुना हुआ, तला नहीं", "पाम ऑयल नहीं", "तुरंत खाने के लिए तैयार"];
const NOTHING_ADDED = "कुछ भी मिलाया नहीं";

export const productsHi = {
  "classic-phool-makhana-4-suta": {
    name: "क्लासिक फूल मखाना",
    grade: "4 सूता · मध्यम",
    badge: "रोज़ की पसंद",
    short: "रोज़ भूनने, नमकीन और सब्ज़ी के लिए मध्यम आकार के दाने।",
    description:
      "हमारा रोज़ का ग्रेड। बराबर फूले, मध्यम आकार के मखाने (लगभग 13-15 मिमी) जो थोड़े से घी में कुछ ही मिनट में कुरकुरे भुन जाते हैं। हाथ से छाँटे गए, ताकि आपको साफ़ सफ़ेद दाने मिलें और टूटे दाने बहुत कम हों।",
    highlights: ["आकार लगभग 13-15 मिमी", "हाथ से छाँटा, कम टूटन", NOTHING_ADDED],
  },
  "premium-phool-makhana-5-suta": {
    name: "प्रीमियम फूल मखाना",
    grade: "5 सूता · बड़ा",
    badge: "सबसे ज़्यादा बिकने वाला ग्रेड",
    short: "बड़े, गोल, चमकदार सफ़ेद दाने। ज़्यादातर परिवार यही ग्रेड माँगते हैं।",
    description:
      "बड़े दाने (लगभग 16-18 मिमी), पूरी तरह गोल फूले और हल्के कुरकुरे। व्यापारी इसे 5 सूता कहते हैं, और नाश्ते व मेहमानों के लिए हम यही ग्रेड सुझाते हैं।",
    highlights: ["आकार लगभग 16-18 मिमी", "चमकदार सफ़ेद, पूरा फूला", NOTHING_ADDED],
  },
  "jumbo-phool-makhana-6-suta": {
    name: "जंबो हैंडपिक्ड मखाना",
    grade: "6 सूता · सबसे बड़ा",
    badge: "टॉप ग्रेड",
    short: "फ़सल के सबसे बड़े दाने, एक-एक करके चुने हुए।",
    description:
      "हर फ़सल का थोड़ा सा हिस्सा ही इतना बड़ा फूलता है। जंबो मखाना (19 मिमी और उससे बड़ा) हाथ से चुना जाता है, इसलिए हर पैक एक जैसा और शानदार होता है, उपहार, बढ़िया नाश्ते और त्योहारों के पकवानों के लिए एकदम सही।",
    highlights: ["आकार 19 मिमी और उससे बड़ा", "हाथ से चुना हुआ", NOTHING_ADDED],
  },
  "family-mix-makhana": {
    name: "फ़ैमिली मिक्स मखाना",
    grade: "मिले-जुले आकार",
    badge: "किफ़ायती पैक",
    short: "रोज़ के इस्तेमाल के लिए मिले-जुले आकार के दाने, कम दाम में।",
    description:
      "छँटाई से सीधे मध्यम और बड़े दानों का मिश्रण। वही पोखर, वही ताज़गी, बस आकार से ग्रेड नहीं किया गया, इसीलिए दाम कम है। खीर, रायता, सब्ज़ी और घर पर भुने नाश्ते के लिए बढ़िया।",
    highlights: ["मिले-जुले 12-18 मिमी", "प्रति किलो सबसे अच्छा दाम", NOTHING_ADDED],
  },
  "roasted-makhana-desi-ghee": {
    name: "देसी घी भुना मखाना",
    grade: "क्लासिक · हल्का नमकीन",
    badge: "क्लासिक",
    short: "देसी घी में धीमी आँच पर भुना, चुटकी भर नमक के साथ। असली स्वाद।",
    description: "जैसे मिथिला के घरों में मखाना खाया जाता है: देसी घी में धीमी आँच पर कुरकुरा होने तक भुना, बस चुटकी भर नमक के साथ।",
    highlights: ROASTED,
  },
  "roasted-makhana-himalayan-salt-pepper": {
    name: "पिंक सॉल्ट और काली मिर्च मखाना",
    grade: "नमकीन · हल्का",
    short: "हिमालयन पिंक सॉल्ट और दरदरी काली मिर्च।",
    description: "धीमी आँच पर भुने मखाने पर हिमालयन पिंक सॉल्ट और ताज़ी कुटी काली मिर्च का सादा, साफ़ मसाला।",
    highlights: ROASTED,
  },
  "roasted-makhana-peri-peri": {
    name: "पेरी पेरी मखाना",
    grade: "तीखा · तेज़",
    badge: "तीखा",
    short: "धुएँदार मिर्च का तीखापन, खट्टे स्वाद के साथ।",
    description: "तेज़ पेरी पेरी मसाला, खट्टे और धुएँदार स्वाद के साथ। उनके लिए जिन्हें नाश्ते में तीखापन पसंद है।",
    highlights: ROASTED,
  },
  "roasted-makhana-cream-onion": {
    name: "क्रीम और अनियन मखाना",
    grade: "नमकीन · हल्का",
    short: "क्रीमी, हर्ब वाला और बच्चों का पसंदीदा।",
    description: "हल्का, क्रीमी प्याज़ और हर्ब्स का मसाला। हर टेस्टिंग बॉक्स से सबसे पहले यही फ्लेवर ख़त्म होता है।",
    highlights: ROASTED,
  },
  "roasted-makhana-pudina": {
    name: "पुदीना चटपटा मखाना",
    grade: "चटपटा · मध्यम",
    short: "ताज़ा पुदीना और चाट मसाले का चटपटापन।",
    description: "कुरकुरे भुने मखाने पर ठंडा पुदीना, अमचूर और चाट मसाला। शाम की चाट जैसा स्वाद, बिना तेल के।",
    highlights: ROASTED,
  },
  "roasted-makhana-cheese-herbs": {
    name: "चीज़ और हर्ब्स मखाना",
    grade: "नमकीन · हल्का",
    short: "चेडर जैसा चीज़, इटैलियन हर्ब्स के साथ।",
    description: "ओरिगैनो और बेसिल के साथ भरपूर चीज़ मसाला। चीज़ बॉल्स और पॉपकॉर्न की जगह हल्का विकल्प।",
    highlights: ROASTED,
  },
  "roasted-makhana-tangy-tomato": {
    name: "टैंगी टोमैटो मखाना",
    grade: "चटपटा · हल्का",
    short: "खट्टा-मीठा टमाटर, हल्के तीखेपन के साथ।",
    description: "मीठा, खट्टा और थोड़ा तीखा। चाय के समय और टिफ़िन के लिए धीमी आँच पर भुने मखाने पर टमाटर मसाला।",
    highlights: ROASTED,
  },
  "roasted-makhana-gur-caramel": {
    name: "गुड़ कैरेमल मखाना",
    grade: "मीठा · गुड़",
    badge: "मीठा",
    short: "गुड़ की कैरेमल परत में लिपटा। रिफ़ाइंड चीनी नहीं।",
    description: "भुने मखाने को धीमी आँच पर पके गुड़ में तब तक घुमाया जाता है जब तक वह पतली, चमकदार कैरेमल परत न बन जाए। सिर्फ़ गुड़ से मीठा।",
    highlights: ["गुड़, रिफ़ाइंड चीनी नहीं", "भुना हुआ, तला नहीं", "तुरंत खाने के लिए तैयार"],
  },
  "makhana-powder": {
    name: "मखाना पाउडर",
    grade: "बारीक पिसा आटा",
    short: "खीर, रोटी, बच्चों के खाने और व्रत के व्यंजनों के लिए पत्थर पर पिसा मखाना आटा।",
    description:
      "भुने मखाने को बारीक, हल्के आटे में पीसा गया है। दूध में घोलकर तुरंत खीर बनाइए, ग्रेवी गाढ़ी कीजिए, या आटे में मिलाइए। व्रत के दिनों में बहुत पसंद किया जाता है।",
    highlights: ["100% मखाना", "प्राकृतिक रूप से ग्लूटेन-फ़्री", "व्रत के लिए उपयुक्त"],
  },
  "kheer-cut-makhana": {
    name: "खीर कट मखाना",
    grade: "छोटे और टूटे दाने",
    short: "छोटे और टूटे दाने जो जल्दी पकते हैं। खीर और सब्ज़ी के लिए।",
    description:
      "ग्रेडिंग के दौरान अलग किए गए छोटे और टूटे दाने। ये दूध और ग्रेवी में जल्दी नरम हो जाते हैं, इसलिए खीर, फिरनी, मटर मखाना और रायते के लिए रसोइयों की पहली पसंद हैं, और साबुत ग्रेड से काफ़ी सस्ते भी।",
    highlights: ["जल्दी पकता है", "पकाने के लिए सबसे किफ़ायती", NOTHING_ADDED],
  },
  "makhana-kheer-mix": {
    name: "मखाना खीर मिक्स",
    grade: "बस दूध मिलाइए",
    short: "भुना मखाना, चीनी, इलायची और मेवे। 15 मिनट में खीर।",
    description:
      "भुना मखाना, चीनी, हरी इलायची, काजू, बादाम और किशमिश, नाप-तौलकर तैयार। एक पैक को एक लीटर दूध में लगभग 15 मिनट पकाइए।",
    highlights: ["5-6 लोगों के लिए", "15 मिनट में तैयार", "कोई प्रिज़र्वेटिव नहीं"],
  },
  "mithila-festive-gift-box": {
    name: "मिथिला फ़ेस्टिव गिफ़्ट बॉक्स",
    grade: "5 पैक · उपहार के लिए तैयार",
    badge: "उपहार",
    short: "जंबो कच्चा मखाना और चार भुने फ्लेवर, मधुबनी प्रिंट वाले डिब्बे में।",
    description:
      "250 ग्राम जंबो हैंडपिक्ड मखाने का एक पैक और 70 ग्राम के चार भुने फ्लेवर (देसी घी, पिंक सॉल्ट और काली मिर्च, पेरी पेरी, गुड़ कैरेमल), मधुबनी शैली की कलाकृति वाले मज़बूत डिब्बे में। चेकआउट पर उपहार संदेश जोड़ें।",
    highlights: ["5 पैक, लगभग 530 ग्राम", "मज़बूत प्रिंटेड डिब्बा", "माँगने पर उपहार संदेश"],
  },
  "roasted-tasting-trio": {
    name: "रोस्टेड टेस्टिंग ट्रायो",
    grade: "3 × 70 ग्राम",
    short: "पसंदीदा चुनने से पहले चखने के लिए तीन भुने फ्लेवर।",
    description: "70 ग्राम के तीन पैक: देसी घी भुना, पेरी पेरी और क्रीम और अनियन। हमारी भुनी रेंज आज़माने का आसान तरीका।",
    highlights: ["3 फ्लेवर", "पहले ऑर्डर के लिए बढ़िया", "तुरंत खाने के लिए तैयार"],
  },
  "bulk-makhana-4-suta": {
    name: "थोक क्लासिक मखाना",
    grade: "4 सूता · बोरी",
    badge: "थोक",
    short: "मध्यम ग्रेड, 5 किलो और 10 किलो की फ़ूड-ग्रेड बोरियों में। डिलीवरी शामिल।",
    description:
      "क्लासिक 4 सूता मखाना, कार्टन के अंदर सील किए फ़ूड-ग्रेड लाइनर बैग में। मिठाई की दुकानों, कैटरर्स, रेस्टोरेंट और संयुक्त परिवारों के लिए। दाम में भारत में कहीं भी डिलीवरी शामिल है।",
    highlights: ["डिलीवरी शामिल", "सील्ड लाइनर + कार्टन", "माँगने पर GST बिल"],
  },
  "bulk-makhana-5-suta": {
    name: "थोक प्रीमियम मखाना",
    grade: "5 सूता · बोरी",
    badge: "थोक",
    short: "बड़ा ग्रेड, 5 किलो और 10 किलो की फ़ूड-ग्रेड बोरियों में। डिलीवरी शामिल।",
    description:
      "प्रीमियम 5 सूता मखाना, कार्टन के अंदर सील किए फ़ूड-ग्रेड लाइनर बैग में। रिटेलर्स, स्नैक ब्रांड्स और कैटरर्स के लिए जिन्हें हर बार एक जैसा बड़ा ग्रेड चाहिए। दाम में भारत में कहीं भी डिलीवरी शामिल है।",
    highlights: ["डिलीवरी शामिल", "सील्ड लाइनर + कार्टन", "माँगने पर GST बिल"],
  },
};

export const categoriesHi = {
  raw: { name: "कच्चा फूल मखाना", blurb: "धूप में सुखाए, हाथ से छाँटे, आकार से ग्रेड किए मखाने। अपने तरीके से भूनिए।" },
  roasted: { name: "भुने और फ्लेवर वाले", blurb: "धीमी आँच पर भुने, कभी तले नहीं। तुरंत खाने वाले स्नैक पैक।" },
  kitchen: { name: "रसोई और खीर", blurb: "रोज़ के खाने के लिए मखाना पाउडर, खीर कट और मिक्स।" },
  gifting: { name: "गिफ़्ट बॉक्स", blurb: "मिथिला से त्योहारों के हैम्पर और टेस्टिंग सेट।" },
  bulk: { name: "थोक पैक", blurb: "दुकानों, कैटरर्स और बड़े परिवारों के लिए 5 किलो और 10 किलो की बोरियाँ।" },
};

// "100 g" → "100 ग्राम", "1 kg" → "1 किलो", "1 box" → "1 डिब्बा"
export function variantLabel(label, lang) {
  if (lang !== "hi" || !label) return label;
  return label
    .replace(/(\d)\s*kg\b/g, "$1 किलो")
    .replace(/(\d)\s*g\b/g, "$1 ग्राम")
    .replace(/\b1 box\b/, "1 डिब्बा");
}

// Returns the product with Hindi text swapped in. `nameEn` keeps the English name
// (used for the printed pack artwork and for what goes into the cart and the order).
export function localizeProduct(product, lang) {
  if (!product) return product;
  const base = { ...product, nameEn: product.nameEn || product.name, gradeEn: product.gradeEn || product.grade };
  if (lang !== "hi") return base;
  const hi = productsHi[product.slug];
  return {
    ...base,
    ...(hi || {}),
    badge: product.badge ? hi?.badge || product.badge : "",
    highlights: hi?.highlights || product.highlights,
    variants: product.variants.map((v) => ({ ...v, label: variantLabel(v.label, lang), labelEn: v.label })),
  };
}

export function localizeProducts(list, lang) {
  return list.map((p) => localizeProduct(p, lang));
}

export function localizeCategory(category, lang) {
  if (lang !== "hi") return category;
  return { ...category, ...(categoriesHi[category.id] || {}) };
}

// For cart and order lines, which store the English name.
export function productName(slug, englishName, lang) {
  return lang === "hi" ? productsHi[slug]?.name || englishName : englishName;
}

export function productGrade(slug, englishGrade, lang) {
  return lang === "hi" ? productsHi[slug]?.grade || englishGrade : englishGrade;
}

export { translator };
