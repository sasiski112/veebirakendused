function naita(id, tekst) {
    document.getElementById(id).innerHTML = tekst;
    return tekst;
}

function loe(id) {
    return document.getElementById(id).value;
}

function kontrolli(tekst) {
    if (tekst === "") {
        return "vastamata";
    }

    return tekst;
}

function loeKeel() {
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

    return naita;
}

// 1. checkbox
function naitaKeeled() {
    const keeled = loeKeel();

    if (keeled === "") {
        return naita("vastus1", "");
    }

    return naita(
        "vastus1",
        "Sinu valitud programmeerimiskeeled: " + keeled
    );
}

// 2. textarea
function naitaArvamus() {
    const tekst = loe("arvamus");

    if (tekst === "") {
        return naita("vastus2", "");
    }

    return naita("vastus2", "Sinu arvamus: " + tekst);
}

// 3. number
function naitaTunnid() {
    const tunnid = loe("tunnid");

    if (tunnid === "") {
        return naita("vastus3", "");
    }

    return naita(
        "vastus3",
        "Tegeled programmeerimisega " + tunnid + " tundi nädalas."
    );
}

// 4. radio
function naitaMeeldib() {
    let vastus4 = document.getElementById("vastus4");
    let jah = document.getElementById("jah");
    let ei = document.getElementById("ei");

    if (jah.checked) {
        vastus4.innerHTML = "Programmeerimine meeldib!😄";
    } else if (ei.checked) {
        vastus4.innerHTML = "Programmeerimine ei meeldi.😢";
    } else {
        vastus4.innerHTML = "";
    }
}

// 5. text
function naitaTooriistad() {
    const tekst = loe("tooriistad");

    if (tekst === "") {
        return naita("vastus5", "");
    }

    return naita("vastus5", "Sinu nimetatud tööriistad: " + tekst);
}

// 6. select
function naitaSoov() {
    const soov = loe("soov");

    if (soov === "") {
        return naita("vastus6", "");
    }

    return naita("vastus6", "Sinu valik: " + soov);
}

function saada() {
    const keeled = kontrolli(loeKeel());
    const arvamus = kontrolli(loe("arvamus"));
    const tunnid = kontrolli(loe("tunnid"));
    const meeldib = loeMeeldib();
    const tooriistad = kontrolli(loe("tooriistad"));
    const soov = kontrolli(loe("soov"));

    return naita(
        "kokkuvote",
        "<h2>Kokkuvõte</h2>" +
        "<p><strong>Tead keeli:</strong> " + keeled + "</p>" +
        "<p><strong>Arvamus õppimisest:</strong> " + arvamus + "</p>" +
        "<p><strong>Tunde nädalas:</strong> " + tunnid + "</p>" +
        "<p><strong>Kas meeldib programmeerida:</strong> " + meeldib + "</p>" +
        "<p><strong>Tööriistad:</strong> " + tooriistad + "</p>" +
        "<p><strong>Tahaksid õppida:</strong> " + soov + "</p>"
    );
}

function puhasta() {
    document.getElementById("kysimustik").reset();

    for (let i = 1; i <= 6; i++) {
        naita("vastus" + i, "");
    }

    return naita("kokkuvote", "");
}