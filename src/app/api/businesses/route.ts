import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { BUSINESSES } from '@/data/mock-data';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q')?.toLowerCase() || '';
    const category = searchParams.get('categoria') || '';
    const plan = searchParams.get('plan') || '';

    // Check if businesses exist in DB, if not auto-seed initial records
    let businesses: any[] = [];
    try {
      businesses = await prisma.business.findMany({
        include: { reviews: true },
        orderBy: { createdAt: 'desc' },
      });

      if (!businesses || businesses.length === 0) {
        // Seed with initial catalog
        const seedData = BUSINESSES.slice(0, 15).map(b => ({
          id: b.id,
          slug: b.slug,
          name: b.name,
          category: b.category,
          city: b.city,
          department: b.department || 'Bolívar',
          plan: b.plan,
          verified: b.verified,
          cofreStatus: b.cofreStatus,
          whatsapp: b.whatsapp || '',
          instagram: b.instagram || '',
          shortDescription: b.shortDescription,
          fullDescription: b.description || b.shortDescription,
          coverImage: b.coverImage || '',
          rating: b.trustScore ? b.trustScore / 20 : 5.0,
          reviewCount: b.reviewsCount || 0,
        }));

        for (const item of seedData) {
          await prisma.business.upsert({
            where: { slug: item.slug },
            update: {},
            create: item,
          });
        }

        businesses = await prisma.business.findMany({
          include: { reviews: true },
        });
      }
    } catch {
      // Database offline/unreachable fallback
      businesses = BUSINESSES as any[];
    }

    if (!businesses || businesses.length === 0) {
      businesses = BUSINESSES as any[];
    }

    // Filter results
    let filtered = businesses;
    if (query) {
      filtered = filtered.filter(
        b =>
          b.name.toLowerCase().includes(query) ||
          b.shortDescription.toLowerCase().includes(query) ||
          b.category.toLowerCase().includes(query)
      );
    }
    if (category) {
      filtered = filtered.filter(b => b.category === category);
    }
    if (plan) {
      filtered = filtered.filter(b => b.plan === plan);
    }

    return NextResponse.json({
      success: true,
      total: filtered.length,
      data: filtered,
    });
  } catch (error) {
    console.error('Error fetching businesses:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.name || !body.category || !body.shortDescription) {
      return NextResponse.json(
        { success: false, error: 'Faltan campos obligatorios' },
        { status: 400 }
      );
    }

    const slug =
      body.slug ||
      body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '') + `-${Date.now().toString().slice(-4)}`;

    const newBusiness = await prisma.business.create({
      data: {
        slug,
        name: body.name,
        category: body.category,
        city: body.city || 'Cartagena',
        department: body.department || 'Bolívar',
        plan: body.plan || 'gratis',
        verified: false,
        cofreStatus: 'none',
        whatsapp: body.whatsapp || '',
        instagram: body.instagram || '',
        shortDescription: body.shortDescription,
        fullDescription: body.fullDescription || body.shortDescription,
        coverImage: body.coverImage || '',
      },
    });

    return NextResponse.json({ success: true, data: newBusiness }, { status: 201 });
  } catch (error) {
    console.error('Error creating business:', error);
    return NextResponse.json(
      { success: false, error: 'Error al registrar negocio' },
      { status: 500 }
    );
  }
}
