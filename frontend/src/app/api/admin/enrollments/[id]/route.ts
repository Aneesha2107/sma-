import { NextRequest } from "next/server";
import { forwardAuthed } from "@/lib/api";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  return forwardAuthed(req, `/api/admin/enrollments/${id}`);
}
