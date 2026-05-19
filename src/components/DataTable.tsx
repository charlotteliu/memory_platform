import React, { useMemo, useState } from 'react';

export default function DataTable({
  columns,
  data
}: {
  columns: { key: string; label: string; render?: (v: any, r: any) => React.ReactNode }[];
  data: any[];
}) {
  const defaultSort = columns[0]?.key ?? '';
  const [sortKey, setSortKey] = useState(defaultSort);
  const [desc, setDesc] = useState(true);

  const rows = useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const av = a?.[sortKey];
      const bv = b?.[sortKey];
      if (av === bv) return 0;
      return (av > bv ? 1 : -1) * (desc ? -1 : 1);
    });
  }, [data, sortKey, desc]);

  if (columns.length === 0) {
    return <div className='text-slate-500 text-sm p-3 bg-slate-900 rounded border border-slate-800'>No rows</div>;
  }

  return (
    <div className='overflow-auto bg-slate-900 rounded border border-slate-800'>
      <table className='min-w-full text-xs'>
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                className='p-2 text-left cursor-pointer text-slate-300'
                onClick={() => {
                  setDesc(sortKey === c.key ? !desc : true);
                  setSortKey(c.key);
                }}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className='border-t border-slate-800'>
              {columns.map((c) => (
                <td key={c.key} className='p-2'>
                  {c.render ? c.render(r[c.key], r) : String(r[c.key] ?? '-')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
