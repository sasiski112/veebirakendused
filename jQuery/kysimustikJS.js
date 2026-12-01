function naita(id, tekst) {
    document.getElementById(id).innerHTML = tekst;
    return tekst;
}

function loe(id) {
    return document.getElementById(id).value;
}

function turvalineTekst(tekst) {
    return tekst.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function kontrolli(tekst) {
    if (tekst === "") {
        return "vastamata";
    }

    return turvalineTekst(tekst);
}

function loeKeeled() {
    const kastid = document.getElementsByName("keel");
    const keeled = [];

    for (let i = 0; i < kastid.length; i++) {
        if (kastid[i].checked) {
            keeled.push(kastid[i].value);
        }
    }

    return keeled.join(", ");
}

function loeMeeldib() {
    const nupud = document.getElementsByName("meeldib");

    for (let i = 0; i < nupud.length; i++) {
        if (nupud[i].checked) {
            return nupud[i].value;
        }
    }

    return "vastamata";
}

// 1. checkbox
function naitaKeeled() {
    const keeled = loeKeeled();

    if (keeled === "") {
        return naita("vastus1", "");
    }

    return naita(
        "vastus1",
        "Sinu valitud programmeerimiskeeled: " + turvalineTekst(keeled)
    );
}

// 2. textarea
function naitaArvamus() {
    const tekst = loe("arvamus");

    if (tekst === "") {
        return naita("vastus2", "");
    }

    return naita("vastus2", "Sinu arvamus: " + turvalineTekst(tekst));
}

// 3. number
function naitaTunnid() {
    const tunnid = loe("tunnid");

    if (tunnid === "") {
        return naita("vastus3", "");
    }

    return naita(
        "vastus3",
        "Tegeled programmeerimisega " + turvalineTekst(tunnid) + " tundi nädalas."
    );
}

// 4. radio
function naitaMeeldib(valik) {
    if (valik === "Jah") {
        return naita(
            "vastus4",
            'Programmeerimine meeldib! <span class="smile">😄</span>'
        );
    }
    else {
        return naita(
            "vastus4",
            'Programmeerimine ei meeldi. <span class="smile">😢</span>'
        );
    }
}

// 5. text
function naitaTooriistad() {
    const tekst = loe("tooriistad");

    if (tekst === "") {
        return naita("vastus5", "");
    }
else
{
    return naita("vastus5", "Sinu nimetatud tööriistad: " + turvalineTekst(tekst));
}

}

// 6. select
function naitaSoov() {
    const soov = loe("soov");

    if (soov === "") {
        return naita("vastus6", "");
    }

    return naita("vastus6", "Sinu valik: " + turvalineTekst(soov));
}

function kontrolliVormi(puhasta = false) {
    const valjad = document.querySelectorAll(
        '#arvamus, #tunnid, #tooriistad, #soov, [name="keel"], [name="meeldib"]'
    );
    let viga = false;

    for (const vali of valjad) {
        const onValik = vali.name === "keel" || vali.name === "meeldib";
        let tyhi = false;

        if (!puhasta) {
            if (onValik) {
                tyhi = !document.querySelector(`[name="${vali.name}"]:checked`);
            } else {
                tyhi = vali.value.trim() === "";
            }
        }

        if (onValik) {
            vali.style.outline = tyhi ? "2px solid red" : "";
        } else {
            vali.style.borderColor = tyhi ? "red" : "";
        }

        vali.toggleAttribute("aria-invalid", tyhi);
        if (tyhi) viga = true;
    }

    return viga;
}

function naitaViga() {
    naita("kokkuvote", '<p id="vormiViga" role="alert" style="color: red">Palun vasta kõigile küsimustele.</p>');
}

function saada() {
    if (kontrolliVormi()) {
        naitaViga();
        return false;
    }

    const html = `
        <h2>Kokkuvõte</h2>
        <p><strong>Tead keeli:</strong> ${kontrolli(loeKeeled())}</p>
        <p><strong>Arvamus õppimisest:</strong> ${kontrolli(loe("arvamus").trim())}</p>
        <p><strong>Tunde nädalas:</strong> ${kontrolli(loe("tunnid"))}</p>
        <p><strong>Kas meeldib programmeerida:</strong> ${turvalineTekst(loeMeeldib())}</p>
        <p><strong>Tööriistad:</strong> ${kontrolli(loe("tooriistad").trim())}</p>
        <p><strong>Tahaksid õppida:</strong> ${kontrolli(loe("soov"))}</p>
    `;

    return naita("kokkuvote", html);
}

function puhasta() {
    document.getElementById("kysimustik").reset();
    kontrolliVormi(true);

    for (let i = 1; i <= 6; i++) {
        naita("vastus" + i, "");
    }

    return naita("kokkuvote", "");
}

function seadistaVorm() {
    const vorm = document.getElementById("kysimustik");
    if (!vorm) return;

    vorm.addEventListener("submit", function (event) {
        event.preventDefault();
        saada();
    });

    vorm.addEventListener("invalid", function () {
        if (kontrolliVormi()) naitaViga();
    }, true);

    function uuendaVigu() {
        if (document.getElementById("vormiViga") && !kontrolliVormi()) {
            naita("kokkuvote", "");
        }
    }

    vorm.addEventListener("input", uuendaVigu);
    vorm.addEventListener("change", uuendaVigu);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", seadistaVorm);
} else {
    seadistaVorm();
}
