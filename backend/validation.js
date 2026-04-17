const VALID_KEYWORDS = ['fraud', 'salary', 'rent', 'money', 'police', 'cheque', 'bounce', 'landlord', 'employer', 'bank', 'fraud', 'dhokha', 'paisa', 'paise', 'bank', 'nuksan'];

function validateInput(text) {
    const words = text.toLowerCase().split(/\s+/);
    const hasLegalKeyword = words.some(word => VALID_KEYWORDS.includes(word));
    const isLongEnough = text.length > 10;

    if (isLongEnough && hasLegalKeyword) {
        return { valid: true, message: "Valid input detected." };
    } else {
        return { valid: false, message: "Query too short or lacks legal keywords. Clarification might be needed." };
    }
}

module.exports = { validateInput };
