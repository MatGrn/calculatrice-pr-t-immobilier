document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("simpleForm");
    const result = document.getElementById("result");

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        const data = {
            name: form.name.value,
            age: form.age.value,
            sex: form.sex.value,
            contact: form.contact.value,
            contribution: form.contribution.value,
            sector: form.sector.value
        };
        result.innerHTML = `<h2>Résumé :</h2>
            <ul>
                <li><strong>Nom & Prénom :</strong> ${data.name}</li>
                <li><strong>Âge :</strong> ${data.age}</li>
                <li><strong>Sexe :</strong> ${data.sex}</li>
                <li><strong>Téléphone/mail :</strong> ${data.contact}</li>
                <li><strong>Contribution :</strong> ${data.contribution}</li>
                <li><strong>Secteur géographique :</strong> ${data.sector}</li>
            </ul>`;
        form.reset();
    });
});
