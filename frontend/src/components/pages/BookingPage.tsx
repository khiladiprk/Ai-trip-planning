import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/pages/Navbar';
import BookingInterface from '@/components/BookingInterface';

export default function BookingPage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <Navbar isAuthenticated={true} onLogout={handleLogout} />
      <BookingInterface />
    </div>
  );
}