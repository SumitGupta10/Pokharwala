import fs from "node:fs";
import path from "node:path";

// The journey from pond to pack. titleHi / textHi are the Hindi versions. `art` picks the drawing in components/ProcessArt.js.
// To show your own photo for a step instead, save it as public/process/<n>.jpg
// (or .jpeg, .png, .webp), for example public/process/02.jpg for Harvesting.
export const processSteps = [
  { n: "01", art: "cultivation", title: "Growing in the pond", text: "Makhana is the seed of a prickly water lily. It grows in still, shallow ponds across Mithila, its wide leaves covering the water through the summer.", titleHi: "पोखर में उगना", textHi: "मखाना एक कांटेदार जल-कुमुदिनी का बीज है। यह मिथिला भर के ठहरे, उथले पोखरों में उगता है, और गर्मियों भर इसके चौड़े पत्ते पानी को ढके रहते हैं।" },
  { n: "02", art: "harvesting", title: "Harvesting by hand", text: "The ripe seeds sink to the pond bed. Farmers wade and dive in, sweep the mud together and lift the seeds out in bamboo baskets.", titleHi: "हाथ से कटाई", textHi: "पके बीज पोखर की तली में बैठ जाते हैं। किसान पानी में उतरकर गोता लगाते हैं, कीचड़ को इकट्ठा करते हैं और बाँस की टोकरियों में बीज निकाल लाते हैं।" },
  { n: "03", art: "washing", title: "Washing and cleaning", text: "The seeds are rubbed and rinsed in the basket until the mud and the outer skin come away and only hard black seeds are left.", titleHi: "धुलाई और सफ़ाई", textHi: "बीजों को टोकरी में रगड़-रगड़कर तब तक धोया जाता है जब तक कीचड़ और ऊपर की परत उतर न जाए और सिर्फ़ सख़्त काले बीज न बचें।" },
  { n: "04", art: "drying", title: "Sun drying", text: "The clean seeds are spread out on mats and dried in the sun until the moisture comes down.", titleHi: "धूप में सुखाना", textHi: "साफ़ बीजों को चटाइयों पर फैलाकर धूप में तब तक सुखाया जाता है जब तक उनकी नमी कम न हो जाए।" },
  { n: "05", art: "grading", title: "Grading the seed", text: "Dried seeds are passed through a stack of sieves so that seeds of one size are roasted together and pop evenly.", titleHi: "बीज की ग्रेडिंग", textHi: "सूखे बीजों को कई छलनियों से गुज़ारा जाता है, ताकि एक आकार के बीज साथ भुनें और बराबर फूटें।" },
  { n: "06", art: "tempering", title: "Resting", text: "The seeds are warmed and then left to rest so the moisture settles evenly inside the shell. This rest is what makes a clean, full pop.", titleHi: "आराम देना", textHi: "बीजों को गरम करके कुछ देर आराम के लिए छोड़ दिया जाता है, ताकि छिलके के अंदर नमी बराबर बैठ जाए। इसी आराम से मखाना साफ़ और पूरा फूटता है।" },
  { n: "07", art: "roasting", title: "Roasting", text: "The seeds are stirred in a hot iron pan over a fire until the shell turns brittle.", titleHi: "भुनाई", textHi: "बीजों को आग पर रखी गरम लोहे की कड़ाही में तब तक चलाया जाता है जब तक छिलका कड़क और भुरभुरा न हो जाए।" },
  { n: "08", art: "popping", title: "Popping", text: "Straight from the pan, the hot seeds are struck with a wooden mallet. The shell cracks and the white puff bursts out.", titleHi: "फोड़ना", textHi: "कड़ाही से निकालते ही गरम बीजों पर लकड़ी के हथौड़े से चोट की जाती है। छिलका टूटता है और सफ़ेद मखाना फूटकर बाहर आ जाता है।" },
  { n: "09", art: "cleaning", title: "Cleaning the puffs", text: "The popped makhana is winnowed and rubbed in bamboo trays to shake off bits of shell.", titleHi: "मखाने की सफ़ाई", textHi: "फूटे मखाने को बाँस के सूप में फटका और रगड़ा जाता है, ताकि छिलके के टुकड़े अलग हो जाएँ।" },
  { n: "10", art: "sizing", title: "Sorting by size", text: "Puffs are sorted by size into 4, 5 and 6 Suta grades, so the pack you order is the size you get.", titleHi: "आकार से छँटाई", textHi: "मखानों को आकार के हिसाब से 4, 5 और 6 सूता ग्रेड में छाँटा जाता है, ताकि जो पैक आप ऑर्डर करें, उसी आकार का मखाना आपको मिले।" },
  { n: "11", art: "packaging", title: "Packing", text: "Each grade is weighed and sealed in food-grade pouches to keep it crisp.", titleHi: "पैकिंग", textHi: "हर ग्रेड को तौलकर फ़ूड-ग्रेड पाउच में सील किया जाता है, ताकि वह कुरकुरा बना रहे।" },
  { n: "12", art: "dispatch", title: "Dispatch", text: "Your order is handed to the courier with a tracking number and delivered to your door.", titleHi: "रवानगी", textHi: "आपका ऑर्डर ट्रैकिंग नंबर के साथ कूरियर को सौंपा जाता है और आपके दरवाज़े तक पहुँचाया जाता है।" },
];

// Finds a photo for a step in public/process, if the owner has added one.
export function stepPhoto(n) {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    const file = path.join(process.cwd(), "public", "process", `${n}.${ext}`);
    if (fs.existsSync(file)) return `/process/${n}.${ext}`;
  }
  return null;
}
