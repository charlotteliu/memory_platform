export default function RecommendationCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className='bg-slate-900 border border-slate-800 rounded p-3 text-sm'>
      <div className='font-semibold mb-2'>{title}</div>
      {children}
    </div>
  );
}
