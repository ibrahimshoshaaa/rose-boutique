import { NextResponse } from "next/server";
import { listProducts } from "@/lib/db";


export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const products = await listProducts({
    categorySlug: searchParams.get("category") ?? undefined,
    featuredOnly: searchParams.get("featured") === "1",
  });
  return NextResponse.json({ products });
}
