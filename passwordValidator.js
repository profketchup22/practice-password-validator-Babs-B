
// Password Validator
const readlineSync = require("readline-sync");

let password;
let isValidPassword = false;

do {
    password = readlineSync.question("Enter your a password: ");

    // Reset flags for each attempt
    let hasUpperCase = false;
    let hasNumber = false;
    let isValidLength = password.length >= 8;

    // Check each character for uppercase and number
    for (let i = 0; i < password.length; i++) {
        let char = password[i];
        if (char >= 'A' && char <= 'Z') {
            hasUpperCase = true;
        }
        if (char >= '0' && char <= '9') {
            hasNumber = true;
        }
    }

    // Validate password
    if (hasUpperCase && hasNumber && isValidLength) {
        isValidPassword = true;
        console.log("Password validated! Success!");
    } else {
    console.log("Password didn't meet the requirements. Try again.");
    }

} while (!isValidPassword); // Continue until a valid password is entered

