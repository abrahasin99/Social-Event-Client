
import type {
  CreateEventPayload,
  SocialEvent,
  UpdateEventPayload,
} from "@/types/event";

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

type ApiOptions = RequestInit & {
  authenticated?: boolean | "optional";
  token?: string | null;
};

async function request<T>(
  path: string,
  options: ApiOptions = {}
): Promise<T> {
  const {
    authenticated = false,
    token,
    headers,
    ...rest
  } = options;

  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  const requestHeaders = new Headers(headers);

  if (
    rest.body &&
    !(typeof FormData !== "undefined" &&
      rest.body instanceof FormData)
  ) {
    requestHeaders.set("Content-Type", "application/json");
  }

  // Authentication
  if (authenticated === true && !token) {
    throw new Error("Please sign in again to continue.");
  }

  if (authenticated && token) {
    requestHeaders.set(
      "Authorization",
      `Bearer ${token}`
    );
  }

  // API request
  const response = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: requestHeaders,
    cache: "no-store",
  });

  // Response handling
  const contentType =
    response.headers.get("content-type") ?? "";

  const payload = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === "object" &&
      payload !== null &&
      "message" in payload
        ? String(payload.message)
        : typeof payload === "object" &&
          payload !== null &&
          "msg" in payload
        ? String(payload.msg)
        : "Something went wrong. Please try again.";

    throw new Error(message);
  }

  return payload as T;
}

// API SERVICES
export const api = {
  // GET EVENTS
  getEvents: (
    status?: "upcoming" | "past",
    token?: string | null
  ) =>
    request<SocialEvent[]>(
      `/events${status ? `?status=${status}` : ""}`,
      {
        authenticated: "optional",
        token,
      }
    ),

  // GET SINGLE EVENT
  getEvent: (
    id: string,
    token?: string | null
  ) =>
    request<SocialEvent>(`/events/${id}`, {
      authenticated: "optional",
      token,
    }),

  // CREATE EVENT
  createEvent: (
    payload: CreateEventPayload,
    token: string
  ) =>
    request<{ insertedId: string }>("/events", {
      method: "POST",
      authenticated: true,
      token,
      body: JSON.stringify(payload),
    }),

  // UPDATE EVENT
  updateEvent: (
    id: string,
    payload: UpdateEventPayload,
    token: string
  ) =>
    request<{ modifiedCount: number }>(`/events/${id}`, {
      method: "PUT",
      authenticated: true,
      token,
      body: JSON.stringify(payload),
    }),

  // DELETE EVENT
  deleteEvent: (
    id: string,
    token: string
  ) =>
    request<{
      success: boolean;
      message: string;
    }>(`/events/${id}`, {
      method: "DELETE",
      authenticated: true,
      token,
    }),

  // JOIN EVENT
  joinEvent: (
    id: string,
    token: string
  ) =>
    request<{
      success: boolean;
      message: string;
    }>(`/events/${id}/join`, {
      method: "POST",
      authenticated: true,
      token,
    }),

  // LEAVE EVENT
  leaveEvent: (
    id: string,
    token: string
  ) =>
    request<{
      success: boolean;
      message: string;
    }>(`/events/${id}/join`, {
      method: "DELETE",
      authenticated: true,
      token,
    }),

  // MY CREATED EVENTS
  getMyEvents: (
    email: string,
    token: string
  ) =>
    request<SocialEvent[]>(
      `/my-events/${encodeURIComponent(email)}`,
      {
        authenticated: true,
        token,
      }
    ),

  // JOINED EVENTS
  getJoinedEvents: (
    email: string,
    token: string
  ) =>
    request<SocialEvent[]>(
      `/joined-events/${encodeURIComponent(email)}`,
      {
        authenticated: true,
        token,
      }
    ),

  // NEWSLETTER
  subscribe: (email: string) =>
    request<{
      success: boolean;
      message: string;
    }>("/subscribe", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
};
