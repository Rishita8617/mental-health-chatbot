const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/chat", async (req, res) => {

    try {

        const userMessage = req.body.message;

        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash-latest"
        });

        const result = await model.generateContent(
            `You are a supportive mental health chatbot for students.
             Give calm, safe, motivational responses.

             User: ${userMessage}`
        );

        const response = result.response.text();

        res.json({
            reply: response
        });

    } catch (error) {

        console.log(error);

        res.json({
            reply: "Error generating response."
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});