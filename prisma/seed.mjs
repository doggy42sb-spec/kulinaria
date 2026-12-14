import "dotenv/config";
import pg from "pg";

const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("Set DIRECT_URL or DATABASE_URL in .env before running seed.");
}

const dishes = [
  {
    slug: "pechuga-brasas",
    name: "Pechuga a las Brasas",
    description: "Pechuga de pollo marinada y cocinada al carbón con vegetales rostizados.",
    tier: "SELECTO",
    extraPriceCents: 0,
    diets: ["AL_FUEGO", "GLUTEN_FREE"],
    grams: 350,
    kcal: 420,
    protein: 44,
    carbs: 18,
    fats: 14,
    ingredients: [
      "Pechuga de pollo al carbón",
      "Tomate cherry rostizado",
      "Pimientos asados",
      "Mix de hojas verdes",
    ],
    allergens: [],
    allergenNote: "Sin lácteos ni gluten añadido.",
    imageUrl: "/dishes/pechuga.jpg",
    sortOrder: 1,
  },
  {
    slug: "salmon-limon",
    name: "Salmón al Limón",
    description: "Filete de salmón sellado con glaseado cítrico de limón y espárragos.",
    tier: "SELECTO",
    extraPriceCents: 0,
    diets: ["AL_FUEGO", "GLUTEN_FREE"],
    grams: 340,
    kcal: 490,
    protein: 39,
    carbs: 12,
    fats: 28,
    ingredients: [
      "Filete de salmón sellado",
      "Glaseado cítrico de limón y eneldo",
      "Espárragos a la parrilla",
    ],
    allergens: ["pescado"],
    allergenNote: "Contiene pescado.",
    imageUrl: "/dishes/salmon.jpg",
    sortOrder: 2,
  },
  {
    slug: "filete-carbon",
    name: "Filete al Carbón",
    description: "Corte de res a las brasas con mantequilla de romero y pimienta quebrada.",
    tier: "SELECTO",
    extraPriceCents: 0,
    diets: ["AL_FUEGO", "KETO"],
    grams: 380,
    kcal: 510,
    protein: 46,
    carbs: 10,
    fats: 30,
    ingredients: [
      "Corte de res a las brasas",
      "Mantequilla de romero",
      "Pimienta negra quebrada",
    ],
    allergens: ["lacteos"],
    allergenNote: "Trazas mínimas de lácteos.",
    imageUrl: "/dishes/filete.jpg",
    sortOrder: 3,
  },
  {
    slug: "atun-sellado",
    name: "Atún Sellado",
    description: "Lomo de atún sellado en ajonjolí con brotes frescos y reducción cítrica.",
    tier: "SELECTO",
    extraPriceCents: 0,
    diets: ["AL_FUEGO"],
    grams: 330,
    kcal: 450,
    protein: 42,
    carbs: 14,
    fats: 20,
    ingredients: [
      "Lomo de atún sellado en ajonjolí",
      "Rábano sandía",
      "Brotes frescos y reducción cítrica",
    ],
    allergens: ["pescado", "ajonjoli"],
    allergenNote: "Contiene pescado y ajonjolí.",
    imageUrl: "/dishes/atun.jpg",
    sortOrder: 4,
  },
  {
    slug: "medallones-res",
    name: "Medallones de Res",
    description: "Medallones de filete de res en jus de hierbas con papas cambray rostizadas.",
    tier: "SELECTO",
    extraPriceCents: 0,
    diets: ["AL_FUEGO", "GLUTEN_FREE"],
    grams: 380,
    kcal: 470,
    protein: 43,
    carbs: 22,
    fats: 21,
    ingredients: [
      "Medallones de filete de res",
      "Jus de hierbas",
      "Papas cambray rostizadas",
    ],
    allergens: [],
    allergenNote: "Sin gluten.",
    imageUrl: "/dishes/medallones.jpg",
    sortOrder: 5,
  },
  {
    slug: "pollo-keto",
    name: "Pollo & Pesto Keto",
    description: "Pechuga grill con pesto de albahaca y vegetales bajos en carbohidratos.",
    tier: "SELECTO",
    extraPriceCents: 0,
    diets: ["KETO", "GLUTEN_FREE"],
    grams: 340,
    kcal: 460,
    protein: 41,
    carbs: 7,
    fats: 29,
    ingredients: [
      "Pechuga grill",
      "Aceite de oliva y albahaca",
      "Vegetales bajos en carbohidratos",
    ],
    allergens: ["frutos_secos"],
    allergenNote: "Puede contener frutos secos.",
    imageUrl: "/dishes/pechuga.jpg",
    sortOrder: 6,
  },
  {
    slug: "salmon-keto",
    name: "Salmón Mantequilla Keto",
    description: "Salmón sellado con espárragos al limón y mantequilla clarificada de hierbas.",
    tier: "EXCLUSIVO",
    extraPriceCents: 6000,
    diets: ["KETO", "AL_FUEGO"],
    grams: 350,
    kcal: 530,
    protein: 38,
    carbs: 5,
    fats: 37,
    ingredients: [
      "Salmón sellado",
      "Espárragos al limón",
      "Mantequilla clarificada de hierbas",
    ],
    allergens: ["pescado", "lacteos"],
    allergenNote: "Contiene pescado y lácteos.",
    imageUrl: "/dishes/salmon.jpg",
    sortOrder: 7,
  },
  {
    slug: "ribeye-reserve",
    name: "Ribeye Prime Carbón",
    description: "Ribeye corte prime al carbón con sal de mar, romero y aceite de ajo rostizado.",
    tier: "RESERVE",
    extraPriceCents: 18000,
    diets: ["KETO", "AL_FUEGO", "GLUTEN_FREE"],
    grams: 400,
    kcal: 560,
    protein: 48,
    carbs: 6,
    fats: 36,
    ingredients: [
      "Ribeye corte prime",
      "Sal de mar y romero",
      "Aceite de ajo rostizado",
    ],
    allergens: [],
    allergenNote: "Libre de gluten y soya.",
    imageUrl: "/dishes/filete.jpg",
    sortOrder: 8,
  },
  {
    slug: "atun-gf",
    name: "Atún Cítrico Sin Gluten",
    description: "Atún aleta amarilla con ensalada fresca de rábano y aderezo cítrico.",
    tier: "SIGNATURE",
    extraPriceCents: 12000,
    diets: ["GLUTEN_FREE", "AL_FUEGO"],
    grams: 330,
    kcal: 430,
    protein: 40,
    carbs: 16,
    fats: 18,
    ingredients: [
      "Atún aleta amarilla",
      "Ensalada fresca de rábano",
      "Aderezo cítrico libre de gluten",
    ],
    allergens: ["pescado"],
    allergenNote: "Contiene pescado.",
    imageUrl: "/dishes/atun.jpg",
    sortOrder: 9,
  },
  {
    slug: "bowl-veg",
    name: "Bowl Proteico al Tahini",
    description: "Camote rostizado, portobello al grill y garbanzos especiados con tahini.",
    tier: "SELECTO",
    extraPriceCents: 0,
    diets: ["VEGETARIANO", "GLUTEN_FREE"],
    grams: 370,
    kcal: 440,
    protein: 24,
    carbs: 46,
    fats: 18,
    ingredients: [
      "Camote rostizado",
      "Portobello al grill",
      "Garbanzos especiados",
      "Aguacate y aderezo tahini",
    ],
    allergens: ["ajonjoli"],
    allergenNote: "Contiene ajonjolí (tahini).",
    imageUrl: "/dishes/veggie-bowl.jpg",
    sortOrder: 10,
  },
];

const complements = [
  {
    slug: "ensalada-cesar",
    category: "ENSALADAS",
    name: "Ensalada César",
    grams: 180,
    kcal: 110,
    extraPriceCents: 0,
    description: "Lechuga romana fresca, parmesano en láminas y crutones integrales.",
    allergens: ["lacteos", "gluten"],
    allergenNote: "Contiene lácteos y gluten.",
    imageUrl: "/sides/ensalada-cesar.jpg",
    sortOrder: 1,
  },
  {
    slug: "ensalada-mediterranea",
    category: "ENSALADAS",
    name: "Ensalada Mediterránea",
    grams: 180,
    kcal: 120,
    extraPriceCents: 0,
    description: "Mix de lechugas, tomate cherry, queso feta y aceitunas.",
    allergens: ["lacteos"],
    allergenNote: "Contiene lácteos.",
    imageUrl: "/sides/ensalada-mediterranea.jpg",
    sortOrder: 2,
  },
  {
    slug: "ensalada-frutas-yogur",
    category: "ENSALADAS",
    name: "Ensalada de Frutas y Yogur",
    grams: 180,
    kcal: 130,
    extraPriceCents: 0,
    description: "Yogur griego cremoso, frutos rojos frescos, coco tostado y menta.",
    allergens: ["lacteos"],
    allergenNote: "Contiene lácteos.",
    imageUrl: "/sides/frutas-yogur.jpg",
    sortOrder: 3,
  },
  {
    slug: "bowl-quinoa-aguacate",
    category: "SNACKS_FIT",
    name: "Bowl Quinoa & Aguacate",
    grams: 160,
    kcal: 190,
    extraPriceCents: 0,
    description: "Quinoa orgánica, camote rostizado, garbanzo crujiente y aguacate.",
    allergens: [],
    allergenNote: "Libre de gluten y lácteos.",
    imageUrl: "/dishes/veggie-bowl.jpg",
    sortOrder: 4,
  },
  {
    slug: "verde-proteica",
    category: "SNACKS_FIT",
    name: "Ensalada Verde Proteica",
    grams: 170,
    kcal: 140,
    extraPriceCents: 0,
    description: "Hojas verdes tiernas, tomate cherry rostizado y aderezo cítrico.",
    allergens: [],
    allergenNote: "Sin alérgenos principales.",
    imageUrl: "/sides/ensalada-mediterranea.jpg",
    sortOrder: 5,
  },
  {
    slug: "cesar-crunch-fit",
    category: "SNACKS_FIT",
    name: "César Crunch Fit",
    grams: 150,
    kcal: 135,
    extraPriceCents: 2500,
    description: "Corazones de lechuga crujiente con lascas de parmesano curado.",
    allergens: ["lacteos"],
    allergenNote: "Contiene lácteos.",
    imageUrl: "/sides/ensalada-cesar.jpg",
    sortOrder: 6,
  },
  {
    slug: "chia-frutos-rojos",
    category: "POSTRES_FIT",
    name: "Pudding de Chía & Berries",
    grams: 150,
    kcal: 160,
    extraPriceCents: 0,
    description: "Chía en bebida de almendra con frambuesas, moras azules y coco.",
    allergens: ["frutos_secos"],
    allergenNote: "Contiene almendra.",
    imageUrl: "/sides/frutas-yogur.jpg",
    sortOrder: 7,
  },
  {
    slug: "parfait-griego",
    category: "POSTRES_FIT",
    name: "Parfait Griego Fit",
    grams: 165,
    kcal: 175,
    extraPriceCents: 3500,
    description: "Yogur griego alto en proteína con frutos rojos de temporada.",
    allergens: ["lacteos"],
    allergenNote: "Contiene lácteos.",
    imageUrl: "/sides/frutas-yogur.jpg",
    sortOrder: 8,
  },
  {
    slug: "bowl-camote-canela",
    category: "POSTRES_FIT",
    name: "Bowl Dulce de Camote",
    grams: 160,
    kcal: 195,
    extraPriceCents: 3500,
    description: "Camote horneado con toque de canela, semillas y frutos secos.",
    allergens: ["frutos_secos"],
    allergenNote: "Contiene frutos secos.",
    imageUrl: "/dishes/veggie-bowl.jpg",
    sortOrder: 9,
  },
];

const productCategories = [
  {
    slug: "enterizos-tops",
    titleTop: "ENTERIZOS",
    titleBottom: "& TOPS",
    description: "Prendas integrales y de soporte para mujer.",
    coverImageUrl: "/products/70bf950b-d7a3-4e16-8b06-5f726451ad72.jpg",
    imagePosition: "center 20%",
    sortOrder: 1,
    products: [
      {
        slug: "kfw-enterizo",
        name: "Enterizo KFW Performance",
        priceCents: 94900,
        imageUrl: "/products/70bf950b-d7a3-4e16-8b06-5f726451ad72.jpg",
        sizes: ["XS", "S", "M", "L"],
        tag: "Soporte alto",
        sortOrder: 1,
      },
      {
        slug: "kfw-top-deportivo",
        name: "Top Deportivo KFW",
        priceCents: 49900,
        imageUrl: "/products/e88dc1e7-d409-4e72-9d2a-67922473c4c4.jpg",
        sizes: ["XS", "S", "M", "L"],
        tag: "Arte en movimiento",
        sortOrder: 2,
      },
      {
        slug: "kfw-set-mujer",
        name: "Set Top + Short KFW",
        priceCents: 89900,
        imageUrl: "/products/405b0c5b-3344-4e1c-9ad0-89f144625109.jpg",
        sizes: ["XS", "S", "M", "L"],
        tag: "Edición oficial",
        sortOrder: 3,
      },
    ],
  },
  {
    slug: "compresion-joggers",
    titleTop: "COMPRESIÓN",
    titleBottom: "& JOGGERS",
    description: "Ajuste inteligente para máximo rendimiento.",
    coverImageUrl: "/products/a7125c0f-3a97-4122-8497-2af8b6c70357.jpg",
    imagePosition: "center 18%",
    sortOrder: 2,
    products: [
      {
        slug: "kfw-joggers",
        name: "Joggers KFW Oficial",
        priceCents: 74900,
        imageUrl: "/products/a7125c0f-3a97-4122-8497-2af8b6c70357.jpg",
        sizes: ["S", "M", "L", "XL"],
        tag: "Corte atlético",
        sortOrder: 1,
      },
      {
        slug: "kfw-compresion-larga",
        name: "Compresión Manga Larga KFW",
        priceCents: 59900,
        imageUrl: "/products/a7125c0f-3a97-4122-8497-2af8b6c70357.jpg",
        sizes: ["S", "M", "L", "XL"],
        tag: "Secado rápido",
        sortOrder: 2,
      },
    ],
  },
  {
    slug: "hoodies-shorts",
    titleTop: "HOODIES &",
    titleBottom: "SHORTS",
    description: "Versatilidad y confort antes y después.",
    coverImageUrl: "/products/30b4555e-c006-4574-887c-fb9a32518468.jpg",
    imagePosition: "center 24%",
    sortOrder: 3,
    products: [
      {
        slug: "kfw-short-pro",
        name: "Short Entrenamiento KFW",
        priceCents: 54900,
        imageUrl: "/products/30b4555e-c006-4574-887c-fb9a32518468.jpg",
        sizes: ["S", "M", "L", "XL"],
        tag: "Tejido técnico",
        sortOrder: 1,
      },
      {
        slug: "kfw-playera-oficial",
        name: "Playera Oficial KFW",
        priceCents: 39900,
        imageUrl: "/products/30b4555e-c006-4574-887c-fb9a32518468.jpg",
        sizes: ["S", "M", "L", "XL"],
        tag: "Ajuste pro",
        sortOrder: 2,
      },
      {
        slug: "kfw-hoodie-oficial",
        name: "Hoodie Oficial KFW",
        priceCents: 89900,
        imageUrl: "/products/a7125c0f-3a97-4122-8497-2af8b6c70357.jpg",
        sizes: ["S", "M", "L", "XL"],
        tag: "Pre & Post",
        sortOrder: 3,
      },
    ],
  },
  {
    slug: "gorras-botellas",
    titleTop: "GORRAS &",
    titleBottom: "BOTELLAS",
    description: "Accesorios técnicos e hidratación premium.",
    coverImageUrl: "/products/5dd59c0c-eeb6-4887-8781-e187d5b152a3.jpg",
    imagePosition: "center 22%",
    sortOrder: 4,
    products: [
      {
        slug: "kfw-gorra",
        name: "Gorra Oficial KFW",
        priceCents: 34900,
        imageUrl: "/products/5dd59c0c-eeb6-4887-8781-e187d5b152a3.jpg",
        sizes: ["Unitalla"],
        tag: "Logo K bordado",
        sortOrder: 1,
      },
      {
        slug: "kfw-botella",
        name: "Botella Térmica KFW",
        priceCents: 39900,
        imageUrl: "/products/5dd59c0c-eeb6-4887-8781-e187d5b152a3.jpg",
        sizes: ["750 ml"],
        tag: "Acero térmico",
        sortOrder: 2,
      },
      {
        slug: "kfw-shaker",
        name: "Vaso Mezclador Premium",
        priceCents: 29900,
        imageUrl: "/products/5dd59c0c-eeb6-4887-8781-e187d5b152a3.jpg",
        sizes: ["600 ml"],
        tag: "Libre de BPA",
        sortOrder: 3,
      },
    ],
  },
];

async function main() {
  const client = new pg.Client({ connectionString });
  await client.connect();

  try {
    await client.query("BEGIN");

    for (const dish of dishes) {
      await client.query(
        `
        INSERT INTO "public"."dishes" (
          "slug", "name", "description", "tier", "extra_price_cents",
          "diets", "grams", "kcal", "protein", "carbs", "fats",
          "ingredients", "allergens", "allergen_note", "image_url",
          "is_active", "sort_order"
        )
        VALUES (
          $1, $2, $3, $4::"dish_tier", $5,
          $6::"diet_type"[], $7, $8, $9, $10, $11,
          $12::TEXT[], $13::TEXT[], $14, $15,
          true, $16
        )
        ON CONFLICT ("slug") DO UPDATE SET
          "name" = EXCLUDED."name",
          "description" = EXCLUDED."description",
          "tier" = EXCLUDED."tier",
          "extra_price_cents" = EXCLUDED."extra_price_cents",
          "diets" = EXCLUDED."diets",
          "grams" = EXCLUDED."grams",
          "kcal" = EXCLUDED."kcal",
          "protein" = EXCLUDED."protein",
          "carbs" = EXCLUDED."carbs",
          "fats" = EXCLUDED."fats",
          "ingredients" = EXCLUDED."ingredients",
          "allergens" = EXCLUDED."allergens",
          "allergen_note" = EXCLUDED."allergen_note",
          "image_url" = EXCLUDED."image_url",
          "sort_order" = EXCLUDED."sort_order",
          "updated_at" = CURRENT_TIMESTAMP
        `,
        [
          dish.slug,
          dish.name,
          dish.description,
          dish.tier,
          dish.extraPriceCents,
          dish.diets,
          dish.grams,
          dish.kcal,
          dish.protein,
          dish.carbs,
          dish.fats,
          dish.ingredients,
          dish.allergens,
          dish.allergenNote,
          dish.imageUrl,
          dish.sortOrder,
        ],
      );
    }

    for (const comp of complements) {
      await client.query(
        `
        INSERT INTO "public"."complements" (
          "slug", "category", "name", "description", "grams", "kcal",
          "extra_price_cents", "allergens", "allergen_note", "image_url",
          "is_active", "sort_order"
        )
        VALUES (
          $1, $2::"complement_category", $3, $4, $5, $6,
          $7, $8::TEXT[], $9, $10,
          true, $11
        )
        ON CONFLICT ("slug") DO UPDATE SET
          "category" = EXCLUDED."category",
          "name" = EXCLUDED."name",
          "description" = EXCLUDED."description",
          "grams" = EXCLUDED."grams",
          "kcal" = EXCLUDED."kcal",
          "extra_price_cents" = EXCLUDED."extra_price_cents",
          "allergens" = EXCLUDED."allergens",
          "allergen_note" = EXCLUDED."allergen_note",
          "image_url" = EXCLUDED."image_url",
          "sort_order" = EXCLUDED."sort_order",
          "updated_at" = CURRENT_TIMESTAMP
        `,
        [
          comp.slug,
          comp.category,
          comp.name,
          comp.description,
          comp.grams,
          comp.kcal,
          comp.extraPriceCents,
          comp.allergens,
          comp.allergenNote,
          comp.imageUrl,
          comp.sortOrder,
        ],
      );
    }

    let productCount = 0;
    let variantCount = 0;

    for (const cat of productCategories) {
      const catResult = await client.query(
        `
        INSERT INTO "public"."product_categories" (
          "slug", "title_top", "title_bottom", "description",
          "cover_image_url", "image_position", "sort_order", "is_active"
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, true)
        ON CONFLICT ("slug") DO UPDATE SET
          "title_top" = EXCLUDED."title_top",
          "title_bottom" = EXCLUDED."title_bottom",
          "description" = EXCLUDED."description",
          "cover_image_url" = EXCLUDED."cover_image_url",
          "image_position" = EXCLUDED."image_position",
          "sort_order" = EXCLUDED."sort_order",
          "updated_at" = CURRENT_TIMESTAMP
        RETURNING "id"
        `,
        [
          cat.slug,
          cat.titleTop,
          cat.titleBottom,
          cat.description,
          cat.coverImageUrl,
          cat.imagePosition,
          cat.sortOrder,
        ],
      );

      const categoryId = catResult.rows[0].id;

      for (const product of cat.products) {
        const prodResult = await client.query(
          `
          INSERT INTO "public"."products" (
            "category_id", "slug", "name", "tag", "price_cents",
            "image_url", "is_active", "sort_order"
          )
          VALUES ($1, $2, $3, $4, $5, $6, true, $7)
          ON CONFLICT ("slug") DO UPDATE SET
            "category_id" = EXCLUDED."category_id",
            "name" = EXCLUDED."name",
            "tag" = EXCLUDED."tag",
            "price_cents" = EXCLUDED."price_cents",
            "image_url" = EXCLUDED."image_url",
            "sort_order" = EXCLUDED."sort_order",
            "updated_at" = CURRENT_TIMESTAMP
          RETURNING "id"
          `,
          [
            categoryId,
            product.slug,
            product.name,
            product.tag,
            product.priceCents,
            product.imageUrl,
            product.sortOrder,
          ],
        );

        const productId = prodResult.rows[0].id;
        productCount += 1;

        for (let idx = 0; idx < product.sizes.length; idx += 1) {
          const size = product.sizes[idx];
          const sku = `${product.slug}-${size}`
            .toUpperCase()
            .replace(/[^A-Z0-9]+/g, "-");

          await client.query(
            `
            INSERT INTO "public"."product_variants" (
              "product_id", "sku", "size", "stock", "is_active", "sort_order"
            )
            VALUES ($1, $2, $3, 20, true, $4)
            ON CONFLICT ("product_id", "size") DO UPDATE SET
              "sku" = COALESCE("public"."product_variants"."sku", EXCLUDED."sku"),
              "sort_order" = EXCLUDED."sort_order",
              "updated_at" = CURRENT_TIMESTAMP
            `,
            [productId, sku, size, idx + 1],
          );
          variantCount += 1;
        }
      }
    }

    await client.query("COMMIT");
    console.log(
      `Seed completed: ${dishes.length} dishes, ${complements.length} complements, ${productCategories.length} KFW categories, ${productCount} products, ${variantCount} variants.`,
    );
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
