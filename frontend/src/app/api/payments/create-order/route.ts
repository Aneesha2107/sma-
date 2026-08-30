import { NextRequest } from "next/server";
import { forwardAuthed } from "@/lib/api";

export async function POST(req: NextRequest) {
  return forwardAuthed(req, "/api/payments/create-order");
}
