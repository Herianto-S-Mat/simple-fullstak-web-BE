import prisma from '../../lib/prisma.js';
export const createPost = async (title, content, authorId) => {
    const post = await prisma.post.create({
        data: {
            title,
            content,
            authorId,
        },
    });
    return post;
};
export const getPosts = async (page, size) => {
    const skip = (page - 1) * size;
    const totalPosts = await prisma.post.count();
    const totalPages = Math.ceil(totalPosts / size);
    const posts = await prisma.post.findMany({
        skip,
        take: size,
        include: { author: { select: { id: true, email: true } } },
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
};
export const getPostById = async (id) => {
    const post = await prisma.post.findUnique({
        where: { id },
        include: { author: { select: { id: true, email: true } } },
    });
    return post;
};
export const updatePost = async (id, title, content) => {
    const post = await prisma.post.update({
        where: { id },
        data: {
            title,
            content,
        },
    });
    return post;
};
export const deletePost = async (id) => {
    const post = await prisma.post.delete({
        where: { id },
    });
    return post;
};
