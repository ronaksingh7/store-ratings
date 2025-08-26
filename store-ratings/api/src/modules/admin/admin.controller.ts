import { Request, Response } from "express";
import { prisma } from "../../prisma";
import bcrypt from "bcrypt";
import { parsePagination, parseSorting } from "../../utils/queryHelpers";
import { AuthRequest } from "../../middleware/auth";


// Dashboard metrics
export async function getMetrics(req: Request, res: Response) {
  const [users, stores, ratings] = await Promise.all([
    prisma.user.count(),
    prisma.store.count(),
    prisma.rating.count(),
  ]);
  res.json({ users, stores, ratings });
}

// Create a new user (any role)
export async function createUser(req: Request, res: Response) {
  const { name, email, address, password, role } = req.body;

  if (!["ADMIN", "NORMAL", "STORE_OWNER"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(400).json({ message: "Email already exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { name, email, address, passwordHash: hashed, role },
  });

  res.json({ id: user.id, email: user.email, role: user.role });
}

// Create a new store
export async function createStore(req: Request, res: Response) {
  const { name, email, address, ownerId } = req.body;

  const store = await prisma.store.create({
    data: { name, email, address, ownerId },
  });

  res.json(store);
}

// User detail (if store owner, show avg rating of their store)
export async function getUserDetail(req: Request, res: Response) {
  const id = req.params.id;

  const user = await prisma.user.findUnique({
    where: { id },
    include: { store: { include: { ratings: true } } },
  });

  if (!user) return res.status(404).json({ message: "User not found" });

  let storeRating: number | null = null;
  if (user.role === "STORE_OWNER" && user.store) {
    const ratings = user.store.ratings;
    storeRating = ratings.length
      ? ratings.reduce((a, r) => a + r.score, 0) / ratings.length
      : 0;
  }

  res.json({ ...user, storeRating });
}

// List users with filter + pagination + sorting
export async function listUsers(req: AuthRequest, res: Response) {
  const { page, limit, skip } = parsePagination(req.query);
  const { sortBy, order } = parseSorting(req.query, ["name", "email", "role", "createdAt"]);

  const where: any = {};
  if (req.query.role) {
    where.role = req.query.role;
  }
  if (req.query.search) {
    where.OR = [
      { name: { contains: String(req.query.search), mode: "insensitive" } },
      { email: { contains: String(req.query.search), mode: "insensitive" } },
      { address: { contains: String(req.query.search), mode: "insensitive" } },
    ];
  }

  const [total, users] = await Promise.all([
    prisma.user.count({ where }),
    prisma.user.findMany({
      where,
      orderBy: { [sortBy]: order },
      skip,
      take: limit,
      include: {
        store: { include: { ratings: true } },
      },
    }),
  ]);

  const result = users.map((u) => {
    let avgRating: number | null = null;
    if (u.role === "STORE_OWNER" && u.store) {
      avgRating = u.store.ratings.length
        ? u.store.ratings.reduce((a, r) => a + r.score, 0) / u.store.ratings.length
        : 0;
    }

    return {
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      address: u.address,
      createdAt: u.createdAt,
      avgStoreRating: avgRating,
    };
  });

  res.json({ total, page, limit, users: result });
}

// List stores with filters + pagination
export async function listStoresAdmin(req: AuthRequest, res: Response) {
  const { page, limit, skip } = parsePagination(req.query);
  const { sortBy, order } = parseSorting(req.query, ["name", "email", "createdAt"]);

  const where: any = {};
  if (req.query.search) {
    where.OR = [
      { name: { contains: String(req.query.search), mode: "insensitive" } },
      { email: { contains: String(req.query.search), mode: "insensitive" } },
    ];
  }

  const [total, stores] = await Promise.all([
    prisma.store.count({ where }),
    prisma.store.findMany({
      where,
      orderBy: { [sortBy]: order },
      skip,
      take: limit,
      include: {
        owner: { select: { id: true, name: true, email: true } },
        ratings: true,
      },
    }),
  ]);

  const result = stores.map((s) => {
    const avg = s.ratings.length
      ? s.ratings.reduce((a, r) => a + r.score, 0) / s.ratings.length
      : 0;

    return {
      id: s.id,
      name: s.name,
      email: s.email,
      address: s.address,
      createdAt: s.createdAt,
      owner: s.owner,
      avgRating: Number(avg.toFixed(2)),
    };
  });

  res.json({ total, page, limit, stores: result });
}