import { NextResponse } from 'next/server';

// Simple in-memory mock dataset (would be Cloud Run / Functions in prod)
let shipments = [
  { shipmentId: 'SHP001', status: 'In Transit', location: 'Delhi' },
  { shipmentId: 'SHP002', status: 'Delivered', location: 'Mumbai' },
  { shipmentId: 'SHP003', status: 'Pending', location: 'Chennai' },
];

export async function GET() {
  return NextResponse.json(shipments);
}

// Optional mutation endpoint to simulate status change
export async function POST(request: Request) {
  const body = await request.json();
  if (body && body.shipmentId) {
    shipments = shipments.map(s => s.shipmentId === body.shipmentId ? { ...s, ...body } : s);
  }
  return NextResponse.json({ ok: true, shipments });
}
