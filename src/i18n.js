import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      appTitle: "Social Support Application",
      "Social Support Application": "Social Support Application",
      "Personal Information": "Personal Information",
      "Family & Financial Info": "Family & Financial Info",
      "Situation Descriptions": "Situation Descriptions",
      Back: "Back",
      Next: "Next",
      Finish: "Finish",
      Step: "Step",
      of: "of",
      Complete: "Complete",
      "Please complete all steps to submit your application":
        "Please complete all steps to submit your application",
      "Application submitted! (mock)": "Application submitted! (mock)",
      "Application Submitted Successfully!":
        "Application Submitted Successfully!",
      "Thank you for your submission. We will review your application and get back to you soon.":
        "Thank you for your submission. We will review your application and get back to you soon.",
      "Current Situation Description": "Current Situation Description",
      "Employment Challenges": "Employment Challenges",
      "Housing Issues": "Housing Issues",
      "Health Concerns": "Health Concerns",
      "Additional Information": "Additional Information",
      "Help Me Write": "Help Me Write",
      "Generating...": "Generating...",
      'Please describe your current situation in detail. You can use the "Help Me Write" button for AI assistance with real-time streaming.':
        'Please describe your current situation in detail. You can use the "Help Me Write" button for AI assistance with real-time streaming.',
      "AI Writing Assistant": "AI Writing Assistant",
      "Prompt Instructions": "Prompt Instructions",
      Regenerate: "Regenerate",
      "Generate AI Content": "Generate AI Content",
      "AI is writing your content...": "AI is writing your content...",
      "AI Suggestion": "AI Suggestion",
      Characters: "Characters",
      Accept: "Accept",
      Edit: "Edit",
      Discard: "Discard",
      "Accept Changes": "Accept Changes",
      Cancel: "Cancel",

      // Step 1 - Personal Information field labels
      Name: "Name",
      "National ID": "National ID",
      "Date of Birth": "Date of Birth",
      Gender: "Gender",
      Address: "Address",
      City: "City",
      State: "State",
      Country: "Country",
      Phone: "Phone",
      Email: "Email",

      // Step 2 - Family & Financial field labels
      "Marital Status": "Marital Status",
      "Number of Dependents": "Number of Dependents",
      "Employment Status": "Employment Status",
      "Monthly Income": "Monthly Income",
      "Housing Status": "Housing Status",

      // Additional form labels
      "Family & Financial Information": "Family & Financial Information",
      "Thank you for your submission. We will review your application and contact you soon.":
        "Thank you for your submission. We will review your application and contact you soon.",
      "Go to Home": "Go to Home",
      "Submit Another Application": "Submit Another Application",
    },
  },
  ar: {
    translation: {
      appTitle: "تقديم الدعم الاجتماعي",
      "Social Support Application": "تقديم الدعم الاجتماعي",
      "Personal Information": "المعلومات الشخصية",
      "Family & Financial Info": "معلومات الأسرة والمالية",
      "Situation Descriptions": "وصف الحالة",
      Back: "السابق",
      Next: "التالي",
      Finish: "إنهاء",
      Step: "الخطوة",
      of: "من",
      Complete: "مكتمل",
      "Please complete all steps to submit your application":
        "يرجى إكمال جميع الخطوات لتقديم طلبك",
      "Application submitted! (mock)": "تم إرسال الطلب! (تجريبي)",
      "Application Submitted Successfully!": "تم تقديم الطلب بنجاح!",
      "Thank you for your submission. We will review your application and get back to you soon.":
        "شكراً لك على تقديم طلبك. سنقوم بمراجعة طلبك والرد عليك قريباً.",
      "Current Situation Description": "وصف الوضع الحالي",
      "Employment Challenges": "تحديات التوظيف",
      "Housing Issues": "مشاكل السكن",
      "Health Concerns": "المخاوف الصحية",
      "Additional Information": "معلومات إضافية",
      "Help Me Write": "ساعدني في الكتابة",
      "Generating...": "جاري التوليد...",
      'Please describe your current situation in detail. You can use the "Help Me Write" button for AI assistance with real-time streaming.':
        'يرجى وصف وضعك الحالي بالتفصيل. يمكنك استخدام زر "ساعدني في الكتابة" للحصول على مساعدة الذكاء الاصطناعي مع البث المباشر.',
      "AI Writing Assistant": "مساعد الكتابة بالذكاء الاصطناعي",
      "Prompt Instructions": "تعليمات المطالبة",
      Regenerate: "إعادة توليد",
      "Generate AI Content": "توليد محتوى بالذكاء الاصطناعي",
      "AI is writing your content...": "الذكاء الاصطناعي يكتب المحتوى...",
      "AI Suggestion": "اقتراح الذكاء الاصطناعي",
      Characters: "الأحرف",
      Accept: "قبول",
      Edit: "تحرير",
      Discard: "إلغاء",
      "Accept Changes": "قبول التغييرات",
      Cancel: "إلغاء",

      // Step 1 - Personal Information field labels (Arabic)
      Name: "الاسم",
      "National ID": "رقم الهوية الوطنية",
      "Date of Birth": "تاريخ الميلاد",
      Gender: "الجنس",
      Address: "العنوان",
      City: "المدينة",
      State: "الولاية/المنطقة",
      Country: "البلد",
      Phone: "الهاتف",
      Email: "البريد الإلكتروني",

      // Step 2 - Family & Financial field labels (Arabic)
      "Marital Status": "الحالة الاجتماعية",
      "Number of Dependents": "عدد المعالين",
      "Employment Status": "حالة التوظيف",
      "Monthly Income": "الدخل الشهري",
      "Housing Status": "حالة السكن",

      // Additional form labels (Arabic)
      "Family & Financial Information": "معلومات الأسرة والمالية",
      "Thank you for your submission. We will review your application and contact you soon.":
        "شكراً لك على تقديم طلبك. سنقوم بمراجعة طلبك والرد عليك قريباً.",
      "Go to Home": "العودة للرئيسية",
      "Submit Another Application": "تقديم طلب آخر",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
