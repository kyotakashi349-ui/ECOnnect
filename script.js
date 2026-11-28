const donorForm = document.getElementById("donor-form");
const formStatus = document.getElementById("form-status");
const receipt = document.getElementById("receipt");

donorForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(donorForm);
    document.getElementById("receipt-reference").textContent =
        `SUB-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    document.getElementById("receipt-name").textContent = formData.get("name");
    document.getElementById("receipt-email").textContent = formData.get("email");
    document.getElementById("receipt-amount").textContent =
        new Intl.NumberFormat(undefined, { style: "currency", currency: "PHP" }).format(Number(formData.get("amount")));
    document.getElementById("receipt-gcash-reference").textContent =
        formData.get("gcashReference") || "Not provided";
    document.getElementById("receipt-date").textContent =
        new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date());

    receipt.hidden = false;
    receipt.focus();
    formStatus.textContent = "Your details are recorded in this browser. Payments are not processed or verified here.";
});