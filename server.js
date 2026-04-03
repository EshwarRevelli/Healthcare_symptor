import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/check", async (req, res) => {
  const { symptoms } = req.body;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

console.log("rwquest came");
    const result = await model.generateContent(
      `Based on these symptoms: ${symptoms}, suggest possible conditions and next steps. Add a disclaimer that this is not medical advice.`
    );

    const response = result.response;
    const text = response.text();
   console.log("rwquest complted");
    res.json({ result: text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});