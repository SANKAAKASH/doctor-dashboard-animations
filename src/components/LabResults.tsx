import { useState, useEffect } from 'react';
import { FlaskConical, Plus, Download, Search, FileText, Calendar, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface LabResult {
  id: string;
  patient_name: string;
  test_type: string;
  test_date: string;
  status: 'pending' | 'completed' | 'abnormal';
  results?: string;
  notes?: string;
}

export default function LabResults() {
  const { user } = useAuth();
  const [labResults, setLabResults] = useState<LabResult[]>([]);
  const [filteredResults, setFilteredResults] = useState<LabResult[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadLabResults();
    }
  }, [user]);

  useEffect(() => {
    let filtered = labResults;
    if (statusFilter !== 'all') {
      filtered = filtered.filter((r) => r.status === statusFilter);
    }
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (r) =>
          r.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          r.test_type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredResults(filtered);
  }, [searchQuery, statusFilter, labResults]);

  const loadLabResults = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual query
      const mockResults: LabResult[] = [
        {
          id: '1',
          patient_name: 'John Doe',
          test_type: 'Blood Test',
          test_date: '2024-01-15',
          status: 'completed',
          results: 'Normal',
        },
        {
          id: '2',
          patient_name: 'Jane Smith',
          test_type: 'X-Ray',
          test_date: '2024-01-14',
          status: 'abnormal',
          results: 'Requires follow-up',
        },
        {
          id: '3',
          patient_name: 'Mike Johnson',
          test_type: 'MRI Scan',
          test_date: '2024-01-16',
          status: 'pending',
        },
      ];
      setLabResults(mockResults);
      setFilteredResults(mockResults);
    } catch (error) {
      console.error('Error loading lab results:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'abnormal':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'abnormal':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Calendar className="w-5 h-5 text-yellow-600" />;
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-700 animate-fade-in">
            Lab Results
          </h1>
          <p className="text-gray-600 mt-1">Manage and review laboratory test results</p>
        </div>
        <button className="group relative flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 transform overflow-hidden">
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          <Plus className="w-5 h-5 relative z-10" />
          <span className="relative z-10 font-medium">New Lab Request</span>
        </button>
      </div>

      <div className="glass-card rounded-2xl shadow-xl border border-white/20 p-6" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}>
        <div className="space-y-4 mb-6">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lab results..."
              className="w-full pl-10 pr-4 py-2.5 bg-white/50 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400/50 outline-none transition-all hover:bg-white/70"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {['all', 'pending', 'completed', 'abnormal'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  statusFilter === status
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                    : 'bg-white/50 text-gray-700 hover:bg-white/70'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResults.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500">
              <FlaskConical className="w-16 h-16 mx-auto mb-3 text-gray-300" />
              <p>No lab results found</p>
            </div>
          ) : (
            filteredResults.map((result, index) => (
              <div
                key={result.id}
                className="group relative glass-card p-4 rounded-xl border border-white/20 hover:border-blue-400/50 hover:shadow-xl transition-all cursor-pointer transform hover:scale-105"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                      <FlaskConical className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{result.patient_name}</h3>
                      <p className="text-sm text-gray-600">{result.test_type}</p>
                    </div>
                  </div>
                  <div className={`p-2 rounded-lg border ${getStatusColor(result.status)}`}>
                    {getStatusIcon(result.status)}
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {new Date(result.test_date).toLocaleDateString()}
                  </div>
                  {result.results && (
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Results:</p>
                      <p className="text-sm font-medium text-gray-900">{result.results}</p>
                    </div>
                  )}
                  <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors text-sm font-medium">
                    <Download className="w-4 h-4" />
                    Download Report
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

