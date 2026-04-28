const faqs = [
  {
    q: "ما هي شركة Fiper؟",
    a: "Fiper وسيط مالي تابع لمجموعة الدار القطرية، متخصص في تقديم خدمات التداول عبر الأسواق المالية. شعار الشركة: \"صُنعت من متداولين... للمتداولين\"، وتهدف إلى توفير بيئة تداول شفافة ومبتكرة.",
  },
  {
    q: "هل Fiper شركة مرخصة ومنظَّمة؟",
    a: "نعم. تعمل Fiper تحت ترخيصين: الأول هو Fiper FX (TOB TRADING MAU LTD) منظمة من لجنة الخدمات المالية (FSC) برقم 23201759GB. والثاني هو Fiper Markets LLC مسجلة في TFIZ برقم TFZ/201223/01.",
  },
  {
    q: "ما منصات التداول المتاحة؟",
    a: "توفر Fiper منصتين عالميتين: MetaTrader 5 (MT5) وcTrader، وكلتاهما متاحتان على الحاسوب والجوال بأداء عالٍ وسرعة في التنفيذ.",
  },
  {
    q: "ما وسائل الإيداع والسحب المتاحة؟",
    a: "Visa/MasterCard، تحويل بنكي، عملات مشفرة (Crypto)، Payeer، WebMoney، PerfectMoney، Zain Cash، WishMoney. يمكن توفير وسائل إضافية عند الطلب.",
  },
  {
    q: "ما الأدوات التحليلية التي تقدمها Fiper؟",
    a: "تقدم Fiper AutoChartist للتعرف التلقائي على نماذج السوق، وCentral Trading للتحليل الفني والأساسي، إضافةً إلى ميزة نسخ الصفقات المباشر دون وسيط ثالث، وبطاقة Fiper لإدارة عمليات السحب.",
  },
  {
    q: "أين مكاتب Fiper؟",
    a: "لدى Fiper مكاتب ميدانية في تركيا ولبنان والمغرب، وتواجد وشراكات استراتيجية في عُمان وهولندا والعراق والبحرين.",
  },
  {
    q: "كيف يمكن التواصل مع فريق الدعم؟",
    a: "الدعم متاح على مدار الساعة (24/7) عبر: واتساب، لايف شات، تليغرام، وبريد إلكتروني. الفريق مكوَّن من خبراء ماليين يقدمون الإرشاد في الوقت المناسب.",
  },
  {
    q: "هل التداول في الفوركس مضمون؟",
    a: "لا. التداول في الأسواق المالية ينطوي دائماً على مخاطر حقيقية بما فيها خسارة رأس المال. لا تقدم Fiper أي ضمان على العوائد، وتنصح بالاستثمار بمبالغ يمكن تحمّل خسارتها.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-white py-20 px-5">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-xs font-bold tracking-widest text-brand uppercase mb-3">الأسئلة الشائعة</p>
          <h2 className="text-3xl sm:text-4xl font-black text-ink mb-4">أسئلة يطرحها كثيرون</h2>
          <p className="text-muted text-base leading-relaxed">
            إجابات مباشرة ومستندة إلى معلومات حقيقية عن Fiper.
          </p>
        </div>

        <div className="divide-y divide-border">
          {faqs.map((f) => (
            <div key={f.q} className="py-6">
              <p className="font-bold text-ink mb-2">{f.q}</p>
              <p className="text-sm text-muted leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
