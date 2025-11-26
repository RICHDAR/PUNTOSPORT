// =========================
// CLASSIFICA - TORNEO PUNTO SPORT
// =========================

let squadre = [];
let partite = [];

async function loadClassifica() {

    // SQUADRE
    let sLocal = localStorage.getItem("squadre");
    if (sLocal) squadre = JSON.parse(sLocal);
    else squadre = await (await fetch("data/squadre.json")).json();

    // PARTITE
    let pLocal = localStorage.getItem("partite");
    if (pLocal) partite = JSON.parse(pLocal);
    else partite = await (await fetch("data/partite.json")).json();

    generaClassifica();
}

function generaClassifica() {
    let punteggio = {};

    squadre.forEach(s => {
        punteggio[s.id] = {
            nome: s.nome,
            gf: 0,
            gs: 0,
            punti: 0
        };
    });

    partite.forEach(p => {
        punteggio[p.s1].gf += p.g1;
        punteggio[p.s1].gs += p.g2;

        punteggio[p.s2].gf += p.g2;
        punteggio[p.s2].gs += p.g1;

        if (p.g1 > p.g2) punteggio[p.s1].punti += 3;
        else if (p.g2 > p.g1) punteggio[p.s2].punti += 3;
        else {
            punteggio[p.s1].punti += 1;
            punteggio[p.s2].punti += 1;
        }
    });

    let arr = Object.values(punteggio);

    arr.sort((a, b) => b.punti - a.punti || (b.gf - b.gs) - (a.gf - a.gs));

    let box = document.getElementById("tabClassifica");
    box.innerHTML = "";

    arr.forEach(s => {
        box.innerHTML += `
            <tr>
                <td>${s.nome}</td>
                <td>${s.punti}</td>
                <td>${s.gf}</td>
                <td>${s.gs}</td>
            </tr>
        `;
    });
}

loadClassifica();
