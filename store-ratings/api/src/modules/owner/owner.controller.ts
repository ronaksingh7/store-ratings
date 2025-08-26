import { Response } from "express";
import { prisma } from "../../prisma";
import { AuthRequest } from "../../middleware/auth";

export async function getOwnerRatings(req: AuthRequest, res: Response) {
  // Fetch store of logged-in owner
  const owner = await prisma.user.findUnique({
    where: { id: req.user!.id },
    include: {
      store: {
        include: {
          ratings: {
            include: { user: true },
          },
        },
      },
    },
  });

  if (!owner?.store) {
    return res.status(404).json({ message: "You do not have a store assigned" });
  }

  const ratings = owner.store.ratings.map((r) => ({
    userName: r.user.name,
    userEmail: r.user.email,
    score: r.score,
    date: r.updatedAt,
  }));

  const avg = ratings.length
    ? ratings.reduce((a, r) => a + r.score, 0) / ratings.length
    : 0;

  res.json({
    storeName: owner.store.name,
    averageRating: Number(avg.toFixed(2)),
    ratings,
  });
}
