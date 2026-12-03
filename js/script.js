// ===== Auto Sallon - rezultatet shfaqen në Console (F12) =====

// Lista e makinave: një array me objekte
const makinat = [
    { marka: "Volkswagen", modeli: "Golf 8", viti: 2021, cmimi: 18500, kilometrat: 42000 },
    { marka: "SEAT", modeli: "Arona", viti: 2020, cmimi: 15900, kilometrat: 64000 },
    { marka: "BYD", modeli: "Yuan Up", viti: 2025, cmimi: 22900, kilometrat: 0 },
    { marka: "Mercedes-Benz", modeli: "C-Class", viti: 2022, cmimi: 29500, kilometrat: 76000 }
];

console.table(makinat);

// filter: makinat nën 20.000 €
const teLira = makinat.filter((makina) => makina.cmimi < 20000);
console.table(teLira);

// map: vetëm emrat e makinave
const emrat = makinat.map((makina) => `${makina.marka} ${makina.modeli}`);
console.log(emrat);

// reduce: totali dhe mesatarja e çmimeve
const totali = makinat.reduce((shuma, makina) => shuma + makina.cmimi, 0);
const mesatarja = totali / makinat.length;
console.log(`Totali: ${totali} €`);
console.log(`Mesatarja: ${mesatarja.toFixed(2)} €`);

// ===== Pjesa 2: financimi dhe cikli =====

// Kësti mujor: (çmimi - paradhënia) * (1 + norma/100) / muajt
function llogaritKestin(cmimi, paradhenia, muajt, norma) {
    if (paradhenia >= cmimi) {
        return "Paradhënia nuk mund të jetë më e madhe se çmimi.";
    }
    return ((cmimi - paradhenia) * (1 + norma / 100)) / muajt;
}

const kesti = llogaritKestin(18500, 3000, 36, 5);
console.log(`Kësti mujor për Golf 8: ${kesti.toFixed(2)} €`);
console.warn(llogaritKestin(18500, 20000, 36, 5));

// for...of me ternar: e re nëse ka nën 1000 km
for (const makina of makinat) {
    const gjendja = makina.kilometrat < 1000 ? "E re" : "E përdorur";
    console.log(`${makina.modeli}: ${gjendja}`);
}
