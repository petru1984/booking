import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { appointmentsAPI } from '../services/api';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, Search } from 'lucide-react';

interface Appointment {
  id: number;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  status: string;
  service: {
    name: string;
    price: number;
    company: {
      name: string;
    };
  };
  specialist: {
    firstName: string;
    lastName: string;
  };
  payment?: {
    paymentStatus: string;
  };
}

const Appointments: React.FC = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const response = user?.userType === 'provider' 
        ? await appointmentsAPI.getProviderAppointments()
        : await appointmentsAPI.getMyAppointments();
      setAppointments(response.data);
    } catch (error) {
      console.error('Error loading appointments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmată';
      case 'pending':
        return 'În așteptare';
      case 'cancelled':
        return 'Anulată';
      case 'completed':
        return 'Finalizată';
      default:
        return status;
    }
  };

  const filteredAppointments = appointments.filter(appointment =>
    appointment.service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.specialist.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.specialist.lastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {user?.userType === 'provider' ? 'Toate Rezervările' : 'Rezervările Mele'}
          </h1>
          <p className="text-gray-600">
            {user?.userType === 'provider' 
              ? 'Gestionează toate rezervările clienților' 
              : 'Vezi și gestionează toate rezervările tale'
            }
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Caută după serviciu sau specialist..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Rezervări ({filteredAppointments.length})
          </h2>
          <Calendar className="h-6 w-6 text-gray-400" />
        </div>

        {filteredAppointments.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg mb-2">
              {searchTerm ? 'Nu s-au găsit rezervări' : 'Nu ai nicio rezervare'}
            </p>
            {!searchTerm && (
              <a href="/booking" className="btn-primary">
                Fa prima rezervare
              </a>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-6 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                <div className="flex items-center space-x-6 flex-1">
                  {getStatusIcon(appointment.status)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-2">
                      <div className="font-medium text-gray-900 text-lg">
                        {appointment.service.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {appointment.service.price} MDL
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>
                        <strong>Specialist:</strong> {appointment.specialist.firstName} {appointment.specialist.lastName}
                      </div>
                      <div>
                        <strong>Companie:</strong> {appointment.service.company.name}
                      </div>
                      <div>
                        <strong>Data și ora:</strong> {new Date(appointment.appointmentDate).toLocaleDateString('ro-RO')} • {appointment.startTime} - {appointment.endTime}
                      </div>
                      {appointment.payment && (
                        <div>
                          <strong>Plata:</strong> {appointment.payment.paymentStatus === 'completed' ? 'Confirmată' : 'În așteptare'}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    appointment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {getStatusText(appointment.status)}
                  </div>
                  {user?.userType === 'provider' && appointment.status === 'pending' && (
                    <div className="flex space-x-2">
                      <button className="btn-primary text-xs py-1 px-3">
                        Confirmă
                      </button>
                      <button className="btn-secondary text-xs py-1 px-3">
                        Anulează
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;