// DOM elements
const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");

// Form submit
form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Check 1: Required fields
    const isRequiredValid = checkRequired([username, email, password, password2]);

    let isFormValid = isRequiredValid;

    // Check 2: Additional validations (only if required is valid)
    if (isRequiredValid) {
        const isUsernameValid = checkLength(username, 3, 15);
        const isEmailValid = checkEmail(email);
        const isPasswordValid = checkLength(password, 6, 25);
        const isPasswordsMatch = checkPasswordsMatch(password, password2);

        isFormValid = isUsernameValid && isEmailValid && isPasswordValid && isPasswordsMatch;
    }

    // Final result
    if (isFormValid) {
        alert("Registration successful!");
        form.reset();

        // Remove success classes
        document.querySelectorAll(".form-group").forEach(function (group) {
            group.className = "form-group";
        });
    }
});

// Check if all fields are filled
function checkRequired(inputs) {
    let isValid = true;

    inputs.forEach(function (input) {
        if (input.value.trim() === "") {
            showError(input, `${formatFieldName(input)} is required`);
            isValid = false;
        } else {
            showSuccess(input);
        }
    });

    return isValid;
}

// Check min/max length
function checkLength(input, min, max) {
    if (input.value.length < min) {
        showError(input, `${formatFieldName(input)} must be at least ${min} characters`);
        return false;
    } else if (input.value.length > max) {
        showError(input, `${formatFieldName(input)} must be less than ${max} characters`);
        return false;
    } else {
        showSuccess(input);
        return true;
    }
}

// Check email with regex
function checkEmail(input) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (emailRegex.test(input.value.trim())) {
        showSuccess(input);
        return true;
    } else {
        showError(input, "Email is not valid");
        return false;
    }
}

// Check if passwords match
function checkPasswordsMatch(input1, input2) {
    if (input1.value !== input2.value) {
        showError(input2, "Passwords do not match");
        return false;
    }
    return true;
}

// Show error message
function showError(input, message) {
    const formGroup = input.parentElement;
    formGroup.className = "form-group error";

    const small = formGroup.querySelector("small");
    small.innerText = message;
}

// Show success state
function showSuccess(input) {
    const formGroup = input.parentElement;
    formGroup.className = "form-group success";
}

// Format field name (capitalize first letter)
function formatFieldName(input) {
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}   
