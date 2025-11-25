import React, { useState, useEffect } from 'react';
import { companiesAPI, appointmentsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Search, Filter, Calendar, Clock, User, Building } from 'lucide-react';

interface Company {
  id: number;
  name: string;
  description: string;
  services: Service[];
  specialists: Specialist[];
}

interface Service {
  id: number;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
  category: Category;
}

interface Category {
  id: number;
  name: string;
}

interface Specialist {
  id: number;
  firstName: string;
  lastName: string;
  specialization: string;
  workingHours: WorkingHours[];
}

interface WorkingHours {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

const Booking: React.FC = () => {
  const { user } = useAuth();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedSpecialist, setSelectedSpecialist] = useState<Specialist | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadCompanies();
  }, []);

  useEffect(() => {
    if (selectedSpecialist && selectedDate) {
      loadAvailableSlots();
    }
  }, [selectedSpecialist, selectedDate]);

  const loadCompanies = async () => {
    try {
      // In a real app, you'd fetch companies from API
      // For demo, we'll use mock data
      const response = await companiesAPI.getAllCategories();
      // Mock companies data for demo
      setCompanies([
        {
          id: 1,
          name: 'MedLife',
          description: 'Clinica medicală de top',
          services: [
            {
              id: 1,
              name: 'Consultatie Cardiologie',
              description: 'Consultatie specializată cardiologie',
              durationMinutes: 30,
              price: 200,
              category: { id: 1, name: 'Medical' }
            }
          ],
          specialists: [
            {
              id: 1,
              firstName: 'Ion',
              lastName: 'Popescu',
              specialization: 'Cardiolog',
              workingHours: []
            }
          ]
        }
      ]);
    } catch (error) {
      console.error('Error loading companies:', error);
    }
  };

  const loadAvailableSlots = async () => {
    if (!selectedSpecialist || !selectedDate) return;

    setIsLoading(true);
    try {
      const response = await appointmentsAPI.getAvailableSlots(
        selectedSpecialist.id,
        selectedDate
      );
      setAvailableSlots(response.data);
    } catch (error) {
      console.error('Error loading slots:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookAppointment = async () => {
    if (!selectedService || !selectedSpecialist || !selectedDate || !selectedSlot) {
      alert('Te rugăm completează toate câmpurile');
      return;
    }

    if (!user) {
      alert('Trebuie să fii autentificat pentru a face o rezervare');
      return;
    }

    try {
      const appointmentData = {
        serviceId: selectedService.id,
        specialistId: selectedSpecialist.id,
        appointmentDate: selectedDate,
        startTime: selectedSlot,
        notes: ''
      };

      await appointmentsAPI.createAppointment(appointmentData);
      alert('Rezervare creată cu succes!');
      // Reset form
      setSelectedService(null);
      setSelectedSpecialist(null);
      setSelectedDate('');
      setSelectedSlot('');
      setAvailableSlots([]);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Eroare la crearea rezervării');
    }
  };

  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.services.some(service =>
      service.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">Rezervări Online</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Alege serviciul, specialistul și ora care ți se potrivesc
        </p>
      </div>

      {/* Search Bar */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Caută companii sau servicii..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <button className="btn-secondary">
            <Filter className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Companies List */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Companii</h2>
          <div className="space-y-3">
            {filteredCompanies.map((company) => (
              <div
                key={company.id}
                className={`card cursor-pointer transition-all ${
                  selectedCompany?.id === company.id
                    ? 'border-primary-500 ring-2 ring-primary-500 ring-opacity-50'
                    : 'hover:border-gray-300'
                }`}
                onClick={() => setSelectedCompany(company)}
              >
                <div className="flex items-center space-x-3">
                  <Building className="h-8 w-8 text-primary-600" />
                  <div>
                    <div className="font-medium text-gray-900">{company.name}</div>
                    <div className="text-sm text-gray-600">{company.description}</div>
                    <div className="text-xs text-gray-500">
                      {company.services.length} servicii • {company.specialists.length} specialiști
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Detalii Rezervare</h2>
            
            <div className="space-y-6">
              {/* Service Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Serviciu
                </label>
                <select
                  value={selectedService?.id || ''}
                  onChange={(e) => {
                    const service = selectedCompany?.services.find(s => s.id === parseInt(e.target.value));
                    setSelectedService(service || null);
                  }}
                  className="input-field"
                >
                  <option value="">Alege un serviciu</option>
                  {selectedCompany?.services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} - {service.price} MDL
                    </option>
                  ))}
                </select>
              </div>

              {/* Specialist Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Specialist
                </label>
                <select
                  value={selectedSpecialist?.id || ''}
                  onChange={(e) => {
                    const specialist = selectedCompany?.specialists.find(s => s.id === parseInt(e.target.value));
                    setSelectedSpecialist(specialist || null);
                  }}
                  className="input-field"
                >
                  <option value="">Alege un specialist</option>
                  {selectedCompany?.specialists.map((specialist) => (
                    <option key={specialist.id} value={specialist.id}>
                      {specialist.firstName} {specialist.lastName} - {specialist.specialization}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="input-field"
                />
              </div>

              {/* Time Slots */}
              {selectedDate && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ora
                  </label>
                  {isLoading ? (
                    <div className="text-center py-4">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600 mx-auto"></div>
                    </div>
                  ) : availableSlots.length > 0 ? (
                    <div className="grid grid-cols-4 gap-2">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedSlot(slot)}
                          className={`p-3 border rounded-lg text-center transition-colors ${
                            selectedSlot === slot
                              ? 'border-primary-500 bg-primary-50 text-primary-700'
                              : 'border-gray-300 hover:border-primary-300'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4 text-gray-500">
                      <Clock className="h-8 w-8 mx-auto mb-2" />
                      Nu sunt sloturi disponibile în această zi
                    </div>
                  )}
                </div>
              )}

              {/* Book Button */}
              <button
                onClick={handleBookAppointment}
                disabled={!selectedService || !selectedSpecialist || !selectedDate || !selectedSlot}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Rezervă acum - 10 MDL
              </button>
            </div>
          </div>

          {/* Booking Summary */}
          {(selectedService || selectedSpecialist) && (
            <div className="card bg-primary-50 border-primary-200">
              <h3 className="font-semibold text-primary-900 mb-4">Sumar Rezervare</h3>
              <div className="space-y-2 text-sm">
                {selectedService && (
                  <div className="flex justify-between">
                    <span className="text-primary-700">Serviciu:</span>
                    <span className="font-medium">{selectedService.name}</span>
                  </div>
                )}
                {selectedSpecialist && (
                  <div className="flex justify-between">
                    <span className="text-primary-700">Specialist:</span>
                    <span className="font-medium">
                      {selectedSpecialist.firstName} {selectedSpecialist.lastName}
                    </span>
                  </div>
                )}
                {selectedDate && (
                  <div className="flex justify-between">
                    <span className="text-primary-700">Data:</span>
                    <span className="font-medium">
                      {new Date(selectedDate).toLocaleDateString('ro-RO')}
                    </span>
                  </div>
                )}
                {selectedSlot && (
                  <div className="flex justify-between">
                    <span className="text-primary-700">Ora:</span>
                    <span className="font-medium">{selectedSlot}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-primary-200 pt-2">
                  <span className="text-primary-700">Taxă rezervare:</span>
                  <span className="font-medium">10 MDL</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;