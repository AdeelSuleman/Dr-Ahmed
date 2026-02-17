import { Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const TestimonialsSection = () => {
  const { language, t } = useLanguage();

  const testimonials = language === 'ar' ? [
    {
      name: 'نورة القحطاني',
      title: 'الرياض',
      condition: 'علاج حب الشباب',
      rating: 5,
      text: 'بعد سنوات من المعاناة مع حب الشباب، وجدت أخيراً الحل في عيادات الجمال. الدكتورة سارة رائعة وأسلوبها لطيف جداً.',
    },
    {
      name: 'سارة العمري',
      title: 'جدة',
      condition: 'فيلر الشفاه',
      rating: 5,
      text: 'نتائج طبيعية ومذهلة! الفريق محترف جداً والعيادة فاخرة. أنصح بها بشدة لكل من تبحث عن الجمال الطبيعي.',
    },
    {
      name: 'هند الشمري',
      title: 'الرياض',
      condition: 'تجديد البشرة بالليزر',
      rating: 5,
      text: 'أجهزة الليزر المتطورة أعطتني نتائج لم أتوقعها. بشرتي أصبحت نضرة ومشرقة بعد ٣ جلسات فقط.',
    },
    {
      name: 'لمياء الدوسري',
      title: 'الدمام',
      condition: 'بوتوكس',
      rating: 5,
      text: 'كنت خائفة من البوتوكس لكن الدكتورة سارة طمأنتني. النتيجة طبيعية جداً ولا أحد لاحظ إلا أنني أبدو أصغر!',
    },
    {
      name: 'ريم الحربي',
      title: 'الرياض',
      condition: 'علاج تساقط الشعر',
      rating: 5,
      text: 'جلسات PRP غيرت حياتي! شعري أصبح أكثف بكثير والتساقط توقف تماماً. شكراً عيادات الجمال.',
    },
    {
      name: 'منى العتيبي',
      title: 'الخبر',
      condition: 'هيدرافيشيال',
      rating: 5,
      text: 'أفضل تجربة هيدرافيشيال مررت بها. البشرة نظيفة ونضرة والفريق ودود جداً. أزورهم شهرياً الآن.',
    },
  ] : [
    {
      name: 'Noura Al-Qahtani',
      title: 'Riyadh',
      condition: 'Acne Treatment',
      rating: 5,
      text: 'After years of struggling with acne, I finally found the solution at Jamal Clinics. Dr. Sara is amazing and her approach is very gentle.',
    },
    {
      name: 'Sara Al-Omari',
      title: 'Jeddah',
      condition: 'Lip Fillers',
      rating: 5,
      text: 'Natural and amazing results! The team is very professional and the clinic is luxurious. Highly recommend for anyone seeking natural beauty.',
    },
    {
      name: 'Hind Al-Shammari',
      title: 'Riyadh',
      condition: 'Laser Skin Rejuvenation',
      rating: 5,
      text: 'The advanced laser devices gave me results I never expected. My skin became fresh and radiant after just 3 sessions.',
    },
    {
      name: 'Lamya Al-Dosari',
      title: 'Dammam',
      condition: 'Botox',
      rating: 5,
      text: 'I was scared of Botox but Dr. Sara reassured me. The result is very natural and no one noticed except that I look younger!',
    },
    {
      name: 'Reem Al-Harbi',
      title: 'Riyadh',
      condition: 'Hair Loss Treatment',
      rating: 5,
      text: 'PRP sessions changed my life! My hair is much thicker and the shedding has completely stopped. Thank you Jamal Clinics.',
    },
    {
      name: 'Mona Al-Otaibi',
      title: 'Khobar',
      condition: 'Hydrafacial',
      rating: 5,
      text: 'The best Hydrafacial experience I have ever had. Clean and radiant skin and the team is very friendly. I visit them monthly now.',
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('testimonials.title')}{' '}
            <span className="text-gradient">{t('testimonials.titleHighlight')}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('testimonials.description')}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background rounded-xl p-6 border border-border hover:border-primary/30 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.title} • {testimonial.condition}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
