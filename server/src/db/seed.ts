import { db } from './index';
import { users } from './schema';
import { eq } from 'drizzle-orm';

async function seed() {
    console.log('Seeding database...');

    const existingUser = await db.select().from(users).where(eq(users.email, 'admin@admin.com')).get();

    if (!existingUser) {
        await db.insert(users).values({
            name: 'Admin User',
            email: 'admin@admin.com',
            password: 'admin', // Encriptar en producción!
            role: 'admin',
        });
        console.log('Admin user created: admin@admin.com / admin');
    } else {
        console.log('Admin user already exists');
    }
}

seed().catch(err => {
    console.error(err);
    process.exit(1);
});
