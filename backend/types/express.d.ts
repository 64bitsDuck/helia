import { User } from "../../generated/prisma/client";
import { Prisma } from "../../generated/prisma/client";

type UserWithRoles = Prisma.UserGetPayload<{
  include: {
    roles: {
      include: {
        role: true
      }
    }
  }
}>;

declare global {
  namespace Express {
    interface Request {
      user?: UserWithRoles;
    }
  }
}