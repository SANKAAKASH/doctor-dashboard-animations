import { useState, useEffect } from 'react';
import { Users, Calendar, UserPlus, TrendingUp, Clock, Pill, Zap, ArrowUpRight, ArrowDownRight, Video } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Appointment } from '../types';
import PatientChart from './PatientChart';
import AppointmentRequestPanel from './AppointmentRequestPanel';
import { useCountUp } from '../hooks/useCountUp';
import { ViewType } from './Dashboard';

interface Stats {
  totalPatients: number;
  todaysPatients: number;
  todaysAppointments: number;
  newPatients: number;
  oldPatients: number;
}

interface DashboardOverviewProps {
  onNavigate?: (view: ViewType) => void;
}

export default function DashboardOverview({ onNavigate }: DashboardOverviewProps = {}) {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats>({
    totalPatients: 0,
    todaysPatients: 0,
    todaysAppointments: 0,
    newPatients: 0,
    oldPatients: 0,
  });
  const [todaysAppointments, setTodaysAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  // Animated counts
  const animatedTotalPatients = useCountUp(stats.totalPatients, 2000);
  const animatedTodaysPatients = useCountUp(stats.todaysPatients, 2000);
  const animatedTodaysAppointments = useCountUp(stats.todaysAppointments, 2000);
  const animatedNewPatients = useCountUp(stats.newPatients, 2000);

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const today = new Date().toISOString().split('T')[0];

      const [patientsRes, appointmentsRes, todaysAppointmentsRes] = await Promise.all([
        supabase.from('patients').select('*').eq('doctor_id', user?.id),
        supabase
          .from('appointments')
          .select('*')
          .eq('doctor_id', user?.id)
          .eq('appointment_date', today),
        supabase
          .from('appointments')
          .select('*, patient:patients(*)')
          .eq('doctor_id', user?.id)
          .eq('appointment_date', today)
          .order('appointment_time', { ascending: true }),
      ]);

      if (patientsRes.data) {
        const total = patientsRes.data.length;
        const newCount = patientsRes.data.filter((p: any) => p.is_new).length;
        const oldCount = total - newCount;

        const todaysPatientsIds = new Set(
          todaysAppointmentsRes.data?.map((a: any) => a.patient_id) || []
        );

        setStats({
          totalPatients: total,
          todaysPatients: todaysPatientsIds.size,
          todaysAppointments: appointmentsRes.data?.length || 0,
          newPatients: newCount,
          oldPatients: oldCount,
        });
      }

      if (todaysAppointmentsRes.data) {
        setTodaysAppointments(todaysAppointmentsRes.data as Appointment[]);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: 'Total Patients',
      value: stats.totalPatients,
      icon: <Users className="w-6 h-6" />,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10',
      change: '+12%',
      trend: 'up',
    },
    {
      label: "Today's Patients",
      value: stats.todaysPatients,
      icon: <UserPlus className="w-6 h-6" />,
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/10 to-emerald-500/10',
      change: '+5%',
      trend: 'up',
    },
    {
      label: "Today's Appointments",
      value: stats.todaysAppointments,
      icon: <Calendar className="w-6 h-6" />,
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      change: '+8%',
      trend: 'up',
    },
    {
      label: 'New Patients',
      value: stats.newPatients,
      icon: <TrendingUp className="w-6 h-6" />,
      gradient: 'from-yellow-500 to-orange-500',
      bgGradient: 'from-yellow-500/10 to-orange-500/10',
      change: '+15%',
      trend: 'up',
    },
  ];

  const quickActions = [
    { label: 'New Appointment', icon: <Calendar className="w-5 h-5" />, color: 'from-blue-500 to-cyan-500', action: 'appointments' },
    { label: 'Add Patient', icon: <UserPlus className="w-5 h-5" />, color: 'from-green-500 to-emerald-500', action: 'patients' },
    { label: 'Write Prescription', icon: <Pill className="w-5 h-5" />, color: 'from-purple-500 to-pink-500', action: 'prescriptions' },
    { label: 'Video Consult', icon: <Video className="w-5 h-5" />, color: 'from-indigo-500 to-blue-500', action: 'video-consultations' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-700';
      case 'ongoing':
        return 'bg-green-100 text-green-700';
      case 'completed':
        return 'bg-gray-100 text-gray-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 relative">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-pink-50/50 rounded-3xl -z-10 animate-gradient-shift" />
      
      <div className="relative">
        <h1 className="text-3xl font-bold text-slate-700 animate-fade-in">
          Dashboard Overview
        </h1>
        <p className="text-gray-600 mt-1 animate-fade-in-delay">Welcome back! Here's what's happening today.</p>
      </div>

      {/* 3D Glassmorphism Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-600 font-medium mb-1">{card.label}</p>
                <p className="text-3xl font-bold text-gray-900 mb-2 transition-all duration-300">
                  {index === 0 ? animatedTotalPatients : 
                   index === 1 ? animatedTodaysPatients :
                   index === 2 ? animatedTodaysAppointments : 
                   animatedNewPatients}
                </p>
                <div className="flex items-center gap-1 text-xs">
                  {card.trend === 'up' ? (
                    <ArrowUpRight className="w-4 h-4 text-green-500" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-red-500" />
                  )}
                  <span className={card.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                    {card.change}
                  </span>
                  <span className="text-gray-500">vs last month</span>
                </div>
              </div>
              <div className={`bg-gradient-to-br ${card.gradient} p-3 rounded-lg`}>
                <div className="text-white">{card.icon}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-700 mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-500" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => onNavigate?.(action.action as ViewType)}
              className="group bg-white border border-gray-200 hover:border-blue-300 p-4 rounded-lg text-gray-700 font-medium shadow-sm hover:shadow-md transition-all duration-200 hover:bg-blue-50"
            >
              <div className="flex flex-col items-center gap-2">
                <div className={`text-blue-600 group-hover:scale-110 transition-transform`}>
                  {action.icon}
                </div>
                <span className="text-sm">{action.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Chart */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <PatientChart
              newPatients={stats.newPatients}
              oldPatients={stats.oldPatients}
              totalPatients={stats.totalPatients}
            />
          </div>
        </div>

        {/* Today's Appointments */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Today's Appointments
              </h2>
              <span className="text-sm text-gray-600 bg-white/50 px-3 py-1 rounded-full">{new Date().toLocaleDateString()}</span>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
              {todaysAppointments.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <div className="relative inline-block">
                    <Calendar className="w-16 h-16 mx-auto mb-3 text-gray-300 animate-pulse" />
                    <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full" />
                  </div>
                  <p>No appointments scheduled for today</p>
                </div>
              ) : (
                todaysAppointments.map((appointment, index) => (
                  <div
                    key={appointment.id}
                    className="group relative glass-card flex items-center justify-between p-4 rounded-xl border border-white/20 hover:border-blue-400/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                    style={{ 
                      background: 'rgba(255,255,255,0.05)',
                      backdropFilter: 'blur(10px)',
                      animationDelay: `${index * 50}ms`
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                          <Clock className="w-6 h-6 text-white" />
                        </div>
                        <div className="absolute inset-0 bg-blue-500/30 blur-xl rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {appointment.patient?.full_name || 'Unknown Patient'}
                        </p>
                        <p className="text-sm text-gray-600">{appointment.reason || 'General checkup'}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{appointment.appointment_time}</p>
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(
                          appointment.status
                        )}`}
                      >
                        {appointment.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <AppointmentRequestPanel onUpdate={loadDashboardData} />
    </div>
  );
}
