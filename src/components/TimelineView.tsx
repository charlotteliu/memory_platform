import Chart from './Chart';

export default function TimelineView({ option, height = 420 }: { option: any; height?: number }) {
  return <Chart option={option} style={{ height }} notMerge lazyUpdate />;
}
