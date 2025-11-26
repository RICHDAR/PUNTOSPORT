// =========================
// PARTITE - TORNEO PUNTO SPORT
// Lettura da localStorage, fallback JSON
// =========================

let squadreArray = [];
let partiteArray = [];

async function loadPartite() {

    // ---- SQUADRE ----
    let sLocal = localStorage.getItem("squadre");
    if (sLocal) {
        squadreArray = JSON.parse(sLocal);
    } else {
        let res = await fetch("data/squadre.json");
        squadreArray = await res.json();
    }

    // ---- PARTITE ----
    let pLocal = localStorage.getItem("partite");
    if (pLocal) {
        partiteArray = JSON.parse(pLocal);
    } else {
        let res = await fetch("data/partite.json");
        partiteArray = await res.json();
    }

    renderPartite();
}

function getNome(id) {
    let sq = squadreArray.find(x => x.id === id);
    return sq ? sq.nome : "???";
}

function renderPartite() {
    let box = document.getElementById("listaPartite");
    box.innerHTML = "";

    partiteArray.forEach(p => {
        box.innerHTML += `
            <div class="match">
                <h3>${getNome(p.s1)} vs ${getNome(p.s2)}</h3>
                <div class="risultatopartita">
                    ${p.g1} - ${p.g2}
                </div>
            </div>
        `;
    });
}

loadPartite();
