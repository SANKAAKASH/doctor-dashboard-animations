import { useState, useEffect } from 'react';
import { Video, Plus, Phone, Calendar, Clock, User, Mic, MicOff, VideoIcon, VideoOff } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Consultation {
  id: string;
  patient_name: string;
  scheduled_time: string;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  duration?: number;
  type: 'video' | 'audio';
}

export default function VideoConsultations() {
  const { user } = useAuth();
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [selectedConsultation, setSelectedConsultation] = useState<Consultation | null>(null);
  const [isInCall, setIsInCall] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadConsultations();
    }
  }, [user]);

  const loadConsultations = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual query
      const mockConsultations: Consultation[] = [
        {
          id: '1',
          patient_name: 'John Doe',
          scheduled_time: '2024-01-16T10:00:00',
          status: 'scheduled',
          type: 'video',
        },
        {
          id: '2',
          patient_name: 'Jane Smith',
          scheduled_time: '2024-01-16T14:30:00',
          status: 'scheduled',
          type: 'audio',
        },
        {
          id: '3',
          patient_name: 'Mike Johnson',
          scheduled_time: '2024-01-15T09:00:00',
          status: 'completed',
          duration: 25,
          type: 'video',
        },
      ];
      setConsultations(mockConsultations);
    } catch (error) {
      console.error('Error loading consultations:', error);
    } finally {
      setLoading(false);
    }
  };

  const startConsultation = (consultation: Consultation) => {
    setSelectedConsultation(consultation);
    setIsInCall(true);
  };

  const endConsultation = () => {
    setIsInCall(false);
    setSelectedConsultation(null);
    setMicMuted(false);
    setVideoOff(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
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

  if (isInCall && selectedConsultation) {
    return (
      <div className="relative h-[calc(100vh-200px)] rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800">
          {/* Video Call Interface */}
          <div className="h-full flex flex-col">
            {/* Patient Video */}
            <div className="flex-1 flex items-center justify-center bg-gray-900 relative">
              <div className="text-center text-white">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-16 h-16 text-white" />
                </div>
                <p className="text-xl font-semibold">{selectedConsultation.patient_name}</p>
                <p className="text-gray-400 mt-2">Video Consultation</p>
              </div>
            </div>

            {/* Controls */}
            <div className="glass-card p-6 border-t border-white/20" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(20px)' }}>
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setMicMuted(!micMuted)}
                  className={`p-4 rounded-full transition-all ${
                    micMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-white/20 hover:bg-white/30'
                  } text-white`}
                >
                  {micMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
                <button
                  onClick={() => setVideoOff(!videoOff)}
                  className={`p-4 rounded-full transition-all ${
                    videoOff ? 'bg-red-500 hover:bg-red-600' : 'bg-white/20 hover:bg-white/30'
                  } text-white`}
                >
                  {videoOff ? <VideoOff className="w-6 h-6" /> : <VideoIcon className="w-6 h-6" />}
                </button>
                <button
                  onClick={endConsultation}
                  className="p-4 rounded-full bg-red-500 hover:bg-red-600 text-white transition-all"
                >
                  <Phone className="w-6 h-6 rotate-[135deg]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-700 animate-fade-in">
            Video Consultations
          </h1>
          <p className="text-gray-600 mt-1">Manage virtual consultations with patients</p>
        </div>
        <button className="group relative flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 transform overflow-hidden">
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          <Plus className="w-5 h-5 relative z-10" />
          <span className="relative z-10 font-medium">Schedule Consultation</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Consultations */}
        <div className="lg:col-span-2">
          <div className="glass-card rounded-2xl shadow-xl border border-white/20 p-6" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}>
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Upcoming Consultations
            </h2>
            <div className="space-y-4">
              {consultations
                .filter((c) => c.status === 'scheduled')
                .map((consultation, index) => (
                  <div
                    key={consultation.id}
                    className="group relative glass-card p-4 rounded-xl border border-white/20 hover:border-blue-400/50 hover:shadow-xl transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      backdropFilter: 'blur(10px)',
                      animationDelay: `${index * 50}ms`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl shadow-lg">
                          {consultation.type === 'video' ? (
                            <Video className="w-6 h-6 text-white" />
                          ) : (
                            <Phone className="w-6 h-6 text-white" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{consultation.patient_name}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                            <Clock className="w-4 h-4" />
                            {new Date(consultation.scheduled_time).toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => startConsultation(consultation)}
                        className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all hover:scale-105"
                      >
                        Start
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Recent Consultations */}
        <div className="lg:col-span-1">
          <div className="glass-card rounded-2xl shadow-xl border border-white/20 p-6" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}>
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Video className="w-5 h-5 text-purple-600" />
              Recent
            </h2>
            <div className="space-y-3">
              {consultations
                .filter((c) => c.status === 'completed')
                .map((consultation) => (
                  <div
                    key={consultation.id}
                    className="p-3 bg-white/50 rounded-xl border border-white/30"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{consultation.patient_name}</p>
                        <p className="text-xs text-gray-600">
                          {consultation.duration} min
                        </p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(consultation.status)}`}>
                        {consultation.status}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

