import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkoutSchema } from "@/lib/validations";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const role = (session.user as any).role;

    let orders;
    if (role === "ADMIN") {
      orders = await prisma.order.findMany({
        include: {
          user: { select: { id: true, name: true, email: true } },
          items: { include: { product: true } },
        },
        orderBy: { createdAt: "desc" },
      });
    } else {
      orders = await prisma.order.findMany({
        where: { userId },
        include: {
          items: { include: { product: true } },
        },
        orderBy: { createdAt: "desc" },
      });
    }

    return NextResponse.json({ success: true, data: orders });
  } catch (error: any) {
    console.error("GET Orders error:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ success: false, error: "Unauthorized. Please log in to checkout." }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const body = await req.json();
    const validation = checkoutSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { shippingAddress, paymentMethod, items } = validation.data;

    // Calculate total amount from items
    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Create Order and OrderItems in a transaction
    const order = await prisma.order.create({
      data: {
        userId,
        totalAmount,
        paymentMethod,
        paymentStatus: paymentMethod === "COD" ? "PENDING" : "PAID",
        status: "PENDING",
        shippingAddress: JSON.stringify(shippingAddress),
        items: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: { include: { product: true } },
      },
    });

    return NextResponse.json({ success: true, data: order, message: "Order placed successfully!" }, { status: 201 });
  } catch (error: any) {
    console.error("POST Order error:", error);
    return NextResponse.json({ success: false, error: error.message || "Order creation failed" }, { status: 500 });
  }
}

