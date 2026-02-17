import { Sparkles, Zap, Heart, Scissors } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import treatmentImage from '@/assets/spine-diagram.jpg';

const BenefitsSection = () => {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Sparkles,
      title: t('benefits.pain.title'),
      description: t('benefits.pain.description'),
    },
    {
      icon: Zap,
      title: t('benefits.mobility.title'),
      description: t('benefits.mobility.description'),
    },
    {
      icon: Scissors,
      title: t('benefits.wellness.title'),
      description: t('benefits.wellness.description'),
    },
    {
      icon: Heart,
      title: t('benefits.prevention.title'),
      description: t('benefits.prevention.description'),
    },
  ];

  return (
    <section id="benefits" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('benefits.title')}{' '}
            <span className="text-gradient">{t('benefits.titleHighlight')}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('benefits.description')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Benefits List */}
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex gap-4 p-4 rounded-xl bg-background border border-border hover:border-primary/50 transition-colors group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="relative flex justify-center">
            <img
              src={treatmentImage}
              alt="Aesthetic Treatment"
              className="rounded-2xl shadow-card max-w-sm w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
