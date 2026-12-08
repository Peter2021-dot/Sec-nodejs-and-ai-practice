
function analyzeEmail(email) {

    const indicators = [];
    let score = 0;

    const rules = [
        {
            name: "Urgent language",
            pattern: /\b(urgent|immediately|within 24 hours|act now|final warning)\b/i,
            points: 20,
            reason: "The email uses urgency to pressure the recipient."
        },
        {
            name: "Threatening language",
            pattern: /\b(suspended|suspension|terminated|permanently closed|legal action)\b/i,
            points: 20,
            reason: "The email threatens negative consequences."
        },
        {
            name: "Credential request",
            pattern: /\b(verify your password|confirm your password|enter your credentials|verify your identity|login to restore)\b/i,
            points: 25,
            reason: "The email may be attempting to collect sensitive information."
        },
        {
            name: "Financial request",
            pattern: /\b(wire transfer|send payment|gift card|bank details|payment required)\b/i,
            points: 20,
            reason: "The email contains potentially suspicious financial requests."
        },
        {
            name: "Generic greeting",
            pattern: /\b(dear customer|dear user|valued customer)\b/i,
            points: 5,
            reason: "The email uses a generic greeting instead of identifying the recipient."
        }
    ];

    // Evaluate text-based indicators
    for (const rule of rules) {

        if (rule.pattern.test(email)) {

            score += rule.points;

            indicators.push({
                name: rule.name,
                points: rule.points,
                reason: rule.reason
            });
        }
    }

    // Extract URLs without opening them
    const urls = email.match(/https?:\/\/[^\s<>"']+/gi) || [];

    if (urls.length > 0) {

        indicators.push({
            name: "Contains links",
            points: 15,
            reason: "The email contains links that should be inspected."
        });

        score += 15;
    }

    // Check for unencrypted HTTP links
    const hasHttp = urls.some(url => url.startsWith("http://"));

    if (hasHttp) {

        score += 10;

        indicators.push({
            name: "Unencrypted HTTP link",
            points: 10,
            reason: "The email contains a link using unencrypted HTTP."
        });
    }

    // Prevent scores from exceeding 100
    score = Math.min(score, 100);

    let riskLevel;

    if (score >= 70) {
        riskLevel = "HIGH";
    } else if (score >= 35) {
        riskLevel = "MEDIUM";
    } else {
        riskLevel = "LOW";
    }

    return {
        score,
        riskLevel,
        indicators,
        urls
    };
}

module.exports = { analyzeEmail };
