import { prisma } from "@/lib/prisma";
import { AdminUserRoleSelect } from "@/components/admin/AdminUserRoleSelect";
import { AdminDeleteUserButton } from "@/components/admin/AdminDeleteUserButton";
import { Users } from "lucide-react";

export const revalidate = 0;

export default async function AdminUsersPage() {
  let users: any[] = [];

  try {
    users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        createdAt: true,
        _count: { select: { orders: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Admin users fetch error:", error);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white flex items-center gap-3">
          <Users className="w-8 h-8 text-violet-500" />
          User & Role Management ({users.length})
        </h1>
        <p className="text-xs text-slate-400 mt-1">Manage user access permissions and administrator roles</p>
      </div>

      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px]">
              <tr>
                <th className="p-3">User</th>
                <th className="p-3">Email</th>
                <th className="p-3">Orders Placed</th>
                <th className="p-3">Role</th>
                <th className="p-3">Joined Date</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-800/50">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      {user.image ? (
                        <img src={user.image} alt="" className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold">
                          {user.name?.[0]?.toUpperCase() || "U"}
                        </div>
                      )}
                      <span className="font-semibold text-white">{user.name}</span>
                    </div>
                  </td>
                  <td className="p-3 text-slate-400">{user.email}</td>
                  <td className="p-3 font-semibold text-slate-200">{user._count?.orders || 0}</td>
                  <td className="p-3">
                    <AdminUserRoleSelect userId={user.id} currentRole={user.role} />
                  </td>
                  <td className="p-3 text-slate-400">
                    {new Date(user.createdAt).toLocaleDateString("en-IN")}
                  </td>
                  <td className="p-3 text-right">
                    <AdminDeleteUserButton userId={user.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
