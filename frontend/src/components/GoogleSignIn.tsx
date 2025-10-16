import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Chrome } from 'lucide-react';

interface GoogleSignInProps {
  onSuccess: (userData: any) => void;
  disabled?: boolean;
}

export default function GoogleSignIn({ onSuccess, disabled }: GoogleSignInProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    
    try {
      // Simulate Google OAuth flow
      // In a real app, you would use Google's OAuth library
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful Google sign-in response
      const mockGoogleUser = {
        id: 'google_' + Date.now(),
        email: 'user@gmail.com',
        name: 'John Doe',
        picture: 'https://via.placeholder.com/100x100?text=User',
        provider: 'google'
      };
      
      // Store user data in localStorage (in real app, use proper auth state management)
      localStorage.setItem('user', JSON.stringify(mockGoogleUser));
      localStorage.setItem('isAuthenticated', 'true');
      
      onSuccess(mockGoogleUser);
    } catch (error) {
      console.error('Google sign-in failed:', error);
      alert('Google sign-in failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      className="w-full"
      onClick={handleGoogleSignIn}
      disabled={disabled || isLoading}
    >
      <Chrome className="mr-2 h-4 w-4" />
      {isLoading ? 'Signing in...' : 'Continue with Google'}
    </Button>
  );
}