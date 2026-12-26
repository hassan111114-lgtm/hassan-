import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let doctorsCount = 0;
  try {
    doctorsCount = await prisma.doctor.count();
  } catch {
    doctorsCount = 0;
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">منصة سند (Sanad)</h1>
        <p className="mt-2 text-slate-600">
          منصة حجز المواعيد الطبية — جاهزة للربط مع قاعدة البيانات.
        </p>
        <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
          عدد الأطباء المسجلين حالياً: <strong>{doctorsCount}</strong>
        </div>
      </div>
    </main>
  );
}
