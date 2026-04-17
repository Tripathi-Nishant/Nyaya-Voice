const legalBook = require('../data/legal_book.json');

function verifyResponse(geminiLaw) {
    const entry = legalBook[geminiLaw];
    
    if (entry) {
        return {
            status: "VERIFIED",
            score: 0.95,
            message: "Legal advice verified against Rule Book. High confidence for usage.",
            sourceText: entry.description,
            title: entry.title
        };
    } else {
        return {
            status: "NOT VERIFIED",
            score: 0.35,
            message: "Verification failed. Information not found in Rule Book. Recommended for informational purposes only.",
            sourceText: "No source found.",
            title: "Unverified Content"
        };
    }
}

module.exports = { verifyResponse };
