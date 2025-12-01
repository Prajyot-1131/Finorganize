"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// Colors for charts
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function AdminStats({ stats, accountsByType }) {
  // Prepare data for the Pie Chart (Account Types)
  const pieData = accountsByType.map((item) => ({
    name: item.type,
    value: item._count.type,
  }));

  // Mock data for the Bar Chart (Transaction Volume)
  // In a real app, you would fetch this historical data from your database
  // grouping by month or day. For now, we'll use placeholder data to show the UI.
  const monthlyData = [
    { name: "Jan", users: 40, transactions: 2400 },
    { name: "Feb", users: 30, transactions: 1398 },
    { name: "Mar", users: 20, transactions: 9800 },
    { name: "Apr", users: 27, transactions: 3908 },
    { name: "May", users: 18, transactions: 4800 },
    { name: "Jun", users: 23, transactions: 3800 },
    { name: "Jul", users: 34, transactions: 4300 },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      {/* Bar Chart: Monthly Activity */}
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Platform Activity (Last 7 Months)</CardTitle>
        </CardHeader>
        <CardContent className="pl-2">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip
                  cursor={{ fill: "transparent" }}
                  contentStyle={{ borderRadius: "8px" }}
                />
                <Legend />
                <Bar dataKey="transactions" fill="#8884d8" name="Volume ($)" radius={[4, 4, 0, 0]} />
                {/* You can add a second bar for users if you scale the Y-axis or use a composed chart */}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Pie Chart: Account Distribution */}
      <Card className="col-span-3">
        <CardHeader>
          <CardTitle>Account Types Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}