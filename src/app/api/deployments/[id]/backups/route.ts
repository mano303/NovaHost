import { NextRequest, NextResponse } from "next/server";
import {
  createBackup,
  deleteBackup,
  restoreBackup,
} from "@/lib/runtime-engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    const body = await req.json();
    const action = String(body.action || "create");

    if (action === "restore") {
      const backupId = String(body.backupId || "");
      const ok = restoreBackup(id, backupId);
      if (!ok) {
        return NextResponse.json({ error: "Backup not found" }, { status: 404 });
      }
      return NextResponse.json({ ok: true });
    }

    const backup = createBackup(id);
    if (!backup) {
      return NextResponse.json({ error: "Deployment not found" }, { status: 404 });
    }
    return NextResponse.json({ backup }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Backup failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;
  const { searchParams } = new URL(req.url);
  const backupId = searchParams.get("backupId") || "";
  if (!backupId) {
    return NextResponse.json({ error: "backupId required" }, { status: 400 });
  }
  const ok = deleteBackup(id, backupId);
  return NextResponse.json({ ok });
}
