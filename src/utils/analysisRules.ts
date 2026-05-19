import { FileRecord } from '../types';
export const riskSummary=(files:FileRecord[])=>files.slice().sort((a,b)=>b.coldKB-a.coldKB).slice(0,5).map(f=>`${f.filename} has ${(f.coldKB/1024).toFixed(1)}MB cold, never-accessed ratio ${((f.neverAccessedKB/f.sizeKB)*100).toFixed(0)}%.`);
