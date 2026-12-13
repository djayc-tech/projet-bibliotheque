

function echapper(texte) {
    const div = document.createElement("div");
    div.textContent = texte;
    return div.innerHTML;
}

function carteLivre(livre) {
    return `
        <div class="col-md-4">
            <div class="carte-livre h-100 p-3 text-start">
                <span class="badge badge-categorie mb-2">${echapper(livre.categorie)}</span>
                <h3 class="h6 fw-bold mb-1">${echapper(livre.titre)}</h3>
                <p class="small mb-0">${echapper(livre.auteur)} · ${livre.annee}</p>
            </div>
        </div>`;
}

async function chargerCarrousel() {
    const section = document.getElementById("section-carrousel");
    const conteneur = document.getElementById("carrousel-livres");
    try {
        const reponse = await fetch("/livres?disponible=true");
        const livres = await reponse.json();
        if (!reponse.ok || livres.length === 0) {
            section.hidden = true;
            return;
        }
        
        for (let i = 0; i < livres.length; i += 3) {
            const diapo = document.createElement("div");
            diapo.className = "carousel-item" + (i === 0 ? " active" : "");
            diapo.innerHTML = `<div class="row g-3">${livres.slice(i, i + 3).map(carteLivre).join("")}</div>`;
            conteneur.appendChild(diapo);
        }
        new bootstrap.Carousel("#carrousel", { interval: 4000, ride: "carousel" });
    } catch (erreur) {
        section.hidden = true;
    }
}

chargerCarrousel();
