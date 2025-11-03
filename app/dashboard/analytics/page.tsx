// export default function AnalyticsPage() {
//   return (
//     <div>
//       <h1 className="text-3xl font-heading font-bold text-foreground mb-8">Analytics</h1>
//       <div className="bg-background rounded-2xl shadow-sm p-12 text-center">
//         <p className="text-foreground-muted">Analytics dashboard coming soon...</p>
//       </div>
//     </div>
//   )
// }
"use client";

import { FaHeart } from "react-icons/fa";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";

const profileImpressions = 6783;
const engagementRate = 15.38;
const postReachData = [
  { name: "Photo post", value: 60 },
  { name: "Video post", value: 30 },
  { name: "Carousel", value: 10 },
];

const postPerformanceData = [
  { date: "1 Jan", photo: 20, video: 10, carousel: 8 },
  { date: "2 Jan", photo: 30, video: 15, carousel: 10 },
  { date: "3 Jan", photo: 10, video: 2, carousel: 8 },
  { date: "4 Jan", photo: 20, video: 30, carousel: 10 },
  { date: "5 Jan", photo: 20, video: 30, carousel: 15 },
  { date: "6 Jan", photo: 10, video: 20, carousel: 10 },
  { date: "7 Jan", photo: 65, video: 45, carousel: 20 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Analytics</h1>

      {/* Header Buttons */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-orange-500 rounded-md font-semibold">Add Metric</button>
          <button className="px-4 py-2 bg-orange-500 rounded-md font-semibold">14 Social Networks</button>
        </div>
        <button className="px-4 py-2 bg-orange-500 rounded-md font-semibold">Export PDF</button>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-900 rounded-xl p-6 text-center">
          <p className="text-gray-400 mb-2">Profile Impressions</p>
          <p className="text-3xl font-bold">{profileImpressions.toLocaleString()}</p>
          <p className="text-green-400 text-sm mt-1">+164 from last period</p>
        </div>

        <div className="bg-gray-900 rounded-xl p-6 text-center">
          <p className="text-gray-400 mb-2">Post Reach by Type</p>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={postReachData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={30}
                  outerRadius={50}
                  fill="#8884d8"
                  label
                >
                  {postReachData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl p-6 text-center">
          <p className="text-gray-400 mb-2">Engagement Rate</p>
          <p className="text-3xl font-bold">{engagementRate}%</p>
          <p className="text-green-400 text-sm mt-1">+2% from last period</p>
        </div>
      </div>

      {/* Post Performance Chart */}
      <div className="bg-gray-900 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Post Performance</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={postPerformanceData}>
            <CartesianGrid stroke="#444" />
            <XAxis dataKey="date" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip contentStyle={{ backgroundColor: "#222", border: "none" }} />
            <Legend />
            <Line type="monotone" dataKey="photo" stroke="#8884d8" />
            <Line type="monotone" dataKey="video" stroke="#82ca9d" />
            <Line type="monotone" dataKey="carousel" stroke="#ffbb28" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Post Details */}
      <div className="bg-gray-900 rounded-xl p-6 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold mb-2">Post Details</h2>
          <p>Total Spend: $1,050.60</p>
          <p>Impressions: 88,999</p>
          <p>Clicks: 1,211</p>
          <p>CPM: $100.01</p>
          <p>Cost per Click: $8.43</p>
          <p>Total Conversions: 14</p>
        </div>
        <button className="px-6 py-3 bg-orange-500 rounded-md font-semibold">Create a report</button>
      </div>
    </div>
  );
}
