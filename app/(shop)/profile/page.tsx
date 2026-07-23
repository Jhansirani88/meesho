"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { changePasswordSchema } from "@/lib/validations";
import { User, Lock, KeyRound, CheckCircle2, ShieldCheck, Mail } from "lucide-react";

export default function ProfilePage() {
  const { data: session } = useSession();
  const user = session?.user as any;

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmitPassword = async (data: any) => {
    if (!user?.id) return;
    setIsSubmitting(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch(`/api/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const resData = await res.json();
      if (!res.ok) throw new Error(resData.error || "Password change failed");

      setMessage("Password updated successfully!");
      reset();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!session) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">Access Denied</h2>
        <p className="text-xs text-slate-400">Please sign in to access your user profile.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      <h1 className="text-3xl font-black text-white flex items-center gap-3">
        <User className="w-8 h-8 text-violet-500" />
        User Account Profile
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* User Card */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 text-center">
          <div className="relative w-24 h-24 mx-auto">
            {user.image ? (
              <img src={user.image} alt={user.name} className="w-full h-full rounded-full object-cover border-2 border-violet-500 shadow-xl" />
            ) : (
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center text-white text-3xl font-black shadow-xl">
                {user.name?.[0]?.toUpperCase() || "U"}
              </div>
            )}
          </div>

          <div className="space-y-1">
            <h2 className="font-bold text-white text-lg">{user.name}</h2>
            <p className="text-xs text-slate-400 flex items-center justify-center gap-1">
              <Mail className="w-3.5 h-3.5" />
              {user.email}
            </p>
            <span className="inline-block mt-2 px-3 py-1 text-[10px] font-bold bg-violet-600/20 text-violet-300 border border-violet-500/30 rounded-full uppercase">
              Role: {user.role || "USER"}
            </span>
          </div>
        </div>

        {/* Change Password Form */}
        <div className="md:col-span-2 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
            <KeyRound className="w-5 h-5 text-violet-400" />
            Security & Change Password
          </h2>

          {message && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              {message}
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmitPassword)} className="space-y-4">
            <div>
              <label className="text-xs text-slate-300 block mb-1">Current Password *</label>
              <input
                {...register("currentPassword")}
                type="password"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
              />
              {errors.currentPassword && (
                <p className="text-[11px] text-red-400 mt-1">{errors.currentPassword.message as string}</p>
              )}
            </div>

            <div>
              <label className="text-xs text-slate-300 block mb-1">New Password *</label>
              <input
                {...register("newPassword")}
                type="password"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
              />
              {errors.newPassword && (
                <p className="text-[11px] text-red-400 mt-1">{errors.newPassword.message as string}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="py-3 px-6 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-violet-600/20 transition-all"
            >
              {isSubmitting ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
