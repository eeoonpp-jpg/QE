import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  senderName: text("sender_name").notNull(),
  senderCountry: text("sender_country").notNull(),
  senderEmail: text("sender_email").notNull(),
  receiverName: text("receiver_name").notNull(),
  receiverPhone: text("receiver_phone").notNull(),
  receiverPostcode: text("receiver_postcode").notNull(),
  receiverAddress1: text("receiver_address1").notNull(),
  receiverAddress2: text("receiver_address2"),
  preferredDate: text("preferred_date").notNull(),
  giftCode: text("gift_code").notNull(),
  giftPriceKrw: integer("gift_price_krw").notNull(),
  message: text("message"),
  status: text("status").notNull().default("Pending"),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  status: true,
}).extend({
  senderEmail: z.string().email("Invalid email format"),
  receiverPhone: z.string().regex(/^\+82\s?\d{2,3}-?\d{3,4}-?\d{4}$/, "Phone must be in +82 format"),
  preferredDate: z.string().min(1, "Delivery date is required"),
}).refine(
  (data) => !data.message || data.message.length <= 300,
  { message: "Message must be 300 characters or less", path: ["message"] }
);

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;
