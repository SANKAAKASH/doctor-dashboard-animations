import { useState, useEffect } from 'react';
import { Pill as PrescriptionIcon, Plus, Download, X, Search } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Prescription, Patient, Medication } from '../types';

export default function Prescriptions() {
  const { user } = useAuth();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [medications, setMedications] = useState<Medication[]>([
    { name: '', dosage: '', frequency: '', duration: '' },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadPrescriptions();
      loadPatients();
    }
  }, [user]);

  const loadPrescriptions = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('prescriptions')
      .select('*, patient:patients(*)')
      .eq('doctor_id', user?.id)
      .order('created_at', { ascending: false });

    if (data) {
      setPrescriptions(data as Prescription[]);
    }
    setLoading(false);
  };

  const loadPatients = async () => {
    const { data } = await supabase
      .from('patients')
      .select('*')
      .eq('doctor_id', user?.id);

    if (data) {
      setPatients(data);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    await supabase.from('prescriptions').insert({
      doctor_id: user?.id,
      patient_id: formData.get('patient_id') as string,
      diagnosis: formData.get('diagnosis') as string,
      instructions: formData.get('instructions') as string,
      medications: medications.filter((m) => m.name.trim() !== ''),
    });

    setShowAddModal(false);
    setMedications([{ name: '', dosage: '', frequency: '', duration: '' }]);
    loadPrescriptions();
  };

  const addMedication = () => {
    setMedications([...medications, { name: '', dosage: '', frequency: '', duration: '' }]);
  };

  const removeMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const updateMedication = (index: number, field: keyof Medication, value: string) => {
    const updated = [...medications];
    updated[index] = { ...updated[index], [field]: value };
    setMedications(updated);
  };

  const filteredPrescriptions = prescriptions.filter(
    (p) =>
      p.patient?.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <h1 className="text-3xl font-bold text-slate-700 animate-fade-in">Prescriptions</h1>
          <p className="text-gray-600 mt-1">Manage patient prescriptions</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="group relative flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 transform overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          <Plus className="w-5 h-5 relative z-10" />
          <span className="relative z-10 font-medium">New Prescription</span>
        </button>
      </div>

      <div className="glass-card rounded-2xl shadow-xl border border-white/20 p-6" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}>
        <div className="mb-6">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prescriptions..."
              className="w-full pl-10 pr-4 py-2.5 bg-white/50 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400/50 outline-none transition-all hover:bg-white/70"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPrescriptions.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500">
              <PrescriptionIcon className="w-16 h-16 mx-auto mb-3 text-gray-300" />
              <p>No prescriptions found</p>
            </div>
          ) : (
            filteredPrescriptions.map((prescription, index) => (
              <div
                key={prescription.id}
                onClick={() => setSelectedPrescription(prescription)}
                className="group relative glass-card p-4 rounded-xl border border-white/20 hover:border-blue-400/50 hover:shadow-xl transition-all cursor-pointer transform hover:scale-105"
                style={{ 
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  animationDelay: `${index * 50}ms`
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{prescription.patient?.full_name}</h3>
                    <p className="text-sm text-gray-600">{new Date(prescription.created_at).toLocaleDateString()}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert('Download functionality would be implemented here');
                    }}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-600 font-medium">Diagnosis</p>
                    <p className="text-sm text-gray-900">{prescription.diagnosis}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium">Medications</p>
                    <p className="text-sm text-gray-900">{prescription.medications.length} item(s)</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">New Prescription</h2>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setMedications([{ name: '', dosage: '', frequency: '', duration: '' }]);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Patient *</label>
                <select
                  name="patient_id"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                >
                  <option value="">Select a patient</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.full_name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Diagnosis *</label>
                <input
                  type="text"
                  name="diagnosis"
                  required
                  placeholder="e.g., Common cold, Hypertension..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-gray-700">Medications *</label>
                  <button
                    type="button"
                    onClick={addMedication}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    + Add Medication
                  </button>
                </div>
                <div className="space-y-3">
                  {medications.map((med, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-3">
                      <div className="flex items-start justify-between">
                        <h4 className="text-sm font-medium text-gray-900">Medication {index + 1}</h4>
                        {medications.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeMedication(index)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Medicine name"
                          value={med.name}
                          onChange={(e) => updateMedication(index, 'name', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                          required
                        />
                        <input
                          type="text"
                          placeholder="Dosage (e.g., 500mg)"
                          value={med.dosage}
                          onChange={(e) => updateMedication(index, 'dosage', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                          required
                        />
                        <input
                          type="text"
                          placeholder="Frequency (e.g., Twice daily)"
                          value={med.frequency}
                          onChange={(e) => updateMedication(index, 'frequency', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                          required
                        />
                        <input
                          type="text"
                          placeholder="Duration (e.g., 7 days)"
                          value={med.duration}
                          onChange={(e) => updateMedication(index, 'duration', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                          required
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions</label>
                <textarea
                  name="instructions"
                  rows={3}
                  placeholder="Any special instructions for the patient..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                  Create Prescription
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setMedications([{ name: '', dosage: '', frequency: '', duration: '' }]);
                  }}
                  className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedPrescription && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Prescription Details</h2>
              <button
                onClick={() => setSelectedPrescription(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <p className="text-sm text-gray-600">Patient</p>
                <p className="text-lg font-semibold text-gray-900">{selectedPrescription.patient?.full_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-medium text-gray-900">
                  {new Date(selectedPrescription.created_at).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Diagnosis</p>
                <p className="font-medium text-gray-900">{selectedPrescription.diagnosis}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-3">Medications</p>
                <div className="space-y-3">
                  {selectedPrescription.medications.map((med, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">{med.name}</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-gray-600">Dosage:</span>{' '}
                          <span className="text-gray-900">{med.dosage}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Frequency:</span>{' '}
                          <span className="text-gray-900">{med.frequency}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-gray-600">Duration:</span>{' '}
                          <span className="text-gray-900">{med.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {selectedPrescription.instructions && (
                <div>
                  <p className="text-sm text-gray-600 mb-2">Special Instructions</p>
                  <p className="text-gray-900">{selectedPrescription.instructions}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
