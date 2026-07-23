"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface AdminUserRoleSelectProps {
  userId: string;
  currentRole: string;
}

export function AdminUserRoleSelect({ userId, currentRole }: AdminUserRoleSelectProps) {
  const router = useRouter();
  const [role, setRole] = useState(currentRole);
  const [loading, setLoading] = useState(false);

  const handleRoleChange = async (newRole: string) => {
    setRole(newRole);
    setLoading(true);

    try {
      const res = await fetch(`/api/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });

      if (res.ok) {
        router.refresh();
      } else {
        alert("Failed to update user role");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <select
      value={role}
      disabled={loading}
      onChange={(e) => handleRoleChange(e.target.value)}
      className="bg-slate-800 border border-slate-700 text-xs font-bold text-amber-400 rounded-lg px-2 py-1 focus:outline-none"
    >
      <option value="USER">USER</option>
      <option value="ADMIN">ADMIN</option>
    </select>
  );
}
