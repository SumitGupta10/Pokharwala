import fs from "node:fs";
import path from "node:path";

// The journey from pond to pack. `art` picks the drawing in components/ProcessArt.js.
// To show your own photo for a step instead, save it as public/process/<n>.jpg
// (or .jpeg, .png, .webp), for example public/process/02.jpg for Harvesting.
export const processSteps = [
  { n: "01", art: "cultivation", title: "Growing in the pond", text: "Makhana is the seed of a prickly water lily. It grows in still, shallow ponds across Mithila, its wide leaves covering the water through the summer." },
  { n: "02", art: "harvesting", title: "Harvesting by hand", text: "The ripe seeds sink to the pond bed. Farmers wade and dive in, sweep the mud together and lift the seeds out in bamboo baskets." },
  { n: "03", art: "washing", title: "Washing and cleaning", text: "The seeds are rubbed and rinsed in the basket until the mud and the outer skin come away and only hard black seeds are left." },
  { n: "04", art: "drying", title: "Sun drying", text: "The clean seeds are spread out on mats and dried in the sun until the moisture comes down." },
  { n: "05", art: "grading", title: "Grading the seed", text: "Dried seeds are passed through a stack of sieves so that seeds of one size are roasted together and pop evenly." },
  { n: "06", art: "tempering", title: "Resting", text: "The seeds are warmed and then left to rest so the moisture settles evenly inside the shell. This rest is what makes a clean, full pop." },
  { n: "07", art: "roasting", title: "Roasting", text: "The seeds are stirred in a hot iron pan over a fire until the shell turns brittle." },
  { n: "08", art: "popping", title: "Popping", text: "Straight from the pan, the hot seeds are struck with a wooden mallet. The shell cracks and the white puff bursts out." },
  { n: "09", art: "cleaning", title: "Cleaning the puffs", text: "The popped makhana is winnowed and rubbed in bamboo trays to shake off bits of shell." },
  { n: "10", art: "sizing", title: "Sorting by size", text: "Puffs are sorted by size into 4, 5 and 6 Suta grades, so the pack you order is the size you get." },
  { n: "11", art: "packaging", title: "Packing", text: "Each grade is weighed and sealed in food-grade pouches to keep it crisp." },
  { n: "12", art: "dispatch", title: "Dispatch", text: "Your order is handed to the courier with a tracking number and delivered to your door." },
];

// Finds a photo for a step in public/process, if the owner has added one.
export function stepPhoto(n) {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    const file = path.join(process.cwd(), "public", "process", `${n}.${ext}`);
    if (fs.existsSync(file)) return `/process/${n}.${ext}`;
  }
  return null;
}
