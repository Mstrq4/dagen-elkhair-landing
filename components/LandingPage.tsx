'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { Mail, MessageCircle, Moon, Sun, Globe2, Building2, BadgeCheck, Copy, ExternalLink } from 'lucide-react';

type Lang = 'ar' | 'en';
type Theme = 'light' | 'dark';

const whatsappUrl = 'http://wa.me/9660559005582';
const email = 'sales@aryashpoultry.com';
const brandPurple = '#3a1058';

const content = {
  ar: {
    dir: 'rtl',
    eyebrow: 'صفحة التواصل الرسمية',
    title: 'داجن الخير',
    subtitle: 'DAGEN ELKHAIR',
    description: 'تواصل مباشرة مع مؤسسة داجن الخير للدواجن عبر القنوات الرسمية المعتمدة.',
    whatsapp: 'تواصل عبر واتساب',
    email: 'إرسال بريد إلكتروني',
    copy: 'نسخ البريد',
    copied: 'تم النسخ',
    details: 'بيانات المؤسسة',
    company: 'مؤسسة داجن الخير للدواجن',
    registrationLabel: 'السجل التجاري',
    registration: '1010818235',
    foodLabel: 'التغذية',
    foodValue: '100% مغذى نباتياً',
    note: 'قنوات التواصل مفعلة وجاهزة للضغط المباشر.',
    language: 'English',
    themeLight: 'نهاري',
    themeDark: 'ليلي'
  },
  en: {
    dir: 'ltr',
    eyebrow: 'Official contact page',
    title: 'DAGEN ELKHAIR',
    subtitle: 'داجن الخير',
    description: 'Reach Dagen Elkhair Poultry directly through the official contact channels.',
    whatsapp: 'Contact on WhatsApp',
    email: 'Send email',
    copy: 'Copy email',
    copied: 'Copied',
    details: 'Company details',
    company: 'Dagen Elkhair Poultry Establishment',
    registrationLabel: 'Commercial registration',
    registration: '1010818235',
    foodLabel: 'Feeding',
    foodValue: '100% vegetarian fed',
    note: 'All contact channels are active and ready to use.',
    language: 'العربية',
    themeLight: 'Light',
    themeDark: 'Dark'
  }
} as const;

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export default function LandingPage() {
  const [lang, setLang] = useState<Lang>('ar');
  const [theme, setTheme] = useState<Theme>('dark');
  const [copied, setCopied] = useState(false);
  const t = content[lang];

  const mailHref = useMemo(() => {
    const subject = lang === 'ar' ? 'استفسار عبر صفحة داجن الخير' : 'Inquiry from Dagen Elkhair landing page';
    return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  }, [lang]);

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <main className={cn('site-shell', theme)} dir={t.dir} style={{ ['--brand-purple' as string]: brandPurple }}>
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="grid-overlay" />

      <section className="hero-card glass">
        <div className="topbar">
          <button className="control" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} aria-label="Switch language">
            <Globe2 size={18} />
            <span>{t.language}</span>
          </button>

          <button className="control" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Switch theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            <span>{theme === 'dark' ? t.themeLight : t.themeDark}</span>
          </button>
        </div>

        <div className="hero-layout">
          <div className="brand-panel glass-soft">
            <div className="logo-frame">
              <Image src="/logo.jpg" alt="Dagen Elkhair logo" width={520} height={430} priority className="logo" />
            </div>
            <div className="brand-strip">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="content-panel">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <h2>{t.subtitle}</h2>
            <p className="description">{t.description}</p>

            <div className="actions">
              <a className="action primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={22} />
                <span>{t.whatsapp}</span>
                <ExternalLink size={18} className="end-icon" />
              </a>
              <a className="action secondary" href={mailHref}>
                <Mail size={22} />
                <span>{t.email}</span>
              </a>
              <button className="action ghost" onClick={copyEmail}>
                <Copy size={20} />
                <span>{copied ? t.copied : t.copy}</span>
              </button>
            </div>

            <div className="details-card glass-soft">
              <div className="details-title">
                <Building2 size={20} />
                <span>{t.details}</span>
              </div>
              <dl>
                <div>
                  <dt>{lang === 'ar' ? 'الاسم' : 'Name'}</dt>
                  <dd>{t.company}</dd>
                </div>
                <div>
                  <dt>{t.registrationLabel}</dt>
                  <dd>{t.registration}</dd>
                </div>
                <div>
                  <dt>{t.foodLabel}</dt>
                  <dd>{t.foodValue}</dd>
                </div>
              </dl>
            </div>

            <p className="note">
              <BadgeCheck size={18} />
              <span>{t.note}</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
