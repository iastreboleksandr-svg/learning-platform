import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const coursesTable = pgTable("courses", {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    title: varchar({length: 255}).notNull(),
    description: varchar({length: 255}).notNull(),
});

