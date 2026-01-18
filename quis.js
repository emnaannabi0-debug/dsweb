function valeurRadio(form, nom) {
    // Retourne la valeur cochée d’un groupe radio, sinon "".
    var radios = form[nom];
    if (!radios) return "";

    // radios peut être un seul élément ou une liste
    if (radios.length === undefined) {
        return radios.checked ? radios.value : "";
    }

    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) return radios[i].value;
    }
    return "";
}

function corrigerQuiz(form) {
    var score = 0;
    var total = 4;

    // Bonnes réponses
    // Q1 : a (Tunisienne)
    // Q2 : b (Delhom)
    // Q3 : med + pat (et sport doit être faux)
    // Q4 : a (Photoshop/Illustrator)

    var q1 = valeurRadio(form, "q1");
    var q2 = valeurRadio(form, "q2");
    var q4 = valeurRadio(form, "q4");

    if (q1 === "a") score++;
    if (q2 === "b") score++;
    if (q4 === "a") score++;

    var med = form.q3a.checked === true;
    var pat = form.q3b.checked === true;
    var sport = form.q3c.checked === true;

    if (med && pat && !sport) score++;

    // Affichage du résultat dans la page (plus propre que document.write)
    var div = document.getElementById("resultat");
    div.className = "resultat";
    div.style.display = "block";

    if (score === total) {
        div.className = "resultat ok";
        div.innerHTML = "<strong>Bravo !</strong> Score : " + score + "/" + total +
                        "<br>Tu as tout bon ✅";
    } else {
        div.className = "resultat ko";
        div.innerHTML = "<strong>Résultat :</strong> " + score + "/" + total +
                        "<br>Tu peux recommencer et améliorer ton score 🙂";
    }
}

function reinitialiserAffichage() {
    var div = document.getElementById("resultat");
    div.className = "resultat";
    div.style.display = "none";
    div.innerHTML = "";
}
