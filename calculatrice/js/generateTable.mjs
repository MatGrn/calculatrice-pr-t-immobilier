export function generateAmortizationTable(principal, annualRate, years) {
    const monthlyRate = annualRate / 100 / 12;
    const numberOfPayments = years * 12;
    const monthlyPayment = principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -numberOfPayments));

    const tbody = document.querySelector("tbody");
    if (!tbody) return; // Vérifie si l'élément existe avant de continuer
    tbody.innerHTML = ""; // Vide le tableau avant d'ajouter de nouvelles lignes

    let balance = principal;

    for (let month = 1; month <= numberOfPayments; month++) {
        const interest = balance * monthlyRate;
        const amortization = monthlyPayment - interest;
        balance -= amortization;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${month}</td>
            <td>${(balance + amortization).toFixed(2)}</td>
            <td>${monthlyPayment.toFixed(2)}</td>
            <td>${interest.toFixed(2)}</td>
            <td>${amortization.toFixed(2)}</td>
            <td>${balance.toFixed(2)}</td>
        `;
        tbody.appendChild(row);
    }
}
