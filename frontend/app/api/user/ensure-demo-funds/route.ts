import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userId } = await request.json();

    if (userId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const DEMO_AMOUNT = 100000; // ₹1,00,000

    // Check if user has INR balance
    const existingINRBalance = await (prisma as any).userBalance.findFirst({
      where: {
        userId: userId,
        currency: "INR"
      }
    });

    if (!existingINRBalance) {
      // Create INR balance if it doesn't exist
      await (prisma as any).userBalance.create({
        data: {
          userId: userId,
          currency: "INR",
          available: DEMO_AMOUNT,
          locked: 0,
          total: DEMO_AMOUNT
        }
      });
    } else if (existingINRBalance.total < DEMO_AMOUNT) {
      // Top up to demo amount if less than demo amount
      const difference = DEMO_AMOUNT - existingINRBalance.total;
      await (prisma as any).userBalance.update({
        where: { id: existingINRBalance.id },
        data: {
          available: existingINRBalance.available + difference,
          total: DEMO_AMOUNT
        }
      });
    }

    // Ensure other currencies exist (but don't add funds to them)
    const currencies = ["BTC", "ETH", "USDT"];
    for (const currency of currencies) {
      const existingBalance = await (prisma as any).userBalance.findFirst({
        where: {
          userId: userId,
          currency: currency
        }
      });

      if (!existingBalance) {
        await (prisma as any).userBalance.create({
          data: {
            userId: userId,
            currency: currency,
            available: 0,
            locked: 0,
            total: 0
          }
        });
      }
    }

    return NextResponse.json({
      message: "Demo funds ensured",
      demoAmount: DEMO_AMOUNT
    });

  } catch (error) {
    console.error("Error ensuring demo funds:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}










