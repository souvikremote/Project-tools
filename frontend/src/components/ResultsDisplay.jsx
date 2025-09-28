import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

function ResultsDisplay({ result }) {
  if (!result) {
    return (
      <div className="bg-white p-6 rounded-lg shadow text-center">
        <h2 className="text-xl font-semibold text-gray-700">Your results will appear here.</h2>
        <p className="text-gray-500 mt-2">Fill out the form and click "Calculate" to see your estimated cost of living.</p>
      </div>
    );
  }

  const pieData = Object.entries(result.breakdown).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1), // Capitalize
    value: parseFloat(value),
  }));

  const confidenceColor = result.confidence === 'Official' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800';

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Estimated Monthly Cost</h2>
          <p className="text-4xl font-extrabold text-cta-blue mt-1">₹{result.monthlyTotal}</p>
        </div>
        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${confidenceColor}`}>
          {result.confidence}
        </span>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Cost Breakdown</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pieData.map((item, index) => (
            <div key={index} className="bg-gray-50 p-3 rounded-md flex justify-between items-center">
              <span className="font-medium">{item.name}</span>
              <span className="font-bold">₹{item.value.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4 text-center">Expense Distribution</h3>
        <div className="w-full h-64">
          <PieChart width={400} height={250} className="mx-auto">
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={(entry) => `${entry.name}: ${((entry.percent) * 100).toFixed(0)}%`}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4 text-center">Category Comparison</h3>
        <div className="w-full h-64">
            <BarChart width={400} height={250} data={pieData} className="mx-auto">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#8884d8">
                    {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Bar>
            </BarChart>
        </div>
      </div>

      <div className="mt-8 text-xs text-gray-500 text-center">
        <p>Data last updated: {new Date(result.timestamp).toLocaleDateString()}</p>
        <p>Sources: {result.sources.join(', ')}</p>
      </div>
    </div>
  );
}

export default ResultsDisplay;