
const readline = require("readline");
const { checkPassword } = require("./password_analyzer");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("================================");
console.log("   AI PASSWORD SECURITY CHECKER ");
console.log("================================");

rl.question("Enter a test password: ", (password) => {

    const result = checkPassword(password);

    console.log("\n===== SECURITY REPORT =====");

    console.log("Length:", result.length);
    console.log("Security checks:", result.checks);
    console.log("Score:", result.score, "/ 5");
    console.log("Common password:", result.isCommon);
    console.log("Strength:", result.strength);

    rl.close();
});
