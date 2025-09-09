
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateLessonContent = async (topic: string): Promise<string> => {
  try {
    const prompt = `Explain "${topic}" in a simple, engaging, and structured way suitable for a 12-year-old. Use Markdown for formatting, including headings, bold text, and bullet points. Keep the explanation under 400 words. Start with a fun fact.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating lesson content:", error);
    return "There was an error generating the lesson content. Please try again.";
  }
};

export const generateQuiz = async (topic: string, lessonContent: string): Promise<QuizQuestion[]> => {
  try {
    const prompt = `Based on the following topic and lesson content, create a multiple-choice quiz with 3 questions to test understanding. For each question, provide 4 distinct options, with only one being correct. Ensure the correct answer is factually accurate based on the content.
    
    Topic: "${topic}"
    
    Lesson Content:
    ---
    ${lessonContent}
    ---
    
    Generate the quiz now.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        question: { type: Type.STRING },
                        options: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                        },
                        correctAnswerIndex: { type: Type.INTEGER },
                    },
                },
            },
        },
    });

    const jsonText = response.text;
    const quizData = JSON.parse(jsonText);

    // Basic validation
    if (!Array.isArray(quizData) || quizData.some(q => !q.question || !q.options || q.correctAnswerIndex === undefined)) {
        throw new Error("Invalid quiz format received from API");
    }

    return quizData;
  } catch (error) {
    console.error("Error generating quiz:", error);
    // Return a fallback quiz on error
    return [
      {
        question: "Something went wrong with quiz generation. Is this a fallback question?",
        options: ["Yes", "No", "Maybe", "I don't know"],
        correctAnswerIndex: 0,
      }
    ];
  }
};
