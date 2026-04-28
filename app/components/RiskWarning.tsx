export default function RiskWarning() {
  return (
    <section className="bg-ink-2 py-10 px-5">
      <div className="max-w-3xl mx-auto">

        {/* Label */}
        <p className="text-center text-xs font-bold text-white/40 uppercase tracking-widest mb-4">
          إفصاح المخاطر — يُرجى القراءة
        </p>

        {/* Divider */}
        <div className="border-t border-white/10 mb-6" />

        {/* Body */}
        <p className="text-xs text-white/35 leading-loose text-center">
          <strong className="text-white/50 font-semibold">
            التداول في الفوركس والمشتقات المالية ينطوي على مخاطر مرتفعة وقد لا يكون مناسباً لجميع المستثمرين.
          </strong>{" "}
          الرافعة المالية قادرة على تضخيم الخسائر بنفس القدر الذي تُضخّم فيه الأرباح، وقد تخسر أكثر مما أودعته.
          الأداء السابق لأي استراتيجية أو متداول لا يُعدّ ضماناً للنتائج المستقبلية.
          لا تستثمر أموالاً لا تستطيع تحمّل خسارتها.
          جميع المعلومات والمواد المقدّمة عبر هذه المنصة هي لأغراض تعليمية وإعلامية فقط
          ولا تُشكّل نصيحة مالية أو استثمارية أو قانونية.
          يُنصح بالاستعانة بمستشار مالي مستقل قبل اتخاذ أي قرار استثماري.
        </p>

      </div>
    </section>
  );
}
