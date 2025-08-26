import { Request, Response, NextFunction } from "express";

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error(err); // log full error for debugging

  if (err.name === "PrismaClientKnownRequestError") {
    return res.status(400).json({ message: "Database error", detail: err.message });
  }

  res.status(500).json({
    message: "Something went wrong, please try again later.",
  });
}
