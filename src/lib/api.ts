import type {
  CreateEventPayload,
  SocialEvent,
  UpdateEventPayload,
} from "@/types/event";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000"
).replace(/\/$/, "");

type ApiOptions = RequestInit & {
  authenticated?: boolean | "optional";
};

async function getBearerToken(): Promise<string | null> {
  try {
    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_APP_URL ||
        window.location.origin
      }/api/auth/token`,
      {
        credentials: "include",
        cache: "no-store",
      }
    );

    if (!response.ok) return null;

    const data = (await response.json()) as {
      token?: string;
    };

    return data.token ?? null;
  } catch {
    return null;
  }
}

async function request<T>(
  path: string,
  options: ApiOptions = {}
): Promise<T> {
  const {
    authenticated = false,
    headers,
    ...rest
  } = options;

  const requestHeaders = new Headers(headers);

  if (!(rest.body instanceof FormData)) {
    requestHeaders.set(
      "Content-Type",
      "application/json"
    );
  }

  if (authenticated) {
    const token = await getBearerToken();

    if (!token && authenticated === true) {
      throw new Error(
        "Please sign in again to continue."
      );
    }

    if (token) {
      requestHeaders.set(
        "Authorization",
        `Bearer ${token}`
      );
    }
  }

  const response = await fetch(
    `${API_URL}${path}`,
    {
      ...rest,
      headers: requestHeaders,
      cache: "no-store",
    }
  );

  const contentType =
    response.headers.get("content-type") || "";

  const payload = contentType.includes(
    "application/json"
  )
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === "object" &&
      payload &&
      "message" in payload
        ? String(payload.message)
        : typeof payload === "object" &&
          payload &&
          "msg" in payload
        ? String(payload.msg)
        : "Something went wrong. Please try again.";

    throw new Error(message);
  }

  return payload as T;
}

export const api = {
  // GET EVENTS

  getEvents: (
    status?: "upcoming" | "past"
  ) =>
    request<SocialEvent[]>(
      `/events${status ? `?status=${status}` : ""}`,
      {
        authenticated: "optional",
      }
    ),

  // GET SINGLE EVENT

  getEvent: (id: string) =>
    request<SocialEvent>(`/events/${id}`, {
      authenticated: "optional",
    }),

  // CREATE EVENT

  createEvent: (
    payload: CreateEventPayload
  ) =>
    request<{ insertedId: string }>(
      "/events",
      {
        method: "POST",
        authenticated: true,
        body: JSON.stringify(payload),
      }
    ),

  // UPDATE EVENT

  updateEvent: (
    id: string,
    payload: UpdateEventPayload
  ) =>
    request<{ modifiedCount: number }>(
      `/events/${id}`,
      {
        method: "PUT",
        authenticated: true,
        body: JSON.stringify(payload),
      }
    ),

  // DELETE EVENT

  deleteEvent: (id: string) =>
    request<{
      success: boolean;
      message: string;
    }>(
      `/events/${id}`,
      {
        method: "DELETE",
        authenticated: true,
      }
    ),

  // JOIN EVENT

  joinEvent: (id: string) =>
    request<{
      success: boolean;
      message: string;
    }>(
      `/events/${id}/join`,
      {
        method: "POST",
        authenticated: true,
      }
    ),

  // LEAVE EVENT

  leaveEvent: (id: string) =>
    request<{
      success: boolean;
      message: string;
    }>(
      `/events/${id}/join`,
      {
        method: "DELETE",
        authenticated: true,
      }
    ),

  // MY CREATED EVENTS

  getMyEvents: (email: string) =>
    request<SocialEvent[]>(
      `/my-events/${encodeURIComponent(email)}`,
      {
        authenticated: true,
      }
    ),

  // JOINED EVENTS

  getJoinedEvents: (email: string) =>
    request<SocialEvent[]>(
      `/joined-events/${encodeURIComponent(email)}`,
      {
        authenticated: true,
      }
    ),

  // NEWSLETTER

  subscribe: (email: string) =>
    request<{
      success: boolean;
      message: string;
    }>(
      "/subscribe",
      {
        method: "POST",
        body: JSON.stringify({ email }),
      }
    ),
};