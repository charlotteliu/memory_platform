import Chart from './Chart';

export default function MemorySunburst({ option, height = 360 }: { option: any; height?: number }) {
  return <Chart option={option} style={{ height }} notMerge lazyUpdate />;
}
