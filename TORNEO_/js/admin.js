// =========================
//  ADMIN - TORNEO PUNTO SPORT
//  Salvataggio su localStorage (compatibile Netlify)
// =========================

// VARIABILI GLOBALI
let squadreArray = [];
let partiteArray = [];
let faseFinale = { quarti: [], semifinali: [], finali: [] };

// CARICA I DATI (LOCALSTORAGE -> JSON)
async function loadAllData() {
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

    // ---- FINALI ----
    let fLocal = localStorage.getItem("finali");
    if (fLocal) {
        faseFinale = JSON.parse(fLocal);
    } else {
        let res = await fetch("data/fase_finale.json");
        faseFinale = await res.json();
    }

    renderAdmin();
}

// SALVA SU LOCALSTORAGE
function saveLocal() {
    localStorage.setItem("squadre", JSON.stringify(squadreArray));
    localStorage.setItem("partite", JSON.stringify(partiteArray));
    localStorage.setItem("finali", JSON.stringify(faseFinale));
}

// RENDER ADMIN
function renderAdmin() {
    let box = document.getElementById("adminPartite");
    box.innerHTML = "";

    partiteArray.forEach((p, index) => {
        box.innerHTML += `
            <div class="match">
                <h3>${getNome(p.s1)} vs ${getNome(p.s2)}</h3>
                <div class="score">
                    <button onclick="addGol(${index}, 'g1')">+1</button>
                    <span>${p.g1} - ${p.g2}</span>
                    <button onclick="addGol(${index}, 'g2')">+1</button>
                </div>
                <div class="remove">
                    <button onclick="removeGol(${index}, 'g1')">-1</button>
                    <button onclick="removeGol(${index}, 'g2')">-1</button>
                </div>
            </div>
        `;
    });
}

// FUNZIONI GOL
function addGol(id, team) {
    partiteArray[id][team]++;
    saveLocal();
    renderAdmin();
}

function removeGol(id, team) {
    if (partiteArray[id][team] > 0) {
        partiteArray[id][team]--;
        saveLocal();
        renderAdmin();
    }
}

// NOME SQUADRA
function getNome(id) {
    let s = squadreArray.find(x => x.id === id);
    return s ? s.nome : "???";
}

// LOGIN ADMIN
function loginAdmin() {
    let pw = document.getElementById("password").value;
    if (pw === "calcionatale25") {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("adminBox").style.display = "block";
        loadAllData();
    } else {
        alert("Password errata");
    }
}
