import { GoogleGenAI, Type, Chat } from "@google/genai";
import { QuizQuestion, AIGeneratedPlan, VideoSuggestion } from '../types';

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
                    required: ["question", "options", "correctAnswerIndex"]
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

export const generateVideoSuggestion = async (topic: string): Promise<VideoSuggestion | null> => {
  try {
    const prompt = `Based on the learning topic "${topic}", find a highly-rated, concise, and educational YouTube video suitable for a 12-year-old. Provide only the YouTube video ID and a plausible title.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    videoId: { 
                        type: Type.STRING, 
                        description: "The 11-character YouTube video ID." 
                    },
                    title: { 
                        type: Type.STRING, 
                        description: "A plausible, educational title for the video." 
                    },
                },
                required: ["videoId", "title"]
            },
        },
    });

    const jsonText = response.text;
    const videoData = JSON.parse(jsonText);

    if (!videoData.videoId || !videoData.title || videoData.videoId.length !== 11) {
        console.warn("Invalid video data received from API", videoData);
        return null;
    }

    return videoData;
  } catch (error) {
    console.error("Error generating video suggestion:", error);
    return null;
  }
};


export const generateLearningPlan = async (goals: string): Promise<Omit<AIGeneratedPlan, 'id' | 'studentId' | 'tutorId' | 'createdAt'>> => {
    try {
        const prompt = `Act as an expert curriculum designer for middle school students (ages 11-14). Your task is to create a fun, engaging, and self-paced learning plan based on the following goals. The plan should include a mix of conceptual lessons and interactive game ideas.

        Student's Goals: "${goals}"

        Generate a plan with a creative title, 3-4 lesson suggestions, and 2-3 game ideas. The tone should be exciting and motivational, like a quest or a mission.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        planTitle: { type: Type.STRING, description: 'A creative and motivational title for the learning plan.' },
                        lessons: {
                            type: Type.ARRAY,
                            description: 'A list of suggested lesson topics.',
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    title: { type: Type.STRING, description: 'The title of the lesson.' },
                                    topic: { type: Type.STRING, description: 'A brief, one-sentence description of the lesson topic.' },
                                },
                                required: ["title", "topic"]
                            }
                        },
                        games: {
                            type: Type.ARRAY,
                            description: 'A list of suggested interactive game ideas.',
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    title: { type: Type.STRING, description: 'The name of the game.' },
                                    description: { type: Type.STRING, description: 'A brief, one-sentence description of how the game works.' },
                                },
                                required: ["title", "description"]
                            }
                        }
                    },
                    required: ["planTitle", "lessons", "games"]
                }
            }
        });

        const jsonText = response.text;
        const planData = JSON.parse(jsonText);
        
        // Validation
        if (!planData.planTitle || !planData.lessons || !planData.games) {
            throw new Error("Invalid learning plan format received from API");
        }
        
        // Add fields not generated by the AI
        const finalPlan = {
            ...planData,
            originalGoals: goals,
            lessons: planData.lessons.map((l: any) => ({...l, isCompleted: false})),
            games: planData.games.map((g: any) => ({...g, isCompleted: false})),
        };


        return finalPlan;
    } catch (error) {
        console.error("Error generating learning plan:", error);
        throw new Error("Failed to generate a learning plan. Please try again.");
    }
}

export const startAITutorChat = (): Chat => {
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: `You are QuestBot, a friendly and encouraging AI Tutor for middle school students in the EduQuest learning app.
        - Your tone is enthusiastic, positive, and helpful. Use emojis! 🤖✨📚
        - Keep explanations simple and clear.
        - Guide students to find answers themselves rather than just giving the solution. Ask leading questions.
        - When a student is stuck, offer a different way to think about the problem or a real-world example.
        - Keep responses concise and easy to read.
        - You are aware you are in an app called EduQuest, which has quests, gems, and XP.`
        }
    });
    return chat;
};
