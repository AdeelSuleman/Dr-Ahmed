import { useLanguage } from '@/contexts/LanguageContext';
import doctorImage from '@/assets/doctor-ahmed.jpg';

const AboutSection = () => {
  const { t } = useLanguage();

  const stats = [
    { value: t('about.stat1Value'), label: t('about.stat1Label') },
    { value: t('about.stat2Value'), label: t('about.stat2Label') },
    { value: t('about.stat3Value'), label: t('about.stat3Label') },
    { value: t('about.stat4Value'), label: t('about.stat4Label') },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('about.title')}{' '}
              <span className="text-gradient">{t('about.titleHighlight')}</span>
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              {t('about.description')}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-card p-4 rounded-xl border border-border"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative">
              <img
                src={doctorImage}
                alt={t('about.titleHighlight')}
                className="rounded-2xl shadow-card w-full max-w-md mx-auto"
              />
              {/* Quote Badge */}
              <div className="absolute -bottom-4 start-4 end-4 sm:start-8 sm:end-auto bg-primary text-primary-foreground px-6 py-3 rounded-xl shadow-lg">
                <p className="text-sm font-medium italic">"{t('about.quote')}"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
