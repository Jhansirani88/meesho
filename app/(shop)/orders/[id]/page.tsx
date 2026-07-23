import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { OrderCancelButton } from "@/components/orders/OrderCancelButton";
import { Package, Truck, MapPin, CreditCard, ArrowLeft, CheckCircle2, Clock, XCircle } from "lucide-react";

export const revalidate = 0;

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">Please Sign In</h2>
      </div>
    );
  }

  const { id } = await params;
  const userId = (session.user as any).id;
  const role = (session.user as any).role;

  let order: any = null;

  try {
    order = await prisma.order.findUnique({
      where: { id },
      include: {
        user: { select: { name: true, email: true } },
        items: { include: { product: true } },
      },
    });
  } catch (error) {
    console.error("Fetch order detail error:", error);
  }

  if (!order) {
    notFound();
  }

  if (role !== "ADMIN" && order.userId !== userId) {
    return (
      <div className="py-20 text-center text-red-400 font-bold">
        Access Denied. You do not have permission to view this order.
      </div>
    );
  }

  let addressObj: any = {};
  try {
    addressObj = JSON.parse(order.shippingAddress);
  } catch {
    addressObj = { address: order.shippingAddress };
  }

  return (
    <div className="space-y-8 pb-16 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Orders
        </Link>

        {(order.status === "PENDING" || order.status === "PROCESSING") && (
          <OrderCancelButton orderId={order.id} />
        )}
      </div>

      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-violet-400 font-mono font-bold">ORDER DETAILS #{order.id}</span>
          <h1 className="text-2xl font-black text-white mt-1">
            Status: <span className="text-amber-400">{order.status}</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Placed on {new Date(order.createdAt).toLocaleString("en-IN")}
          </p>
        </div>

        <div className="text-left md:text-right">
          <p className="text-xs text-slate-400">Total Payable</p>
          <p className="text-3xl font-black text-white">₹{order.totalAmount.toLocaleString("en-IN")}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Shipping Address */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="font-bold text-white text-sm flex items-center gap-2 pb-2 border-b border-slate-800">
            <MapPin className="w-4 h-4 text-violet-400" />
            Shipping Address
          </h3>
          <div className="text-xs text-slate-300 space-y-1">
            <p className="font-semibold text-white">{addressObj.fullName || order.user?.name}</p>
            <p>{addressObj.address}</p>
            <p>{addressObj.city}, {addressObj.postalCode}, {addressObj.country}</p>
            <p className="text-slate-400">Phone: {addressObj.phone || "N/A"}</p>
          </div>
        </div>

        {/* Payment Details */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="font-bold text-white text-sm flex items-center gap-2 pb-2 border-b border-slate-800">
            <CreditCard className="w-4 h-4 text-pink-400" />
            Payment Information
          </h3>
          <div className="text-xs text-slate-300 space-y-2">
            <div className="flex justify-between">
              <span>Method:</span>
              <span className="font-bold text-white">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span>Status:</span>
              <span className="font-bold text-emerald-400">{order.paymentStatus}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Items Breakdown */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="font-bold text-white text-sm pb-2 border-b border-slate-800">Order Items</h3>
        <div className="space-y-4">
          {order.items.map((item: any) => (
            <div key={item.id} className="flex items-center justify-between gap-4 p-3 rounded-xl bg-slate-950">
              <div className="flex items-center gap-4">
                <img
                  src={item.product?.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
                  alt=""
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{item.product?.name}</h4>
                  <p className="text-xs text-slate-400">₹{item.price} × {item.quantity}</p>
                </div>
              </div>
              <span className="font-bold text-white text-sm">
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
