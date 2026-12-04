
export interface EventMember {
  name: string;
  joinedAt: string;
}

export interface SocialEvent {
  _id: string;

  title: string;
  description: string;
  category?: string;

  location: string;
  area?: string;
  city?: string;

  date: string;
  imageUrl?: string;
  capacity: number | null;

  organizerId: string;
  organizerEmail: string;
  organizerName: string;

  createdAt: string;
  updatedAt: string;

  joinedCount?: number;
  isJoined?: boolean;

  members?: EventMember[];
}

export interface CreateEventPayload {
  title: string;
  description: string;
  category?: string;

  location: string;
  area?: string;
  city?: string;

  date: string;
  imageUrl?: string;
  capacity?: number | null;
}

export type UpdateEventPayload = Partial<CreateEventPayload>;

export interface EventCardProps {
  event: SocialEvent;
  past?: boolean;
}

export interface EventGridProps {
  status?: "upcoming" | "past";
  limit?: number;
  category?: string;
}

