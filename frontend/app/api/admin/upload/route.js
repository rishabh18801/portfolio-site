import { deleteUpload, saveUpload } from "@backend/services/media";
import { badRequest } from "@backend/errors";
import { handler, publicDir } from "@/lib/http";

export const dynamic = "force-dynamic";

/** POST /api/admin/upload — multipart form with a `file` field. */
export const POST = handler(
  async (request) => {
    const file = (await request.formData()).get("file");
    if (!file || typeof file === "string") throw badRequest("Attach a file in the `file` field.");

    return saveUpload(
      {
        name: file.name,
        type: file.type,
        size: file.size,
        bytes: Buffer.from(await file.arrayBuffer()),
      },
      publicDir(),
    );
  },
  { status: 201 },
);

/** DELETE /api/admin/upload?src=/uploads/<file> */
export const DELETE = handler((request) =>
  deleteUpload(new URL(request.url).searchParams.get("src") || "", publicDir()),
);
