import { NextRequest } from "next/server";
import { forwardAuthed } from "@/lib/api";

export async function GET(req: NextRequest) {
  return forwardAuthed(req, `/api/admin/enquiries${req.nextUrl.search}`);
}
