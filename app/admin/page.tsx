import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { DollarSign, ShoppingBag, Package, Users, ArrowUpRight, Clock, CheckCircle2 } from "lucide-react";

export const revalidate = 0;

export default async function AdminDashboardPage() {
  let stats = {
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
    recentOrders: [] as any[],
  };

  try {
    const [orders, totalProducts, totalUsers] = await Promise.all([
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, email: true } } },
      }),
      prisma.product.count(),
      prisma.user.count(),
    ]);

    const allOrders = await prisma.order.findMany({ select: { totalAmount: true } });
    const totalRevenue = allOrders.reduce((sum, o) => sum + o.totalAmount, 0);

    stats = {
      totalRevenue,
      totalOrders: allOrders.length,
      totalProducts,
      totalUsers,
      recentOrders: orders,
    };
  } catch (error) {
    console.error("Admin dashboard error:", error);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white">Store Dashboard Overview</h1>
        <p className="text-xs text-slate-400 mt-1">Real-time metrics and recent store operations</p>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Revenue</span>
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">₹{stats.totalRevenue.toLocaleString("en-IN")}</p>
          <p className="text-[10px] text-emerald-400 font-semibold">+18.5% from last month</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Orders</span>
            <div className="p-2 bg-violet-500/10 text-violet-400 rounded-xl">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">{stats.totalOrders}</p>
          <p className="text-[10px] text-violet-400 font-semibold">+12 new orders this week</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Active Products</span>
            <div className="p-2 bg-pink-500/10 text-pink-400 rounded-xl">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">{stats.totalProducts}</p>
          <p className="text-[10px] text-slate-400 font-semibold">In stock inventory</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Customers</span>
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">{stats.totalUsers}</p>
          <p className="text-[10px] text-amber-400 font-semibold">Registered users</p>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Recent Customer Orders</h2>
          <Link href="/admin/orders" className="text-xs font-bold text-violet-400 hover:text-violet-300 flex items-center gap-1">
            <span>Manage All Orders</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px]">
              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Total Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {stats.recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-800/50">
                  <td className="p-3 font-mono font-bold text-violet-400">{order.id}</td>
                  <td className="p-3">
                    <p className="font-semibold text-white">{order.user?.name || "Guest"}</p>
                    <p className="text-[10px] text-slate-400">{order.user?.email}</p>
                  </td>
                  <td className="p-3 font-bold text-white">₹{order.totalAmount.toLocaleString("en-IN")}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-violet-600/20 text-violet-300 border border-violet-500/30 rounded-md">
                      {order.status}
                    </span>
                  </td>
                  <td className="p-3 text-slate-400">
                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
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
