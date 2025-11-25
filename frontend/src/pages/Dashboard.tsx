import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { appointmentsAPI } from '../services/api';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface Appointment {
  id: number;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  status: string;
  service: {
    name: string;
    company: {
      name: string;
    };
  };
  specialist: {
    firstName: string;
    lastName: string;
  };
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const response = await appointmentsAPI.getMyAppointments();
      setAppointments(response.data.slice(0, 5)); // Show only last 5 appointments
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
      default:
        return status;
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="card">
        <h1 className="text-2xl font-bold text-gray-900">
          Bine ai venit, {user?.firstName}!
        </h1>
        <p className="text-gray-600 mt-2">
          {user?.userType === 'provider' 
            ? 'Gestionează-ți companiile și vezi rezervările clienților'
            : 'Vezi-ți rezervările și programează-te la noi servicii'
          }
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600">
            {appointments.length}
          </div>
          <div className="text-gray-600">Rezervări totale</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">
            {appointments.filter(a => a.status === 'confirmed').length}
          </div>
          <div className="text-gray-600">Confirmate</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-bold text-yellow-600">
            {appointments.filter(a => a.status === 'pending').length}
          </div>
          <div className="text-gray-600">În așteptare</div>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Rezervări Recente</h2>
          <Calendar className="h-6 w-6 text-gray-400" />
        </div>

        {appointments.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Nu ai rezervări</p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(appointment.status)}
                  <div>
                    <div className="font-medium text-gray-900">
                      {appointment.service.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {appointment.specialist.firstName} {appointment.specialist.lastName} • {appointment.service.company.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(appointment.appointmentDate).toLocaleDateString('ro-RO')} • {appointment.startTime}
                    </div>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                  appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {getStatusText(appointment.status)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Acțiuni Rapide</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="/booking"
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
          >
            <div className="font-medium text-gray-900">Fa o Rezervare</div>
            <div className="text-sm text-gray-600">Programează-te la un serviciu nou</div>
          </a>
          
          <a
            href="/appointments"
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
          >
            <div className="font-medium text-gray-900">Vezi Toate Rezervările</div>
            <div className="text-sm text-gray-600">Gestionează toate programările</div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;