import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Package, ArrowRight, Clock, CheckCircle2, Truck, XCircle } from "lucide-react";

export const revalidate = 0;

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">Please Sign In</h2>
        <p className="text-xs text-slate-400">You must be logged in to view your orders.</p>
        <Link href="/login" className="inline-block px-6 py-2 bg-violet-600 text-white text-xs font-bold rounded-xl">
          Sign In
        </Link>
      </div>
    );
  }

  const userId = (session.user as any).id;
  let orders: any[] = [];

  try {
    orders = await prisma.order.findMany({
      where: { userId },
      include: {
        items: { include: { product: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Fetch orders error:", error);
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "DELIVERED":
        return <span className="px-3 py-1 text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Delivered</span>;
      case "SHIPPED":
        return <span className="px-3 py-1 text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> Shipped</span>;
      case "PROCESSING":
        return <span className="px-3 py-1 text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Processing</span>;
      case "CANCELLED":
        return <span className="px-3 py-1 text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30 rounded-full flex items-center gap-1"><XCircle className="w-3.5 h-3.5" /> Cancelled</span>;
      default:
        return <span className="px-3 py-1 text-xs font-bold bg-slate-800 text-slate-300 rounded-full flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Pending</span>;
    }
  };

  if (orders.length === 0) {
    return (
      <div className="py-20 text-center max-w-md mx-auto space-y-6">
        <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center mx-auto text-violet-400 shadow-xl">
          <Package className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">No Orders Placed Yet</h2>
          <p className="text-sm text-slate-400">
            You haven't placed any orders with us yet. Start shopping now!
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-violet-600/20"
        >
          <span>Start Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      <h1 className="text-3xl font-black text-white flex items-center gap-3">
        <Package className="w-8 h-8 text-violet-500" />
        My Order History ({orders.length})
      </h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono">ORDER ID: {order.id}</span>
                <p className="text-xs text-slate-300">
                  Placed on {new Date(order.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                </p>
              </div>
              <div className="flex items-center gap-4">
                {getStatusBadge(order.status)}
                <span className="font-black text-white text-base">₹{order.totalAmount.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Items Thumbnails */}
            <div className="flex items-center gap-4 overflow-x-auto py-2">
              {order.items.map((item: any) => (
                <div key={item.id} className="flex items-center gap-3 bg-slate-950 p-2 rounded-xl border border-slate-800 flex-shrink-0">
                  <img
                    src={item.product?.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
                    alt=""
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="text-xs space-y-0.5">
                    <p className="font-semibold text-white max-w-[150px] truncate">{item.product?.name || "Product"}</p>
                    <p className="text-slate-400">Qty: {item.quantity} × ₹{item.price}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <Link
                href={`/orders/${order.id}`}
                className="text-xs font-bold text-violet-400 hover:text-violet-300 flex items-center gap-1"
              >
                <span>View Full Order Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
