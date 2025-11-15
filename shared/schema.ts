import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  membershipType: text("membership_type").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Membership type options
export const membershipTypes = [
  "Basic (1 martial art – 2 sessions per week)",
  "Intermediate (1 martial art – 3 sessions per week)",
  "Advanced (any 2 martial arts – 5 sessions per week)",
  "Elite (Unlimited classes)",
  "Junior membership – can attend all-kids martial arts sessions",
] as const;

export type MembershipType = typeof membershipTypes[number];
