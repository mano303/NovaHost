import { NextRequest, NextResponse } from "next/server";
import {
  deleteDeployment,
  getDeployment,
  updateDeployment,
} from "@/lib/runtime-engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;
  const deployment = getDeployment(id);
  if (!deployment) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ deployment });
}

export async function PATCH(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    const body = await req.json();
    const updated = updateDeployment(id, {
      ...(body.name !== undefined ? { name: String(body.name) } : {}),
      ...(body.startupCmd !== undefined ? { startupCmd: String(body.startupCmd) } : {}),
      ...(body.ramMB !== undefined ? { ramMB: Number(body.ramMB) } : {}),
      ...(body.cpuPercent !== undefined ? { cpuPercent: Number(body.cpuPercent) } : {}),
      ...(body.storageGB !== undefined ? { storageGB: Number(body.storageGB) } : {}),
      ...(Array.isArray(body.env) ? { env: body.env } : {}),
    });
    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ deployment: updated });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to update";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;
  const ok = deleteDeployment(id);
  if (!ok) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
