
let form = document.getElementById("myForm");

let username = document.getElementById("username");
let password = document.getElementById("password");

let userError = document.getElementById("userError");
let passError = document.getElementById("passError");

let success = document.getElementById("success");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    userError.textContent = "";
    passError.textContent = "";
    success.textContent = "";

    let isValid = true;

    if (username.value.trim() === "") {

        userError.textContent = "Username is required";
        isValid = false;

    }

    if (password.value === "") {

        passError.textContent = "Password is required";
        isValid = false;

    }

    else if (password.value.length < 8) {

        passError.textContent = "Password must have at least 8 characters";
        isValid = false;

    }

    else if (!/[0-9]/.test(password.value)) {

        passError.textContent = "Password must contain at least 1 digit";
        isValid = false;

    }

    if (isValid) {

        success.textContent = "Form Submitted Successfully!";

    }

});

