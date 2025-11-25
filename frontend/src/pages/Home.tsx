import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, Clock, Shield, CreditCard, Star, Users } from 'lucide-react';

const Home: React.FC = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <Clock className="h-8 w-8 text-primary-600" />,
      title: 'Rezervări Rapide',
      description: 'Programează-te la serviciile preferate în doar câteva click-uri'
    },
    {
      icon: <Calendar className="h-8 w-8 text-primary-600" />,
      title: 'Calendar Online',
      description: 'Vezi sloturile disponibile în timp real și alege ora potrivită'
    },
    {
      icon: <Shield className="h-8 w-8 text-primary-600" />,
      title: 'Plată Securizată',
      description: 'Sistem de plată securizat cu taxa fixă de 10 lei'
    },
    {
      icon: <Users className="h-8 w-8 text-primary-600" />,
      title: 'Specialiști Verificați',
      description: 'Alege dintre specialiștii verificați și evaluați'
    }
  ];

  const stats = [
    { number: '500+', label: 'Specialiști' },
    { number: '10.000+', label: 'Rezervări' },
    { number: '50+', label: 'Categorii' },
    { number: '4.8', label: 'Rating', icon: <Star className="h-4 w-4 fill-current" /> }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Rezervări <span className="text-primary-600">Online</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Descoperă și programează-te ușor la serviciile medicale, salon de frumusețe, frizerii și multe altele
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {user ? (
            <>
              <Link to="/booking" className="btn-primary text-lg px-8 py-3">
                Fa o Rezervare
              </Link>
              <Link to="/dashboard" className="btn-secondary text-lg px-8 py-3">
                Vezi Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link to="/register" className="btn-primary text-lg px-8 py-3">
                Înregistrează-te
              </Link>
              <Link to="/login" className="btn-secondary text-lg px-8 py-3">
                Autentificare
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center space-x-1 text-2xl md:text-3xl font-bold text-gray-900">
                <span>{stat.number}</span>
                {stat.icon}
              </div>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-gray-900">De ce să alegi BookEasy?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Oferim cea mai bună experiență pentru rezervările online
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center space-y-4">
              <div className="flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 rounded-2xl p-8 text-center text-white">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold">Gata să începi?</h2>
          <p className="text-primary-100 text-lg">
            Alătură-te comunității noastre și descoperă cum poți simplifica procesul de rezervări
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Link to="/booking" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors">
                Fa o Rezervare
              </Link>
            ) : (
              <Link to="/register" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors">
                Înscrie-te Gratuit
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;