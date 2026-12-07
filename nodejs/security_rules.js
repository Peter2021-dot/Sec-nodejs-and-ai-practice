
function analyzePassword(password) {
    const checks = {
        hasLength: password.length >= 12,
        hasUppercase: /[A-Z]/.test(password),
        hasLowercase: /[a-z]/.test(password),
        hasNumbers: /[0-9]/.test(password),
        hasSpecialCharacters: /[^A-Za-z0-9]/.test(password)
    };

    const score = Object.values(checks)
        .filter(Boolean).length;

    return {
        checks,
        score,
        length: password.length
    };
}

module.exports = { analyzePassword };
