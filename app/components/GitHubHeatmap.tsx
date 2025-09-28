import React from 'react';
import ReactDOM from 'react-dom';
import Calendar from 'react-github-contribution-calendar';


const today = new Date();
const values: Record<string, number> = {};


const getContributionCount = () => {
  const rand = Math.random();
  if (rand < 0.2) return 0;        // 20% empty
  if (rand < 0.4) return 1;        // 20% light
  if (rand < 0.7) return 2;        // 30% medium
  if (rand < 0.9) return 3;        // 20% high
  return 4;                        // 10% very high
};


for (let i = 180; i >= 0; i--) {
  const date = new Date(today);
  date.setDate(date.getDate() - i);
  const dateStr = date.toISOString().split('T')[0];
  values[dateStr] = getContributionCount();
}

const until = today.toISOString().split('T')[0];

// More vibrant color scale from dark to bright green
const panelColors = ['#1a1c1d', '#0d4429', '#006d32', '#26a641', '#39d353'];

export default function GitHubHeatmap() {
  return (
    <div className="w-full px-2 pt-4 pb-2">
      <div className="text-lg font-semibold mb-2 text-green-800">GitHub Contributions</div>
      <div className="w-fit mx-auto overflow-x-auto mt-2">
        <Calendar 
          values={values} 
          until={until}
          panelColors={panelColors}
          weekLabelAttributes={{
            style: {
              fill: '#166534' // text-green-800 equivalent
            }
          }}
          monthLabelAttributes={{
            style: {
              fill: '#166534', // text-green-800 equivalent
              fontSize: '12px',
              fontWeight: 'bold',
              fontFamily: 'system-ui, -apple-system, sans-serif'
            }
          }}
          panelAttributes={{}}
        />
      </div>
    </div>
  );
}