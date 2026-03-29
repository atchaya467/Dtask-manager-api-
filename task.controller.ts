import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { prisma } from '../prisma';
import { createTaskSchema, updateTaskSchema } from '../validations/task.validation';

// Create a Task
export const createTask = asyncHandler(async (req: Request, res: Response) => {
  const data = createTaskSchema.parse(req.body);
  const task = await prisma.task.create({ data });
  res.status(201).json({ success: true, data: task });
});

// Get All Tasks (with pagination)
export const getTasks = asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const skip = (page - 1) * limit;

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({ skip, take: limit, orderBy: { created_at: 'desc' } }),
    prisma.task.count()
  ]);

  res.json({
    success: true,
    data: tasks,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  });
});

// Get Single Task
export const getTaskById = asyncHandler(async (req: Request, res: Response) => {
  const task = await prisma.task.findUnique({ where: { id: String(req.params.id) } });
  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }
  res.json({ success: true, data: task });
});

// Update Task
export const updateTask = asyncHandler(async (req: Request, res: Response) => {
  const data = updateTaskSchema.parse(req.body);
  
  // check if task exists
  const existingTask = await prisma.task.findUnique({ where: { id: String(req.params.id) } });
  if (!existingTask) {
    res.status(404);
    throw new Error('Task not found');
  }

  const task = await prisma.task.update({
    where: { id: String(req.params.id) },
    data,
  });

  res.json({ success: true, data: task });
});

// Delete Task
export const deleteTask = asyncHandler(async (req: Request, res: Response) => {
  const existingTask = await prisma.task.findUnique({ where: { id: String(req.params.id) } });
  if (!existingTask) {
    res.status(404);
    throw new Error('Task not found');
  }

  await prisma.task.delete({ where: { id: String(req.params.id) } });
  res.json({ success: true, message: 'Task deleted successfully' });
});
