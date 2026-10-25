import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const transactions = await prisma.cOFRETransaction.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    return NextResponse.json({ success: true, data: transactions });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.businessId || !body.buyerName || !body.amount || !body.productName) {
      return NextResponse.json(
        { success: false, error: 'Faltan parámetros de transacción obligatorios' },
        { status: 400 }
      );
    }

    const tx = await prisma.cOFRETransaction.create({
      data: {
        businessId: body.businessId,
        buyerName: body.buyerName,
        amount: Number(body.amount),
        productName: body.productName,
        status: body.status || 'pago_simulado',
      },
    });

    return NextResponse.json({ success: true, data: tx }, { status: 201 });
  } catch (error) {
    console.error('Error creating COFRE transaction:', error);
    return NextResponse.json(
      { success: false, error: 'Error procesando transacción COFRE' },
      { status: 500 }
    );
  }
}
