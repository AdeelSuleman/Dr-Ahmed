import { useState } from 'react';
import { Calendar as CalendarIcon, Phone, MapPin, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const BookingSection = () => {
  const { t, formatNumber, language } = useLanguage();
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const timeSlots = [
    { h: 9, m: '00' },
    { h: 10, m: '00' },
    { h: 11, m: '00' },
    { h: 14, m: '00' },
  ];

  const expectations = [
    t('booking.expect1'),
    t('booking.expect2'),
    t('booking.expect3'),
  ];

  const handleDateClick = (day: number) => {
    setSelectedDate(day);
    if (selectedTime !== null) {
      setShowForm(true);
    }
  };

  const handleTimeClick = (index: number) => {
    setSelectedTime(index);
    if (selectedDate !== null) {
      setShowForm(true);
    }
  };

  const handleBooking = async () => {
    if (!formData.name || !formData.email || !formData.phone || selectedDate === null || selectedTime === null) return;

    setLoading(true);
    try {
      const now = new Date();
      const appointmentDate = new Date(now.getFullYear(), now.getMonth(), selectedDate);
      const time = timeSlots[selectedTime];
      const appointmentTime = `${time.h}:${time.m}`;

      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: {
          customerName: formData.name,
          customerEmail: formData.email,
          customerPhone: formData.phone,
          appointmentDate: appointmentDate.toISOString().split('T')[0],
          appointmentTime,
        },
      });

      if (error) throw error;

      setShowForm(false);
      setShowThankYou(true);
      setSelectedDate(null);
      setSelectedTime(null);
      setFormData({ name: '', email: '', phone: '' });
    } catch (err) {
      console.error('Booking error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('booking.title')}{' '}
            <span className="text-gradient">{t('booking.titleHighlight')}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('booking.description')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Calendar */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <CalendarIcon className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-lg">{t('booking.scheduleOnline')}</h3>
            </div>
            <p className="text-muted-foreground mb-6 text-sm">
              {t('booking.scheduleDesc')}
            </p>
            
            {/* Calendar Grid */}
            <div className="bg-secondary rounded-xl p-6">
              <div className="grid grid-cols-7 gap-2 text-center text-sm mb-4">
                {[
                  t('calendar.sun'),
                  t('calendar.mon'),
                  t('calendar.tue'),
                  t('calendar.wed'),
                  t('calendar.thu'),
                  t('calendar.fri'),
                  t('calendar.sat')
                ].map((day, i) => (
                  <div key={i} className="text-muted-foreground font-medium py-2">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2 text-center text-sm">
                {[...Array(31)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleDateClick(i + 1)}
                    className={`py-2 rounded-lg transition-colors ${
                      selectedDate === i + 1
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    {formatNumber(i + 1)}
                  </button>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-4 gap-2">
                {timeSlots.map((time, i) => (
                  <button
                    key={i}
                    onClick={() => handleTimeClick(i)}
                    className={`py-2 px-3 rounded-lg text-sm transition-colors ${
                      selectedTime === i
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-primary/20 text-foreground'
                    }`}
                  >
                    {formatNumber(time.h)}:{formatNumber(time.m)}
                  </button>
                ))}
              </div>

              {/* Inline Booking Form */}
              {showForm && (
                <div className="mt-6 space-y-3 border-t border-border pt-6">
                  <Input
                    placeholder={language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <Input
                    type="email"
                    placeholder={language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <Input
                    placeholder={language === 'ar' ? 'رقم الجوال' : 'Phone Number'}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  <Button
                    onClick={handleBooking}
                    disabled={loading || !formData.name || !formData.email || !formData.phone}
                    className="w-full"
                  >
                    {loading
                      ? (language === 'ar' ? 'جاري الحجز...' : 'Booking...')
                      : (language === 'ar' ? 'تأكيد الحجز' : 'Confirm Booking')}
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-3">
                <Phone className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">{t('booking.contactDirectly')}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                {t('booking.callToSchedule')}
              </p>
              <Button variant="outline" className="font-mono">
                {t('contact.phone')}
              </Button>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">{t('booking.visitClinic')}</h3>
              </div>
              <p className="font-medium text-foreground mb-1">
                {t('booking.clinicName')}
              </p>
              <p className="text-sm text-muted-foreground">
                {t('booking.address')}
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="font-semibold mb-4">{t('booking.whatToExpect')}</h3>
              <ul className="space-y-3">
                {expectations.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Thank You Dialog */}
      <Dialog open={showThankYou} onOpenChange={setShowThankYou}>
        <DialogContent className="text-center">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {language === 'ar' ? '✅ تم الحجز بنجاح!' : '✅ Booking Confirmed!'}
            </DialogTitle>
            <DialogDescription className="text-base mt-4">
              {language === 'ar'
                ? 'شكراً لك! تم تأكيد موعدك بنجاح. سيتم إرسال تفاصيل الحجز إلى بريدك الإلكتروني.'
                : 'Thank you! Your appointment has been confirmed. Booking details will be sent to your email.'}
            </DialogDescription>
          </DialogHeader>
          <Button onClick={() => setShowThankYou(false)} className="mt-4">
            {language === 'ar' ? 'حسناً' : 'OK'}
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default BookingSection;
