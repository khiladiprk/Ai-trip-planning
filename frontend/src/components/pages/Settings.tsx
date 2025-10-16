import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/components/contexts/AuthContext';
import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function Settings() {
  const { user, updateProfile, logout } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [avatarFileName, setAvatarFileName] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setAvatarUrl(user.avatarUrl || '');
    }
  }, [user]);

  const isDirty = useMemo(() => {
    if (!user) return false;
    return name !== (user.name || '') || email !== (user.email || '') || avatarUrl !== (user.avatarUrl || '');
  }, [user, name, email, avatarUrl]);

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to update your profile');
      navigate('/auth');
      return;
    }
    if (!name.trim() || !email.trim()) {
      toast.error('Please fill out name and email');
      return;
    }
    // Basic email check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email');
      return;
    }
    updateProfile({ name: name.trim(), email: email.trim(), avatarUrl: avatarUrl.trim() || undefined });
    setShowSuccess(true);
    toast.success('Profile updated');
  };

  const onSignOut = () => {
    logout();
    navigate('/auth');
  };

  const onAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    // 2MB size limit
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Avatar must be smaller than 2MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      setAvatarUrl(dataUrl);
      setAvatarFileName(file.name);
    };
    reader.readAsDataURL(file);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Settings</h1>

        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {showSuccess && (
              <div className="rounded-md bg-green-50 text-green-800 px-4 py-2 text-sm">
                Your changes have been saved.
              </div>
            )}
            <form className="space-y-4" onSubmit={onSave}>
              <div>
                <Label htmlFor="avatar-file">Avatar</Label>
                <div className="flex items-center gap-4 mt-1">
                  <div className="h-16 w-16 rounded-full overflow-hidden border bg-gray-100">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="Avatar preview" className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div>
                    <Input id="avatar-file" type="file" accept="image/*" onChange={onAvatarFileChange} />
                    {avatarFileName ? (
                      <div className="text-xs text-gray-500 mt-1">{avatarFileName}</div>
                    ) : null}
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              <div className="flex gap-2">
                <Button type="submit">Save changes</Button>
                <Button type="button" variant="outline" onClick={onSignOut}>Sign out</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <PasswordChangeForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function PasswordChangeForm() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const onChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill all password fields');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('New password and confirm do not match');
      return;
    }
    // Mocked password change
    toast.success('Password updated');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <form className="space-y-4" onSubmit={onChangePassword}>
      <div>
        <Label htmlFor="current-password">Current Password</Label>
        <Input id="current-password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
      </div>
      <div>
        <Label htmlFor="new-password">New Password</Label>
        <Input id="new-password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
      </div>
      <div>
        <Label htmlFor="confirm-password">Confirm New Password</Label>
        <Input id="confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
      </div>
      <div className="flex gap-2">
        <Button type="submit">Update password</Button>
      </div>
    </form>
  );
}


