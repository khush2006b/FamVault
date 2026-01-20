import { Request, Response } from "express";
import { prisma } from "../../prisma/client";

export const healthCheck = async (_req: Request, res: Response) => {
  const count = await prisma.document.count();

  res.json({
    status: "ok",
    documentsInDB: count,
  });
};
