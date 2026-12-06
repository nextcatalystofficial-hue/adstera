import { BlogPost } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-calculate-cbse-percentage-and-cgpa',
    title: {
      en: 'How to Calculate Exam Percentage, CGPA & 75% Attendance Correctly',
      hi: 'परीक्षा प्रतिशत, CGPA और 75% उपस्थिति की सही गणना कैसे करें',
    },
    excerpt: {
      en: 'A practical step-by-step guide for Indian school and college students to avoid common marksheet percentage and attendance mistakes.',
      hi: 'स्कूल और कॉलेज के छात्रों के लिए मार्कशीट प्रतिशत, CGPA और कॉलेज अटेंडेंस की सटीक गणना की पूरी मार्गदर्शिका।',
    },
    seoTitle: {
      en: 'How to Calculate CBSE Percentage, CGPA & 75% Attendance | RozKeTools Blog',
      hi: 'परीक्षा प्रतिशत, CGPA और 75% उपस्थिति कैसे निकालें | RozKeTools ब्लॉग',
    },
    seoDescription: {
      en: 'Learn the exact formulas for CBSE marks percentage, 9.5 CGPA conversion, and calculating required classes to maintain 75% college attendance.',
      hi: 'CBSE अंक प्रतिशत, 9.5 CGPA फ़ॉर्मूला और 75% कॉलेज उपस्थिति बनाए रखने की पूरी विधि जानें।',
    },
    category: { en: 'Student Guide', hi: 'छात्र मार्गदर्शिका' },
    publishedDate: '2026-09-14',
    readTimeMinutes: 4,
    image: '/src/assets/images/blog_student_study_1796546876221.jpg',
    imageAlt: {
      en: 'Student desk with notebook, calculator, and laptop displaying study progress',
      hi: 'नोटबुक, कैलकुलेटर और लैपटॉप के साथ छात्र का अध्ययन डेस्क',
    },
    relatedToolIds: ['marks-calculator', 'attendance-calculator', 'percentage-calculator'],
    sections: [
      {
        heading: {
          en: '1. Calculating Overall Marks Percentage Without Errors',
          hi: '1. कुल अंकों का सही प्रतिशत कैसे निकालें',
        },
        paragraphs: [
          {
            en: 'Many students accidentally average subject percentages when subjects have different maximum marks (for example, 100 marks for Mathematics and 70 marks for Physics theory). The accurate method is always: (Sum of All Obtained Marks ÷ Sum of All Maximum Marks) × 100.',
            hi: 'कई छात्र अलग-अलग अधिकतम अंक (जैसे गणित में 100 और प्रैक्टिकल में 30) होने पर सीधे प्रतिशत का औसत निकाल देते हैं, जो गलत है। सही तरीका हमेशा: (सभी प्राप्तांकों का योग ÷ सभी अधिकतम अंकों का योग) × 100 होता है।',
          },
          {
            en: 'When filling out college admission or scholarship forms, double-check whether your board asks for Best-of-5 subjects or all subjects combined. Using a structured Marks Calculator prevents addition errors.',
            hi: 'कॉलेज प्रवेश या छात्रवृत्ति फॉर्म भरते समय जांच लें कि बोर्ड बेस्ट-ऑफ-5 विषय मांग रहा है या सभी विषय। मार्क्स कैलकुलेटर से जोड़ की गलतियों से बचा जा सकता है।',
          },
        ],
        relatedToolId: 'marks-calculator',
      },
      {
        heading: {
          en: '2. Understanding the 10-Point CGPA Conversion',
          hi: '2. 10-पॉइंट CGPA से प्रतिशत कन्वर्जन को समझें',
        },
        paragraphs: [
          {
            en: 'Under CBSE conventions, indicative percentage is calculated by multiplying CGPA by 9.5. Conversely, dividing your percentage by 9.5 gives an approximate CGPA. Always verify your specific university transcript rules, because some engineering universities use CGPA × 10 or (CGPA − 0.75) × 10.',
            hi: 'CBSE मानक के अनुसार CGPA को 9.5 से गुणा करके अनुमानित प्रतिशत निकाला जाता है। हालांकि, कुछ विश्वविद्यालय CGPA × 10 या (CGPA − 0.75) × 10 नियम अपनाते हैं, इसलिए अपनी मार्कशीट के पीछे छपा नियम अवश्य पढ़ें।',
          },
        ],
      },
      {
        heading: {
          en: '3. Staying Above the 75% College Attendance Rule',
          hi: '3. 75% कॉलेज उपस्थिति नियम को सुरक्षित कैसे रखें',
        },
        paragraphs: [
          {
            en: 'If your attendance drops to 68% mid-semester, simply attending 7 more classes is usually not enough because every new class increases both the numerator (attended) and the denominator (total classes).',
            hi: 'यदि सेमेस्टर के बीच में आपकी उपस्थिति 68% हो जाती है, तो केवल 7 कक्षाएं लेना पर्याप्त नहीं होता क्योंकि हर नई कक्षा कुल संख्या को भी बढ़ाती है।',
          },
          {
            en: 'Our Attendance Calculator solves this equation instantly so you know the exact streak of classes required to cross 75% before exams begin.',
            hi: 'हमारा उपस्थिति कैलकुलेटर तुरंत बताता है कि परीक्षा से पहले 75% पार करने के लिए आपको लगातार कितनी कक्षाएं अटेंड करनी होंगी।',
          },
        ],
        relatedToolId: 'attendance-calculator',
      },
    ],
  },
  {
    slug: 'complete-guide-to-indian-gst-calculation',
    title: {
      en: 'Complete Guide to GST Exclusive vs. GST Inclusive Billing in India',
      hi: 'भारत में GST Exclusive और GST Inclusive बिलिंग की संपूर्ण गाइड',
    },
    excerpt: {
      en: 'Master CGST, SGST, IGST, and reverse GST calculations so freelancers and small businesses prepare error-free invoices.',
      hi: 'फ्रीलांसरों और छोटे व्यवसायों के लिए CGST, SGST, IGST और रिवर्स जीएसटी की सटीक गणना सीखें।',
    },
    seoTitle: {
      en: 'GST Exclusive vs Inclusive Calculation Guide (CGST, SGST, IGST) | RozKeTools',
      hi: 'GST Exclusive और Inclusive गणना गाइड (CGST, SGST, IGST) | RozKeTools',
    },
    seoDescription: {
      en: 'Understand Indian GST formulas with worked examples for 5%, 12%, 18%, and 28% slabs, plus how to split CGST, SGST, and IGST accurately.',
      hi: '5%, 12%, 18% और 28% स्लैब के उदाहरणों के साथ भारतीय GST फ़ॉर्मूला और CGST/SGST/IGST का विभाजन समझें।',
    },
    category: { en: 'Business & Finance', hi: 'व्यापार और वित्त' },
    publishedDate: '2026-10-02',
    readTimeMinutes: 5,
    image: '/src/assets/images/blog_gst_finance_1796546878349.jpg',
    imageAlt: {
      en: 'Overhead flat-lay of clean freelance invoice sheet and accounting tablet on light stone desk',
      hi: 'साफ डेस्क पर फ्रीलांस इनवॉइस शीट और अकाउंटिंग टैबलेट का दृश्य',
    },
    relatedToolIds: ['gst-calculator', 'percentage-calculator', 'pdf-utilities'],
    sections: [
      {
        heading: {
          en: '1. Adding GST to a Base Price (GST Exclusive)',
          hi: '1. मूल कीमत पर GST जोड़ना (GST Exclusive)',
        },
        paragraphs: [
          {
            en: 'When quoting a client ₹10,000 + 18% GST for web development or consulting services, the tax is simply ₹10,000 × 18 ÷ 100 = ₹1,800, bringing the total payable invoice to ₹11,800.',
            hi: 'जब आप किसी क्लाइंट को ₹10,000 + 18% GST का कोटेशन देते हैं, तो टैक्स ₹10,000 × 18 ÷ 100 = ₹1,800 होता है और कुल बिल ₹11,800 बनता है।',
          },
        ],
        relatedToolId: 'gst-calculator',
      },
      {
        heading: {
          en: '2. Reverse GST: Extracting Tax From an Inclusive Price',
          hi: '2. रिवर्स GST: कुल बिल में से टैक्स कैसे निकालें',
        },
        paragraphs: [
          {
            en: 'A very common billing mistake is subtracting 18% directly from an inclusive ₹1,000 retail receipt. That produces ₹820 — which is wrong because 18% of ₹820 is only ₹147.60, not ₹180!',
            hi: 'एक आम गलती यह है कि ₹1,000 के GST-सहित बिल में से सीधे 18% घटाकर ₹820 निकाल लिया जाता है। यह गलत है क्योंकि ₹820 पर 18% केवल ₹147.60 होता है।',
          },
          {
            en: 'The legally accurate reverse formula is: Base Amount = Inclusive Total × 100 ÷ (100 + GST Rate). For ₹1,000 at 18% GST, Base Amount = ₹847.46 and GST = ₹152.54.',
            hi: 'सही फ़ॉर्मूला है: मूल राशि = कुल बिल × 100 ÷ (100 + GST दर)। ₹1,000 (18% सहित) में मूल राशि ₹847.46 और टैक्स ₹152.54 होता है।',
          },
        ],
      },
      {
        heading: {
          en: '3. Intra-State (CGST + SGST) vs. Inter-State (IGST)',
          hi: '3. राज्य के भीतर (CGST + SGST) बनाम अंतर-राज्य (IGST)',
        },
        paragraphs: [
          {
            en: 'If both your business and your customer are registered in the same state (for example, Maharashtra to Maharashtra), divide the GST rate equally into Central GST (9%) and State GST (9%). For sales across state borders (e.g., Delhi to Karnataka), charge the full 18% under Integrated GST (IGST).',
            hi: 'यदि आपका व्यवसाय और ग्राहक एक ही राज्य में हैं, तो GST को बराबर भागों में CGST (9%) और SGST (9%) में बांटा जाता है। दो अलग-अलग राज्यों के बीच लेनदेन पर पूरा 18% IGST लगता है।',
          },
        ],
      },
    ],
  },
  {
    slug: 'compress-images-for-fast-websites-and-exam-forms',
    title: {
      en: 'How to Compress & Resize Images for Websites and Government Exam Forms',
      hi: 'वेबसाइट और सरकारी परीक्षा फॉर्म के लिए इमेज कंप्रेस और रीसाइज़ कैसे करें',
    },
    excerpt: {
      en: 'Learn why browser-side compression protects your privacy and how to hit 20KB–50KB photo limits without making text or faces blurry.',
      hi: 'जानें कि ब्राउज़र-आधारित इमेज कम्प्रेशन आपकी गोपनीयता कैसे सुरक्षित रखता है और बिना धुंधला किए 20KB–50KB फोटो कैसे बनाएं।',
    },
    seoTitle: {
      en: 'Compress & Resize Photos to 20KB–50KB Privately | RozKeTools Guide',
      hi: 'बिना धुंधला किए 20KB–50KB फोटो कंप्रेस और रीसाइज़ करें | RozKeTools गाइड',
    },
    seoDescription: {
      en: 'Practical guide to resizing passport photos, compressing images for SEO Core Web Vitals, and keeping sensitive IDs private using browser-based tools.',
      hi: 'पासपोर्ट फोटो रीसाइज़ करने, वेबसाइट स्पीड सुधारने और निजी दस्तावेज़ सुरक्षित रखने की व्यावहारिक गाइड।',
    },
    category: { en: 'Web & Creator Tips', hi: 'वेब और क्रिएटर टिप्स' },
    publishedDate: '2026-10-19',
    readTimeMinutes: 4,
    image: '/src/assets/images/blog_image_webperf_1796546877311.jpg',
    imageAlt: {
      en: 'Minimalist creative workspace with laptop showing photo histogram and camera lens',
      hi: 'फोटो एडिटिंग लैपटॉप और कैमरा लेंस के साथ क्रिएटिव डेस्क',
    },
    relatedToolIds: ['image-compressor', 'image-resizer', 'pdf-utilities'],
    sections: [
      {
        heading: {
          en: '1. Resize Pixels First, Then Compress Quality',
          hi: '1. पहले पिक्सल रीसाइज़ करें, फिर क्वालिटी कंप्रेस करें',
        },
        paragraphs: [
          {
            en: 'Modern smartphone cameras shoot at 4000×3000 pixels (4–8 MB). Trying to compress a 4000px image down to 50 KB using quality alone creates heavy blocky artifacts. Instead, resize the dimensions first (for example, 413×531px for passport photos or 1200px wide for blog images), then compress at 75–82% quality.',
            hi: 'आधुनिक फोन कैमरे 4000×3000 पिक्सल की 5MB फोटो खींचते हैं। इसे सीधे 50KB में कंप्रेस करने से फोटो खराब दिखती है। पहले इसे सही पिक्सल (जैसे पासपोर्ट के लिए 413×531px या ब्लॉग के लिए 1200px) में रीसाइज़ करें, फिर 75–82% क्वालिटी पर कंप्रेस करें।',
          },
        ],
        relatedToolId: 'image-resizer',
      },
      {
        heading: {
          en: '2. Choosing JPEG vs. WebP vs. PNG',
          hi: '2. JPEG, WebP और PNG में से किसे चुनें',
        },
        paragraphs: [
          {
            en: 'For blogs and websites, WebP typically cuts file sizes by 25–35% compared to JPEG at the same visual sharpness — directly improving Largest Contentful Paint (LCP) and Google Search rankings. For Indian exam portals (SSC, UPSC, NEET, IBPS), always export as JPEG because older government portals strictly validate .jpg extensions.',
            hi: 'वेबसाइट और ब्लॉग के लिए WebP फॉर्मेट JPEG की तुलना में 25–35% छोटा साइज देता है जिससे पेज स्पीड बेहतर होती है। लेकिन सरकारी परीक्षा पोर्टल (SSC, UPSC, NEET) के लिए हमेशा JPEG फॉर्मेट चुनें।',
          },
        ],
        relatedToolId: 'image-compressor',
      },
      {
        heading: {
          en: '3. Why Local Browser Processing Matters for IDs & Signatures',
          hi: '3. पहचान पत्र और हस्ताक्षर के लिए लोकल ब्राउज़र प्रोसेसिंग क्यों ज़रूरी है',
        },
        paragraphs: [
          {
            en: 'Passport photos, signatures, and academic PDFs contain sensitive personal information. RozKeTools runs image compression, resizing, and PDF merging directly inside your device browser memory — zero files are transmitted to external servers.',
            hi: 'पासपोर्ट फोटो, सिग्नेचर और शैक्षणिक पीडीएफ में संवेदनशील जानकारी होती है। RozKeTools सभी इमेज और पीडीएफ प्रोसेसिंग सीधे आपके ब्राउज़र में करता है — आपकी कोई भी फाइल सर्वर पर नहीं जाती।',
          },
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug);
}
