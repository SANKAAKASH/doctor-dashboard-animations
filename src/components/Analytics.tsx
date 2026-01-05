import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, Activity, BarChart3, PieChart, LineChart } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useCountUp } from '../hooks/useCountUp';

export default function Analytics() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState({
    totalRevenue: 0,
    monthlyRevenue: 0,
    patientGrowth: 0,
    appointmentRate: 0,
    avgConsultationTime: 0,
    patientSatisfaction: 0,
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Animated counts
  const animatedRevenue = useCountUp(analytics.totalRevenue, 2000);
  const animatedMonthlyRevenue = useCountUp(analytics.monthlyRevenue, 2000);
  const animatedGrowth = useCountUp(analytics.patientGrowth, 2000);

  useEffect(() => {
    if (user) {
      loadAnalytics();
    }
  }, [user, timeRange]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      // Mock analytics data - replace with actual queries
      setAnalytics({
        totalRevenue: 125000,
        monthlyRevenue: 15000,
        patientGrowth: 23,
        appointmentRate: 85,
        avgConsultationTime: 25,
        patientSatisfaction: 4.8,
      });
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const metrics = [
    {
      label: 'Total Revenue',
      value: `$${animatedRevenue.toLocaleString()}`,
      change: '+12.5%',
      trend: 'up',
      icon: <DollarSign className="w-6 h-6" />,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      label: 'Monthly Revenue',
      value: `$${animatedMonthlyRevenue.toLocaleString()}`,
      change: '+8.2%',
      trend: 'up',
      icon: <TrendingUp className="w-6 h-6" />,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'Patient Growth',
      value: `${animatedGrowth}%`,
      change: '+5.1%',
      trend: 'up',
      icon: <Users className="w-6 h-6" />,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      label: 'Appointment Rate',
      value: `${analytics.appointmentRate}%`,
      change: '+2.3%',
      trend: 'up',
      icon: <Calendar className="w-6 h-6" />,
      gradient: 'from-yellow-500 to-orange-500',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-pink-50/50 rounded-3xl -z-10 animate-gradient-shift" />
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-700 animate-fade-in">
            Analytics & Insights
          </h1>
          <p className="text-gray-600 mt-1">Comprehensive analytics and performance metrics</p>
        </div>
        <div className="flex gap-2">
          {(['week', 'month', 'year'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${
                timeRange === range
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-white/50 text-gray-700 hover:bg-white/70'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="group relative glass-card overflow-hidden rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${metric.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className={`bg-gradient-to-br ${metric.gradient} p-3 rounded-xl shadow-lg`}>
                  <div className="text-white">{metric.icon}</div>
                </div>
                {metric.trend === 'up' ? (
                  <TrendingUp className="w-5 h-5 text-green-500" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-500" />
                )}
              </div>
              <p className="text-sm text-gray-600 mb-1">{metric.label}</p>
              <p className="text-2xl font-bold text-gray-900 mb-2">{metric.value}</p>
              <p className="text-xs text-green-500">{metric.change} vs last period</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
              <LineChart className="w-5 h-5 text-blue-600" />
              Revenue Trend
            </h2>
          </div>
          <div className="h-64 relative">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2 w-12">
              <span>$10k</span>
              <span>$7.5k</span>
              <span>$5k</span>
              <span>$2.5k</span>
              <span>$0</span>
            </div>
            {/* Chart area with bars */}
            <div className="ml-14 h-full flex items-end justify-between gap-2 pr-4">
              {[65, 75, 60, 85, 70, 90, 80].map((heightPercent, index) => {
                const maxHeight = 256; // h-64 = 256px
                const barHeight = (heightPercent / 100) * maxHeight;
                const revenueValue = Math.round(heightPercent * 150);
                return (
                  <div key={index} className="flex-1 flex flex-col items-center justify-end h-full">
                    <div
                      className="w-full bg-gradient-to-t from-blue-500 to-cyan-500 rounded-t-lg hover:opacity-80 transition-opacity cursor-pointer relative group"
                      style={{
                        height: `${barHeight}px`,
                        minHeight: '8px',
                        animation: `barGrow 1.2s ease-out forwards`,
                        animationDelay: `${index * 0.15}s`,
                        transformOrigin: 'bottom',
                      }}
                    >
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                        ${revenueValue.toLocaleString()}
                      </div>
                    </div>
                    <span className="text-xs text-gray-600 mt-2">Day {index + 1}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Patient Distribution */}
        <div className="glass-card rounded-2xl p-6 border border-white/20 shadow-xl" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-purple-600" />
              Patient Distribution
            </h2>
          </div>
          <div className="space-y-4">
            {[
              { label: 'New Patients', value: 45, color: 'from-blue-500 to-cyan-500' },
              { label: 'Returning Patients', value: 30, color: 'from-purple-500 to-pink-500' },
              { label: 'Follow-ups', value: 25, color: 'from-yellow-500 to-orange-500' },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                  <span className="text-sm font-bold text-gray-900">{item.value}%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-2000`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-6 border border-white/20 shadow-xl" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Consultation</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.avgConsultationTime} min</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-white/20 shadow-xl" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-yellow-500 to-orange-500 p-3 rounded-xl">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Satisfaction Rate</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.patientSatisfaction}/5.0</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-white/20 shadow-xl" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Growth Rate</p>
              <p className="text-2xl font-bold text-gray-900">+{analytics.patientGrowth}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

