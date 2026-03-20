const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { prompt, conversationHistory } = JSON.parse(event.body);

    const fullPrompt = `${prompt}\n\nConversation History:\n${(conversationHistory || []).map((m) => `${m.role}: ${m.parts[0].text}`).join("\n")}\n\nNew user query:`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullPrompt,
    });

    const text =
      response.text || "I'm not sure how to respond to that.";

    return {
      statusCode: 200,
      body: JSON.stringify({ text }),
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { statusCode: 500, body: error.toString() };
  }
};
