import { Request, Response } from 'express';
import { UserDTO, isUserActive } from '../models/User';

// --- MOCK DATABASE ---
const MOCK_USERS: UserDTO[] = [
    {
        id: 1,
        email: "jean.dupont@example.com",
        firstName: "Jean",
        lastName: "Dupont",
        passwordHash: "$2b$10$...", // Would be BINARY(60)
        createdAt: new Date('2023-01-15'),
        updatedAt: new Date('2023-01-15'),
        deletedAt: null
    },
    {
        id: 2,
        email: "marie.curie@example.com",
        firstName: "Marie",
        lastName: "Curie",
        passwordHash: "$2b$10$...",
        createdAt: new Date('2023-02-20'),
        updatedAt: new Date('2023-06-10'),
        deletedAt: new Date('2023-06-10') // Soft deleted user
    }
];

export const getAllUsers = (req: Request, res: Response) => {
    // SQL: SELECT * FROM users WHERE deleted_at IS NULL
    const activeUsers = MOCK_USERS.filter(isUserActive);
    res.json(activeUsers);
};

export const getUserById = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const user = MOCK_USERS.find(u => u.id === id);
    
    // Check if exists and is not soft-deleted
    if (!user || !isUserActive(user)) {
        return res.status(404).json({ message: "Utilisateur introuvable" });
    }
    
    res.json(user);
};

export const softDeleteUser = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    // SQL: UPDATE users SET deleted_at = NOW() WHERE id = ?
    // Logic: We do not DELETE FROM users to preserve subscription_history link.
    res.json({ 
        message: `Utilisateur ${id} désactivé (Soft Delete). Historique de facturation conservé.` 
    });
};