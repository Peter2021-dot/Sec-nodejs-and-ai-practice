
const readline = require("readline");
const { generateReport } = require("./email_analyzer");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true
});

async function main() {

    console.log("======================================");
    console.log("       PHISHING EMAIL ANALYZER");
    console.log("======================================");

    console.log("\nPaste your sample email below.");
    console.log("Type END on a separate line when finished.\n");

    const emailLines = [];

    for await (const line of rl) {

        if (line.trim() === "END") {
            break;
        }

        emailLines.push(line);
    }

    rl.close();

    const email = emailLines.join("\n");

    if (!email.trim()) {
        console.log("No email provided.");
        return;
    }

    const report = generateReport(email);

    console.log("\n========== SECURITY REPORT ==========");

    console.log("Risk score:", report.riskScore, "/ 100");
    console.log("Risk level:", report.riskLevel);

    console.log("\nDetected indicators:");

    if (report.indicators.length === 0) {
        console.log("No configured suspicious indicators detected.");
    }

    for (const indicator of report.indicators) {

        console.log(`\n[+] ${indicator.name}`);
        console.log(`    Points: ${indicator.points}`);
        console.log(`    Reason: ${indicator.reason}`);
    }

    console.log("\nDetected URLs:");

    if (report.detectedUrls.length === 0) {
        console.log("No URLs detected.");
    }

    report.detectedUrls.forEach(url => {
        console.log("-", url);
    });

    console.log("\nRecommendation:");
    console.log(report.recommendation);

    console.log("\n======================================");
    console.log("End of analysis.");
}

main().catch(error => {
    console.error("Application error:", error.message);
});
