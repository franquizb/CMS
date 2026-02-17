import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    password: text('password').notNull(),
    role: text('role').default('user').notNull(), // 'admin' | 'editor' | 'user'
    createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
});

export const permissions = sqliteTable('permissions', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    role: text('role').notNull(),
    resource: text('resource').notNull(),
    action: text('action').notNull(), // 'create' | 'read' | 'update' | 'delete'
});
