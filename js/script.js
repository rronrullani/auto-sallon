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

// Llogaritja e këstit mujor (formulë e thjeshtë me interes fiks)
function llogaritKestin(cmimi, paradhenia, muajt, norma) {
    if (cmimi <= 0 || muajt <= 0) {
        return "Çmimi dhe numri i muajve duhet të jenë më të mëdhenj se 0.";
    }
    if (paradhenia < 0 || paradhenia >= cmimi) {
        return "Paradhënia duhet të jetë mes 0 dhe çmimit të makinës.";
    }
    const shumaEFinancuar = cmimi - paradhenia;
    return (shumaEFinancuar * (1 + norma / 100)) / muajt;
}

const kesti = llogaritKestin(18500, 3000, 36, 5);
console.info(`Kësti mujor për Golf 8 (36 muaj): ${kesti.toFixed(2)} €`);

const kestiGabim = llogaritKestin(18500, 20000, 36, 5);
if (typeof kestiGabim === "string") {
    console.warn(`Financimi nuk u llogarit: ${kestiGabim}`);
}

// Emri shqip i karburantit me switch
function emriKarburantit(lloji) {
    switch (lloji) {
        case "benzine":
            return "Benzinë";
        case "dizel":
            return "Dizel";
        case "hibrid":
            return "Hibrid";
        case "elektrik":
            return "Elektrike";
        default:
            return "I panjohur";
    }
}

// Gjendja e makinës me operatorin ternar
const gjendja = (makina) => (makina.kilometrat < 1000 ? "E re" : "E përdorur");

// for...of: kalon nëpër çdo makinë
console.log("Lista e makinave me karburantin dhe gjendjen:");
for (const makina of makinat) {
    console.log(`${makina.marka} ${makina.modeli} - ${emriKarburantit(makina.karburanti)} - ${gjendja(makina)}`);
}

// for...in: shfaq vetitë e makinës së parë
console.log("Të dhënat e makinës së parë:");
for (const vetia in makinat[0]) {
    console.log(`${vetia}: ${makinat[0][vetia]}`);
}

// for me continue: kalon makinat me dizel
console.log("Makinat që nuk janë me dizel:");
for (let i = 0; i < makinat.length; i++) {
    if (makinat[i].karburanti === "dizel") {
        continue;
    }
    console.log(`${makinat[i].marka} ${makinat[i].modeli}`);
}

// while me break: gjen makinën e parë mbi 25.000 €
let indeksi = 0;
while (indeksi < makinat.length) {
    if (makinat[indeksi].cmimi > 25000) {
        console.info(`Makina e parë mbi 25.000 €: ${makinat[indeksi].marka} ${makinat[indeksi].modeli}`);
        break;
    }
    indeksi++;
}
