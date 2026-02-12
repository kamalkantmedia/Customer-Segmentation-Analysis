import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts";
import { motion } from "framer-motion";

const segmentData = [
  { name: "Premium", value: 35 },
  { name: "Regular", value: 45 },
  { name: "Occasional", value: 20 },
];

const regionData = [
  { region: "North", customers: 1200 },
  { region: "South", customers: 900 },
  { region: "East", customers: 700 },
  { region: "West", customers: 600 },
];

const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

export default function CustomerSegmentationDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-gray-800">Customer Segmentation Analysis</h1>
        <p className="text-gray-600">Understanding customer behavior and groups</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-sm text-gray-500">Total Customers</h2>
            <p className="text-2xl font-semibold">3,400+</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-sm text-gray-500">Premium Users</h2>
            <p className="text-2xl font-semibold">35%</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-sm text-gray-500">Retention Rate</h2>
            <p className="text-2xl font-semibold">78%</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">Customer Segments</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={segmentData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  >
                    {segmentData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Bar Chart */}
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">Customers by Region</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionData}>
                  <XAxis dataKey="region" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="customers" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights */}
      <Card className="rounded-2xl shadow-md mt-6">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-3">Key Insights</h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>Premium customers generate the highest revenue.</li>
            <li>North region has the maximum customer base.</li>
            <li>Occasional users have low engagement.</li>
            <li>Retention rate indicates strong loyalty.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
