
export function generatePDF() {
    const downloadButton = document.querySelector("#download");
    if (downloadButton) {
        downloadButton.style.display = 'none';
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
    });

    // Add title
    doc.setFontSize(18);
    doc.text('Tableau d\'amortissement', 105, 20, { align: 'center' });

    // Get table data
    const tbody = document.querySelector("tbody");
    const rows = tbody.querySelectorAll("tr");
    const data = [];
    rows.forEach(row => {
        const cells = row.querySelectorAll("td");
        const rowData = [];
        cells.forEach(cell => {
            rowData.push(cell.textContent);
        });
        data.push(rowData);
    });

    // Add table
    doc.autoTable({
        head: [['Mois', 'Solde Initial', 'Échéance', 'Intérêts', 'Amortissement', 'Solde Restant']],
        body: data,
        startY: 30,
        styles: {
            fontSize: 8,
            cellPadding: 2,
        },
        headStyles: {
            fillColor: [41, 128, 185],
            textColor: 255,
        },
        alternateRowStyles: {
            fillColor: [245, 245, 245],
        },
    });

    // Save the PDF
    doc.save('tableau_amortissement.pdf');

    if (downloadButton) {
        downloadButton.style.display = 'block';
    }
}
