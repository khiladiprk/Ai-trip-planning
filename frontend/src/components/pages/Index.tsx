import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plane, MapPin, Calendar, DollarSign, Star, ArrowRight, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

export default function Index() {
  const navigate = useNavigate();

  const features = [
    {
      icon: MapPin,
      title: 'AI-Powered Itineraries',
      description: 'Get personalized travel plans based on your preferences and interests',
      onClick: () => navigate('/auth')
    },
    {
      icon: DollarSign,
      title: 'Smart Budget Planning',
      description: 'Estimate costs and find the best deals for flights, hotels, and activities',
      onClick: () => navigate('/auth')
    },
    {
      icon: Calendar,
      title: 'Seamless Booking',
      description: 'Book flights and accommodations directly through our platform',
      onClick: () => navigate('/auth')
    },
    {
      icon: Star,
      title: 'Curated Recommendations',
      description: 'Discover hidden gems and popular attractions tailored to your taste',
      onClick: () => navigate('/auth')
    }
  ];

  const benefits = [
    'Save hours of research time',
    'Get personalized recommendations',
    'Compare prices across platforms',
    'Access 24/7 travel support',
    'Sync across all devices',
    'Offline access to your plans'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 dark:bg-blue-900/50 rounded-full text-sm font-medium text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
              <Plane className="w-4 h-4 mr-2" />
              AI-Powered Travel Planning
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
              Plan Your Trips{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Smarter with AI
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Transform your travel planning experience with intelligent recommendations, 
              automated itineraries, and seamless booking—all in one platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Link to="/auth">
                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 px-8 py-3 text-lg">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/auth">
                <Button variant="outline" size="lg" className="px-8 py-3 text-lg border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Cards Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl opacity-10 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-10 animate-bounce"></div>
          <div className="absolute bottom-40 left-20 w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg opacity-10 animate-pulse"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need for Perfect Trips
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our AI-powered platform handles every aspect of your travel planning, 
              from inspiration to booking.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-0 shadow-md dark:bg-gray-700 cursor-pointer"
                  onClick={feature.onClick}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Why Choose TripSmart?
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Join thousands of travelers who have transformed their planning experience 
                with our intelligent platform.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <Link to="/auth">
                  <Button size="lg" className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700">
                    Start Planning Today
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div 
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-300 cursor-pointer"
                onClick={() => navigate('/auth')}
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">Paris, France</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">5 days • $1,200 budget</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-blue-100 dark:bg-blue-900 rounded-full">
                      <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full w-3/4"></div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Itinerary 75% complete</p>
                  </div>
                  <div className="flex space-x-2">
                    <div className="flex-1 bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-600 dark:text-gray-400">Flights</p>
                      <p className="font-semibold text-green-600 dark:text-green-400">Booked</p>
                    </div>
                    <div className="flex-1 bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-600 dark:text-gray-400">Hotels</p>
                      <p className="font-semibold text-blue-600 dark:text-blue-400">Selected</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Plan Your Next Adventure?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join thousands of travelers who trust TripSmart for their perfect trips.
          </p>
          <Link to="/auth">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-3 text-lg font-semibold">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">TripSmart</span>
          </div>
          <p className="text-gray-400 mb-4">Plan Your Trips Smarter with AI</p>
          <div className="flex justify-center space-x-6 mb-4">
            <Button 
              variant="link" 
              className="text-gray-400 hover:text-white"
              onClick={() => alert('📧 Contact Us\n\nEmail: support@tripsmart.com\nPhone: 1-800-TRIP-AI\n\nWe\'re here to help 24/7!')}
            >
              Contact
            </Button>
            <Button 
              variant="link" 
              className="text-gray-400 hover:text-white"
              onClick={() => alert('📋 Terms of Service\n\nBy using TripSmart, you agree to our terms and conditions. We prioritize your privacy and data security.')}
            >
              Terms
            </Button>
            <Button 
              variant="link" 
              className="text-gray-400 hover:text-white"
              onClick={() => alert('🔒 Privacy Policy\n\nYour privacy matters to us. We use your data only to improve your travel planning experience.')}
            >
              Privacy
            </Button>
          </div>
          <p className="text-sm text-gray-500">© 2024 TripSmart. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}