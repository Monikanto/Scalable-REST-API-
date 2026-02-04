import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import AppError from '../utils/AppError';

const prisma = new PrismaClient();

export const createTask = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { title, description } = req.body;
        const task = await prisma.task.create({
            data: {
                title,
                description,
                userId: req.user.id,
            },
        });

        res.status(201).json({
            status: 'success',
            data: { task },
        });
    } catch (error) {
        next(error);
    }
};

export const getTasks = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        let tasks;
        // If admin, can see all? For now, let's keep it simple: user sees own tasks.
        // If we want admin to see all, we can check role.
        if (req.user.role === 'ADMIN') {
            tasks = await prisma.task.findMany({ include: { user: true } });
        } else {
            tasks = await prisma.task.findMany({ where: { userId: req.user.id } });
        }

        res.status(200).json({
            status: 'success',
            results: tasks.length,
            data: { tasks },
        });
    } catch (error) {
        next(error);
    }
};

export const getTask = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const task = await prisma.task.findUnique({ where: { id: req.params.id } });

        if (!task) {
            return next(new AppError('No task found with that ID', 404));
        }

        // Access control: only owner or admin can see
        if (req.user.role !== 'ADMIN' && task.userId !== req.user.id) {
            return next(new AppError('You do not have permission to view this task', 403));
        }

        res.status(200).json({
            status: 'success',
            data: { task },
        });
    } catch (error) {
        next(error);
    }
};

export const updateTask = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const task = await prisma.task.findUnique({ where: { id: req.params.id } });

        if (!task) {
            return next(new AppError('No task found with that ID', 404));
        }

        if (req.user.role !== 'ADMIN' && task.userId !== req.user.id) {
            return next(new AppError('You do not have permission to update this task', 403));
        }

        const updatedTask = await prisma.task.update({
            where: { id: req.params.id },
            data: req.body
        });

        res.status(200).json({
            status: 'success',
            data: { task: updatedTask }
        });
    } catch (error) {
        next(error);
    }
}

export const deleteTask = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const task = await prisma.task.findUnique({ where: { id: req.params.id } });

        if (!task) {
            return next(new AppError('No task found with that ID', 404));
        }

        if (req.user.role !== 'ADMIN' && task.userId !== req.user.id) {
            return next(new AppError('You do not have permission to delete this task', 403));
        }

        await prisma.task.delete({ where: { id: req.params.id } });

        res.status(204).json({
            status: 'success',
            data: null
        });
    } catch (error) {
        next(error);
    }
}
