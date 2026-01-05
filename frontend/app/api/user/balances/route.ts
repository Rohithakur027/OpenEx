import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Fetch user balances
    const balances = await (prisma as any).userBalance.findMany({
      where: {
        userId: session.user.id
      }
    });

    return NextResponse.json({
      balances: balances.map((balance: any) => ({
        currency: balance.currency,
        available: balance.available,
        locked: balance.locked,
        total: balance.total
      }))
    });

  } catch (error) {
    console.error("Error fetching balances:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}












