import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { COLLECTIONS } from "@/lib/data/seed";

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  const expected = process.env.REVALIDATE_SECRET;

  if (!expected || secret !== expected) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  revalidatePath("/");
  revalidatePath("/builder");

  for (const c of COLLECTIONS) {
    if (c.slug !== "custom-builder") {
      revalidatePath(`/collections/${c.slug}`);
    }
  }

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
