import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import Button from "../components/common/Button.jsx";
import api from "../services/api.js";

const Profile = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [passwordForm, setPasswordForm] = useState({ password: "", confirm: "" });
  const [status, setStatus] = useState(null);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    try {
      await api.put(`/users/${user._id}`, form);
      setStatus({ type: "success", message: "Profile updated" });
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Could not update profile" });
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (passwordForm.password !== passwordForm.confirm) {
      setStatus({ type: "error", message: "Passwords do not match" });
      return;
    }
    try {
      await api.put(`/users/${user._id}`, { password: passwordForm.password });
      setStatus({ type: "success", message: "Password changed" });
      setPasswordForm({ password: "", confirm: "" });
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Could not change password" });
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-10 px-4 py-10 sm:px-6">
      <h1 className="font-display text-2xl font-bold">Your profile</h1>

      {status && (
        <p role="status" className={`text-sm ${status.type === "error" ? "text-red-600" : "text-green-600"}`}>
          {status.message}
        </p>
      )}

      <form onSubmit={handleProfileSubmit} className="space-y-4">
        <h2 className="font-semibold">Profile details</h2>
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">Name</label>
          <input
            id="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="focus-ring w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium">Phone</label>
          <input
            id="phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="focus-ring w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <Button type="submit">Save changes</Button>
      </form>

      <form onSubmit={handlePasswordSubmit} className="space-y-4 border-t border-slate-200 pt-8 dark:border-slate-800">
        <h2 className="font-semibold">Change password</h2>
        <div>
          <label htmlFor="new-password" className="mb-1 block text-sm font-medium">New password</label>
          <input
            id="new-password"
            type="password"
            minLength={6}
            value={passwordForm.password}
            onChange={(e) => setPasswordForm({ ...passwordForm, password: e.target.value })}
            className="focus-ring w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <div>
          <label htmlFor="confirm-password" className="mb-1 block text-sm font-medium">Confirm password</label>
          <input
            id="confirm-password"
            type="password"
            minLength={6}
            value={passwordForm.confirm}
            onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
            className="focus-ring w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <Button type="submit" variant="secondary">Update password</Button>
      </form>
    </div>
  );
};

export default Profile;
