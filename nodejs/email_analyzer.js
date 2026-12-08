const { analyzeEmail } = require("./phishing_rules");

function generateReport(email) {

    const result = analyzeEmail(email);

    return {
        riskScore: result.score,
        riskLevel: result.riskLevel,
        indicators: result.indicators,
        detectedUrls: result.urls,
        recommendation:
            result.riskLevel === "HIGH"
                ? "Do not click links or provide sensitive information."
                : result.riskLevel === "MEDIUM"
                ? "Verify the sender and inspect the links before taking action."
                : "No major indicators were detected, but remain cautious."
    };
}

module.exports = { generateReport };