
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const POLLING_INTERVAL_MS = 10000; // 10 seconds

export const generateVideoFromPrompt = async (
    prompt: string,
    onProgress: (message: string) => void
): Promise<Blob> => {
    try {
        onProgress('🤖 إرسال الطلب إلى نموذج الذكاء الاصطناعي...');
        let operation = await ai.models.generateVideos({
            model: 'veo-2.0-generate-001',
            prompt: prompt,
            config: {
                numberOfVideos: 1
            }
        });
        onProgress('⏳ بدأت عملية الإنشاء. قد يستغرق هذا بضع دقائق...');

        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, POLLING_INTERVAL_MS));
            onProgress('🤔 النموذج يفكر... التحقق من التقدم...');
            operation = await ai.operations.getVideosOperation({ operation: operation });
        }
        onProgress('✅ اكتمل الإنشاء! جارٍ جلب الفيديو...');

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

        if (!downloadLink) {
            throw new Error("فشل إنشاء الفيديو. لم يتم العثور على رابط التنزيل.");
        }

        const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        if (!videoResponse.ok) {
            throw new Error(`فشل في تنزيل الفيديو: ${videoResponse.statusText}`);
        }
        
        onProgress('📦 تم استلام الفيديو بنجاح!');
        return await videoResponse.blob();

    } catch (error) {
        console.error("Error in Gemini Service:", error);
        if (error instanceof Error) {
            throw new Error(`خطأ في واجهة برمجة التطبيقات Gemini: ${error.message}`);
        }
        throw new Error("حدث خطأ غير معروف أثناء الاتصال بـ Gemini.");
    }
};
