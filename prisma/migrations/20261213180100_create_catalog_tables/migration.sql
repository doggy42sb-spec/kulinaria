-- CreateEnum
CREATE TYPE "dish_tier" AS ENUM ('SELECTO', 'EXCLUSIVO', 'SIGNATURE', 'RESERVE');

-- CreateEnum
CREATE TYPE "diet_type" AS ENUM ('AL_FUEGO', 'KETO', 'GLUTEN_FREE', 'VEGETARIANO');

-- CreateEnum
CREATE TYPE "complement_category" AS ENUM ('ENSALADAS', 'SNACKS_FIT', 'POSTRES_FIT');

-- CreateTable: dishes
CREATE TABLE "public"."dishes" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "tier" "dish_tier" NOT NULL DEFAULT 'SELECTO',
    "extra_price_cents" INTEGER NOT NULL DEFAULT 0,
    "diets" "diet_type"[] NOT NULL DEFAULT ARRAY[]::"diet_type"[],
    "grams" INTEGER NOT NULL,
    "kcal" INTEGER NOT NULL,
    "protein" INTEGER NOT NULL,
    "carbs" INTEGER NOT NULL,
    "fats" INTEGER NOT NULL,
    "ingredients" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "allergens" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "allergen_note" TEXT,
    "image_url" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "dishes_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "dishes_slug_key" ON "public"."dishes"("slug");
CREATE INDEX "dishes_is_active_sort_order_idx" ON "public"."dishes"("is_active", "sort_order");

-- CreateTable: complements
CREATE TABLE "public"."complements" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" TEXT NOT NULL,
    "category" "complement_category" NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "grams" INTEGER NOT NULL,
    "kcal" INTEGER NOT NULL,
    "extra_price_cents" INTEGER NOT NULL DEFAULT 0,
    "allergens" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "allergen_note" TEXT,
    "image_url" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "complements_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "complements_slug_key" ON "public"."complements"("slug");
CREATE INDEX "complements_category_is_active_sort_order_idx" ON "public"."complements"("category", "is_active", "sort_order");

-- CreateTable: product_categories
CREATE TABLE "public"."product_categories" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" TEXT NOT NULL,
    "title_top" TEXT NOT NULL,
    "title_bottom" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "cover_image_url" TEXT NOT NULL,
    "image_position" TEXT NOT NULL DEFAULT 'center 20%',
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "product_categories_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "product_categories_slug_key" ON "public"."product_categories"("slug");
CREATE INDEX "product_categories_is_active_sort_order_idx" ON "public"."product_categories"("is_active", "sort_order");

-- CreateTable: products
CREATE TABLE "public"."products" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "category_id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "tag" TEXT NOT NULL,
    "price_cents" INTEGER NOT NULL,
    "image_url" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "products_slug_key" ON "public"."products"("slug");
CREATE INDEX "products_category_id_is_active_sort_order_idx" ON "public"."products"("category_id", "is_active", "sort_order");

ALTER TABLE "public"."products"
  ADD CONSTRAINT "products_category_id_fkey"
  FOREIGN KEY ("category_id") REFERENCES "public"."product_categories"("id")
  ON DELETE RESTRICT ON UPDATE CASCADE;

-- CreateTable: product_variants
CREATE TABLE "public"."product_variants" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "product_id" UUID NOT NULL,
    "sku" TEXT,
    "size" TEXT NOT NULL,
    "color" TEXT,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "price_cents_override" INTEGER,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "product_variants_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "product_variants_sku_key" ON "public"."product_variants"("sku");
CREATE UNIQUE INDEX "product_variants_product_id_size_key" ON "public"."product_variants"("product_id", "size");
CREATE INDEX "product_variants_product_id_is_active_sort_order_idx" ON "public"."product_variants"("product_id", "is_active", "sort_order");

ALTER TABLE "public"."product_variants"
  ADD CONSTRAINT "product_variants_product_id_fkey"
  FOREIGN KEY ("product_id") REFERENCES "public"."products"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

-- Row Level Security: public read of active catalog only; writes via server/service_role
ALTER TABLE "public"."dishes" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."complements" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."product_categories" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."products" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."product_variants" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."dishes" FROM anon, authenticated;
REVOKE ALL ON TABLE "public"."complements" FROM anon, authenticated;
REVOKE ALL ON TABLE "public"."product_categories" FROM anon, authenticated;
REVOKE ALL ON TABLE "public"."products" FROM anon, authenticated;
REVOKE ALL ON TABLE "public"."product_variants" FROM anon, authenticated;

GRANT SELECT ON TABLE "public"."dishes" TO anon, authenticated;
GRANT SELECT ON TABLE "public"."complements" TO anon, authenticated;
GRANT SELECT ON TABLE "public"."product_categories" TO anon, authenticated;
GRANT SELECT ON TABLE "public"."products" TO anon, authenticated;
GRANT SELECT ON TABLE "public"."product_variants" TO anon, authenticated;

GRANT ALL ON TABLE "public"."dishes" TO service_role;
GRANT ALL ON TABLE "public"."complements" TO service_role;
GRANT ALL ON TABLE "public"."product_categories" TO service_role;
GRANT ALL ON TABLE "public"."products" TO service_role;
GRANT ALL ON TABLE "public"."product_variants" TO service_role;

CREATE POLICY "dishes_select_active"
  ON "public"."dishes" FOR SELECT TO anon, authenticated
  USING ("is_active" = true);

CREATE POLICY "complements_select_active"
  ON "public"."complements" FOR SELECT TO anon, authenticated
  USING ("is_active" = true);

CREATE POLICY "product_categories_select_active"
  ON "public"."product_categories" FOR SELECT TO anon, authenticated
  USING ("is_active" = true);

CREATE POLICY "products_select_active"
  ON "public"."products" FOR SELECT TO anon, authenticated
  USING ("is_active" = true);

CREATE POLICY "product_variants_select_active"
  ON "public"."product_variants" FOR SELECT TO anon, authenticated
  USING ("is_active" = true);
