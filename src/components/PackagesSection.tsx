import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const PackagesSection = () => {
  const { t, formatNumber } = useLanguage();

  const packages = [
    {
      name: t('packages.session'),
      price: t('packages.price1'),
      perSession: '',
      features: [t('packages.feature1'), t('packages.feature2')],
      popular: false,
    },
    {
      name: t('packages.sessions10'),
      price: t('packages.price2'),
      originalPrice: formatNumber(4500),
      save: formatNumber(500),
      perSession: '',
      features: [t('packages.feature1'), t('packages.feature2'), t('packages.feature3'), t('packages.feature4')],
      popular: true,
    },
    {
      name: t('packages.sessions20'),
      price: t('packages.price3'),
      originalPrice: formatNumber(9000),
      save: formatNumber(1500),
      perSession: '',
      features: [t('packages.feature1'), t('packages.feature2'), t('packages.feature3'), t('packages.feature4'), t('packages.feature5')],
      popular: false,
    },
    {
      name: t('packages.coaching'),
      price: t('packages.price4'),
      perSession: t('packages.perSession'),
      features: [t('packages.feature1'), t('packages.feature3'), t('packages.feature4')],
      popular: false,
    },
  ];

  return (
    <section id="packages" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('packages.title')}{' '}
            <span className="text-gradient">{t('packages.titleHighlight')}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('packages.description')}
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-2xl border p-6 transition-all hover:border-primary/50 ${
                pkg.popular 
                  ? 'border-primary bg-gradient-card shadow-glow' 
                  : 'border-border bg-card'
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-3 start-1/2 transform -translate-x-1/2 rtl:translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                    {t('packages.popular')}
                  </span>
                </div>
              )}

              {/* Package Name */}
              <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
                {pkg.name}
              </h3>

              {/* Price */}
              <div className="text-center mb-6">
                {pkg.originalPrice && (
                  <div className="text-sm text-muted-foreground line-through mb-1">
                    {t('packages.was')} {pkg.originalPrice} {t('packages.currency')}
                  </div>
                )}
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-bold text-primary">{pkg.price}</span>
                  <span className="text-muted-foreground">{t('packages.currency')}</span>
                  {pkg.perSession && (
                    <span className="text-sm text-muted-foreground">{pkg.perSession}</span>
                  )}
                </div>
                {pkg.save && (
                  <div className="text-sm text-primary mt-1">
                    {t('packages.save')} {pkg.save} {t('packages.currency')}
                  </div>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button 
                variant={pkg.popular ? 'hero' : 'outline'} 
                className="w-full"
              >
                {t('packages.bookNow')}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
