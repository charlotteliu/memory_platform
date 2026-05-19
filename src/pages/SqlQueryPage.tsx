import { useState } from 'react';
import { fileRecords, pageRecords } from '../data/mockData';
import DataTable from '../components/DataTable';

const templates = [
  `SELECT filename, SUM(coldKB) AS coldKB FROM file_records GROUP BY filename ORDER BY coldKB DESC LIMIT 50;`,
  `SELECT filename, COUNT(*) * 4 AS never_accessed_kb FROM page_records WHERE abitOnCount = 0 AND fsAccessCount = 0 GROUP BY filename ORDER BY never_accessed_kb DESC;`,
  `SELECT filename, COUNT(*) AS refault_pages FROM page_lifecycle WHERE reclaim_ts IS NOT NULL AND refault_ts - reclaim_ts < 5000 GROUP BY filename ORDER BY refault_pages DESC;`,
  `SELECT app, packageName, filename, coldKB, neverAccessedKB FROM file_records WHERE app = 'SceneBoard' ORDER BY coldKB DESC;`
];

export default function SqlQueryPage() {
  const [sql, setSql] = useState(templates[0]);
  const [rows, setRows] = useState<any[]>([]);

  const run = () => {
    if (sql.includes('never_accessed')) {
      const agg = pageRecords
        .filter((p) => p.abitOnCount === 0 && p.fsAccessCount === 0)
        .reduce((m, p) => ((m[p.filename] = (m[p.filename] || 0) + 4), m), {} as Record<string, number>);
      setRows(Object.entries(agg).slice(0, 20).map(([filename, never_accessed_kb]) => ({ filename, never_accessed_kb })));
      return;
    }
    if (sql.includes('SceneBoard')) {
      setRows(fileRecords.filter((f) => f.app === 'SceneBoard').slice(0, 20));
      return;
    }
    setRows(fileRecords.slice(0, 20));
  };

  return <div className='space-y-3'><div className='flex gap-2'>{templates.map((t, i) => <button className='px-2 py-1 bg-slate-800 rounded text-xs' key={i} onClick={() => setSql(t)}>Template {i + 1}</button>)}</div><textarea value={sql} onChange={(e) => setSql(e.target.value)} className='w-full h-40 bg-slate-900 border border-slate-700 p-2' /><button onClick={run} className='bg-blue-600 px-3 py-1 rounded'>Run Query</button><DataTable columns={rows[0] ? Object.keys(rows[0]).map((k) => ({ key: k, label: k })) : []} data={rows} /></div>;
}
