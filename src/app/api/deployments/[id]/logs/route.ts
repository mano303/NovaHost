import { NextRequest, NextResponse } from "next/server";
import { clearLogs, getDeployment, getLogs } from "@/lib/runtime-engine";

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
  const logs = getLogs(id);
  return NextResponse.json({ logs, deployment });
}

export async function DELETE(
  _req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;
  clearLogs(id);
  return NextResponse.json({ ok: true });
}
