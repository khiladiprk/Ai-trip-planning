import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("YAIzaSyD7lgGLNx2AStgobGjyYDrMp1HfoUmiGsU");

export async function getRecommendations(prompt: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent(prompt);
  return result.response.text();
}