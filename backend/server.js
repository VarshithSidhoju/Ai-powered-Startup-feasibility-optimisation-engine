import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { findBestCategory } from './semanticService.js';
import fs from 'fs';

const industryData = JSON.parse(
    fs.readFileSync('./data/industry_intelligence.json', 'utf-8')
);



dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

app.post('/analyze', async (req, res) => {

    try {

        const { prompt, category } = req.body;

        /**
         ⭐ STEP A — SEMANTIC CATEGORY MATCH
         */

        const availableCategories = Object.keys(industryData);

        const bestCategory = await findBestCategory(
            category,
            availableCategories
        );

        console.log("User category:", category);
        console.log("Matched category:", bestCategory);

        /**
         ⭐ STEP B — GET INTELLIGENCE
         */

         let intel = null;

         if (bestCategory) {
             intel = industryData[bestCategory];
         }
         

        /**
         ⭐ STEP C — CALL LLM
         */

        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
                },
                body: JSON.stringify({
                    model: "llama-3.1-8b-instant",

                    messages: [
                        {
                            role: "system",
                            content:
                                "You are a startup feasibility expert. Always return STRICT JSON."
                        },
                        {
                            role: "user",
                            content: prompt
                        }
                    ],

                    temperature: 0.3, // ⭐ lower = structured output
                    max_tokens: 2000
                })
            }
        );

        const data = await response.json();

        /**
         ⭐ STEP D — SEND ONLY CONTENT
         */

        const content =
            data?.choices?.[0]?.message?.content;

        res.json({
            content,
            matchedCategory: bestCategory,
            intelligenceUsed: !!intel
        });

    } catch (error) {

        console.error("Backend error:", error);

        res.status(500).json({
            error: "LLM analysis failed"
        });
    }
});


app.listen(PORT, () =>
    console.log(`🔥 Server running on port ${PORT}`)
);
