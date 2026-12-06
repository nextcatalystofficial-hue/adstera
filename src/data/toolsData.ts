import { BilingualText, ToolCategory, ToolDefinition, ToolId } from '../types';

export const CATEGORY_META: Record<
  ToolCategory,
  {
    slug: string;
    label: BilingualText;
    description: BilingualText;
  }
> = {
  calculators: {
    slug: 'calculators',
    label: { en: 'Calculators', hi: 'कैलकुलेटर' },
    description: {
      en: 'Fast online calculators for percentages, GST tax, age, academic marks, and attendance.',
      hi: 'प्रतिशत, जीएसटी टैक्स, आयु, अंक और उपस्थिति के लिए तेज़ ऑनलाइन कैलकुलेटर।',
    },
  },
  student: {
    slug: 'student',
    label: { en: 'Student Tools', hi: 'छात्र उपकरण' },
    description: {
      en: 'Essential tools built for Indian and international students — marks, CGPA, attendance, and word counts.',
      hi: 'स्कूल और कॉलेज के छात्रों के लिए ज़रूरी उपकरण — अंक, सीजीपीए, उपस्थिति और शब्द गणना।',
    },
  },
  image: {
    slug: 'image',
    label: { en: 'Image Tools', hi: 'इमेज टूल्स' },
    description: {
      en: 'Compress and resize photos directly inside your browser with full file privacy.',
      hi: 'पूर्ण गोपनीयता के साथ सीधे अपने ब्राउज़र में फोटो कंप्रेस और रीसाइज़ करें।',
    },
  },
  text: {
    slug: 'text',
    label: { en: 'Text Tools', hi: 'टेक्स्ट टूल्स' },
    description: {
      en: 'Count words, check SEO character limits, and convert text case effortlessly.',
      hi: 'शब्द गिनें, SEO कैरेक्टर सीमा जांचें और टेक्स्ट का केस तुरंत बदलें।',
    },
  },
  pdf: {
    slug: 'pdf',
    label: { en: 'PDF Tools', hi: 'पीडीएफ टूल्स' },
    description: {
      en: 'Reliable browser-based PDF merging, page extraction, image-to-PDF conversion, and metadata inspection.',
      hi: 'सीधे ब्राउज़र में सुरक्षित पीडीएफ मर्ज, पेज एक्सट्रैक्ट और इमेज से पीडीएफ बनाएं।',
    },
  },
  converters: {
    slug: 'converters',
    label: { en: 'Converters', hi: 'कन्वर्टर' },
    description: {
      en: 'Accurate everyday unit conversions across length, weight, temperature, area, volume, and storage.',
      hi: 'लंबाई, वजन, तापमान, क्षेत्रफल, आयतन और डेटा स्टोरेज के लिए सटीक यूनिट कन्वर्टर।',
    },
  },
};

export const TOOLS: ToolDefinition[] = [
  {
    id: 'percentage-calculator',
    slug: 'percentage-calculator',
    category: 'calculators',
    secondaryCategories: ['student'],
    iconName: 'Percent',
    name: { en: 'Percentage Calculator', hi: 'प्रतिशत कैलकुलेटर' },
    shortDesc: {
      en: 'Calculate percentages, percentage increase or decrease, and find what percent one number is of another.',
      hi: 'प्रतिशत, प्रतिशत वृद्धि या कमी और किसी संख्या का प्रतिशत तुरंत निकालें।',
    },
    longIntro: {
      en: 'Solve everyday percentage problems in seconds — from shopping discounts and salary hikes to exam scores and business margins.',
      hi: 'शॉपिंग डिस्काउंट, वेतन वृद्धि, परीक्षा के अंकों और व्यापार मार्जिन से जुड़ी प्रतिशत गणना कुछ ही सेकंड में करें।',
    },
    seoTitle: {
      en: 'Percentage Calculator Online — Free & Fast | RozKeTools',
      hi: 'ऑनलाइन प्रतिशत कैलकुलेटर — मुफ़्त और तेज़ | RozKeTools',
    },
    seoDescription: {
      en: 'Free online percentage calculator to find X% of Y, percentage change, increase, decrease, and ratios instantly on mobile or desktop.',
      hi: 'किसी संख्या का प्रतिशत, प्रतिशत वृद्धि और कमी निकालने के लिए मुफ़्त ऑनलाइन प्रतिशत कैलकुलेटर।',
    },
    keywords: ['percentage calculator online', 'percent change', 'discount calculator', 'pratishat calculator'],
    popular: true,
    trending: true,
    instructions: [
      {
        en: 'Select the calculation mode you need (e.g., X% of Y, X is what % of Y, or Percentage Change).',
        hi: 'अपनी आवश्यकता के अनुसार गणना मोड चुनें (जैसे Y का X%, या प्रतिशत बदलाव)।',
      },
      {
        en: 'Enter your numbers in the input fields. Decimals and large figures are supported.',
        hi: 'इनपुट बॉक्स में अपनी संख्याएं दर्ज करें। दशमलव संख्याएं भी समर्थित हैं।',
      },
      {
        en: 'Click Calculate to view the exact answer and formula breakdown, or copy the result with one click.',
        hi: 'सटीक उत्तर और फ़ॉर्मूला देखने के लिए कैलकुलेट पर क्लिक करें और एक क्लिक में कॉपी करें।',
      },
    ],
    faqs: [
      {
        question: { en: 'How do I calculate X% of a number Y?', hi: 'किसी संख्या Y का X% कैसे निकालें?' },
        answer: {
          en: 'Multiply Y by X and divide the result by 100. For example, 18% of 2,500 is (2500 × 18) ÷ 100 = 450.',
          hi: 'Y को X से गुणा करें और 100 से भाग दें। उदाहरण के लिए, 2500 का 18% = (2500 × 18) ÷ 100 = 450 होता है।',
        },
      },
      {
        question: { en: 'How is percentage increase or decrease calculated?', hi: 'प्रतिशत वृद्धि या कमी की गणना कैसे की जाती है?' },
        answer: {
          en: 'Subtract the original value from the new value, divide by the original value, and multiply by 100.',
          hi: 'नई संख्या में से पुरानी संख्या घटाएं, पुरानी संख्या से भाग दें और 100 से गुणा करें।',
        },
      },
    ],
    relatedIds: ['marks-calculator', 'gst-calculator', 'attendance-calculator', 'unit-converter'],
  },
  {
    id: 'age-calculator',
    slug: 'age-calculator',
    category: 'calculators',
    secondaryCategories: ['student'],
    iconName: 'CalendarDays',
    name: { en: 'Age Calculator', hi: 'आयु कैलकुलेटर' },
    shortDesc: {
      en: 'Find your exact age in years, months, days, total weeks, and countdown to your next birthday.',
      hi: 'वर्षों, महीनों, दिनों में अपनी सटीक आयु और अगले जन्मदिन की उल्टी गिनती जानें।',
    },
    longIntro: {
      en: 'Check your exact chronological age for competitive exam forms (UPSC, SSC, Banking), school admissions, passport applications, or official documents.',
      hi: 'प्रतियोगी परीक्षा फॉर्म (UPSC, SSC, बैंकिंग), स्कूल प्रवेश या आधिकारिक दस्तावेज़ों के लिए अपनी सटीक आयु जांचें।',
    },
    seoTitle: {
      en: 'Age Calculator Online — Exact Years, Months & Days | RozKeTools',
      hi: 'ऑनलाइन आयु कैलकुलेटर — सटीक वर्ष, माह और दिन | RozKeTools',
    },
    seoDescription: {
      en: 'Calculate exact age from date of birth in years, months, days, weeks, and hours. Ideal for exam eligibility checks and next birthday countdown.',
      hi: 'जन्म तिथि से अपनी सटीक उम्र वर्ष, महीने और दिनों में निकालें। सरकारी परीक्षा फॉर्म और जन्मदिन गिनती के लिए उपयोगी।',
    },
    keywords: ['age calculator', 'date of birth calculator', 'exact age in years months days', 'umar calculator'],
    popular: true,
    trending: true,
    instructions: [
      {
        en: 'Enter your Date of Birth using the date picker.',
        hi: 'डेट पिकर का उपयोग करके अपनी जन्म तिथि (Date of Birth) चुनें।',
      },
      {
        en: 'Optionally change the "Age at the Date of" field to check eligibility on a specific cut-off date.',
        hi: 'किसी विशेष कट-ऑफ तिथि पर आयु जांचने के लिए दूसरी तारीख बदलें (डिफ़ॉल्ट आज की तारीख है)।',
      },
      {
        en: 'Click Calculate Age to see years, months, days, total hours lived, and days remaining until your next birthday.',
        hi: 'सटीक आयु, कुल दिन और अगले जन्मदिन तक शेष दिन देखने के लिए कैलकुलेट पर क्लिक करें।',
      },
    ],
    faqs: [
      {
        question: { en: 'Does the age calculator account for leap years?', hi: 'क्या यह कैलकुलेटर लीप वर्ष (Leap Year) को गिनता है?' },
        answer: {
          en: 'Yes. Calendar month lengths (28, 29, 30, and 31 days) and leap years are calculated accurately.',
          hi: 'हां, यह सभी महीनों के वास्तविक दिन (28, 29, 30, 31) और लीप वर्ष की सटीक गणना करता है।',
        },
      },
      {
        question: { en: 'Can I calculate age for a future exam cut-off date?', hi: 'क्या मैं भविष्य की किसी परीक्षा तिथि के लिए आयु निकाल सकता हूं?' },
        answer: {
          en: 'Yes, simply select the required exam notification cut-off date in the "Age As Of" field.',
          hi: 'हां, बस "इस तिथि तक आयु" फ़ील्ड में परीक्षा अधिसूचना की कट-ऑफ तिथि चुनें।',
        },
      },
    ],
    relatedIds: ['percentage-calculator', 'marks-calculator', 'attendance-calculator', 'unit-converter'],
  },
  {
    id: 'gst-calculator',
    slug: 'gst-calculator',
    category: 'calculators',
    iconName: 'Receipt',
    name: { en: 'GST Calculator', hi: 'जीएसटी कैलकुलेटर' },
    shortDesc: {
      en: 'Compute GST Exclusive and GST Inclusive prices with automatic CGST, SGST, and IGST splits.',
      hi: 'CGST, SGST और IGST के साथ GST Exclusive और Inclusive राशि की सटीक गणना करें।',
    },
    longIntro: {
      en: 'Built for Indian freelancers, shop owners, accountants, and small businesses. Supports all standard Indian GST slabs (3%, 5%, 12%, 18%, 28%) plus custom rates.',
      hi: 'भारतीय फ्रीलांसरों, व्यापारियों और छोटे व्यवसायों के लिए बनाया गया। सभी मानक GST स्लैब (3%, 5%, 12%, 18%, 28%) और कस्टम दरों का समर्थन करता है।',
    },
    seoTitle: {
      en: 'GST Calculator India Online — CGST, SGST & IGST | RozKeTools',
      hi: 'ऑनलाइन जीएसटी कैलकुलेटर भारत — CGST, SGST और IGST | RozKeTools',
    },
    seoDescription: {
      en: 'Free Indian GST calculator to add or remove GST (5%, 12%, 18%, 28%). Instant CGST, SGST, IGST, and invoice net total breakdown.',
      hi: '5%, 12%, 18% और 28% जीएसटी जोड़ने या हटाने के लिए मुफ़्त ऑनलाइन GST कैलकुलेटर। तुरंत CGST और SGST विवरण पाएं।',
    },
    keywords: ['gst calculator', 'indian gst calculator', 'reverse gst', 'cgst sgst igst'],
    popular: true,
    trending: true,
    instructions: [
      {
        en: 'Choose "Add GST (Exclusive)" if you have a base price, or "Remove GST (Inclusive)" to extract tax from a final bill.',
        hi: 'मूल कीमत पर टैक्स जोड़ने के लिए "GST जोड़ें" या कुल बिल से टैक्स निकालने के लिए "GST हटाएं" चुनें।',
      },
      {
        en: 'Enter the amount and click a GST rate slab (3%, 5%, 12%, 18%, 28%) or type a custom percentage.',
        hi: 'राशि दर्ज करें और GST स्लैब (3%, 5%, 12%, 18%, 28%) या कस्टम प्रतिशत चुनें।',
      },
      {
        en: 'Select Intra-State (CGST + SGST) or Inter-State (IGST) to copy an invoice-ready summary.',
        hi: 'इनवॉइस के लिए राज्य के अंदर (CGST + SGST) या अंतर-राज्य (IGST) चुनें और परिणाम कॉपी करें।',
      },
    ],
    faqs: [
      {
        question: { en: 'What is the formula for GST Inclusive (reverse GST)?', hi: 'GST Inclusive से मूल राशि निकालने का फ़ॉर्मूला क्या है?' },
        answer: {
          en: 'Base Price = Total Price × 100 ÷ (100 + GST%). The GST component is Total Price minus Base Price.',
          hi: 'मूल कीमत = कुल कीमत × 100 ÷ (100 + GST%)। कुल कीमत में से मूल कीमत घटाने पर GST राशि मिलती है।',
        },
      },
      {
        question: { en: 'When do I use CGST + SGST vs IGST?', hi: 'CGST + SGST और IGST का उपयोग कब होता है?' },
        answer: {
          en: 'Use CGST + SGST (split 50/50) when seller and buyer are in the same Indian state. Use IGST for inter-state supplies.',
          hi: 'जब विक्रेता और खरीदार एक ही राज्य में हों तो CGST + SGST (आधा-आधा) लगता है। अलग-अलग राज्यों के लिए IGST लगता है।',
        },
      },
    ],
    relatedIds: ['percentage-calculator', 'unit-converter', 'word-counter', 'age-calculator'],
  },
  {
    id: 'marks-calculator',
    slug: 'marks-calculator',
    category: 'student',
    secondaryCategories: ['calculators'],
    iconName: 'GraduationCap',
    name: { en: 'Marks Calculator', hi: 'अंक और प्रतिशत कैलकुलेटर' },
    shortDesc: {
      en: 'Add subject marks to calculate total score, overall percentage, CBSE CGPA, and division.',
      hi: 'विषयवार अंक जोड़कर कुल अंक, प्रतिशत, CGPA और डिवीजन तुरंत निकालें।',
    },
    longIntro: {
      en: 'Enter marks across any number of subjects to compute your exact percentage, estimated 10-point CGPA, grade, and pass status for CBSE, ICSE, State Boards, and university exams.',
      hi: 'CBSE, ICSE, राज्य बोर्ड और कॉलेज परीक्षाओं के लिए सभी विषयों के अंकों से सटीक प्रतिशत, CGPA और ग्रेड निकालें।',
    },
    seoTitle: {
      en: 'Marks & Percentage Calculator for Students — CGPA & Grade | RozKeTools',
      hi: 'छात्रों के लिए अंक और प्रतिशत कैलकुलेटर — CGPA और ग्रेड | RozKeTools',
    },
    seoDescription: {
      en: 'Free marks percentage calculator for CBSE, ICSE, and college students. Add multiple subjects to compute total marks, percentage, CGPA, and division.',
      hi: 'बोर्ड और कॉलेज परीक्षा के अंकों का प्रतिशत, सीजीपीए और ग्रेड निकालने का मुफ़्त ऑनलाइन कैलकुलेटर।',
    },
    keywords: ['marks calculator', 'exam percentage calculator', 'cgpa calculator', 'free student tools'],
    popular: true,
    instructions: [
      {
        en: 'Enter obtained marks and maximum marks for each subject row. Click "+ Add Subject" for more subjects.',
        hi: 'प्रत्येक विषय के प्राप्तांक और अधिकतम अंक दर्ज करें। अधिक विषयों के लिए "+ विषय जोड़ें" पर क्लिक करें।',
      },
      {
        en: 'Review your live total marks, overall percentage, 10-point CGPA estimate, and academic division.',
        hi: 'अपने कुल अंक, प्रतिशत, अनुमानित 10-पॉइंट CGPA और डिवीजन का पूरा विवरण देखें।',
      },
      {
        en: 'Copy the formatted marksheet summary for quick sharing or record keeping.',
        hi: 'त्वरित साझा करने के लिए परिणाम सारांश को एक क्लिक में कॉपी करें।',
      },
    ],
    faqs: [
      {
        question: { en: 'How is percentage converted to CBSE CGPA?', hi: 'प्रतिशत को CBSE CGPA में कैसे बदला जाता है?' },
        answer: {
          en: 'CBSE uses the standard conversion factor of 9.5: Approximate CGPA = Percentage ÷ 9.5 (capped at 10.0). Note that universities may use their own institutional scale.',
          hi: 'CBSE मानक के अनुसार लगभग CGPA = प्रतिशत ÷ 9.5 (अधिकतम 10.0) होता है। अलग-अलग विश्वविद्यालयों के नियम भिन्न हो सकते हैं।',
        },
      },
      {
        question: { en: 'Can subjects have different maximum marks (like 80 and 100)?', hi: 'क्या अलग-अलग अधिकतम अंक (जैसे 80 और 100) जोड़े जा सकते हैं?' },
        answer: {
          en: 'Yes. Every row has its own Maximum Marks input, and the calculator sums all maximum marks accurately.',
          hi: 'हां, प्रत्येक विषय के लिए अलग अधिकतम अंक दर्ज किए जा सकते हैं और कैलकुलेटर सही कुल योग निकालता है।',
        },
      },
    ],
    relatedIds: ['percentage-calculator', 'attendance-calculator', 'age-calculator', 'word-counter'],
  },
  {
    id: 'attendance-calculator',
    slug: 'attendance-calculator',
    category: 'student',
    secondaryCategories: ['calculators'],
    iconName: 'ClipboardCheck',
    name: { en: 'Attendance Calculator', hi: 'उपस्थिति (अटेंडेंस) कैलकुलेटर' },
    shortDesc: {
      en: 'Check your current attendance percentage and see how many classes you must attend or can miss.',
      hi: 'अपनी वर्तमान उपस्थिति प्रतिशत जांचें और जानें कि 75% बनाए रखने के लिए कितनी कक्षाएं लेनी होंगी।',
    },
    longIntro: {
      en: 'Never get caught short of the mandatory 75% college or university attendance rule. Calculate exact classes required to recover or safe leave buffer.',
      hi: 'कॉलेज या स्कूल की अनिवार्य 75% उपस्थिति नियम से सुरक्षित रहें। जानें कि लक्ष्य तक पहुंचने के लिए कितनी कक्षाएं आवश्यक हैं।',
    },
    seoTitle: {
      en: 'Attendance Calculator Online — 75% College Attendance Tracker | RozKeTools',
      hi: 'ऑनलाइन उपस्थिति कैलकुलेटर — 75% कॉलेज अटेंडेंस चेक करें | RozKeTools',
    },
    seoDescription: {
      en: 'Free college attendance calculator. Find out how many consecutive classes to attend to reach 75% or how many classes you can safely skip.',
      hi: 'अपनी कॉलेज उपस्थिति प्रतिशत निकालें और जानें कि 75% पूरा करने के लिए कितनी कक्षाएं और अटेंड करनी होंगी।',
    },
    keywords: ['attendance calculator', '75 percent attendance calculator', 'college bunk calculator', 'student tools'],
    popular: true,
    trending: true,
    instructions: [
      {
        en: 'Enter the number of classes you have attended so far and total classes conducted.',
        hi: 'अब तक अटेंड की गई कक्षाओं और कुल हुई कक्षाओं की संख्या दर्ज करें।',
      },
      {
        en: 'Choose your institution target percentage (default 75%, or customize to 65%, 80%, 85%).',
        hi: 'अपने संस्थान का लक्ष्य प्रतिशत चुनें (डिफ़ॉल्ट 75%, या 65%, 80%, 85% चुनें)।',
      },
      {
        en: 'View immediately how many upcoming classes you need to attend or can safely miss.',
        hi: 'तुरंत देखें कि लक्ष्य प्राप्त करने के लिए कितनी कक्षाएं आवश्यक हैं या कितनी छुट्टियां सुरक्षित हैं।',
      },
    ],
    faqs: [
      {
        question: { en: 'How is the number of classes needed to reach 75% calculated?', hi: '75% तक पहुंचने के लिए आवश्यक कक्षाओं की गणना कैसे होती है?' },
        answer: {
          en: 'We solve (Attended + X) ÷ (Total + X) ≥ Target% for the smallest whole number X, where X is consecutive classes attended.',
          hi: 'हम (उपस्थित + X) ÷ (कुल + X) ≥ लक्ष्य% समीकरण से सबसे छोटी पूर्ण संख्या X निकालते हैं।',
        },
      },
      {
        question: { en: 'What if my target attendance is 80% instead of 75%?', hi: 'यदि मेरे कॉलेज में 80% उपस्थिति अनिवार्य है तो क्या करें?' },
        answer: {
          en: 'Use the Target Percentage buttons or type any target between 1% and 99% to recalculate instantly.',
          hi: 'आप लक्ष्य प्रतिशत बटन पर क्लिक करके या कोई भी संख्या (1% से 99%) टाइप करके तुरंत गणना कर सकते हैं।',
        },
      },
    ],
    relatedIds: ['marks-calculator', 'percentage-calculator', 'age-calculator', 'word-counter'],
  },
  {
    id: 'word-counter',
    slug: 'word-counter',
    category: 'text',
    secondaryCategories: ['student'],
    iconName: 'FileText',
    name: { en: 'Word Counter', hi: 'शब्द गणक (वर्ड काउंटर)' },
    shortDesc: {
      en: 'Count words, characters, sentences, paragraphs, reading time, and top keyword density in real time.',
      hi: 'शब्द, अक्षर, वाक्य, पैराग्राफ, पढ़ने का समय और कीवर्ड डेंसिटी तुरंत गिनें।',
    },
    longIntro: {
      en: 'Designed for bloggers, SEO writers, students writing essays, and journalists. Works accurately with English, Hindi (Devanagari), and multilingual text.',
      hi: 'ब्लॉगर्स, SEO लेखकों और निबंध लिखने वाले छात्रों के लिए। अंग्रेजी और हिंदी (देवनागरी) दोनों टेक्स्ट के साथ सटीक काम करता है।',
    },
    seoTitle: {
      en: 'Word Counter Online — Free Words, Characters & Keyword Density | RozKeTools',
      hi: 'ऑनलाइन वर्ड काउंटर — शब्द, अक्षर और कीवर्ड डेंसिटी गिनें | RozKeTools',
    },
    seoDescription: {
      en: 'Free online word counter for essays, blog posts, and Hindi/English content. Check word count, sentences, reading time, and top keywords live.',
      hi: 'निबंध, ब्लॉग और हिंदी/अंग्रेजी लेखों के शब्द, वाक्य और पढ़ने का समय गिनने के लिए मुफ़्त ऑनलाइन वर्ड काउंटर।',
    },
    keywords: ['word counter online', 'essay word count', 'keyword density checker', 'hindi word counter'],
    popular: true,
    trending: true,
    instructions: [
      {
        en: 'Type or paste your article, essay, or script into the text area.',
        hi: 'टेक्स्ट बॉक्स में अपना लेख, निबंध या सामग्री टाइप या पेस्ट करें।',
      },
      {
        en: 'Stats update instantaneously — including words, characters, sentences, paragraphs, reading time, and top keywords.',
        hi: 'शब्द, अक्षर, वाक्य, पैराग्राफ, पढ़ने का समय और प्रमुख कीवर्ड तुरंत अपडेट हो जाते हैं।',
      },
      {
        en: 'Use the Copy Stats or Clear buttons to manage your writing workflow quickly.',
        hi: 'अपने लेखन कार्य को तेज़ करने के लिए कॉपी या रीसेट बटन का उपयोग करें।',
      },
    ],
    faqs: [
      {
        question: { en: 'Does the word counter support Hindi text?', hi: 'क्या यह वर्ड काउंटर हिंदी टेक्स्ट को सपोर्ट करता है?' },
        answer: {
          en: 'Yes. It splits words cleanly using Unicode whitespace boundaries, working smoothly for Hindi, English, and Hinglish.',
          hi: 'हां, यह यूनिकोड स्पेस के आधार पर हिंदी, अंग्रेजी और हिंग्लिश शब्दों को बिल्कुल सही गिनता है।',
        },
      },
      {
        question: { en: 'How is reading time estimated?', hi: 'पढ़ने के समय (Reading Time) का अनुमान कैसे लगाया जाता है?' },
        answer: {
          en: 'Reading time uses an average silent reading speed of 225 words per minute, and speaking time uses 135 words per minute.',
          hi: 'पढ़ने का समय औसतन 225 शब्द प्रति मिनट और बोलने का समय 135 शब्द प्रति मिनट के आधार पर निकाला जाता है।',
        },
      },
    ],
    relatedIds: ['character-counter', 'text-case-converter', 'marks-calculator', 'pdf-utilities'],
  },
  {
    id: 'character-counter',
    slug: 'character-counter',
    category: 'text',
    iconName: 'Type',
    name: { en: 'Character Counter', hi: 'कैरेक्टर काउंटर' },
    shortDesc: {
      en: 'Check exact character counts with and without spaces alongside live SEO and social media limit meters.',
      hi: 'स्पेस के साथ और बिना अक्षरों की संख्या तथा SEO व सोशल मीडिया कैरेक्टर सीमा जांचें।',
    },
    longIntro: {
      en: 'Perfect for crafting Google SEO meta titles (60 chars), meta descriptions (160 chars), X/Twitter posts, Instagram bios, SMS messages, and YouTube titles.',
      hi: 'गूगल SEO मेटा टाइटल (60 अक्षर), मेटा डिस्क्रिप्शन (160 अक्षर), ट्विटर पोस्ट, इंस्टाग्राम बायो और यूट्यूब टाइटल के लिए आदर्श।',
    },
    seoTitle: {
      en: 'Character Counter Online — SEO & Social Media Limit Checker | RozKeTools',
      hi: 'ऑनलाइन कैरेक्टर काउंटर — SEO और सोशल मीडिया अक्षर सीमा जांचें | RozKeTools',
    },
    seoDescription: {
      en: 'Count characters with and without spaces, bytes, and lines. Live progress bars for Google SEO meta tags, X/Twitter, Instagram, and SMS limits.',
      hi: 'अक्षरों, स्पेस और बाइट्स की गिनती करें। गूगल SEO मेटा टैग, ट्विटर और इंस्टाग्राम सीमा मीटर के साथ।',
    },
    keywords: ['character counter online', 'letter counter', 'meta description length checker', 'twitter character limit'],
    popular: true,
    instructions: [
      {
        en: 'Paste your headline, meta description, caption, or tweet into the input box.',
        hi: 'इनपुट बॉक्स में अपना टाइटल, मेटा डिस्क्रिप्शन या कैप्शन पेस्ट करें।',
      },
      {
        en: 'Monitor characters with spaces, without spaces, UTF-8 byte size, and live platform length indicators.',
        hi: 'स्पेस सहित/रहित अक्षर, UTF-8 बाइट साइज और लाइव प्लेटफॉर्म लिमिट बार देखें।',
      },
      {
        en: 'Trim or expand your copy until every target platform indicator shows Within Limit.',
        hi: 'जब तक लक्षित प्लेटफॉर्म सीमा के भीतर न आ जाए, अपने टेक्स्ट को संपादित करें और कॉपी करें।',
      },
    ],
    faqs: [
      {
        question: { en: 'What is the recommended SEO meta title and description length?', hi: 'SEO मेटा टाइटल और डिस्क्रिप्शन की सही लंबाई क्या है?' },
        answer: {
          en: 'Aim for 50–60 characters for page titles and 140–160 characters for meta descriptions so Google search snippets display cleanly without truncation.',
          hi: 'गूगल सर्च में पूरा दिखने के लिए मेटा टाइटल 50–60 अक्षरों और मेटा डिस्क्रिप्शन 140–160 अक्षरों के बीच रखें।',
        },
      },
      {
        question: { en: 'Why is UTF-8 byte count different from character count?', hi: 'UTF-8 बाइट संख्या और कैरेक्टर संख्या में अंतर क्यों होता है?' },
        answer: {
          en: 'Basic English ASCII letters use 1 byte each, whereas emojis and Hindi Devanagari characters use 3 to 4 bytes in UTF-8 encoding.',
          hi: 'अंग्रेजी अक्षर 1 बाइट लेते हैं, जबकि हिंदी देवनागरी अक्षर और इमोजी UTF-8 में 3 से 4 बाइट लेते हैं।',
        },
      },
    ],
    relatedIds: ['word-counter', 'text-case-converter', 'image-compressor', 'percentage-calculator'],
  },
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    category: 'image',
    iconName: 'Minimize2',
    name: { en: 'Image Compressor', hi: 'इमेज कंप्रेसर' },
    shortDesc: {
      en: 'Reduce JPG, PNG, and WebP file sizes in your browser with adjustable quality and instant preview.',
      hi: 'क्वालिटी कंट्रोल और तुरंत प्रीव्यू के साथ अपने ब्राउज़र में JPG, PNG और WebP इमेज का साइज कम करें।',
    },
    longIntro: {
      en: 'Shrink photos from megabytes down to kilobytes for faster website Core Web Vitals, WhatsApp sharing, or Indian government exam portals (20KB–100KB). 100% browser-side — your photos are never uploaded.',
      hi: 'वेबसाइट की स्पीड बढ़ाने या सरकारी परीक्षा फॉर्म (20KB–100KB) के लिए फोटो का साइज कम करें। पूरी प्रक्रिया आपके ब्राउज़र में होती है — कोई फाइल अपलोड नहीं होती।',
    },
    seoTitle: {
      en: 'Image Compressor Online Free — Reduce JPG, PNG & WebP Size | RozKeTools',
      hi: 'ऑनलाइन इमेज कंप्रेसर — फोटो का साइज कम करें (KB में) | RozKeTools',
    },
    seoDescription: {
      en: 'Compress JPG, PNG, and WebP images directly in your browser without uploading files. Control quality, compare file sizes, and download instantly.',
      hi: 'बिना सर्वर पर अपलोड किए सीधे ब्राउज़र में JPG, PNG और WebP फोटो कंप्रेस करें। तुरंत साइज तुलना करें और डाउनलोड करें।',
    },
    keywords: ['image compressor online', 'reduce photo size in kb', 'compress jpg browser', 'webp converter'],
    popular: true,
    trending: true,
    isBrowserPrivate: true,
    instructions: [
      {
        en: 'Click or drag and drop a JPG, PNG, or WebP image into the upload zone.',
        hi: 'अपलोड क्षेत्र में JPG, PNG या WebP इमेज चुनें या ड्रैग-एंड-ड्रॉप करें।',
      },
      {
        en: 'Adjust the Quality slider (10%–95%) and output format (JPEG or WebP gives maximum compression).',
        hi: 'क्वालिटी स्लाइडर (10%–95%) और आउटपुट फॉर्मेट (अधिकतम बचत के लिए JPEG या WebP) चुनें।',
      },
      {
        en: 'Inspect the before/after file size and percentage saved, then click Download Compressed Image.',
        hi: 'पहले और बाद के फाइल साइज की तुलना करें और कंप्रेस्ड इमेज डाउनलोड करें।',
      },
    ],
    faqs: [
      {
        question: { en: 'Are my photos uploaded to any server?', hi: 'क्या मेरी फोटो किसी सर्वर पर अपलोड होती है?' },
        answer: {
          en: 'No. Compression runs 100% locally inside your web browser using the HTML5 Canvas API. Your files never leave your device.',
          hi: 'नहीं। कम्प्रेशन पूरी तरह आपके ब्राउज़र के अंदर HTML5 Canvas द्वारा होता है। आपकी कोई भी फाइल सर्वर पर नहीं जाती।',
        },
      },
      {
        question: { en: 'Which output format produces the smallest image size?', hi: 'कौन सा फॉर्मेट सबसे कम फाइल साइज देता है?' },
        answer: {
          en: 'WebP usually offers the smallest size for websites, while JPEG at 60–75% quality is best for exam forms and universal compatibility.',
          hi: 'वेबसाइट के लिए WebP सबसे छोटा साइज देता है, जबकि परीक्षा फॉर्म और सामान्य उपयोग के लिए 60–75% क्वालिटी पर JPEG सर्वोत्तम है।',
        },
      },
    ],
    relatedIds: ['image-resizer', 'pdf-utilities', 'unit-converter', 'word-counter'],
  },
  {
    id: 'image-resizer',
    slug: 'image-resizer',
    category: 'image',
    iconName: 'Scaling',
    name: { en: 'Image Resizer', hi: 'इमेज रीसाइज़र' },
    shortDesc: {
      en: 'Resize images to exact pixel dimensions with aspect ratio lock and one-click social & passport presets.',
      hi: 'सटीक पिक्सल साइज़, आस्पेक्ट रेशियो लॉक और पासपोर्ट व सोशल मीडिया प्रीसेट के साथ इमेज रीसाइज़ करें।',
    },
    longIntro: {
      en: 'Change photo width and height accurately right inside your browser. Includes presets for Passport Photos, YouTube Thumbnails, Instagram Posts, and LinkedIn Covers.',
      hi: 'अपने ब्राउज़र में फोटो की चौड़ाई और ऊंचाई सटीक रूप से बदलें। पासपोर्ट फोटो, यूट्यूब थंबनेल और इंस्टाग्राम प्रीसेट के साथ।',
    },
    seoTitle: {
      en: 'Image Resizer Online Free — Resize Photos by Pixels | RozKeTools',
      hi: 'ऑनलाइन इमेज रीसाइज़र — फोटो का पिक्सल साइज बदलें | RozKeTools',
    },
    seoDescription: {
      en: 'Free browser-based image resizer with exact width/height controls, aspect ratio lock, and presets for passport photos, YouTube, and Instagram.',
      hi: 'पासपोर्ट फोटो, यूट्यूब थंबनेल और इंस्टाग्राम के लिए सटीक पिक्सल में फोटो रीसाइज़ करें — पूरी तरह प्राइवेट और मुफ़्त।',
    },
    keywords: ['image resizer online', 'resize photo pixels', 'passport photo resizer', 'youtube thumbnail resizer'],
    popular: true,
    recentlyAdded: true,
    isBrowserPrivate: true,
    instructions: [
      {
        en: 'Select an image from your phone or computer.',
        hi: 'अपने फोन या कंप्यूटर से एक इमेज चुनें।',
      },
      {
        en: 'Enter custom width and height in pixels (keep Aspect Ratio locked to prevent distortion) or pick a preset.',
        hi: 'पिक्सल में नई चौड़ाई और ऊंचाई दर्ज करें या पासपोर्ट/सोशल मीडिया प्रीसेट चुनें।',
      },
      {
        en: 'Click Resize Image to preview the exact dimensions and download your resized file.',
        hi: 'सटीक आकार देखने के लिए रीसाइज़ पर क्लिक करें और नई फाइल डाउनलोड करें।',
      },
    ],
    faqs: [
      {
        question: { en: 'Will resizing reduce my image quality?', hi: 'क्या इमेज रीसाइज़ करने से क्वालिटी कम हो जाती है?' },
        answer: {
          en: 'Downscaling images maintains crisp clarity using high-quality browser smoothing. Upscaling far above original pixels can make photos softer.',
          hi: 'साइज छोटा करने पर इमेज स्पष्ट रहती है, जबकि मूल पिक्सल से बहुत बड़ा करने पर थोड़ी धुंधली हो सकती है।',
        },
      },
      {
        question: { en: 'Is my photo kept private while resizing?', hi: 'क्या रीसाइज़ करते समय मेरी फोटो सुरक्षित और निजी रहती है?' },
        answer: {
          en: 'Yes. Everything happens locally in your device memory with zero server uploads.',
          hi: 'हां, पूरी प्रक्रिया आपके डिवाइस पर स्थानीय रूप से होती है और कोई डेटा सर्वर पर नहीं भेजा जाता।',
        },
      },
    ],
    relatedIds: ['image-compressor', 'pdf-utilities', 'unit-converter', 'character-counter'],
  },
  {
    id: 'text-case-converter',
    slug: 'text-case-converter',
    category: 'text',
    iconName: 'CaseSensitive',
    name: { en: 'Text Case Converter', hi: 'टेक्स्ट केस कन्वर्टर' },
    shortDesc: {
      en: 'Convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, and more.',
      hi: 'टेक्स्ट को UPPERCASE, lowercase, Title Case, Sentence case और डेवलपर केस में तुरंत बदलें।',
    },
    longIntro: {
      en: 'Fix accidental Caps Lock text, format blog headings in Title Case, clean extra spaces, or generate camelCase and kebab-case URL slugs in one click.',
      hi: 'गलती से Caps Lock में टाइप हुए टेक्स्ट को सुधारें, ब्लॉग हेडिंग को Title Case में बदलें या अतिरिक्त स्पेस साफ करें।',
    },
    seoTitle: {
      en: 'Text Case Converter Online — Uppercase, Lowercase & Title Case | RozKeTools',
      hi: 'ऑनलाइन टेक्स्ट केस कन्वर्टर — अपरकेस, लोअरकेस और टाइटल केस | RozKeTools',
    },
    seoDescription: {
      en: 'Free online text case converter. Switch text to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, kebab-case, and clean whitespace.',
      hi: 'किसी भी टेक्स्ट को तुरंत UPPERCASE, lowercase, Title Case, Sentence case और slug में बदलने का मुफ़्त टूल।',
    },
    keywords: ['text case converter', 'uppercase to lowercase', 'title case generator', 'sentence case tool'],
    popular: true,
    recentlyAdded: true,
    instructions: [
      {
        en: 'Paste or type your text into the editor box.',
        hi: 'एडिटर बॉक्स में अपना टेक्स्ट पेस्ट या टाइप करें।',
      },
      {
        en: 'Click any transformation button (Sentence case, Title Case, UPPERCASE, lowercase, camelCase, snake_case, kebab-case, or Clean Spaces).',
        hi: 'अपनी पसंद के केस बटन (Title Case, UPPERCASE, lowercase आदि) पर क्लिक करें।',
      },
      {
        en: 'Copy the transformed output directly or download it as a .txt file.',
        hi: 'बदले हुए टेक्स्ट को कॉपी करें या .txt फाइल के रूप में डाउनलोड करें।',
      },
    ],
    faqs: [
      {
        question: { en: 'What is the difference between Sentence case and Title Case?', hi: 'Sentence case और Title Case में क्या अंतर है?' },
        answer: {
          en: 'Sentence case capitalizes only the first letter of each sentence. Title Case capitalizes the principal words of headings and titles.',
          hi: 'Sentence case केवल हर वाक्य के पहले अक्षर को बड़ा करता है, जबकि Title Case हेडिंग के मुख्य शब्दों के पहले अक्षर बड़े करता है।',
        },
      },
      {
        question: { en: 'Can I clean extra spaces and blank lines?', hi: 'क्या मैं अतिरिक्त स्पेस और खाली लाइनें हटा सकता हूं?' },
        answer: {
          en: 'Yes, use the "Clean Extra Spaces" button to collapse multiple spaces and trim trailing whitespace.',
          hi: 'हां, "अतिरिक्त स्पेस साफ करें" बटन से आप एक क्लिक में फालतू स्पेस और खाली लाइनें हटा सकते हैं।',
        },
      },
    ],
    relatedIds: ['word-counter', 'character-counter', 'unit-converter', 'percentage-calculator'],
  },
  {
    id: 'unit-converter',
    slug: 'unit-converter',
    category: 'converters',
    secondaryCategories: ['student', 'calculators'],
    iconName: 'ArrowLeftRight',
    name: { en: 'Unit Converter', hi: 'यूनिट कन्वर्टर' },
    shortDesc: {
      en: 'Convert length, weight, temperature, area (including sq ft & acre), volume, speed, and digital storage.',
      hi: 'लंबाई, वजन, तापमान, क्षेत्रफल (वर्ग फुट, एकड़), आयतन, गति और डेटा स्टोरेज तुरंत बदलें।',
    },
    longIntro: {
      en: 'Accurate, real-time unit conversions across 7 everyday categories for engineering students, real-estate calculations, cooking, and international work.',
      hi: 'छात्रों, प्रॉपर्टी माप, रसोई और दैनिक कामकाज के लिए 7 श्रेणियों में सटीक और तुरंत यूनिट कन्वर्जन।',
    },
    seoTitle: {
      en: 'Unit Converter Online — Length, Weight, Area, Temperature & Data | RozKeTools',
      hi: 'ऑनलाइन यूनिट कन्वर्टर — लंबाई, वजन, क्षेत्रफल और तापमान बदलें | RozKeTools',
    },
    seoDescription: {
      en: 'Free universal unit converter for length, weight, temperature, area, volume, speed, and MB/GB storage with instant swap and reference table.',
      hi: 'लंबाई, वजन, तापमान, क्षेत्रफल, आयतन और डेटा स्टोरेज बदलने के लिए मुफ़्त और सटीक ऑनलाइन यूनिट कन्वर्टर।',
    },
    keywords: ['unit converter online', 'cm to inches', 'kg to lbs', 'sq ft to sq meter', 'celsius to fahrenheit'],
    popular: true,
    recentlyAdded: true,
    instructions: [
      {
        en: 'Select a measurement category such as Length, Weight, Temperature, Area, Volume, Speed, or Data.',
        hi: 'लंबाई, वजन, तापमान, क्षेत्रफल, आयतन, गति या डेटा में से अपनी श्रेणी चुनें।',
      },
      {
        en: 'Enter a value and pick the "From" and "To" units. Use the Swap button to reverse instantly.',
        hi: 'मान दर्ज करें और "से" व "में" इकाइयां चुनें। उल्टा करने के लिए स्वैप बटन दबाएं।',
      },
      {
        en: 'Check the All-Units Quick Reference table below to compare all equivalents at once.',
        hi: 'सभी इकाइयों के मान एक साथ देखने के लिए नीचे दी गई संदर्भ तालिका देखें।',
      },
    ],
    faqs: [
      {
        question: { en: 'How many square feet are in 1 Acre or 1 Hectare?', hi: '1 एकड़ या 1 हेक्टेयर में कितने वर्ग फुट होते हैं?' },
        answer: {
          en: '1 Acre equals exactly 43,560 square feet, and 1 Hectare equals approximately 107,639.1 square feet (2.471 acres).',
          hi: '1 एकड़ में ठीक 43,560 वर्ग फुट होते हैं और 1 हेक्टेयर में लगभग 107,639.1 वर्ग फुट (2.471 एकड़) होते हैं।',
        },
      },
      {
        question: { en: 'How does the digital storage converter calculate MB and GB?', hi: 'डेटा स्टोरेज कन्वर्टर MB और GB की गणना कैसे करता है?' },
        answer: {
          en: 'It uses binary IEC multiples (1 KB = 1,024 Bytes, 1 MB = 1,024 KB, 1 GB = 1,024 MB) commonly displayed by operating systems.',
          hi: 'यह ऑपरेटिंग सिस्टम मानक (1 KB = 1,024 बाइट्स, 1 MB = 1,024 KB, 1 GB = 1,024 MB) का उपयोग करता है।',
        },
      },
    ],
    relatedIds: ['percentage-calculator', 'gst-calculator', 'image-resizer', 'marks-calculator'],
  },
  {
    id: 'pdf-utilities',
    slug: 'pdf-utilities',
    category: 'pdf',
    secondaryCategories: ['student'],
    iconName: 'FileStack',
    name: { en: 'PDF Utilities', hi: 'पीडीएफ यूटिलिटीज़' },
    shortDesc: {
      en: 'Merge multiple PDFs, extract specific pages, convert JPG/PNG images to PDF, and inspect PDF info locally.',
      hi: 'कई पीडीएफ जोड़ें (मर्ज), चुनिंदा पेज निकालें, फोटो से पीडीएफ बनाएं और पीडीएफ विवरण जांचें।',
    },
    longIntro: {
      en: 'Safe, reliable browser-side PDF operations powered by client-side PDF processing. Merge assignments, extract single pages, or bundle scanned JPG/PNG images into a single PDF without uploading files to any server.',
      hi: 'बिना किसी सर्वर पर अपलोड किए सीधे अपने ब्राउज़र में असाइनमेंट पीडीएफ मर्ज करें, पेज अलग करें या फोटो से पीडीएफ बनाएं।',
    },
    seoTitle: {
      en: 'PDF Utilities Online Free — Merge PDF, Split Pages & Image to PDF | RozKeTools',
      hi: 'मुफ़्त ऑनलाइन पीडीएफ टूल्स — पीडीएफ मर्ज, स्प्लिट और इमेज से पीडीएफ | RozKeTools',
    },
    seoDescription: {
      en: 'Free private browser-based PDF tools: Merge multiple PDFs, extract custom page ranges, convert JPG/PNG images to PDF, and strip PDF metadata safely.',
      hi: 'सीधे ब्राउज़र में सुरक्षित पीडीएफ मर्ज करें, पेज निकालें और JPG/PNG फोटो को पीडीएफ में बदलें।',
    },
    keywords: ['merge pdf online free', 'split pdf pages', 'jpg to pdf online', 'browser pdf tools'],
    popular: true,
    recentlyAdded: true,
    isBrowserPrivate: true,
    instructions: [
      {
        en: 'Select the PDF operation tab you need: Merge PDFs, Extract Pages, Images to PDF, or Inspect & Clean Metadata.',
        hi: 'आवश्यक पीडीएफ टैब चुनें: पीडीएफ मर्ज, पेज निकालें, इमेज से पीडीएफ, या मेटाडेटा विवरण।',
      },
      {
        en: 'Add your PDF or image files from your device. All processing stays strictly in your browser memory.',
        hi: 'अपने डिवाइस से पीडीएफ या इमेज फाइलें चुनें। पूरी प्रक्रिया आपके ब्राउज़र में सुरक्षित रहती है।',
      },
      {
        en: 'Click the Process button and download your generated PDF file immediately.',
        hi: 'प्रोसेस बटन पर क्लिक करें और तैयार पीडीएफ फाइल तुरंत डाउनलोड करें।',
      },
    ],
    faqs: [
      {
        question: { en: 'Are my PDF documents uploaded to an external server?', hi: 'क्या मेरे पीडीएफ दस्तावेज़ किसी बाहरी सर्वर पर अपलोड होते हैं?' },
        answer: {
          en: 'Never. All merging, page extraction, image-to-PDF conversion, and metadata cleaning execute directly in your browser using JavaScript.',
          hi: 'बिल्कुल नहीं। पीडीएफ मर्जिंग, पेज एक्सट्रैक्शन और इमेज-टू-पीडीएफ आपके ब्राउज़र के भीतर ही होते हैं।',
        },
      },
      {
        question: { en: 'Can this tool edit password-protected or encrypted PDFs?', hi: 'क्या यह पासवर्ड-सुरक्षित पीडीएफ को प्रोसेस कर सकता है?' },
        answer: {
          en: 'Standard unlocked PDFs work reliably. Encrypted or password-restricted PDFs cannot be modified without first unlocking them in your PDF viewer.',
          hi: 'सामान्य अनलॉक्ड पीडीएफ पूरी तरह काम करते हैं। पासवर्ड-लॉक्ड फाइलों को पहले अनलॉक करना आवश्यक है।',
        },
      },
    ],
    relatedIds: ['image-compressor', 'image-resizer', 'word-counter', 'marks-calculator'],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolById(id: ToolId): ToolDefinition | undefined {
  return TOOLS.find((t) => t.id === id);
}

export function getToolsByCategory(cat: ToolCategory): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === cat || t.secondaryCategories?.includes(cat));
}
