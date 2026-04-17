const express = require('express');
const router = express.Router();
const validation = require('./validation');
const rag = require('./rag');
const gemini = require('./gemini');
const verification = require('./verification');

const CASES = [
    { id: 'cheque_fraud', name: 'Cheque Fraud (Hindi)', text: 'Mujhe kisi ne cheque diya tha par bounce ho gaya' },
    { id: 'salary_issue', name: 'Salary Issue (English)', text: 'My employer is not paying my salary' },
    { id: 'online_fraud', name: 'Online Fraud (Hindi)', text: 'Mere account se paise nikal gaye online fraud se' },
    { id: 'rent_issue', name: 'Rent Issue (English)', text: 'My landlord is not returning my deposit' },
    { id: 'unclear_query', name: 'Unclear Query (Hindi)', text: 'Mujhe problem hai' }
];

router.get('/cases', (req, res) => {
    res.json(CASES);
});

router.post('/process', async (req, res) => {
    const { caseId } = req.body;
    const selectedCase = CASES.find(c => c.id === caseId);

    if (!selectedCase) {
        return res.status(404).json({ error: "Case not found" });
    }

    // Pipeline orchestration (simulated)
    try {
        const extractedText = selectedCase.text;
        
        // 1. Validation
        const validationResult = validation.validateInput(extractedText);
        
        // 2. RAG
        const ragData = rag.retrieveContext(caseId);
        
        // 3. Gemini Response (Bilingual)
        const geminiResponse = gemini.generateResponse(caseId, ragData.language);
        
        // 4. Verification
        const verificationStatus = verification.verifyResponse(geminiResponse.law);
        
        // 5. Clarification logic
        let clarification = null;
        if (caseId === 'unclear_query') {
            clarification = {
                questions: [
                    "Kya aapka problem paiso se related hai?",
                    "Kya kisi ne aapko dhokha diya hai?"
                ]
            };
        }

        // 6. Audio output mapping
        const audioMap = {
            'cheque_fraud': 'output_cheque.mp3',
            'salary_issue': 'output_salary.mp3',
            'online_fraud': 'output_fraud.mp3',
            'rent_issue': 'output_rent.mp3',
            'unclear_query': 'output_unclear.mp3'
        };

        res.json({
            extracted_text: extractedText,
            validation_status: validationResult.valid ? "VALID" : "LOW CONFIDENCE",
            validation_message: validationResult.message,
            clarification_questions: clarification ? clarification.questions : [],
            rag_data: ragData,
            gemini_response: geminiResponse,
            verification_status: verificationStatus.status,
            verification_score: verificationStatus.score,
            verification_message: verificationStatus.message,
            verification_source: verificationStatus.sourceText,
            audio_file: audioMap[caseId]
        });

    } catch (error) {
        res.status(500).json({ error: "Pipeline error" });
    }
});

module.exports = router;
