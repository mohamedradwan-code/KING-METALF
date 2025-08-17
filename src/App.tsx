import React from 'react'
import { motion } from 'framer-motion'
import EngravedLogo from './components/EngravedLogo'
import DoorAccordion from './components/DoorAccordion'

const SectionTitle: React.FC<{title: string, subtitle?: string}> = ({ title, subtitle }) => (
  <div className="text-center mb-6">
    <h2 className="text-2xl md:text-3xl font-extrabold tracking-wider">{title}</h2>
    {subtitle && <p className="text-white/70 mt-2">{subtitle}</p>}
  </div>
)

const App: React.FC = () => {
  const items = [
    {
      id: 'products',
      title: 'المنتجات',
      content: (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {['أنظمة ألوميتال', 'واجهات زجاج', 'أبواب وشبابيك', 'مطابخ ألمنيوم', 'سلالم وحواجز', 'قطاعات خاصة'].map((p) => (
            <li key={p} className="p-4 rounded-xl bg-steel-700/60 shadow-glossy border border-white/10">
              <span className="font-semibold">{p}</span>
            </li>
          ))}
        </ul>
      )
    },
    {
      id: 'services',
      title: 'الخدمات',
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {['تصنيع', 'توريد', 'تركيب', 'صيانة'].map((s) => (
            <div key={s} className="p-4 rounded-xl bg-steel-700/60 shadow-glossy border border-white/10">
              <h4 className="font-semibold">{s}</h4>
              <p className="text-white/70 text-sm mt-1">جودة صناعية وتشطيب معدني فائق.</p>
            </div>
          ))}
        </div>
      )
    },
    {
      id: 'gallery',
      title: 'المعرض',
      content: (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <img key={i} src={`https://placehold.co/600x400/111/aaa?text=KING+METAL+${i+1}`} 
                 alt={`صورة منتج ${i+1}`} loading="lazy"
                 className="rounded-lg border border-white/10" />
          ))}
        </div>
      )
    },
    {
      id: 'about',
      title: 'عن الشركة',
      content: (
        <div className="space-y-2">
          <p>KING METAL — <strong>ملوك الالوميتال فى مصر</strong>. خبرة في تصنيع وتنفيذ حلول الألوميتال والحديد بتشطيبات فاخرة وملمس معدني أنيق.</p>
          <ul className="list-disc pr-6 marker:text-white/50 text-white/85">
            <li>خامات معتمدة وتشطيبات مقاومة للعوامل الجوية</li>
            <li>توريد وتركيب بمعايير أمان عالية</li>
            <li>مواعيد تسليم دقيقة ودعم ما بعد البيع</li>
          </ul>
        </div>
      )
    },
    {
      id: 'contact',
      title: 'تواصل معنا',
      content: (
        <div className="flex flex-col gap-3">
          <a className="px-4 py-3 rounded-lg bg-white/10 hover:bg-white/15 transition border border-white/10 w-max" href="tel:+201000000000">اتصل بنا</a>
          <a className="px-4 py-3 rounded-lg bg-white/10 hover:bg-white/15 transition border border-white/10 w-max" href="https://wa.me/201000000000" target="_blank" rel="noreferrer">واتساب</a>
          <a className="px-4 py-3 rounded-lg bg-white/10 hover:bg-white/15 transition border border-white/10 w-max" href="mailto:info@kingmetal.eg">راسلنا</a>
        </div>
      )
    }
  ]

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 bg-steel-900/85 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="w-64">
            <EngravedLogo />
          </div>
          <nav className="hidden md:flex gap-4 text-sm opacity-90">
            <a href="#hero" className="hover:underline">الرئيسية</a>
            <a href="#sections" className="hover:underline">الأقسام</a>
            <a href="#contact" className="hover:underline">تواصل</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="max-w-6xl mx-auto px-4 py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="steel-panel p-6 md:p-10 rounded-3xl"
          >
            <h1 className="text-3xl md:text-5xl font-black tracking-wider mb-3">KING METAL</h1>
            <p className="text-lg md:text-2xl text-white/80 mb-6">ملوك الالوميتال فى مصر</p>
            <div className="flex flex-wrap gap-3">
              <a href="#contact" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 transition">اطلب معاينة</a>
              <a href="#sections" className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition">استعرض المنتجات</a>
            </div>
          </motion.div>
        </section>

        <section id="sections" className="max-w-6xl mx-auto px-4 py-8">
          <SectionTitle title="الأبواب المصفحة - أقسام الموقع" subtitle="افتح الباب وشوف التفاصيل" />
          <DoorAccordion items={items} />
        </section>

        <section id="contact" className="max-w-6xl mx-auto px-4 py-12">
          <SectionTitle title="تواصل معنا" />
          <div className="steel-panel p-6 rounded-2xl">
            <p className="text-white/80 mb-4">للاستفسارات والأسعار والمواعيد، تواصل معنا مباشرة.</p>
            <div className="flex flex-wrap gap-3">
              <a className="px-4 py-3 rounded-lg bg-white/10 hover:bg-white/15 transition border border-white/10" href="tel:+201000000000">اتصال</a>
              <a className="px-4 py-3 rounded-lg bg-white/10 hover:bg-white/15 transition border border-white/10" href="mailto:info@kingmetal.eg">بريد إلكتروني</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-6 text-center text-white/60">
        © {new Date().getFullYear()} KING METAL — جميع الحقوق محفوظة
      </footer>
    </div>
  )
}

export default App
