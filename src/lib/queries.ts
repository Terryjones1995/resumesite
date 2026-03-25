import { getDb } from "@/db";
import { projects, experiences, contactSubmissions } from "@/db/schema";
import { eq, desc, asc } from "drizzle-orm";

// ─── Projects ────────────────────────────────────────────

export async function getFeaturedProjects() {
  const db = getDb();
  return db
    .select()
    .from(projects)
    .where(eq(projects.featured, true))
    .orderBy(asc(projects.sortOrder));
}

export async function getProjects() {
  const db = getDb();
  return db
    .select()
    .from(projects)
    .orderBy(asc(projects.sortOrder));
}

export async function getProjectBySlug(slug: string) {
  const db = getDb();
  const result = await db
    .select()
    .from(projects)
    .where(eq(projects.slug, slug))
    .limit(1);
  return result[0] ?? null;
}

// ─── Experience ──────────────────────────────────────────

export async function getExperiences() {
  const db = getDb();
  return db
    .select()
    .from(experiences)
    .orderBy(desc(experiences.sortOrder));
}

// ─── Contact ─────────────────────────────────────────────

export async function createContactSubmission(data: {
  name: string;
  email: string;
  message: string;
}) {
  const db = getDb();
  return db.insert(contactSubmissions).values(data);
}
