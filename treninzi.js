const lista = document.querySelector("#lista-treninga");
const brojac = document.querySelector("#brojac");
const pretraga = document.querySelector("#pretraga");

function prikaziTreninge(niz) {
    lista.innerHTML = "";

    niz.forEach((t) => {
        lista.innerHTML += `
        <article class="kartica" data-kategorija="joga" data-id="1">
          <span class="oznaka">${t.kategorija}</span>
          <h3>${t.naziv}</h3>
          <ul class="detalji">
            <li>${t.dan}, ${t.vreme}</li>
            <li>Trener: ${t.trener}</li>
            <li>Trajanje: ${t.trajanje}</li>
          </ul>
          <div class="kartica-dno">
            <span class="cena">${t.cena} din</span>
            <span class="mesta">${t.mesta} mesta</span>
          </div>
          <a href="rezervacija.html" class="dugme">Rezerviši</a>
        </article>`
    });

    brojac.textContent = `Prikazano ${niz.length} treninga od ${treninzi.length}`
}

prikaziTreninge(treninzi);

pretraga.addEventListener("input", () => {
    const tekst = pretraga.value;
    const rezultat = [];

    treninzi.forEach((t) => {
        if (t.naziv.indexOf(tekst) !== -1) {
            rezultat.push(t);
        }
    });

    prikaziTreninge(rezultat);
});