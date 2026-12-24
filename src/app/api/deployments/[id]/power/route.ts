import { NextRequest, NextResponse } from "next/server";
import {
  restartDeployment,
  startDeployment,
  stopDeployment,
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
    const action = String(body.action || "").toLowerCase();

    let deployment = null;
    if (action === "start") deployment = startDeployment(id);
    else if (action === "stop") deployment = stopDeployment(id);
    else if (action === "restart") deployment = await restartDeployment(id);
    else {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    if (!deployment) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ deployment });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Power action failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
