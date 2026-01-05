import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Pill,
  FileStack,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  LogOut,
  BarChart3,
  FlaskConical,
  Video,
} from 'lucide-react';
import { ViewType } from './Dashboard';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

interface NavItem {
  id: ViewType;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: 'patients', label: 'Patients', icon: <Users className="w-5 h-5" /> },
  { id: 'appointments', label: 'Appointments', icon: <Calendar className="w-5 h-5" /> },
  { id: 'video-consultations', label: 'Video Consult', icon: <Video className="w-5 h-5" /> },
  { id: 'notes', label: 'Doctor Notes', icon: <FileText className="w-5 h-5" /> },
  { id: 'prescriptions', label: 'Prescriptions', icon: <Pill className="w-5 h-5" /> },
  { id: 'reports', label: 'Medical Reports', icon: <FileStack className="w-5 h-5" /> },
  { id: 'lab-results', label: 'Lab Results', icon: <FlaskConical className="w-5 h-5" /> },
  { id: 'payments', label: 'Payments', icon: <CreditCard className="w-5 h-5" /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
];

export default function Sidebar({ currentView, onViewChange, collapsed, onToggleCollapse }: SidebarProps) {
  const { signOut } = useAuth();

  return (
    <aside
      className={`fixed left-0 top-0 h-screen glass-card border-r border-white/20 transition-all duration-300 z-50 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
      style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}
    >
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
              <div className="relative group">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all">
                  <Stethoscope className="w-6 h-6 text-white" />
                </div>
                <div className="absolute inset-0 bg-blue-500/30 blur-xl rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              {!collapsed && (
                <div>
                  <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">MediCare</h1>
                  <p className="text-xs text-gray-600">Doctor Portal</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`group relative w-full flex items-center gap-3 px-6 py-3 transition-all rounded-xl mx-2 ${
                currentView === item.id
                  ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-600 border-l-4 border-blue-500 shadow-lg'
                  : 'text-gray-700 hover:bg-white/10'
              } ${collapsed ? 'justify-center' : ''}`}
              title={collapsed ? item.label : ''}
            >
              <div className={`transition-transform ${currentView === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                {item.icon}
              </div>
              {!collapsed && <span className="font-medium">{item.label}</span>}
              {currentView === item.id && (
                <div className="absolute inset-0 bg-blue-500/10 blur-xl rounded-xl" />
              )}
            </button>
          ))}
        </nav>

        <div className="border-t border-white/20 p-4">
          <button
            onClick={() => signOut()}
            className={`group relative w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-500/10 rounded-xl transition-all ${
              collapsed ? 'justify-center' : ''
            }`}
            title={collapsed ? 'Logout' : ''}
          >
            <div className="p-1.5 bg-red-500/10 rounded-lg group-hover:bg-red-500/20 transition-colors">
              <LogOut className="w-5 h-5" />
            </div>
            {!collapsed && <span className="font-medium">Logout</span>}
          </button>

          <button
            onClick={onToggleCollapse}
            className="w-full flex items-center justify-center gap-2 mt-2 px-4 py-2 text-gray-600 hover:bg-white/10 rounded-xl transition-all group"
          >
            <div className="p-1.5 bg-gray-500/10 rounded-lg group-hover:bg-gray-500/20 transition-colors">
              {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </div>
          </button>
        </div>
      </div>
    </aside>
  );
}
