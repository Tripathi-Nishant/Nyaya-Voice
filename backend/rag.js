const legalData = require('../data/legal_data.json');

function retrieveContext(caseId) {
    const data = legalData[caseId];
    if (data) {
        return {
            context: data.context,
            law: data.law,
            language: data.language
        };
    }
    return {
        context: "No specific legal context found.",
        law: "General Inquiry",
        language: "english"
    };
}

module.exports = { retrieveContext };
