import { prisma } from "../prisma";
import type {
  AdminUserDTO,
  CatalogComplementDTO,
  CatalogDishDTO,
  CatalogProductCategoryDTO,
  ComplementCategoryValue,
  DietTypeValue,
  DishTierValue,
  UserRoleValue,
} from "./types";

export async function getActiveCatalogForMealWeek(): Promise<{
  dishes: CatalogDishDTO[];
  complements: CatalogComplementDTO[];
  kfwCategories: CatalogProductCategoryDTO[];
}> {
  const [rawDishes, rawComplements, rawCategories] = await Promise.all([
    prisma.dish.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    prisma.complement.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    prisma.productCategory.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { titleTop: "asc" }],
      include: {
        products: {
          where: { isActive: true },
          orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
          include: {
            variants: {
              where: { isActive: true },
              orderBy: [{ sortOrder: "asc" }, { size: "asc" }],
            },
          },
        },
      },
    }),
  ]);

  const dishes: CatalogDishDTO[] = rawDishes.map((d) => ({
    id: d.id,
    slug: d.slug,
    name: d.name,
    description: d.description,
    tier: d.tier as DishTierValue,
    extraPriceCents: d.extraPriceCents,
    diets: d.diets as DietTypeValue[],
    grams: d.grams,
    kcal: d.kcal,
    protein: d.protein,
    carbs: d.carbs,
    fats: d.fats,
    ingredients: d.ingredients,
    allergens: d.allergens,
    allergenNote: d.allergenNote,
    imageUrl: d.imageUrl,
    isActive: d.isActive,
    sortOrder: d.sortOrder,
  }));

  const complements: CatalogComplementDTO[] = rawComplements.map((c) => ({
    id: c.id,
    slug: c.slug,
    category: c.category as ComplementCategoryValue,
    name: c.name,
    description: c.description,
    grams: c.grams,
    kcal: c.kcal,
    extraPriceCents: c.extraPriceCents,
    allergens: c.allergens,
    allergenNote: c.allergenNote,
    imageUrl: c.imageUrl,
    isActive: c.isActive,
    sortOrder: c.sortOrder,
  }));

  const kfwCategories: CatalogProductCategoryDTO[] = rawCategories.map((cat) => ({
    id: cat.id,
    slug: cat.slug,
    titleTop: cat.titleTop,
    titleBottom: cat.titleBottom,
    description: cat.description,
    coverImageUrl: cat.coverImageUrl,
    imagePosition: cat.imagePosition,
    sortOrder: cat.sortOrder,
    isActive: cat.isActive,
    products: cat.products.map((p) => ({
      id: p.id,
      categoryId: p.categoryId,
      slug: p.slug,
      name: p.name,
      description: p.description,
      tag: p.tag,
      priceCents: p.priceCents,
      imageUrl: p.imageUrl,
      isActive: p.isActive,
      sortOrder: p.sortOrder,
      variants: p.variants.map((v) => ({
        id: v.id,
        productId: v.productId,
        sku: v.sku,
        size: v.size,
        color: v.color,
        stock: v.stock,
        priceCentsOverride: v.priceCentsOverride,
        isActive: v.isActive,
        sortOrder: v.sortOrder,
      })),
    })),
  }));

  return { dishes, complements, kfwCategories };
}

export async function getAdminDashboardStats() {
  const [
    totalDishes,
    activeDishes,
    totalComplements,
    activeComplements,
    totalCategories,
    totalProducts,
    activeProducts,
    totalUsers,
    adminUsers,
  ] = await Promise.all([
    prisma.dish.count(),
    prisma.dish.count({ where: { isActive: true } }),
    prisma.complement.count(),
    prisma.complement.count({ where: { isActive: true } }),
    prisma.productCategory.count(),
    prisma.product.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.user.count(),
    prisma.user.count({ where: { role: { in: ["ADMIN", "SUPER_ADMIN"] } } }),
  ]);

  return {
    totalDishes,
    activeDishes,
    totalComplements,
    activeComplements,
    totalCategories,
    totalProducts,
    activeProducts,
    totalUsers,
    adminUsers,
  };
}

export async function getAdminDishes(): Promise<CatalogDishDTO[]> {
  const rows = await prisma.dish.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return rows.map((d) => ({
    id: d.id,
    slug: d.slug,
    name: d.name,
    description: d.description,
    tier: d.tier as DishTierValue,
    extraPriceCents: d.extraPriceCents,
    diets: d.diets as DietTypeValue[],
    grams: d.grams,
    kcal: d.kcal,
    protein: d.protein,
    carbs: d.carbs,
    fats: d.fats,
    ingredients: d.ingredients,
    allergens: d.allergens,
    allergenNote: d.allergenNote,
    imageUrl: d.imageUrl,
    isActive: d.isActive,
    sortOrder: d.sortOrder,
  }));
}

export async function getAdminComplements(): Promise<CatalogComplementDTO[]> {
  const rows = await prisma.complement.findMany({
    orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { name: "asc" }],
  });

  return rows.map((c) => ({
    id: c.id,
    slug: c.slug,
    category: c.category as ComplementCategoryValue,
    name: c.name,
    description: c.description,
    grams: c.grams,
    kcal: c.kcal,
    extraPriceCents: c.extraPriceCents,
    allergens: c.allergens,
    allergenNote: c.allergenNote,
    imageUrl: c.imageUrl,
    isActive: c.isActive,
    sortOrder: c.sortOrder,
  }));
}

export async function getAdminProductCatalog(): Promise<CatalogProductCategoryDTO[]> {
  const rows = await prisma.productCategory.findMany({
    orderBy: [{ sortOrder: "asc" }, { titleTop: "asc" }],
    include: {
      products: {
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
        include: {
          variants: {
            orderBy: [{ sortOrder: "asc" }, { size: "asc" }],
          },
        },
      },
    },
  });

  return rows.map((cat) => ({
    id: cat.id,
    slug: cat.slug,
    titleTop: cat.titleTop,
    titleBottom: cat.titleBottom,
    description: cat.description,
    coverImageUrl: cat.coverImageUrl,
    imagePosition: cat.imagePosition,
    sortOrder: cat.sortOrder,
    isActive: cat.isActive,
    products: cat.products.map((p) => ({
      id: p.id,
      categoryId: p.categoryId,
      slug: p.slug,
      name: p.name,
      description: p.description,
      tag: p.tag,
      priceCents: p.priceCents,
      imageUrl: p.imageUrl,
      isActive: p.isActive,
      sortOrder: p.sortOrder,
      variants: p.variants.map((v) => ({
        id: v.id,
        productId: v.productId,
        sku: v.sku,
        size: v.size,
        color: v.color,
        stock: v.stock,
        priceCentsOverride: v.priceCentsOverride,
        isActive: v.isActive,
        sortOrder: v.sortOrder,
      })),
    })),
  }));
}

export async function getAdminUsers(): Promise<AdminUserDTO[]> {
  const rows = await prisma.user.findMany({
    orderBy: [{ createdAt: "desc" }],
    select: {
      id: true,
      email: true,
      fullName: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
  });

  return rows.map((u) => ({
    id: u.id,
    email: u.email,
    fullName: u.fullName,
    role: u.role as UserRoleValue,
    isActive: u.isActive,
    createdAt: u.createdAt.toISOString(),
  }));
}
