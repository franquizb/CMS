import { Request, Response } from 'express';
import { db } from '../db';
import { users } from '../db/schema';
import { eq } from 'drizzle-orm';

// List all users
export const index = async (req: Request, res: Response) => {
    try {
        const result = await db.select({
            id: users.id,
            name: users.name,
            email: users.email,
            role: users.role,
            createdAt: users.createdAt
        }).from(users).all();
        res.json(result);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).send('Error fetching users');
    }
};

// Get single user
export const show = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    try {
        const user = await db.select().from(users).where(eq(users.id, id)).get();
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Remove password from response
        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create user
export const create = async (req: Request, res: Response) => {
    const { name, email, password, role } = req.body;
    try {
        // TODO: Hash password
        const result = await db.insert(users).values({
            name,
            email,
            password,
            role: role || 'user'
        }).returning();

        const newUser = result[0];
        const { password: _, ...userWithoutPassword } = newUser;
        res.status(201).json(userWithoutPassword);
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(400).json({ message: 'Error creating user, email might be taken' });
    }
};

// Update user
export const update = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name, email, role, password } = req.body;

    try {
        const updateData: any = { name, email, role };
        if (password && password.trim() !== '') {
            updateData.password = password; // Only update if provided
            // TODO: Hash password
        }

        const result = await db.update(users)
            .set(updateData)
            .where(eq(users.id, id))
            .returning();

        if (result.length === 0) return res.status(404).json({ message: 'User not found' });

        const updatedUser = result[0];
        const { password: _, ...userWithoutPassword } = updatedUser;
        res.json(userWithoutPassword);
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete user
export const destroy = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    try {
        const result = await db.delete(users).where(eq(users.id, id)).returning();
        if (result.length === 0) return res.status(404).json({ message: 'User not found' });
        res.json({ message: 'User deleted' });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
