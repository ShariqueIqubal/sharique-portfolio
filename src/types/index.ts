// Centralised type definitions.
// These mirror the planned Supabase tables: projects, research, experience,
// contact_messages, blog_posts. Keeping them in one place means service
// implementations can switch from local data to Supabase queries without
// touching components.

export interface Project {
  id: string;
  category: string;
  title: string;
  image: string;
  problem: string;
  methodology: string[];
  data: string;
  tools: string[];
  outcome: string;
  artifact: string;
  // Future Supabase columns:
  // - created_at: timestamptz
  // - artifact_url: text (link to the actual artifact)
  // - visibility: 'public' | 'private'
}

export type ResearchType =
  | "Published Work · Conference Presentation"
  | "Independent Writing"
  | "Working Paper";

export interface Research {
  id: string;
  type: ResearchType;
  iconName: "fileText" | "newspaper";
  title: string;
  venue: string;
  abstract: string;
  methods: string[];
  presentedAt?: string | null;
  presentedHost?: string | null;
  artifact: string;
  // Future Supabase columns:
  // - publication_url: text
  // - published_at: date
  // - tags: text[]
}

export type ExperienceType = "Internship" | "Leadership" | "Volunteering";

export interface Experience {
  id: string;
  role: string;
  org: string;
  period: string;
  type: ExperienceType;
  iconName: "building" | "graduation" | "calculator" | "lineChart";
  bullets: string[];
  // Future Supabase columns:
  // - start_date / end_date
  // - location, sector
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  // Optional structured fields the future contact_messages table may add:
  purpose?: "recruiting" | "research" | "consulting" | "speaking" | "other";
  source?: string; // page/section the message was sent from
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  publishedAt: string; // ISO date
  tags: string[];
  coverImage?: string;
  // Future Supabase columns:
  // - author_id, status: 'draft' | 'published', updated_at
}

// Generic envelope used by every service so components can switch on
// loading/error states once Supabase is wired in, without changing shape.
export interface ServiceResult<T> {
  data: T;
  loading: boolean;
  error: Error | null;
}
