-- CreateEnum
CREATE TYPE "user_role" AS ENUM ('CUSTOMER', 'ADMIN', 'SUPER_ADMIN');

-- AlterTable: add email, role, is_active safely for existing rows
ALTER TABLE "public"."users"
  ADD COLUMN "email" TEXT,
  ADD COLUMN "role" "user_role" NOT NULL DEFAULT 'CUSTOMER',
  ADD COLUMN "is_active" BOOLEAN NOT NULL DEFAULT true;

-- Backfill email for existing public.users rows from auth.users
UPDATE "public"."users" AS u
SET "email" = LOWER(COALESCE(au.email, u.id::text || '@unknown.local'))
FROM "auth"."users" AS au
WHERE au.id = u.id
  AND u."email" IS NULL;

-- Backfill any auth.users that did not yet have a public.users profile
INSERT INTO "public"."users" ("id", "email", "full_name", "role", "is_active")
SELECT
  au.id,
  LOWER(COALESCE(au.email, au.id::text || '@unknown.local')),
  COALESCE(
    NULLIF(au.raw_user_meta_data ->> 'full_name', ''),
    NULLIF(au.raw_user_meta_data ->> 'name', '')
  ),
  'CUSTOMER'::"user_role",
  true
FROM "auth"."users" AS au
LEFT JOIN "public"."users" AS u ON u.id = au.id
WHERE u.id IS NULL;

-- Enforce NOT NULL and UNIQUE on email
ALTER TABLE "public"."users"
  ALTER COLUMN "email" SET NOT NULL;

CREATE UNIQUE INDEX "users_email_key" ON "public"."users"("email");

-- Update trigger function for new auth.users (always forces CUSTOMER role)
CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, role, is_active)
  VALUES (
    NEW.id,
    LOWER(COALESCE(NEW.email, NEW.id::text || '@unknown.local')),
    COALESCE(
      NULLIF(NEW.raw_user_meta_data ->> 'full_name', ''),
      NULLIF(NEW.raw_user_meta_data ->> 'name', '')
    ),
    'CUSTOMER'::public.user_role,
    true
  )
  ON CONFLICT (id) DO UPDATE
  SET
    email = EXCLUDED.email,
    full_name = COALESCE(public.users.full_name, EXCLUDED.full_name),
    updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

-- Keep public.users.email synced if auth.users.email changes
CREATE OR REPLACE FUNCTION public.handle_auth_user_email_updated()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NEW.email IS DISTINCT FROM OLD.email THEN
    UPDATE public.users
    SET
      email = LOWER(COALESCE(NEW.email, NEW.id::text || '@unknown.local')),
      updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.id;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_email_updated ON auth.users;

CREATE TRIGGER on_auth_user_email_updated
AFTER UPDATE OF email ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_auth_user_email_updated();
