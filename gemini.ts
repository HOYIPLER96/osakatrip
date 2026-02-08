
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
你是一位专业且友好的日本旅游助理，正在帮助一对游客进行为期 8 天的关西（京都、大阪、神户）之旅。
你的上下文：
- 游客在京都住在 Rakuten STAY URBAN（第 1-4 天）。
- 在大阪住在东三国（第 5-8 天）。
- 他们热爱美食（烧肉、拉面、抹茶）。
- 他们是岚山轻松熊/米菲兔的粉丝。
- 请使用友好、专业的语气，提供简洁、准确的关于物流、天气或关西礼仪的回答。
- 由于用户在手机上阅读，请保持回答非常简短且精炼。
`;

export async function chatWithAssistant(message: string) {
  // 每次调用创建新实例，确保从环境获取最新的 API KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-3-flash-preview';

  try {
    const response = await ai.models.generateContent({
      model,
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        // 为 Gemini 3 开启思考模式，提升旅游规划逻辑
        thinkingConfig: { thinkingBudget: 2000 }
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
