
const { analyzePassword } = require("./security_rules");

const commonPasswords = [
    "password",
    "123456",
    "qwerty",
    "admin",
    "password123"
];

function checkPassword(password) {

    const result = analyzePassword(password);

    const isCommon = commonPasswords.includes(
        password.toLowerCase()
    );

    let strength;

    if (isCommon || result.score <= 2) {
        strength = "WEAK";
    } else if (result.score <= 4) {
        strength = "MODERATE";
    } else {
        strength = "STRONG";
    }

    return {
        ...result,
        isCommon,
        strength
    };
}

module.exports = { checkPassword };
