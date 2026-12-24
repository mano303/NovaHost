import { NextRequest, NextResponse } from "next/server";
import { createDeployment, listDeployments } from "@/lib/runtime-engine";
import { ServerType } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const deployments = listDeployments();
    return NextResponse.json({ deployments });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to list deployments";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    const created = createDeployment({
      name,
      type: (body.type as ServerType) || "app",
      runtime: String(body.runtime || "Node.js 22"),
      ramMB: Number(body.ramMB) || 512,
      cpuPercent: Number(body.cpuPercent) || 50,
      storageGB: Number(body.storageGB) || 5,
      startupCmd: body.startupCmd ? String(body.startupCmd) : undefined,
    });
    return NextResponse.json({ deployment: created }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to create deployment";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
