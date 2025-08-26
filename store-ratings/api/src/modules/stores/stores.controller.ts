import { Request, Response } from "express";
import { prisma } from "../../prisma";
import { AuthRequest } from "../../middleware/auth";
import { parsePagination, parseSorting } from "../../utils/queryHelpers";

// List stores with search + sort
export async function listStores(req: AuthRequest, res: Response) {
  const { page, limit, skip } = parsePagination(req.query);
  const { sortBy, order } = parseSorting(req.query, ["name", "address", "createdAt"], "name");

  const where: any = {};
  if (req.query.searchName) {
    where.name = { contains: String(req.query.searchName), mode: "insensitive" };
  }
  if (req.query.searchAddress) {
    where.address = { contains: String(req.query.searchAddress), mode: "insensitive" };
  }

  const [total, stores] = await Promise.all([
    prisma.store.count({ where }),
    prisma.store.findMany({
      where,
      include: { ratings: true },
      orderBy: { [sortBy]: order },
      skip,
      take: limit,
    }),
  ]);

  const data = stores.map((s) => {
    const avg = s.ratings.length
      ? s.ratings.reduce((a, r) => a + r.score, 0) / s.ratings.length
      : 0;

    const myRating = req.user
      ? s.ratings.find((r) => r.userId === req.user!.id)?.score ?? null
      : null;

    return {
      id: s.id,
      name: s.name,
      address: s.address,
      overallRating: Number(avg.toFixed(2)),
      userRating: myRating,
    };
  });

  res.json({ total, page, limit, data });
}


// Add or update rating
export async function upsertRating(req: AuthRequest, res: Response) {
  const storeId = req.params.id;
  const { score } = req.body;

  if (!Number.isInteger(score) || score < 1 || score > 5) {
    return res.status(400).json({ message: "Score must be 1–5" });
  }

  const rating = await prisma.rating.upsert({
    where: { userId_storeId: { userId: req.user!.id, storeId } },
    update: { score },
    create: { userId: req.user!.id, storeId, score },
  });

  res.json(rating);
}
