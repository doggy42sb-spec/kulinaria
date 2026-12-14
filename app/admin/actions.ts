"use server";

import { revalidatePath } from "next/cache";
import {
  assertAdminAction,
  assertSuperAdminAction,
} from "../../lib/auth/session";
import {
  slugify,
  type ComplementCategoryValue,
  type DietTypeValue,
  type DishTierValue,
  type UserRoleValue,
} from "../../lib/catalog/types";
import { prisma } from "../../lib/prisma";

export type AdminActionState =
  | {
      kind: "error" | "message";
      text: string;
    }
  | null;

const VALID_TIERS = new Set<DishTierValue>([
  "SELECTO",
  "EXCLUSIVO",
  "SIGNATURE",
  "RESERVE",
]);

const VALID_DIETS = new Set<DietTypeValue>([
  "AL_FUEGO",
  "KETO",
  "GLUTEN_FREE",
  "VEGETARIANO",
]);

const VALID_COMPLEMENT_CATEGORIES = new Set<ComplementCategoryValue>([
  "ENSALADAS",
  "SNACKS_FIT",
  "POSTRES_FIT",
]);

const VALID_ROLES = new Set<UserRoleValue>([
  "CUSTOMER",
  "ADMIN",
  "SUPER_ADMIN",
]);

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function readOptionalString(formData: FormData, key: string): string | null {
  const value = readString(formData, key);
  return value.length > 0 ? value : null;
}

function readInt(formData: FormData, key: string, fallback = 0): number | null {
  const raw = readString(formData, key);
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function readMxnToCents(formData: FormData, key: string, allowEmpty = false): number | null {
  const raw = readString(formData, key).replace(",", ".");
  if (!raw) {
    return allowEmpty ? null : 0;
  }
  const parsed = Number.parseFloat(raw);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return Number.NaN;
  }
  return Math.round(parsed * 100);
}

function isValidImageUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function splitLines(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitTags(raw: string): string[] {
  return raw
    .split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);
}

function isPrismaUniqueError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "P2002"
  );
}

function revalidateCatalogPaths() {
  revalidatePath("/mi-semana");
  revalidatePath("/admin");
  revalidatePath("/admin/platillos");
  revalidatePath("/admin/complementos");
  revalidatePath("/admin/productos");
}

export async function saveDishAction(
  previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  void previousState;
  const auth = await assertAdminAction();
  if (!auth.ok) {
    return { kind: "error", text: auth.error };
  }

  const id = readOptionalString(formData, "id");
  const name = readString(formData, "name");
  const rawSlug = readString(formData, "slug");
  const slug = slugify(rawSlug || name);
  const description = readOptionalString(formData, "description");
  const tier = readString(formData, "tier") as DishTierValue;
  const extraPriceCents = readMxnToCents(formData, "extraPriceMxn");
  const rawDiets = formData
    .getAll("diets")
    .filter((item): item is string => typeof item === "string")
    .filter((item): item is DietTypeValue => VALID_DIETS.has(item as DietTypeValue));
  const diets = Array.from(new Set(rawDiets));

  const grams = readInt(formData, "grams", -1);
  const kcal = readInt(formData, "kcal", -1);
  const protein = readInt(formData, "protein", -1);
  const carbs = readInt(formData, "carbs", -1);
  const fats = readInt(formData, "fats", -1);
  const sortOrder = readInt(formData, "sortOrder", 0);

  const ingredients = splitLines(readString(formData, "ingredients"));
  const allergens = splitTags(readString(formData, "allergens"));
  const allergenNote = readOptionalString(formData, "allergenNote");
  const imageUrl = readString(formData, "imageUrl");
  const isActive = formData.get("isActive") === "on";

  if (name.length < 2) {
    return { kind: "error", text: "Escribe el nombre del platillo." };
  }
  if (!slug) {
    return { kind: "error", text: "El slug generado no es válido." };
  }
  if (!VALID_TIERS.has(tier)) {
    return { kind: "error", text: "Selecciona un nivel válido." };
  }
  if (extraPriceCents === null || Number.isNaN(extraPriceCents)) {
    return { kind: "error", text: "El precio extra debe ser un número mayor o igual a 0." };
  }
  if (diets.length === 0) {
    return { kind: "error", text: "Selecciona al menos una dieta compatible." };
  }
  if (
    grams === null || grams <= 0 ||
    kcal === null || kcal < 0 ||
    protein === null || protein < 0 ||
    carbs === null || carbs < 0 ||
    fats === null || fats < 0 ||
    sortOrder === null
  ) {
    return { kind: "error", text: "Verifica los valores numéricos de gramos, macros y orden." };
  }
  if (!isValidImageUrl(imageUrl)) {
    return {
      kind: "error",
      text: "La imagen debe ser una ruta interna (/dishes/...) o URL HTTPS válida.",
    };
  }

  const data = {
    slug,
    name,
    description,
    tier,
    extraPriceCents,
    diets,
    grams,
    kcal,
    protein,
    carbs,
    fats,
    ingredients,
    allergens,
    allergenNote,
    imageUrl,
    isActive,
    sortOrder,
  };

  try {
    if (id) {
      await prisma.dish.update({ where: { id }, data });
    } else {
      await prisma.dish.create({ data });
    }
  } catch (error) {
    if (isPrismaUniqueError(error)) {
      return { kind: "error", text: `Ya existe un platillo con el slug "${slug}".` };
    }
    return { kind: "error", text: "No se pudo guardar el platillo." };
  }

  revalidateCatalogPaths();
  return {
    kind: "message",
    text: id ? "Platillo actualizado correctamente." : "Platillo creado correctamente.",
  };
}

export async function toggleDishActiveAction(formData: FormData): Promise<void> {
  const auth = await assertAdminAction();
  if (!auth.ok) {
    throw new Error(auth.error);
  }

  const id = readString(formData, "id");
  const nextActive = readString(formData, "nextActive") === "true";
  if (!id) return;

  await prisma.dish.update({
    where: { id },
    data: { isActive: nextActive },
  });

  revalidateCatalogPaths();
}

export async function saveComplementAction(
  previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  void previousState;
  const auth = await assertAdminAction();
  if (!auth.ok) {
    return { kind: "error", text: auth.error };
  }

  const id = readOptionalString(formData, "id");
  const name = readString(formData, "name");
  const slug = slugify(readString(formData, "slug") || name);
  const category = readString(formData, "category") as ComplementCategoryValue;
  const description = readString(formData, "description");
  const grams = readInt(formData, "grams", -1);
  const kcal = readInt(formData, "kcal", -1);
  const extraPriceCents = readMxnToCents(formData, "extraPriceMxn");
  const allergens = splitTags(readString(formData, "allergens"));
  const allergenNote = readOptionalString(formData, "allergenNote");
  const imageUrl = readString(formData, "imageUrl");
  const sortOrder = readInt(formData, "sortOrder", 0);
  const isActive = formData.get("isActive") === "on";

  if (name.length < 2) {
    return { kind: "error", text: "Escribe el nombre del complemento." };
  }
  if (!slug) {
    return { kind: "error", text: "El slug no es válido." };
  }
  if (!VALID_COMPLEMENT_CATEGORIES.has(category)) {
    return { kind: "error", text: "Selecciona una categoría válida." };
  }
  if (description.length < 4) {
    return { kind: "error", text: "Agrega una descripción breve." };
  }
  if (
    grams === null || grams <= 0 ||
    kcal === null || kcal < 0 ||
    extraPriceCents === null || Number.isNaN(extraPriceCents) ||
    sortOrder === null
  ) {
    return { kind: "error", text: "Verifica gramos, calorías, precio extra y orden." };
  }
  if (!isValidImageUrl(imageUrl)) {
    return {
      kind: "error",
      text: "La imagen debe ser una ruta interna (/sides/...) o URL HTTPS válida.",
    };
  }

  const data = {
    slug,
    category,
    name,
    description,
    grams,
    kcal,
    extraPriceCents,
    allergens,
    allergenNote,
    imageUrl,
    sortOrder,
    isActive,
  };

  try {
    if (id) {
      await prisma.complement.update({ where: { id }, data });
    } else {
      await prisma.complement.create({ data });
    }
  } catch (error) {
    if (isPrismaUniqueError(error)) {
      return { kind: "error", text: `Ya existe un complemento con el slug "${slug}".` };
    }
    return { kind: "error", text: "No se pudo guardar el complemento." };
  }

  revalidateCatalogPaths();
  return {
    kind: "message",
    text: id ? "Complemento actualizado." : "Complemento creado.",
  };
}

export async function toggleComplementActiveAction(formData: FormData): Promise<void> {
  const auth = await assertAdminAction();
  if (!auth.ok) {
    throw new Error(auth.error);
  }

  const id = readString(formData, "id");
  const nextActive = readString(formData, "nextActive") === "true";
  if (!id) return;

  await prisma.complement.update({
    where: { id },
    data: { isActive: nextActive },
  });

  revalidateCatalogPaths();
}

export async function saveCategoryAction(
  previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  void previousState;
  const auth = await assertAdminAction();
  if (!auth.ok) {
    return { kind: "error", text: auth.error };
  }

  const id = readOptionalString(formData, "id");
  const titleTop = readString(formData, "titleTop");
  const titleBottom = readString(formData, "titleBottom");
  const slug = slugify(readString(formData, "slug") || `${titleTop}-${titleBottom}`);
  const description = readString(formData, "description");
  const coverImageUrl = readString(formData, "coverImageUrl");
  const imagePosition = readString(formData, "imagePosition") || "center 20%";
  const sortOrder = readInt(formData, "sortOrder", 0);
  const isActive = formData.get("isActive") === "on";

  if (!titleTop || !titleBottom) {
    return { kind: "error", text: "Escribe ambos renglones del título de la categoría." };
  }
  if (!slug) {
    return { kind: "error", text: "El slug no es válido." };
  }
  if (!description) {
    return { kind: "error", text: "Escribe una descripción para la categoría." };
  }
  if (!isValidImageUrl(coverImageUrl)) {
    return {
      kind: "error",
      text: "La portada debe ser una ruta interna (/products/...) o URL HTTPS.",
    };
  }
  if (sortOrder === null) {
    return { kind: "error", text: "El orden debe ser numérico." };
  }

  const data = {
    slug,
    titleTop,
    titleBottom,
    description,
    coverImageUrl,
    imagePosition,
    sortOrder,
    isActive,
  };

  try {
    if (id) {
      await prisma.productCategory.update({ where: { id }, data });
    } else {
      await prisma.productCategory.create({ data });
    }
  } catch (error) {
    if (isPrismaUniqueError(error)) {
      return { kind: "error", text: `Ya existe una categoría con el slug "${slug}".` };
    }
    return { kind: "error", text: "No se pudo guardar la categoría." };
  }

  revalidateCatalogPaths();
  return {
    kind: "message",
    text: id ? "Categoría actualizada." : "Categoría creada.",
  };
}

export async function saveProductAction(
  previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  void previousState;
  const auth = await assertAdminAction();
  if (!auth.ok) {
    return { kind: "error", text: auth.error };
  }

  const id = readOptionalString(formData, "id");
  const categoryId = readString(formData, "categoryId");
  const name = readString(formData, "name");
  const slug = slugify(readString(formData, "slug") || name);
  const tag = readString(formData, "tag");
  const description = readOptionalString(formData, "description");
  const priceCents = readMxnToCents(formData, "priceMxn");
  const imageUrl = readString(formData, "imageUrl");
  const sortOrder = readInt(formData, "sortOrder", 0);
  const isActive = formData.get("isActive") === "on";
  const initialSizes = readString(formData, "initialSizes");

  if (!categoryId) {
    return { kind: "error", text: "Selecciona una categoría KFW." };
  }
  if (name.length < 2) {
    return { kind: "error", text: "Escribe el nombre del producto." };
  }
  if (!slug) {
    return { kind: "error", text: "El slug no es válido." };
  }
  if (!tag) {
    return { kind: "error", text: "Agrega una etiqueta corta (ej. Edición oficial)." };
  }
  if (priceCents === null || Number.isNaN(priceCents) || priceCents <= 0) {
    return { kind: "error", text: "El precio debe ser mayor a 0 MXN." };
  }
  if (!isValidImageUrl(imageUrl)) {
    return {
      kind: "error",
      text: "La imagen debe ser una ruta interna (/products/...) o URL HTTPS.",
    };
  }
  if (sortOrder === null) {
    return { kind: "error", text: "El orden debe ser numérico." };
  }

  const data = {
    categoryId,
    slug,
    name,
    description,
    tag,
    priceCents,
    imageUrl,
    sortOrder,
    isActive,
  };

  try {
    if (id) {
      await prisma.product.update({ where: { id }, data });
    } else {
      const sizes = initialSizes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const uniqueSizes = Array.from(new Set(sizes.length > 0 ? sizes : ["Unitalla"]));

      await prisma.product.create({
        data: {
          ...data,
          variants: {
            create: uniqueSizes.map((size, idx) => ({
              size,
              sku: `${slug}-${size}`.toUpperCase().replace(/[^A-Z0-9]+/g, "-"),
              stock: 20,
              isActive: true,
              sortOrder: idx + 1,
            })),
          },
        },
      });
    }
  } catch (error) {
    if (isPrismaUniqueError(error)) {
      return { kind: "error", text: `Ya existe un producto con el slug "${slug}" o SKU duplicado.` };
    }
    return { kind: "error", text: "No se pudo guardar el producto." };
  }

  revalidateCatalogPaths();
  return {
    kind: "message",
    text: id ? "Producto actualizado." : "Producto creado con sus variantes.",
  };
}

export async function toggleProductActiveAction(formData: FormData): Promise<void> {
  const auth = await assertAdminAction();
  if (!auth.ok) {
    throw new Error(auth.error);
  }

  const id = readString(formData, "id");
  const nextActive = readString(formData, "nextActive") === "true";
  if (!id) return;

  await prisma.product.update({
    where: { id },
    data: { isActive: nextActive },
  });

  revalidateCatalogPaths();
}

export async function saveVariantAction(
  previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  void previousState;
  const auth = await assertAdminAction();
  if (!auth.ok) {
    return { kind: "error", text: auth.error };
  }

  const id = readOptionalString(formData, "id");
  const productId = readString(formData, "productId");
  const size = readString(formData, "size");
  const sku = readOptionalString(formData, "sku");
  const color = readOptionalString(formData, "color");
  const stock = readInt(formData, "stock", 0);
  const priceCentsOverride = readMxnToCents(formData, "priceOverrideMxn", true);
  const sortOrder = readInt(formData, "sortOrder", 0);
  const isActive = formData.get("isActive") === "on";

  if (!productId) {
    return { kind: "error", text: "Falta el producto asociado." };
  }
  if (!size) {
    return { kind: "error", text: "Escribe la talla o presentación (ej. M, 750 ml)." };
  }
  if (stock === null || stock < 0 || sortOrder === null) {
    return { kind: "error", text: "El stock debe ser un número mayor o igual a 0." };
  }
  if (priceCentsOverride !== null && Number.isNaN(priceCentsOverride)) {
    return { kind: "error", text: "El precio personalizado no es válido." };
  }

  const data = {
    size,
    sku: sku ? sku.toUpperCase() : null,
    color,
    stock,
    priceCentsOverride,
    sortOrder,
    isActive,
  };

  try {
    if (id) {
      await prisma.productVariant.update({ where: { id }, data });
    } else {
      await prisma.productVariant.create({
        data: { ...data, productId },
      });
    }
  } catch (error) {
    if (isPrismaUniqueError(error)) {
      return {
        kind: "error",
        text: "Ya existe esa talla en este producto o el SKU ya está en uso.",
      };
    }
    return { kind: "error", text: "No se pudo guardar la variante." };
  }

  revalidateCatalogPaths();
  return {
    kind: "message",
    text: id ? "Variante actualizada." : "Variante agregada.",
  };
}

export async function deleteVariantAction(formData: FormData): Promise<void> {
  const auth = await assertAdminAction();
  if (!auth.ok) {
    throw new Error(auth.error);
  }

  const id = readString(formData, "id");
  if (!id) return;

  await prisma.productVariant.delete({ where: { id } });
  revalidateCatalogPaths();
}

export async function updateUserRoleAction(
  previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  void previousState;
  const auth = await assertSuperAdminAction();
  if (!auth.ok) {
    return { kind: "error", text: auth.error };
  }

  const userId = readString(formData, "userId");
  const role = readString(formData, "role") as UserRoleValue;
  const isActive = formData.get("isActive") === "on";

  if (!userId) {
    return { kind: "error", text: "Usuario inválido." };
  }
  if (!VALID_ROLES.has(role)) {
    return { kind: "error", text: "Rol inválido." };
  }

  if (userId === auth.user.id) {
    if (role !== "SUPER_ADMIN" || !isActive) {
      return {
        kind: "error",
        text: "No puedes quitarte el rol Super Admin ni desactivar tu propia cuenta.",
      };
    }
  }

  await prisma.user.update({
    where: { id: userId },
    data: { role, isActive },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/usuarios");
  return { kind: "message", text: "Permisos de usuario actualizados." };
}
