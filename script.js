function clearError(id) {
    document.getElementById(id).innerText = "";
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let password = document.getElementById("password").value;
    let cpassword = document.getElementById("cpassword").value;

    let valid = true;

    if (name.length < 5) {
        document.getElementById("nameError").innerText = "Name must be at least 5 characters";
        valid = false;
    }

    if (!email.includes("@")) {
        document.getElementById("emailError").innerText = "Enter valid email";
        valid = false;
    }

    if (phone.length !== 10 || phone === "1234567890") {
        document.getElementById("phoneError").innerText = "Enter valid 10-digit phone number";
        valid = false;
    }

    if (password.length < 8 || password.toLowerCase() === "password" || password.toLowerCase() === name.toLowerCase()) {
        document.getElementById("passwordError").innerText = "Weak password. Try something strong";
        valid = false;
    }

    if (password !== cpassword) {
        document.getElementById("cPasswordError").innerText = "Passwords do not match";
        valid = false;
    }

    return valid;
}
