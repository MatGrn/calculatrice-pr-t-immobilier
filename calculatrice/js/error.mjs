export function error(inputId) {
    const inputElement = document.querySelector(`#${inputId}`);
    const errorMessage = document.querySelector("#fields-error");

    if (inputElement) {
        inputElement.classList.add("error");
    }

    if (errorMessage) {
        errorMessage.style.visibility = "visible";
    }
}

export function removeError(inputId) {
    const inputElement = document.querySelector(`#${inputId}`);

    if (inputElement) {
        inputElement.classList.remove("error");
    }
}
