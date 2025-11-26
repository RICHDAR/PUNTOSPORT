// =========================
// FASE FINALE - TORNEO PUNTO SPORT
// =========================

let faseFinaleData = {};
let squadreFinale = [];

async function loadFinale() {

    // SQUADRE
    let sLocal = localStorage.getItem("squadre");
    if (sLocal) squadreFinale = JSON.parse(sLocal);
    else squadreFinale = await (await fetch("data/squadre.json")).json();

    // FINALI
    let fLocal = localStorage.getItem("finali");
    if (fLocal) faseFinaleData = JSON.parse(fLocal);
    else faseFinaleData = await (await fetch("data/fase_finale.json")).json();

    renderFinale();
}

function nome(id) {
    let s = squadreFinale.find(x => x.id === id);
    return s ? s.nome : "???";
}

function renderFinale() {
    let q = document.getElementById("quarti");
    let s = document.getElementById("semifinali");
    let f = document.getElementById("finale");

    q.innerHTML = "";
    s.innerHTML = "";
    f.innerHTML = "";

    faseFinaleData.quarti.forEach(p => {
        q.innerHTML += `<li>${nome(p.s1)} vs ${nome(p.s2)}</li>`;
    });

    faseFinaleData.semifinali.forEach(p => {
        s.innerHTML += `<li>${nome(p.s1)} vs ${nome(p.s2)}</li>`;
    });

    faseFinaleData.finali.forEach(p => {
        f.innerHTML += `<li>${nome(p.s1)} vs ${nome(p.s2)}</li>`;
    });
}

loadFinale();
