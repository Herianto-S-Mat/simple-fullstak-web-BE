import prisma from '../../lib/prisma.js';
import generateId from '../../utils/id-generator.js';

const postService = {
  createPost: async (title: string, content: string, authorId: string) => {
    const customId = generateId('Post', 7);
    const post = await prisma.post.create({
      data: {
        id: customId,
        title,
        content,
        authorId,
      },
      select: { 
        id: true, 
        title: true, 
        content: true, 
        author: { select: { 
          username: true, 
        } },
        createdAt: true,
        updatedAt: true,
      },
    });
    return {
      ...post,
      author: post.author.username,
    };
  },

  getPosts: async (page: number, size: number) => {
    const skip = (page - 1) * size;
    const totalPosts = await prisma.post.count();
    const totalPages = Math.ceil(totalPosts / size);

    const posts = await prisma.post.findMany({
      skip,
      take: size,
      
      include: { author: { select: { username: true } } },
    });

    const nextPage = page < totalPages ? `/posts?page=${page + 1}&size=${size}` : null;
    const previousPage = page > 1 ? `/posts?page=${page - 1}&size=${size}` : null;

    return {
      posts,
      page,
      size,
      totalPages,
      nextPage,
      previousPage,
    };
  },

  getPostById: async (id: string) => {
    const post = await prisma.post.findUnique({
      where: { id },
      include: { author: { select: { username: true } } },
    });
    return post;
  },

  updatePost: async (id: string, title?: string, content?: string) => {
    const post = await prisma.post.update({
      where: { id },
      data: {
        title,
        content,
      },
    });
    return post;
  },

  deletePost: async (id: string) => {
    const post = await prisma.post.delete({
      where: { id },
    });
    return post;
  },

  getPostsOfAuthorId: async (authorId: string, page: number, size: number) => {
    const skip = (page - 1) * size;
    const totalPosts = await prisma.post.count({ where: { authorId } });
    const totalPages = Math.ceil(totalPosts / size);

    const posts = await prisma.post.findMany({
      where: { authorId },
      skip,
      take: size,
      include: { author: { select: { username: true } } },
    });

    const nextPage = page < totalPages ? `/posts/my?page=${page + 1}&size=${size}` : null;
    const previousPage = page > 1 ? `/posts/my?page=${page - 1}&size=${size}` : null;

    return {
      posts,
      page,
      size,
      totalPages,
      nextPage,
      previousPage,
    };
  },
};

export default postService;
