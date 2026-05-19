import Chart from './Chart';

export default function MemoryTreemap({ option, height = 360 }: { option: any; height?: number }) {
  return <Chart option={option} style={{ height }} notMerge lazyUpdate />;
}
