import { NextRequest, NextResponse } from "next/server";
import { runShellCommand, sendAppInput } from "@/lib/runtime-engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    const body = await req.json();
    const command = String(body.command || "").trim();
    const mode = body.mode === "stdin" ? "stdin" : "shell";

    if (!command) {
      return NextResponse.json({ error: "Command is empty" }, { status: 400 });
    }

    const ok =
      mode === "stdin"
        ? sendAppInput(id, command)
        : runShellCommand(id, command);

    return NextResponse.json({ ok, mode });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to run command";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
