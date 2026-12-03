// ===== Auto Sallon - logjika (rezultatet shfaqen në Console) =====
console.log("Auto Sallon u ngarkua.");

// Lista e makinave (array me objekte)
const makinat = [
    { marka: "Volkswagen", modeli: "Golf 8", viti: 2021, cmimi: 18500, karburanti: "benzine", kilometrat: 42000, transmisioni: "manual" },
    { marka: "BMW", modeli: "Seria 3", viti: 2019, cmimi: 24900, karburanti: "dizel", kilometrat: 98000, transmisioni: "automatik" },
    { marka: "Toyota", modeli: "Corolla Hybrid", viti: 2022, cmimi: 21700, karburanti: "hibrid", kilometrat: 15000, transmisioni: "automatik" },
    { marka: "Audi", modeli: "A4", viti: 2018, cmimi: 19900, karburanti: "dizel", kilometrat: 135000, transmisioni: "automatik" },
    { marka: "Mercedes-Benz", modeli: "C-Class", viti: 2020, cmimi: 29500, karburanti: "dizel", kilometrat: 76000, transmisioni: "automatik" },
    { marka: "Renault", modeli: "Clio", viti: 2017, cmimi: 8900, karburanti: "benzine", kilometrat: 110000, transmisioni: "manual" }
];

console.table(makinat);

// Objekti i sallonit me metodë që përdor this
const salloni = {
    emri: "Auto Sallon",
    qyteti: "Prishtinë",
    vitiThemelimit: 2015,
    pershkrimi() {
        return `${this.emri} nga ${this.qyteti}, që nga viti ${this.vitiThemelimit}.`;
    }
};

console.info(salloni.pershkrimi());

// Filtrimi me arrow functions
const nenCmimin = (cmimiMax) => makinat.filter((makina) => makina.cmimi < cmimiMax);
const sipasKarburantit = (lloji) => makinat.filter((makina) => makina.karburanti === lloji);
const meTeReja = (viti) => makinat.filter((makina) => makina.viti > viti);

console.log("Makinat nën 20.000 €:");
console.table(nenCmimin(20000));

console.log("Makinat me dizel:");
console.table(sipasKarburantit("dizel"));

console.log("Makinat më të reja se 2019:");
console.table(meTeReja(2019));

// Renditja sipas çmimit (në një kopje me slice, origjinali nuk ndryshon)
const sipasCmimit = makinat.slice().sort((a, b) => a.cmimi - b.cmimi);
console.log("Makinat nga më e lira te më e shtrenjta:");
console.table(sipasCmimit);

// Emrat e makinave me map dhe join
const emratMakinave = makinat
    .map((makina) => `${makina.marka.toUpperCase()} ${makina.modeli}`)
    .join(" | ");
console.log(`Makinat në sallon: ${emratMakinave}`);

// Totali dhe mesatarja e çmimeve me reduce
const totaliCmimeve = makinat.reduce((shuma, makina) => shuma + makina.cmimi, 0);
const mesatarja = totaliCmimeve / makinat.length;
console.log(`Vlera totale e makinave: ${totaliCmimeve.toFixed(2)} €`);
console.log(`Çmimi mesatar: ${mesatarja.toFixed(2)} €`);
