import { pgTable, text, varchar, real, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

export const livestockRecords = pgTable("livestock_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jenisSapi: text("jenis_sapi").notNull(),
  jenisKelamin: text("jenis_kelamin"),
  tanggalDatang: text("tanggal_datang"),
  tanggalKeluar: text("tanggal_keluar"),
  hargaBeli: real("harga_beli"),
  hargaJual: real("harga_jual"),
  bobotDatang: real("bobot_datang"),
  bobotKeluar: real("bobot_keluar"),
  pakanHarian: real("pakan_harian"),
  adg: real("adg"),
  bcs: text("bcs"),
  umur: integer("umur"),
  varietas: text("varietas"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLivestockSchema = createInsertSchema(livestockRecords).omit({
  id: true,
  adg: true,
  createdAt: true,
});

export type InsertLivestock = z.infer<typeof insertLivestockSchema>;
export type LivestockRecord = typeof livestockRecords.$inferSelect;
