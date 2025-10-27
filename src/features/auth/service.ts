import prisma from '../../lib/prisma.js';
import bcrypt from 'bcryptjs';

const authService = {
  registerUser: async (email: string, password: string, username: string) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        username,
        password: hashedPassword,
      },
      select: {
        id: true,
        email: true,
        username: true,
      }
    });
    return user;
  },

  loginUser: async (email: string, password: string) => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return null;
    }
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return null;
    }
    return {
      id: user.id,
      email: user.email,
      username: user.username
    };
  },
};

export default authService;
