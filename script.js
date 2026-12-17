function changeLanguage(language) {

    const elements = document.querySelectorAll("[data-en]");

    elements.forEach(function(element) {

        if (language === "mr") {
            element.innerText = element.getAttribute("data-mr");
        } 
        else {
            element.innerText = element.getAttribute("data-en");
        }

    });

}

const quoteForm = document.getElementById("quote-form");

quoteForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const message = [
        "Hello Shri Construction, I would like to request a property quote.",
        `Name: ${formData.get("name")}`,
        `Phone: ${formData.get("phone")}`,
        `Property interest: ${formData.get("property")}`,
        `Requirements: ${formData.get("message") || "Not specified"}`
    ].join("\n");

    window.location.assign(
        `https://wa.me/918485810648?text=${encodeURIComponent(message)}`
    );
});