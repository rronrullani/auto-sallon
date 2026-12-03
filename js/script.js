// ===== Auto Sallon - rezultatet shfaqen në Console (F12) =====

// Lista e makinave: një array me objekte
const makinat = [
    { marka: "Volkswagen", modeli: "Golf 8", viti: 2021, cmimi: 18500, karburanti: "benzine", kilometrat: 42000 },
    { marka: "SEAT", modeli: "Arona", viti: 2020, cmimi: 15900, karburanti: "benzine", kilometrat: 64000 },
    { marka: "BYD", modeli: "Yuan Up", viti: 2025, cmimi: 22900, karburanti: "elektrik", kilometrat: 0 },
    { marka: "Mercedes-Benz", modeli: "C-Class", viti: 2022, cmimi: 29500, karburanti: "dizel", kilometrat: 76000 }
];

console.table(makinat);

// Objekti i sallonit me një metodë që përdor this
const salloni = {
    emri: "Auto Sallon",
    qyteti: "Prishtinë",
    pershkrimi() {
        return `${this.emri} nga ${this.qyteti}`;
    }
};

console.info(salloni.pershkrimi());

// Filtrimi me arrow functions
const nenCmimin = (cmimiMax) => makinat.filter((makina) => makina.cmimi < cmimiMax);
const sipasKarburantit = (lloji) => makinat.filter((makina) => makina.karburanti === lloji);
const meTeReja = (viti) => makinat.filter((makina) => makina.viti > viti);

console.log("Makinat nën 20.000 €:");
console.table(nenCmimin(20000));

console.log("Makinat me benzinë:");
console.table(sipasKarburantit("benzine"));

console.log("Makinat pas vitit 2021:");
console.table(meTeReja(2021));

// Renditja sipas çmimit (slice bën kopje, lista origjinale nuk ndryshon)
const sipasCmimit = makinat.slice().sort((a, b) => a.cmimi - b.cmimi);
console.log("Nga më e lira te më e shtrenjta:");
console.table(sipasCmimit);

// Emrat e makinave me map dhe join
const emrat = makinat.map((makina) => `${makina.marka.toUpperCase()} ${makina.modeli}`);
console.log(`Makinat: ${emrat.join(", ")}`);

// Totali dhe mesatarja e çmimeve me reduce
const totali = makinat.reduce((shuma, makina) => shuma + makina.cmimi, 0);
const mesatarja = totali / makinat.length;
console.log(`Totali: ${totali.toFixed(2)} €`);
console.log(`Mesatarja: ${mesatarja.toFixed(2)} €`);

// ===== Pjesa 2: financimi, kushtet dhe ciklet =====

// Kësti mujor: (çmimi - paradhënia) * (1 + norma/100) / muajt
function llogaritKestin(cmimi, paradhenia, muajt, norma) {
    if (paradhenia >= cmimi) {
        return "Paradhënia nuk mund të jetë më e madhe se çmimi.";
    }
    return ((cmimi - paradhenia) * (1 + norma / 100)) / muajt;
}

const kesti = llogaritKestin(18500, 3000, 36, 5);
console.info(`Kësti mujor për Golf 8: ${kesti.toFixed(2)} €`);

// Kur të dhënat janë gabim, funksioni kthen mesazh
console.warn(llogaritKestin(18500, 20000, 36, 5));

// switch: emri shqip i karburantit
function emriKarburantit(lloji) {
    switch (lloji) {
        case "benzine":
            return "Benzinë";
        case "dizel":
            return "Dizel";
        case "elektrik":
            return "Elektrike";
        default:
            return "Tjetër";
    }
}

// Ternar: makina është e re nëse ka nën 1000 km
const gjendja = (makina) => (makina.kilometrat < 1000 ? "E re" : "E përdorur");

// for...of: kalon nëpër çdo makinë
for (const makina of makinat) {
    console.log(`${makina.modeli}: ${emriKarburantit(makina.karburanti)}, ${gjendja(makina)}`);
}

// for...in: shfaq vetitë e makinës së parë
for (const vetia in makinat[0]) {
    console.log(`${vetia}: ${makinat[0][vetia]}`);
}

// for me continue: anashkalon makinat me dizel
for (let i = 0; i < makinat.length; i++) {
    if (makinat[i].karburanti === "dizel") {
        continue;
    }
    console.log(`Pa dizel: ${makinat[i].modeli}`);
}

// while me break: ndalet te makina e parë mbi 25.000 €
let i = 0;
while (i < makinat.length) {
    if (makinat[i].cmimi > 25000) {
        console.info(`Makina e parë mbi 25.000 €: ${makinat[i].modeli}`);
        break;
    }
    i++;
}
