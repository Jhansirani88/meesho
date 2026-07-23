import { prisma } from "@/lib/prisma";
import { AdminOrderStatusSelect } from "@/components/admin/AdminOrderStatusSelect";
import { ShoppingBag } from "lucide-react";

export const revalidate = 0;

export default async function AdminOrdersPage() {
  let orders: any[] = [];

  try {
    orders = await prisma.order.findMany({
      include: {
        user: { select: { name: true, email: true } },
        items: { include: { product: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Admin orders fetch error:", error);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white flex items-center gap-3">
          <ShoppingBag className="w-8 h-8 text-violet-500" />
          Order Management ({orders.length})
        </h1>
        <p className="text-xs text-slate-400 mt-1">View customer orders and update shipment tracking status</p>
      </div>

      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px]">
              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Items</th>
                <th className="p-3">Total</th>
                <th className="p-3">Payment</th>
                <th className="p-3">Update Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-800/50">
                  <td className="p-3 font-mono font-bold text-violet-400">{order.id}</td>
                  <td className="p-3">
                    <p className="font-semibold text-white">{order.user?.name || "Guest"}</p>
                    <p className="text-[10px] text-slate-400">{order.user?.email}</p>
                  </td>
                  <td className="p-3">
                    <span className="font-semibold text-slate-200">{order.items.length} items</span>
                  </td>
                  <td className="p-3 font-bold text-white">₹{order.totalAmount.toLocaleString("en-IN")}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-400 rounded">
                      {order.paymentMethod} ({order.paymentStatus})
                    </span>
                  </td>
                  <td className="p-3">
                    <AdminOrderStatusSelect orderId={order.id} currentStatus={order.status} />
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
