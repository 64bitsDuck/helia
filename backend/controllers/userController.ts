import { Request, Response } from 'express';
import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma";
import { UserDTO, isUserActive } from '../models/User';
import { RegisterUserInput } from '../schemas/user.schema';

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

// Les chevrons <...> correspondent à :
// - Params ({}) : Les paramètres d'URL (ex: :id).
// - ResBody ({}) : Le type de la réponse.
// - ReqBody (RegisterUserInput) : C'est le type du payload JSON entrant.
export const registerUser = async (
  req: Request<{}, {}, RegisterUserInput>, 
  res: Response
) => {
  try {
    const { email, firstName, lastName, password } = req.body;

    const saltRounds = 10;
    const salt = bcrypt.genSaltSync(saltRounds);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const defaultRoleName = 'USER';

    await prisma.user.create({
      data: {
        email,
        firstName,
        lastName,
        password: hashedPassword,
        roles: {
          create: {
            role: {
              connect: { name: defaultRoleName }
            }
          }
        }
      },
    });

    res.status(201).json({  message: 'Utilisateur enregistré avec succès.' });
  } catch (error: any) {
    // Gestion basique de l'erreur "Email unique déjà pris" (code P2002 pour Prisma)
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'Cet email existe déjà.' });
    }
    res.status(500).json({ error: 'Erreur serveur' });
  }
}

export const getAllUsers = (req: Request, res: Response) => {
    // SQL: SELECT * FROM users WHERE deleted_at IS NULL
    const activeUsers = MOCK_USERS.filter(isUserActive);
    res.json(activeUsers);
};

export const getUserById = (req: Request, res: Response) => {
  const idParam = req.params.id;
  const id = parseInt(Array.isArray(idParam) ? idParam[0] : idParam);

    const user = MOCK_USERS.find(u => u.id === id);
    
    // Check if exists and is not soft-deleted
    if (!user || !isUserActive(user)) {
        return res.status(404).json({ message: "Utilisateur introuvable" });
    }
    
    res.json(user);
};

export const softDeleteUser = (req: Request, res: Response) => {
  const idParam = req.params.id;
  const id = parseInt(Array.isArray(idParam) ? idParam[0] : idParam);
  
    // SQL: UPDATE users SET deleted_at = NOW() WHERE id = ?
    // Logic: We do not DELETE FROM users to preserve subscription_history link.
    res.json({ 
        message: `Utilisateur ${id} désactivé (Soft Delete). Historique de facturation conservé.` 
    });
};