import { generateAmortizationTable } from "./generateTable.mjs";
import { generatePDF } from "./generatePDF.mjs";
import { error, removeError } from "./error.mjs";

const calculateBtn = document.querySelector("#calculate");
const downloadBtn = document.querySelector("#download");

calculateBtn.addEventListener("click", function(event) {
    event.preventDefault();
    
    const amountInput = document.querySelector("#amount");
    const interestInput = document.querySelector("#interest");
    const durationInput = document.querySelector("#duration");
    
    const amt = amountInput.value.replace(",", ".");
    const int = interestInput.value.replace(",", ".");
    const dur = durationInput.value.replace(",", "."); 
    
    const amount = parseFloat(amt);
    const interest = parseFloat(int);
    const duration = parseFloat(dur);

    durationInput.focus();
    
    let isValid = true;
    
    if (!Number(amount) || amount <= 0) {
        error(amountInput.id);
        isValid = false;
    } else {
        removeError(amountInput.id);
    }

    if (!Number(interest) || interest <= 0) {
        error(interestInput.id);
        isValid = false;
    } else {
        removeError(interestInput.id);
    }

    if (!Number(duration) || duration <= 0) {
        error(durationInput.id);
        isValid = false;
    } else {
        removeError(durationInput.id);
    }

    if (isValid) {
        document.querySelector("#fields-error").style.visibility = "hidden";
        
        const table = document.querySelector(".tab");
        table.style.display = "block";
        
        const tbody = document.querySelector("tbody");
        tbody.innerHTML = "";
        
        generateAmortizationTable(amount, interest, duration);
        
        amountInput.value = "";
        interestInput.value = "";
        durationInput.value = "";
    }
});

downloadBtn.addEventListener("click", function() {
    generatePDF();
});