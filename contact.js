
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    // Clear old errors
    document.querySelectorAll(".contact span").forEach(function(item) {
        item.innerHTML = "";
    });

    document.getElementById("result").innerHTML = "";

    // Name validation
    if (name === "") {
        document.getElementById("nameError").innerHTML = "Please enter your name";
        valid = false;
    }

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.getElementById("emailError").innerHTML = "Please enter email";
        valid = false;
    }
    else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Enter valid email";
        valid = false;
    }

    // Phone validation
    let phonePattern = /^[0-9]{10}$/;

    if (phone === "") {
        document.getElementById("phoneError").innerHTML = "Please enter phone number";
        valid = false;
    }
    else if (!phonePattern.test(phone)) {
        document.getElementById("phoneError").innerHTML = "Enter 10 digit phone number";
        valid = false;
    }

    // Subject validation
    if (subject === "") {
        document.getElementById("subjectError").innerHTML = "Please enter subject";
        valid = false;
    }

    // Message validation
    if (message === "") {
        document.getElementById("messageError").innerHTML = "Please enter message";
        valid = false;
    }

    // Final result
    if (valid) {
        document.getElementById("result").innerHTML =
        "Thank you! Your response is submitted successfully ♡";

        document.getElementById("contactForm").reset();
    }

});
