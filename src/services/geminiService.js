import { GoogleGenerativeAI } from "@google/generative-ai";

console.log(import.meta.env.VITE_GEMINI_API_KEY);
const genAI =
  new GoogleGenerativeAI(
    import.meta.env.VITE_GEMINI_API_KEY
  );


export const getAIRecommendation = async (tasks) => {
    const model =
      genAI.getGenerativeModel({
        model: "gemini-2.5-flash"
      });

    const prompt = `
You are an AI productivity coach.

Analyze these tasks:

${JSON.stringify(tasks)}

Return your answer in EXACT format:

🎯 Task to do first:
<task>

📌 Why?
• point 1
• point 2

📅 Today
• task

📅 Tomorrow
• task

📅 After That
• task

Keep answer short and clean.
`;

    const result =
      await model.generateContent(
        prompt
      );

    return result.response.text();
};