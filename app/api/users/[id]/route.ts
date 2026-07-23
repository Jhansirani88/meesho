import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { updateUserRoleSchema, changePasswordSchema } from "@/lib/validations";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const currentUserId = (session.user as any).id;
    const role = (session.user as any).role;

    if (role !== "ADMIN" && currentUserId !== id) {
      return NextResponse.json({ success: false, error: "Access denied" }, { status: 403 });
    }

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: user });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const currentUserId = (session.user as any).id;
    const currentRole = (session.user as any).role;
    const body = await req.json();

    // Check if it's password change request
    if (body.currentPassword && body.newPassword) {
      if (currentUserId !== id) {
        return NextResponse.json({ success: false, error: "Can only change your own password" }, { status: 403 });
      }

      const pwValidation = changePasswordSchema.safeParse(body);
      if (!pwValidation.success) {
        return NextResponse.json({ success: false, error: pwValidation.error.errors[0].message }, { status: 400 });
      }

      const dbUser = await prisma.user.findUnique({ where: { id } });
      if (!dbUser) {
        return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
      }

      const isValid = await bcrypt.compare(body.currentPassword, dbUser.password);
      if (!isValid) {
        return NextResponse.json({ success: false, error: "Incorrect current password" }, { status: 400 });
      }

      const newHashedPassword = await bcrypt.hash(body.newPassword, 10);
      await prisma.user.update({
        where: { id },
        data: { password: newHashedPassword },
      });

      return NextResponse.json({ success: true, message: "Password updated successfully" });
    }

    // Role / Profile update
    if (currentRole !== "ADMIN" && currentUserId !== id) {
      return NextResponse.json({ success: false, error: "Access denied" }, { status: 403 });
    }

    const updateData: any = {};
    if (body.name) updateData.name = body.name;
    if (body.image) updateData.image = body.image;
    if (body.role && currentRole === "ADMIN") updateData.role = body.role;

    const updatedUser = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
      },
    });

    return NextResponse.json({ success: true, data: updatedUser, message: "User profile updated" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "Unauthorized. Admin role required." }, { status: 403 });
    }

    const { id } = await params;
    await prisma.user.delete({ where: { id } });

    return NextResponse.json({ success: true, message: "User deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
