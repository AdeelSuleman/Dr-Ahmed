import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  formatNumber: (num: string | number) => string;
}

// Convert Western numerals to Arabic numerals
const toArabicNumerals = (num: string | number): string => {
  const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/[0-9]/g, (d) => arabicNumerals[parseInt(d)]);
};

const translations = {
  ar: {
    // Brand
    "brand.name": "عيادات الجمال",
    "brand.tagline": "الجلدية والتجميل",
    
    // Navbar
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.benefits": "خدماتنا",
    "nav.packages": "العروض",
    "nav.testimonials": "آراء العملاء",
    "nav.bookNow": "احجز موعدك",
    
    // Hero
    "hero.title": "أفضل عيادة",
    "hero.titleHighlight": "تجميل وجلدية",
    "hero.subtitle": "في الرياض",
    "hero.description": "نفخر بكوننا من أبرز المراكز التجميلية في الرياض، حيث نقدم رعاية شاملة تجمع بين أحدث التقنيات الطبية والخبرة السريرية المتميزة. فريقنا من الاستشاريين المتخصصين يلتزم بتقديم نتائج طبيعية وآمنة تعكس جمالك الحقيقي.",
    "hero.bookConsultation": "اكتشف علاجاتنا",
    "hero.learnMore": "تواصل معنا",
    
    // About
    "about.title": "تعرفي على",
    "about.titleHighlight": "د. سارة الراشد",
    "about.description": "مع أكثر من ١٥ عاماً من الخبرة في طب الجلدية والتجميل، تقدم الدكتورة سارة الراشد رعاية متميزة تجمع بين العلم والفن. حاصلة على البورد الأمريكي في طب الجلدية ومتخصصة في أحدث تقنيات التجميل غير الجراحية.",
    "about.stat1Value": "١٠٠٠٠+",
    "about.stat1Label": "عميل سعيد",
    "about.stat2Value": "١٥+",
    "about.stat2Label": "سنوات خبرة",
    "about.stat3Value": "٤.٨",
    "about.stat3Label": "تقييم جوجل",
    "about.stat4Value": "٩٨٪",
    "about.stat4Label": "نسبة الرضا",
    "about.quote": "جمالك الطبيعي هو أولويتي",
    
    // Benefits (Services)
    "benefits.title": "كيف يمكننا",
    "benefits.titleHighlight": "مساعدتك",
    "benefits.description": "نقدم مجموعة شاملة من العلاجات التجميلية والجلدية باستخدام أحدث التقنيات العالمية.",
    "benefits.pain.title": "الحقن التجميلية",
    "benefits.pain.description": "بوتوكس وفيلر وسكلبترا لنتائج طبيعية تعزز ملامح وجهك.",
    "benefits.mobility.title": "علاجات الليزر",
    "benefits.mobility.description": "أحدث أجهزة الليزر لتجديد البشرة وإزالة الشعر والتصبغات.",
    "benefits.wellness.title": "علاجات الشعر",
    "benefits.wellness.description": "حلول متكاملة لتساقط الشعر من PRP وميزوثيرابي وزراعة الشعر.",
    "benefits.prevention.title": "العناية بالبشرة",
    "benefits.prevention.description": "هيدرافيشيال وتقشير كيميائي ومعالجة حب الشباب والندبات.",
    
    // Packages (Offers)
    "packages.title": "عروض",
    "packages.titleHighlight": "خاصة",
    "packages.description": "استمتعي بخصومات حصرية على أشهر علاجاتنا. عروض محدودة!",
    "packages.popular": "الأكثر طلباً",
    "packages.session": "بوتوكس",
    "packages.sessions10": "سكلبترا",
    "packages.sessions20": "هيدرافيشيال",
    "packages.coaching": "ليزر الوجه",
    "packages.price1": "١٧٩٥",
    "packages.price2": "٣٧٩٥",
    "packages.price3": "٨٩٥",
    "packages.price4": "١٢٩٥",
    "packages.currency": "ريال",
    "packages.was": "بدلاً من",
    "packages.save": "وفري",
    "packages.bookNow": "احجزي الآن",
    "packages.perSession": "/جلسة",
    
    // Package Features
    "packages.feature1": "استشارة مجانية",
    "packages.feature2": "منتجات أصلية معتمدة",
    "packages.feature3": "متابعة بعد العلاج",
    "packages.feature4": "ضمان النتائج",
    "packages.feature5": "جلسة تنظيف مجانية",
    
    // Testimonials
    "testimonials.title": "نتائج",
    "testimonials.titleHighlight": "حقيقية",
    "testimonials.description": "اكتشفي تجارب عملائنا الحقيقية ونتائجهم المذهلة.",
    
    // Stats
    "stats.title": "انضمي إلى",
    "stats.titleHighlight": "قصص النجاح",
    "stats.description": "نفخر بثقة آلاف العملاء الذين اختاروا عيادات الجمال لتحقيق أحلامهم.",
    "stats.satisfaction": "نسبة رضا العملاء",
    "stats.patients": "عميل تم علاجهم",
    "stats.experience": "سنوات من الخبرة",
    "stats.satisfactionValue": "٪٩٨",
    "stats.patientsValue": "+١٠٠٠٠",
    "stats.experienceValue": "+١٥",
    
    // Booking
    "booking.title": "احجزي",
    "booking.titleHighlight": "موعدك الآن",
    "booking.description": "خطوتك الأولى نحو إشراقة جديدة تبدأ هنا. احجزي استشارتك المجانية اليوم.",
    "booking.scheduleOnline": "الحجز الإلكتروني",
    "booking.scheduleDesc": "احجزي موعدك من خلال التقويم أدناه",
    "booking.contactDirectly": "التواصل المباشر",
    "booking.callToSchedule": "اتصلي لحجز موعدك",
    "booking.visitClinic": "زيارة العيادة",
    "booking.clinicName": "عيادات الجمال للجلدية والتجميل",
    "booking.address": "طريق الملك فهد، حي العليا، الرياض ١٢٢١١",
    "booking.whatToExpect": "ماذا تتوقعين",
    "booking.expect1": "استشارة شاملة مع الطبيب",
    "booking.expect2": "خطة علاج مخصصة لاحتياجاتك",
    "booking.expect3": "إجابة على جميع أسئلتك",
    
    // Calendar days
    "calendar.sun": "أحد",
    "calendar.mon": "إثن",
    "calendar.tue": "ثلا",
    "calendar.wed": "أرب",
    "calendar.thu": "خمي",
    "calendar.fri": "جمع",
    "calendar.sat": "سبت",
    
    // Footer
    "footer.description": "نقدم أفضل خدمات التجميل والعناية بالبشرة في الرياض. هدفنا تعزيز جمالك الطبيعي بأمان.",
    "footer.contactInfo": "معلومات التواصل",
    "footer.officeHours": "ساعات العمل",
    "footer.services": "الخدمات",
    "footer.sunThurs": "السبت - الخميس",
    "footer.sat": "الجمعة",
    "footer.fri": "مغلق",
    "footer.closed": "مغلق",
    "footer.service1": "الحقن التجميلية (بوتوكس، فيلر)",
    "footer.service2": "علاجات الليزر المتقدمة",
    "footer.service3": "علاجات تساقط الشعر",
    "footer.service4": "تجديد البشرة والتقشير",
    "footer.service5": "نحت الجسم",
    "footer.rights": "جميع الحقوق محفوظة",
    "footer.hours1": "١٤:٠٠ - ٢٢:٠٠",
    "footer.hours2": "",
    
    // Contact
    "contact.phone": "٠١١ ٥٠٤ ٨٦٨٧",
    "contact.email": "info@jamal-clinics.sa",
    "contact.address": "طريق الملك فهد، حي العليا، الرياض",
  },
  en: {
    // Brand
    "brand.name": "Jamal Clinics",
    "brand.tagline": "Dermatology & Aesthetics",
    
    // Navbar
    "nav.home": "Home",
    "nav.about": "About",
    "nav.benefits": "Services",
    "nav.packages": "Offers",
    "nav.testimonials": "Reviews",
    "nav.bookNow": "Book Now",
    
    // Hero
    "hero.title": "Top Aesthetic &",
    "hero.titleHighlight": "Dermatology Clinic",
    "hero.subtitle": "in Riyadh",
    "hero.description": "At Jamal Clinics, we take pride in being one of Riyadh's leading aesthetic centers, offering comprehensive care that combines the latest medical technologies with real clinical expertise. Our team of top consultants is dedicated to providing natural, safe results.",
    "hero.bookConsultation": "View All Treatments",
    "hero.learnMore": "Contact Us",
    
    // About
    "about.title": "Meet",
    "about.titleHighlight": "Dr. Sara Al-Rashid",
    "about.description": "With over 15 years of experience in dermatology and aesthetics, Dr. Sara Al-Rashid provides exceptional care that combines science and artistry. Board-certified in dermatology and specialized in the latest non-surgical cosmetic techniques.",
    "about.stat1Value": "10000+",
    "about.stat1Label": "Happy Clients",
    "about.stat2Value": "15+",
    "about.stat2Label": "Years Experience",
    "about.stat3Value": "4.8",
    "about.stat3Label": "Google Rating",
    "about.stat4Value": "98%",
    "about.stat4Label": "Satisfaction Rate",
    "about.quote": "Your natural beauty is my priority",
    
    // Benefits (Services)
    "benefits.title": "How We Can",
    "benefits.titleHighlight": "Help You",
    "benefits.description": "We offer a comprehensive range of aesthetic and dermatological treatments using the latest global technologies.",
    "benefits.pain.title": "Injectables",
    "benefits.pain.description": "Botox, fillers, and Sculptra for natural results that enhance your features.",
    "benefits.mobility.title": "Laser Treatments",
    "benefits.mobility.description": "Latest laser devices for skin rejuvenation, hair removal, and pigmentation.",
    "benefits.wellness.title": "Hair Treatments",
    "benefits.wellness.description": "Complete solutions for hair loss including PRP, mesotherapy, and hair transplant.",
    "benefits.prevention.title": "Skin Care",
    "benefits.prevention.description": "Hydrafacial, chemical peels, acne treatment, and scar reduction.",
    
    // Packages (Offers)
    "packages.title": "Special",
    "packages.titleHighlight": "Offers",
    "packages.description": "Enjoy exclusive discounts on our most popular treatments. Limited time offers!",
    "packages.popular": "Most Popular",
    "packages.session": "Botox",
    "packages.sessions10": "Sculptra",
    "packages.sessions20": "Hydrafacial",
    "packages.coaching": "Facial Laser",
    "packages.price1": "1795",
    "packages.price2": "3795",
    "packages.price3": "895",
    "packages.price4": "1295",
    "packages.currency": "SAR",
    "packages.was": "Was",
    "packages.save": "Save",
    "packages.bookNow": "Book Now",
    "packages.perSession": "/session",
    
    // Package Features
    "packages.feature1": "Free consultation",
    "packages.feature2": "Authentic certified products",
    "packages.feature3": "Post-treatment follow-up",
    "packages.feature4": "Results guarantee",
    "packages.feature5": "Free cleansing session",
    
    // Testimonials
    "testimonials.title": "Real",
    "testimonials.titleHighlight": "Results",
    "testimonials.description": "Discover real experiences and amazing results from our clients.",
    
    // Stats
    "stats.title": "Join Our",
    "stats.titleHighlight": "Success Stories",
    "stats.description": "We're proud of the trust of thousands of clients who chose Jamal Clinics to achieve their dreams.",
    "stats.satisfaction": "Client Satisfaction",
    "stats.patients": "Clients Treated",
    "stats.experience": "Years of Experience",
    "stats.satisfactionValue": "98%",
    "stats.patientsValue": "10000+",
    "stats.experienceValue": "15+",
    
    // Booking
    "booking.title": "Book Your",
    "booking.titleHighlight": "Appointment Now",
    "booking.description": "Your first step towards a new radiance starts here. Book your free consultation today.",
    "booking.scheduleOnline": "Schedule Online",
    "booking.scheduleDesc": "Book your appointment through the calendar below",
    "booking.contactDirectly": "Contact Directly",
    "booking.callToSchedule": "Call to schedule",
    "booking.visitClinic": "Visit Our Clinic",
    "booking.clinicName": "Jamal Clinics for Dermatology & Aesthetics",
    "booking.address": "King Fahd Road, Al Olaya District, Riyadh 12211",
    "booking.whatToExpect": "What to Expect",
    "booking.expect1": "Comprehensive consultation with doctor",
    "booking.expect2": "Customized treatment plan for your needs",
    "booking.expect3": "All your questions answered",
    
    // Calendar days
    "calendar.sun": "Sun",
    "calendar.mon": "Mon",
    "calendar.tue": "Tue",
    "calendar.wed": "Wed",
    "calendar.thu": "Thu",
    "calendar.fri": "Fri",
    "calendar.sat": "Sat",
    
    // Footer
    "footer.description": "We provide the best beauty and skincare services in Riyadh. Our goal is to enhance your natural beauty safely.",
    "footer.contactInfo": "Contact Info",
    "footer.officeHours": "Office Hours",
    "footer.services": "Services",
    "footer.sunThurs": "Saturday - Thursday",
    "footer.sat": "Friday",
    "footer.fri": "Closed",
    "footer.closed": "Closed",
    "footer.service1": "Injectables (Botox, Fillers)",
    "footer.service2": "Advanced Laser Treatments",
    "footer.service3": "Hair Loss Treatments",
    "footer.service4": "Skin Rejuvenation & Peels",
    "footer.service5": "Body Contouring",
    "footer.rights": "All Rights Reserved",
    "footer.hours1": "2:00 PM - 10:00 PM",
    "footer.hours2": "",
    
    // Contact
    "contact.phone": "011 504 8687",
    "contact.email": "info@jamal-clinics.sa",
    "contact.address": "King Fahd Road, Al Olaya District, Riyadh",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    document.body.classList.toggle('ltr', language === 'en');
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  const formatNumber = (num: string | number): string => {
    if (language === 'ar') {
      return toArabicNumerals(num);
    }
    return String(num);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, formatNumber }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
