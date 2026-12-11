import { cod, shipping, site } from "./site";

const hiDays = (text) => text.replace("working days", "कार्य दिवस");
const hiOrigin = site.origin.replace("Mithila", "मिथिला").replace("Bihar", "बिहार");

// Shown at the top of every Hindi policy page.
export const hindiNotice = "यह हिंदी अनुवाद सुविधा के लिए है; किसी भी मतभेद में अंग्रेज़ी संस्करण मान्य होगा।";

// Each policy has English (`title`, `sections`) and Hindi (`titleHi`, `sectionsHi`).
// Starting drafts. Read each one and change it to match how you actually run the
// business before going live.
export const policies = {
  shipping: {
    title: "Shipping policy",
    titleHi: "शिपिंग नीति",
    sections: [
      ["Where we deliver", `We ship across India from ${site.origin} through courier partners and India Post. A few remote PIN codes may not be serviceable; if yours is one of them we will contact you and refund the order in full.`],
      ["Dispatch and delivery time", `Orders are packed and handed to the courier within ${shipping.dispatchDays} of the order being confirmed. Delivery usually takes ${shipping.deliveryDays} after dispatch, depending on your location. Delays caused by weather, strikes or courier issues are outside our control, but we will help you follow up.`],
      ["Delivery charges", `Delivery is free on orders above ₹${shipping.freeAbove}. For smaller orders a flat ₹${shipping.fee} is added at checkout. Bulk packs of 5 kg and 10 kg include shipping in their price.`],
      ["Cash on delivery", `All orders are cash on delivery. You pay the order amount in cash to the courier when the parcel is delivered. Cash on delivery is available up to ₹${cod.maxOrder.toLocaleString("en-IN")} per order. We may call you to confirm the order before dispatch, and may cancel orders we cannot confirm.`],
      ["Refusing a parcel", "Every parcel that is refused or returned costs us shipping both ways. Please order only if you intend to accept the delivery. We may decline future cash on delivery orders from numbers with repeated refusals."],
      ["Tracking","Once your order is shipped, the courier name and tracking number appear on the Track Order page. Use your order number and mobile number to see them."],
      ["Wrong or incomplete address", "Please check your address and PIN code before placing the order. If a parcel comes back to us because the address was wrong or nobody was available to receive it, we will contact you to arrange re-delivery; a re-shipping charge may apply."],
    ],
    sectionsHi: [
      ["हम कहाँ डिलीवरी करते हैं", `हम ${hiOrigin} से कूरियर पार्टनर और इंडिया पोस्ट के ज़रिए पूरे भारत में भेजते हैं। कुछ दूर-दराज़ के पिन कोड पर डिलीवरी नहीं हो पाती; अगर आपका पिन कोड उनमें से है तो हम आपसे संपर्क करेंगे और ऑर्डर का पूरा पैसा वापस करेंगे।`],
      ["डिस्पैच और डिलीवरी का समय", `ऑर्डर पक्का होने के ${hiDays(shipping.dispatchDays)} के अंदर उसे पैक करके कूरियर को सौंप दिया जाता है। डिस्पैच के बाद डिलीवरी में आमतौर पर ${hiDays(shipping.deliveryDays)} लगते हैं, यह आपकी जगह पर निर्भर करता है। मौसम, हड़ताल या कूरियर की दिक्कतों से होने वाली देरी हमारे बस में नहीं है, लेकिन पता करने में हम आपकी मदद करेंगे।`],
      ["डिलीवरी शुल्क", `₹${shipping.freeAbove} से ज़्यादा के ऑर्डर पर डिलीवरी मुफ़्त है। छोटे ऑर्डर पर चेकआउट के समय ₹${shipping.fee} का एक तय शुल्क जुड़ता है। 5 किलो और 10 किलो के थोक पैक के दाम में डिलीवरी शामिल है।`],
      ["कैश ऑन डिलीवरी", `सभी ऑर्डर कैश ऑन डिलीवरी हैं। पार्सल मिलने पर आप ऑर्डर की रकम नकद कूरियर को देते हैं। कैश ऑन डिलीवरी हर ऑर्डर पर ₹${cod.maxOrder.toLocaleString("en-IN")} तक उपलब्ध है। डिस्पैच से पहले ऑर्डर पक्का करने के लिए हम आपको कॉल कर सकते हैं, और जिन ऑर्डर की पुष्टि नहीं हो पाती उन्हें रद्द कर सकते हैं।`],
      ["पार्सल लेने से मना करना", "हर मना किए गए या लौटे पार्सल पर हमें आने-जाने दोनों तरफ़ का शिपिंग ख़र्च लगता है। कृपया तभी ऑर्डर करें जब आप डिलीवरी लेना चाहते हों। जिन नंबरों से बार-बार पार्सल लेने से मना किया गया हो, उनके आगे के कैश ऑन डिलीवरी ऑर्डर हम लेने से मना कर सकते हैं।"],
      ["ट्रैकिंग", "ऑर्डर भेजे जाने के बाद, कूरियर का नाम और ट्रैकिंग नंबर 'ऑर्डर ट्रैक करें' पेज पर दिखते हैं। उन्हें देखने के लिए अपना ऑर्डर नंबर और मोबाइल नंबर डालें।"],
      ["गलत या अधूरा पता", "ऑर्डर करने से पहले कृपया अपना पता और पिन कोड जाँच लें। अगर पता गलत होने के कारण या लेने वाला कोई न मिलने के कारण पार्सल हमारे पास वापस आता है, तो दोबारा डिलीवरी के लिए हम आपसे संपर्क करेंगे; दोबारा भेजने का शुल्क लग सकता है।"],
    ],
  },
  refunds: {
    title: "Returns, replacement and refund policy",
    titleHi: "रिटर्न, बदलाव और रिफ़ंड नीति",
    sections: [
      ["Food products", "Makhana is a food product, so for hygiene reasons we cannot take back packs that were delivered in good condition."],
      ["Damaged, wrong or missing items", "If your parcel arrives damaged, tampered with, or with a wrong or missing item, tell us within 48 hours of delivery with your order number and clear photos of the parcel and the product. We will send a replacement or refund the affected items, whichever you prefer."],
      ["Quality concerns", "If you are unhappy with the quality of a pack, contact us within 48 hours of delivery with photos. We look at every case and will replace or refund where the product does not match what was described."],
      ["Cancellation", "You can cancel an order any time before it is dispatched by contacting us with your order number. Once the parcel has been handed to the courier it cannot be cancelled."],
      ["How refunds are paid", "Since orders are paid in cash on delivery, approved refunds are sent by UPI or bank transfer to an account you tell us. We usually send them within 5 to 7 working days of approval."],
    ],
    sectionsHi: [
      ["खाने का सामान", "मखाना खाने का सामान है, इसलिए साफ़-सफ़ाई के कारण हम अच्छी हालत में डिलीवर हुए पैक वापस नहीं ले सकते।"],
      ["टूटा-फूटा, गलत या कम सामान", "अगर आपका पार्सल टूटा-फूटा, छेड़छाड़ किया हुआ, या गलत या कम सामान के साथ पहुँचे, तो डिलीवरी के 48 घंटे के अंदर अपने ऑर्डर नंबर और पार्सल व सामान की साफ़ फ़ोटो के साथ हमें बताएँ। आप जो चाहें, हम उन सामानों को बदलकर भेजेंगे या उनका रिफ़ंड देंगे।"],
      ["क्वालिटी से जुड़ी शिकायत", "अगर आप किसी पैक की क्वालिटी से खुश नहीं हैं, तो डिलीवरी के 48 घंटे के अंदर फ़ोटो के साथ हमसे संपर्क करें। हम हर मामले को देखते हैं, और जहाँ सामान बताए गए विवरण से मेल नहीं खाता, वहाँ बदलकर देंगे या रिफ़ंड करेंगे।"],
      ["ऑर्डर रद्द करना", "डिस्पैच होने से पहले किसी भी समय आप अपने ऑर्डर नंबर के साथ हमसे संपर्क करके ऑर्डर रद्द कर सकते हैं। पार्सल कूरियर को सौंप दिए जाने के बाद उसे रद्द नहीं किया जा सकता।"],
      ["रिफ़ंड कैसे मिलता है", "ऑर्डर का भुगतान कैश ऑन डिलीवरी से होता है, इसलिए मंज़ूर हुए रिफ़ंड UPI या बैंक ट्रांसफ़र से उस खाते में भेजे जाते हैं जो आप हमें बताते हैं। हम आमतौर पर मंज़ूरी के 5 से 7 कार्य दिवस के अंदर रिफ़ंड भेज देते हैं।"],
    ],
  },
  privacy: {
    title: "Privacy policy",
    titleHi: "गोपनीयता नीति",
    sections: [
      ["What we collect", "When you place an order or send an enquiry we collect your name, mobile number, delivery address and, if you provide it, your email address."],
      ["How we use it", "We use these details only to process and deliver your order, to send you updates about it, and to reply to your enquiries. We do not sell or rent your personal information."],
      ["Payments", "Orders are paid in cash on delivery. This website does not ask for or store any card, UPI or bank details."],
      ["Who we share it with", "We share your name, phone number, address and the amount to collect with the courier that delivers your parcel. We may disclose information if the law requires it."],
      ["Cookies and storage", "This website stores your cart in your browser so it is still there when you come back. We do not use advertising trackers."],
      ["Your choices", "You can ask us to correct or delete your personal details by contacting us. We keep order records for as long as tax and accounting rules require."],
    ],
    sectionsHi: [
      ["हम क्या जानकारी लेते हैं", "जब आप ऑर्डर करते हैं या पूछताछ भेजते हैं, तो हम आपका नाम, मोबाइल नंबर, डिलीवरी का पता और, अगर आप दें तो, आपका ईमेल लेते हैं।"],
      ["हम इसका इस्तेमाल कैसे करते हैं", "हम इन जानकारियों का इस्तेमाल सिर्फ़ आपका ऑर्डर तैयार करने और पहुँचाने, उसके बारे में आपको जानकारी भेजने, और आपकी पूछताछ का जवाब देने के लिए करते हैं। हम आपकी निजी जानकारी न बेचते हैं, न किराए पर देते हैं।"],
      ["भुगतान", "ऑर्डर का भुगतान कैश ऑन डिलीवरी से होता है। यह वेबसाइट कोई कार्ड, UPI या बैंक की जानकारी न माँगती है, न रखती है।"],
      ["हम किसके साथ जानकारी साझा करते हैं", "आपका पार्सल पहुँचाने वाले कूरियर के साथ हम आपका नाम, फ़ोन नंबर, पता और वसूली जाने वाली रकम साझा करते हैं। क़ानून के अनुसार ज़रूरी होने पर हम जानकारी दे सकते हैं।"],
      ["कुकी और स्टोरेज", "यह वेबसाइट आपकी कार्ट आपके ब्राउज़र में सेव रखती है ताकि लौटने पर वह वहीं मिले। हम विज्ञापन वाले ट्रैकर इस्तेमाल नहीं करते।"],
      ["आपके विकल्प", "आप हमसे संपर्क करके अपनी निजी जानकारी सुधारने या मिटाने के लिए कह सकते हैं। टैक्स और हिसाब-किताब के नियमों के अनुसार जितने समय तक ज़रूरी हो, हम ऑर्डर का रिकॉर्ड रखते हैं।"],
    ],
  },
  terms: {
    title: "Terms and conditions",
    titleHi: "नियम और शर्तें",
    sections: [
      ["About these terms", `This website is operated by ${site.name}, ${site.address}. By placing an order you agree to these terms and to our shipping, refund and privacy policies.`],
      ["Products", "Makhana is a natural farm product. Size, colour and crunch vary slightly from batch to batch. Pack illustrations on this website are for representation; the actual pack may look different. Weights are net weight at the time of packing."],
      ["Prices and payment", "All prices are in Indian Rupees and include applicable taxes. Prices can change without notice, but the amount shown when you place the order is the amount you pay on delivery. Payment is by cash on delivery only."],
      ["Order acceptance", "We may cancel an order if a product is unavailable, the delivery PIN code cannot be serviced, or a pricing mistake has occurred. In that case you receive a full refund."],
      ["Allergy and health", "Flavoured products may contain milk solids and spices, and are packed in a facility that also handles nuts. Please read the pack label. Nutrition information on this website is approximate and is not medical advice."],
      ["Liability", "Our liability for any order is limited to the amount you paid for that order."],
      ["Governing law", "These terms are governed by the laws of India. Courts in Madhubani, Bihar have jurisdiction over any dispute."],
    ],
    sectionsHi: [
      ["इन नियमों के बारे में", `यह वेबसाइट ${site.name}, ${site.address} द्वारा चलाई जाती है। ऑर्डर करके आप इन नियमों और हमारी शिपिंग, रिफ़ंड और गोपनीयता नीतियों से सहमत होते हैं।`],
      ["उत्पाद", "मखाना खेत की प्राकृतिक उपज है। आकार, रंग और कुरकुरापन हर खेप में थोड़ा अलग हो सकता है। इस वेबसाइट पर पैक के चित्र सिर्फ़ दिखाने के लिए हैं; असली पैक अलग दिख सकता है। वज़न पैकिंग के समय का नेट वज़न है।"],
      ["दाम और भुगतान", "सभी दाम भारतीय रुपये में हैं और लागू टैक्स इनमें शामिल हैं। दाम बिना सूचना के बदल सकते हैं, लेकिन ऑर्डर करते समय जो रकम दिखती है, वही आप डिलीवरी पर चुकाते हैं। भुगतान सिर्फ़ कैश ऑन डिलीवरी से होता है।"],
      ["ऑर्डर स्वीकार करना", "अगर कोई उत्पाद उपलब्ध न हो, डिलीवरी के पिन कोड पर सेवा न हो सके, या दाम में कोई गलती हो गई हो, तो हम ऑर्डर रद्द कर सकते हैं। ऐसे में आपको पूरा रिफ़ंड मिलेगा।"],
      ["एलर्जी और सेहत", "फ्लेवर वाले उत्पादों में दूध के ठोस पदार्थ और मसाले हो सकते हैं, और वे ऐसी जगह पैक होते हैं जहाँ मेवे भी संभाले जाते हैं। कृपया पैक का लेबल पढ़ें। इस वेबसाइट पर पोषण की जानकारी अनुमानित है और यह डॉक्टरी सलाह नहीं है।"],
      ["ज़िम्मेदारी", "किसी भी ऑर्डर के लिए हमारी ज़िम्मेदारी उस ऑर्डर के लिए आपके चुकाए गए पैसे तक सीमित है।"],
      ["लागू क़ानून", "ये नियम भारत के क़ानूनों के अधीन हैं। किसी भी विवाद पर मधुबनी, बिहार की अदालतों का अधिकार क्षेत्र होगा।"],
    ],
  },
};
