import {
  pgTable,
  uuid,
  text,
  varchar,
  boolean,
  timestamp,
  integer,
  jsonb,
} from "drizzle-orm/pg-core";

export const projects = pgTable("projects", {
  id: uuid().defaultRandom().primaryKey(),
  title: varchar({ length: 255 }).notNull(),
  slug: varchar({ length: 255 }).notNull().unique(),
  description: text().notNull(),
  longDescription: text(),
  techStack: jsonb().$type<string[]>().notNull(),
  imageUrl: varchar({ length: 500 }),
  liveUrl: varchar({ length: 500 }),
  githubUrl: varchar({ length: 500 }),
  featured: boolean().default(false).notNull(),
  sortOrder: integer().default(0).notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const blogPosts = pgTable("blog_posts", {
  id: uuid().defaultRandom().primaryKey(),
  title: varchar({ length: 255 }).notNull(),
  slug: varchar({ length: 255 }).notNull().unique(),
  excerpt: varchar({ length: 500 }),
  content: text().notNull(),
  tags: jsonb().$type<string[]>().default([]),
  published: boolean().default(false).notNull(),
  publishedAt: timestamp(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: uuid().defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull(),
  message: text().notNull(),
  read: boolean().default(false).notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const experiences = pgTable("experiences", {
  id: uuid().defaultRandom().primaryKey(),
  company: varchar({ length: 255 }).notNull(),
  role: varchar({ length: 255 }).notNull(),
  location: varchar({ length: 255 }),
  description: text().notNull(),
  techUsed: jsonb().$type<string[]>().default([]),
  startDate: varchar({ length: 20 }).notNull(),
  endDate: varchar({ length: 20 }),
  current: boolean().default(false).notNull(),
  sortOrder: integer().default(0).notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});
