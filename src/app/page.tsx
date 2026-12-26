export const dynamic = 'force-dynamic';

const demoDoctors = [
  { id: 1, name: 'د. أحمد الكاظمي', specialty: 'أمراض القلب', fee: 25000, city: 'كربلاء' },
  { id: 2, name: 'د. سارة العلي', specialty: 'طب الأطفال', fee: 20000, city: 'بغداد' },
  { id: 3, name: 'د. مصطفى الموسوي', specialty: 'الباطنية', fee: 15000, city: 'النجف' },
  { id: 4, name: 'د. نور الحسيني', specialty: 'الجلدية', fee: 25000, city: 'كربلاء' },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10" dir="rtl">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">منصة سند (Sanad)</h1>
        <p className="mt-2 text-slate-600">
          منصة حجز المواعيد الطبية — نسخة تجريبية للعرض
        </p>

        <div className="mt-4 rounded-xl bg-slate-100 p-4 text-slate-800">
          عدد الأطباء المتاحين حالياً: <strong>{demoDoctors.length}</strong>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {demoDoctors.map((doc) => (
            <div
              key={doc.id}
              className="rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{doc.name}</h2>
                <p className="text-sm text-slate-600">
                  {doc.specialty} — {doc.city}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-sm font-medium text-slate-700">
                  الكشف: {doc.fee.toLocaleString()} د.ع
                </span>
                <button
                  type="button"
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white"
                >
                  حجز موعد
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
