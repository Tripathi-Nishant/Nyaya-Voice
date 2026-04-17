const RESPONSES = {
    "cheque_fraud": {
        "hindi": {
            "law": "Section 138 - Negotiable Instruments Act",
            "explanation": "Cheque bounce hone par ye ek apradhik mamla banta hai. Aapko bank se bounce memo milne ke 30 din ke andar ek legal notice bhejna hota hai.",
            "steps": [
                "Apne bank se 'Cheque Return Memo' prapt karein.",
                "30 din ke andar vakil ke madhyam se notice bhein.",
                "Yadi notice ke baad bhi paisa nahi milta, to adalat mein shikayat darj karein."
            ]
        }
    },
    "salary_issue": {
        "english": {
            "law": "Labour Law",
            "explanation": "Non-payment of salary is a violation of your industrial rights. You are protected under the Payment of Wages Act.",
            "steps": [
                "Send a formal email to your HR department asking for clarification.",
                "If no response, approach the local Labour Commissioner.",
                "You can also file a suit in the Labour Court for recovery of dues."
            ]
        }
    },
    "online_fraud": {
        "hindi": {
            "law": "Cyber Crime Law",
            "explanation": "Online fraud ke mamle mein turant karwai zaruri hai. IT Act ke tahat ye ek dandanaiya apradh hai.",
            "steps": [
                "Turant cyber crime helpline number 1930 par call karein.",
                "www.cybercrime.gov.in par apni shikayat darj karein.",
                "Apne bank ko turant suchit karein taaki transactions block ho sakein."
            ]
        }
    },
    "rent_issue": {
        "english": {
            "law": "Tenant Rights",
            "explanation": "Landlords cannot arbitrarily withhold security deposits. Dispute resolution is usually handled by the Rent Authority.",
            "steps": [
                "Review your rent agreement clauses regarding security deposits.",
                "Send a written request for the refund via Registered Post.",
                "If the landlord refuses, approach the Rent Controller under your state's Tenancy Act."
            ]
        }
    },
    "unclear_query": {
        "hindi": {
            "law": "Unknown",
            "explanation": "Aapki chinta spasht nahi hai. Kripya vistaratmak jankari dein.",
            "steps": [
                "Apni samasya ka mukhya karan batayein.",
                "Kya ye paiso se sambandhit hai?",
                "Kya aapko kisi ne dhokha diya hai?"
            ]
        }
    }
};

function generateResponse(caseId, language) {
    const caseData = RESPONSES[caseId];
    if (caseData && caseData[language]) {
        return caseData[language];
    }
    return {
        law: "General Consultation",
        explanation: "Please provide more specific details about your legal situation.",
        steps: ["Contact a local legal aid center."]
    };
}

module.exports = { generateResponse };
