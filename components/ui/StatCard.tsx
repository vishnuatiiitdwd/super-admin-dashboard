// import React from 'react';
// import { StatCardProps } from '@/types';

// export const StatCard = ({ data }: { data: StatCardProps }) => (
//   <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
//     <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">{data.icon}</div>
//     <div className="min-w-0">
//       <p className="text-xs font-medium text-slate-500 mb-1 truncate">{data.title}</p>
//       <div className="flex items-baseline gap-2 flex-wrap">
//         <h3 className="text-xl font-bold text-slate-800">{data.value}</h3>
//         <span className={`text-xs font-medium flex items-center ${data.trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
//             {data.trend === 'up' ? '▲' : '▼'} {data.change}
//         </span>
//       </div>
//     </div>
//   </div>
// );

// export default StatCard;

import React from 'react';
import { StatCardProps } from '@/types';

export const StatCard = ({ data }: { data: StatCardProps }) => {
  const isUp = data.trend === 'up';

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm 
                    flex items-start gap-4 hover:shadow-lg transition-all duration-200">

      <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
        {data.icon}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-slate-500 mb-1 truncate uppercase tracking-wide">
          {data.title}
        </p>

        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-2xl font-bold text-slate-800 leading-tight">
            {data.value}
          </h3>

          <span
            className={`text-xs font-semibold flex items-center gap-1 px-2 py-0.5 rounded-md 
              ${isUp ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'}`}
          >
            {isUp ? '▲' : '▼'} {data.change}
          </span>
        </div>
      </div>

    </div>
  );
};

export default StatCard;
