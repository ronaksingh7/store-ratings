import { useState } from 'react';
import { changePassword } from '../../api/auth';

export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const res = await changePassword(oldPassword, newPassword);
      setSuccess(res.message);
      setOldPassword('');
      setNewPassword('');
    } catch (err: any) {
      setError(err?.message || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-gray-800/60 border border-white/10 backdrop-blur rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Change Password</h2>
        <form onSubmit={onSubmit} className="grid gap-3">
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Old Password</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">New Password</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
            <p className="text-xs text-gray-400">8-16 chars, 1 uppercase, 1 special</p>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          {success && <p className="text-sm text-green-400">{success}</p>}
          <button disabled={loading} type="submit" className="w-full px-3 py-2 rounded-md bg-primary text-gray-900 font-medium hover:brightness-110">{loading ? 'Updating...' : 'Update Password'}</button>
        </form>
      </div>
    </div>
  );
}


