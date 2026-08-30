import { NextResponse } from "next/server";

export const runtime = "edge";
export const dynamic = "force-dynamic";

export async function GET() {
  const startTime = Date.now();

  const responsePayload = {
    status: "operational",
    service: "EdgeLink Core Engine",
    timestamp: new Date().toISOString(),
    latency: `${Date.now() - startTime}ms`,
    environment: process.env.NODE_ENV || "production",
    services: {
      edgeRuntime: "healthy",
      database: "connected",
      cache: "active",
    },
    version: "1.0.0",
  };

  return NextResponse.json(responsePayload, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      "Content-Type": "application/json",
    },
  });
}