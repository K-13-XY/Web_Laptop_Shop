import React, { useState, useEffect } from 'react';
import { fetchDashboardStats } from '../../services/adminDashboardService';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchDashboardStats();
        setStats(data);
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
        setError("Không thể tải dữ liệu thống kê. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  // Chuẩn bị dữ liệu cho biểu đồ Cột (Doanh thu theo tháng)
  const revenueData = stats?.revenueByMonth?.map(item => ({
    name: `Tháng ${item.month}`,
    revenue: item.revenue
  })) || [];

  // Chuẩn bị dữ liệu cho biểu đồ Tròn (Trạng thái đơn hàng)
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];
  const statusData = stats?.orderStatusCounts?.map(item => ({
    name: item.status,
    value: item.count
  })) || [];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Tổng quan hệ thống</h1>
      
      {/* Thẻ thống kê */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-600 hover:shadow-md transition">
          <p className="text-sm font-semibold text-gray-500 uppercase">Tổng Doanh thu</p>
          <p className="text-3xl font-extrabold text-gray-800 mt-2">{formatCurrency(stats?.totalRevenue || 0)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-amber-500 hover:shadow-md transition">
          <p className="text-sm font-semibold text-gray-500 uppercase">Đơn hàng chờ duyệt</p>
          <p className="text-3xl font-extrabold text-gray-800 mt-2">{stats?.ordersPending || 0}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-emerald-500 hover:shadow-md transition">
          <p className="text-sm font-semibold text-gray-500 uppercase">Tổng Khách hàng</p>
          <p className="text-3xl font-extrabold text-gray-800 mt-2">{stats?.totalUsers || 0}</p>
        </div>
      </div>

      {/* Khu vực biểu đồ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        
        {/* Biểu đồ Doanh Thu (BarChart) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <i className="fa-solid fa-chart-simple text-blue-500"></i> Doanh thu năm nay
          </h2>
          <div className="h-80">
            {revenueData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" tick={{fill: '#6B7280'}} axisLine={false} tickLine={false} />
                  <YAxis 
                    tickFormatter={(value) => new Intl.NumberFormat('vi-VN', { notation: "compact" }).format(value)}
                    tick={{fill: '#6B7280'}} axisLine={false} tickLine={false} 
                  />
                  <RechartsTooltip 
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend wrapperStyle={{ paddingTop: '20px' }} />
                  <Bar dataKey="revenue" name="Doanh thu" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={50} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">Chưa có dữ liệu doanh thu</div>
            )}
          </div>
        </div>

        {/* Biểu đồ Trạng thái Đơn hàng (PieChart) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
             <i className="fa-solid fa-chart-pie text-purple-500"></i> Tỷ lệ trạng thái đơn hàng
          </h2>
          <div className="h-80">
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    outerRadius={100}
                    innerRadius={60}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    paddingAngle={2}
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend wrapperStyle={{ paddingTop: '20px' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">Chưa có đơn hàng nào</div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;