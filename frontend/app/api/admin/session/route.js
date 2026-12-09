import { USING_DEFAULT_PASSWORD } from "@backend/services/auth";
import { storeStatus } from "@backend/content/store";
import { currentSession, handler } from "@/lib/http";

export const dynamic = "force-dynamic";

/** GET /api/admin/session — who is signed in, and the state of the store. */
export const GET = handler(
  async () => {
    const session = await currentSession();
    if (!session) return { authenticated: false };

    return {
      authenticated: true,
      user: session.u,
      expiresAt: new Date(session.exp).toISOString(),
      usingDefaultPassword: USING_DEFAULT_PASSWORD,
      store: await storeStatus(),
    };
  },
  { auth: false },
);
