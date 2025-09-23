import { memo } from 'react';
import LineChart1 from '../components/LineChart1';
import { DoughnutChart } from '../components/DoughnutChart';

const Statistic = () => {
  return (
    <div className='p-10 flex gap-10'>
      <LineChart1/>
      <DoughnutChart/>
    </div>
  );
};

export default memo(Statistic);