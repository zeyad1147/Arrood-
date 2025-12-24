
import { GoogleGenAI, Type } from "@google/genai";
import { Deal, DealQuality, Suggestion } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeDealQuality = async (deal: Partial<Deal>): Promise<{ quality: DealQuality, score: number, reason: string }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `قم بتحليل جودة هذا العرض التجاري:
      العنوان: ${deal.title}
      السعر الأصلي: ${deal.originalPrice}
      السعر بعد الخصم: ${deal.discountedPrice}
      الفئة: ${deal.category}
      
      المخرجات يجب أن تكون باللغة العربية حصراً.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            quality: {
              type: Type.STRING,
              enum: ['WORTH_IT', 'AVERAGE', 'WEAK'],
              description: 'تقييم الجودة'
            },
            score: {
              type: Type.NUMBER,
              description: 'درجة من 0 إلى 100'
            },
            reason: {
              type: Type.STRING,
              description: 'سبب التقييم بالعربي'
            }
          },
          required: ['quality', 'score', 'reason']
        }
      }
    });

    const text = response.text;
    return text ? JSON.parse(text) : { quality: DealQuality.AVERAGE, score: 50, reason: "تعذر التحليل" };
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return { quality: DealQuality.AVERAGE, score: 50, reason: "تعذر التحليل التلقائي حالياً" };
  }
};

export const getMerchantSuggestions = async (deal: Partial<Deal>): Promise<Suggestion[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `أنت مستشار تسويق ذكي. اقترح تحسينات لهذا العرض لزيادة المبيعات مع الحفاظ على الربحية:
      العنوان: ${deal.title}
      السعر الأصلي: ${deal.originalPrice}
      السعر الحالي: ${deal.discountedPrice}
      الفئة: ${deal.category}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              field: { type: Type.STRING, description: 'الحقل المستهدف (السعر، العنوان، المدة)' },
              currentValue: { type: Type.STRING },
              suggestedValue: { type: Type.STRING },
              reason: { type: Type.STRING, description: 'سبب الاقتراح بالعربي' }
            },
            required: ['field', 'currentValue', 'suggestedValue', 'reason']
          }
        }
      }
    });

    const text = response.text;
    return text ? JSON.parse(text) : [];
  } catch (error) {
    console.error("Gemini suggestion error:", error);
    return [];
  }
};

export const getMarketInsights = async (category: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `بصفتك خبير اقتصادي في السوق السعودي، قدم نصيحة موجزة وجذابة (في جملتين) لتاجر يعمل في فئة "${category}" حول كيفية جذب العملاء في الموسم الحالي مع الحفاظ على جودة العروض. استخدم لغة عربية تسويقية راقية.`,
    });
    return response.text || "ركز على الجودة والمصداقية لبناء ثقة مستدامة مع عملائك.";
  } catch (error) {
    return "السوق يشهد نمواً في الطلب، تأكد من تقديم عروض منافسة وواضحة.";
  }
};

export const getUserRecommendations = async (savedDeals: Deal[]): Promise<string> => {
  if (savedDeals.length === 0) return "ابدأ بحفظ العروض التي تهمك لنتمكن من تقديم توصيات ذكية لك.";
  
  try {
    const titles = savedDeals.map(d => d.title).join(", ");
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `بناءً على اهتمامات المستخدم السابقة في هذه العروض: [${titles}]، قدم نصيحة ذكية ومختصرة (جملة واحدة) للمستخدم حول ما قد يبحث عنه تالياً أو نصيحة للتوفير في هذه المجالات. باللغة العربية.`,
    });
    return response.text || "نحن نراقب أفضل العروض في الفئات التي تهمك.";
  } catch (error) {
    return "نوصيك بمتابعة عروض الإلكترونيات والأزياء هذا الأسبوع.";
  }
};
