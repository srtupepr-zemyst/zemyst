# Zemyst — Project Status

> Single source of truth for stage progress, deferred decisions and next-step prerequisites.
> Update this file at the end of every stage. Do not delete historical entries.

---

## Current Stage

**Stage 0 — Manual Setup: COMPLETE**
**Stage 1 — Frontend Foundation: COMPLETE**
**Stage 2 — Neon + Drizzle + Products: COMPLETE**
**Stage 3 — Cart + Checkout + B2B: COMPLETE**
**Stage 4 — Auth + Admin: COMPLETE**
**Stage 4.5 — Consumer Auth and Navbar Integration: COMPLETE**
**Stage 5 — Blog CMS + Contact + Newsletter: READY TO START**

---

## Completed — Stage 0 (Manual Setup)

### Project initialization
- [x] Next.js App Router + TypeScript + Tailwind CSS v4 initialized
- [x] `src/` directory with `@/*` import alias
- [x] npm used as package manager

### Dependencies installed
- [x] UI: `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`, `sonner`
- [x] Database: `drizzle-orm`, `@neondatabase/serverless`, `zod`
- [x] Dev: `drizzle-kit`
- [x] Cart: `zustand`
- [x] Auth: `better-auth`
- [x] Forms/blog/email: `react-hook-form`, `@hookform/resolvers`, `react-markdown`, `remark-gfm`, `rehype-sanitize`, `resend`

### shadcn/ui
- [x] Initialized with **Base UI** component library
- [x] Preset: **maia** (soft, rounded, generous spacing)
- [x] Components added: `button`, `dialog`, `sheet`, `input`, `textarea`, `select`, `checkbox`, `card`, `badge`, `sonner`, `skeleton`, `tabs`
- [x] `tooltip` intentionally NOT installed (see Deferred Decisions)

### Styling
- [x] Poppins configured via `next/font/google` with `variable: "--font-poppins"` in `src/app/layout.tsx`
- [x] `globals.css` rewritten for Tailwind v4 `@theme` pattern
- [x] Brand palette in `@theme`: forest `#214E34`, sage `#8FAF8A`, ivory `#F7F7EF`, charcoal `#202820`, leaf `#C5D6B5`
- [x] Semantic color tokens in `@theme` with `--color-*` prefix so `@apply border-border`, `bg-background`, `text-foreground` resolve
- [x] `--radius: 0.625rem`
- [x] No dark mode block, no chart tokens, no sidebar tokens (see Deferred Decisions)

### Environment
- [x] `.env.example` created with: `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`
- [x] `.env.local` created with `NEXT_PUBLIC_SITE_URL=http://localhost:3000` (DATABASE_URL left empty — to be set before Stage 2)
- [x] `.env.local` is in `.gitignore`

### Directory skeleton (all files created as `return null` placeholders)
- [x] `src/app/about/page.tsx`
- [x] `src/app/products/page.tsx`
- [x] `src/app/products/[slug]/page.tsx`
- [x] `src/app/cart/page.tsx`
- [x] `src/app/checkout/page.tsx`
- [x] `src/app/blog/page.tsx`
- [x] `src/app/blog/[slug]/page.tsx`
- [x] `src/app/contact/page.tsx`
- [x] `src/app/admin/page.tsx`
- [x] `src/app/not-found.tsx`
- [x] `src/components/trust/` created
- [x] `src/components/layout/` created
- [x] `src/lib/` created

### Assets
- [x] Placeholder images in `public/images/`: `product-1.jpg`, `product-2.jpg`, `product-3.jpg`, `blog-1.jpg`, `blog-2.jpg`

### Data
- [x] `src/lib/sample-data.ts` written manually with `Product` and `BlogPost` types, `sampleProducts` (3–4 items), `sampleBlogPosts` (2 items), all marked `isSample: true`, `certificationStatus: "pending"`

### Build verification
- [x] `npm run build` passes (Turbopack, Tailwind v4)
- [x] No tooltip imports, no `TooltipProvider` in `layout.tsx`

### Database
- [ ] Neon project created — **NOT YET DONE**
- [ ] `DATABASE_URL` set in `.env.local` — **NOT YET DONE**
- [ ] Database schema created — **NOT YET DONE** (SQL queries required before Stage 2)
- [ ] Drizzle migrations generated — **NOT YET DONE** (Stage 2)

---

## Deferred Decisions

### Tooltip — deferred (do NOT use)
- `Tooltip` component removed from `src/components/ui/`.
- Disabled placeholder CTAs must use `aria-label="Available in Stage X"` plus a visible small text label underneath (e.g., "Coming in Stage 3").
- **Do NOT** add `<TooltipProvider>` to `src/app/layout.tsx`.
- **Do NOT** import `@/components/ui/tooltip` anywhere.
- Future re-enable, if a later stage explicitly needs it:
  1. `npx shadcn@latest add tooltip`
  2. Wrap `{children}` in `src/app/layout.tsx` with `<TooltipProvider>` from `@/components/ui/tooltip`
  3. Use `<Tooltip><TooltipTrigger/><TooltipContent/></Tooltip>`

### Dark mode — not planned
- `.dark` block and `@custom-variant dark` removed from `globals.css`.
- Zemyst is light-mode only.

### Charts — not planned
- `--chart-1` through `--chart-5` removed from `@theme`.
- No analytics or dashboard charts in any stage.

### Sidebar — not planned
- `--sidebar-*` tokens removed from `@theme`.
- Admin dashboard (Stage 4) uses top nav / simple layout, not shadcn `Sidebar`.
- Re-add only if Stage 4 explicitly requires a sidebar.

### Social login — deferred to post-Stage 6
- Consumer social login (Google/Apple) is NOT in Stage 4.
- Stage 4 admin auth = email + password via better-auth `emailAndPassword`.
- better-auth natively supports 35+ social providers; adding later requires only `socialProviders` config + OAuth app credentials.

### Clerk — rejected
- Production review concluded better-auth is the better fit (local session validation, no external auth dependency, zero cost, data ownership in Neon).
- Do NOT install or reference Clerk.

---

## Database Schema — To Be Created (SQL)

The following tables must be created in Neon before Stage 2 begins:

| Table | Purpose | Key fields |
|-------|---------|------------|
| `products` | Product catalogue | id, name, slug (unique), description, price, category, material_source, specifications (jsonb), applications (jsonb), certification_status, certification_number, availability, is_sample, created_at, updated_at |
| `product_images` | Product image gallery | id, product_id (FK), src, alt, sort_order |
| `product_materials` | Raw materials per product | id, product_id (FK), material_name, source_note |
| `product_variants` | Variants per product | id, product_id (FK), name, price |
| `reviews` | Customer reviews | id, product_id (FK), author_name, rating, comment, status (pending/approved/rejected), created_at |
| `blog_posts` | Blog articles | id, title, slug (unique), excerpt, content, featured_image, featured_image_alt, author, category, tags (jsonb), seo_title, seo_description, status (draft/published), published_at, reading_time, created_at, updated_at |
| `blog_categories` | Blog categories | id, name, slug (unique) |
| `newsletter_subscribers` | Newsletter list | id, email (unique), consent, status (subscribed/unsubscribed), created_at, unsubscribed_at |
| `contact_messages` | Contact form enquiries | id, name, email, company, subject, enquiry_type, message, status, created_at |
| `orders` | Customer orders | id, customer_name, customer_email, customer_phone, shipping_address, subtotal, total, status, payment_status, created_at, updated_at |
| `order_items` | Order line items | id, order_id (FK), product_id (FK), product_name, variant_name, quantity, unit_price, line_total |
| `quotations` | B2B quote requests | id, company_name, contact_name, email, phone, product_id (FK nullable), application_scenario, annual_usage, sample_requested, message, status, created_at |
| `users` | Admin users (better-auth) | id, email (unique), name, role, created_at, updated_at |
| `sessions` | better-auth sessions | id, user_id (FK), expires_at, created_at |
| `accounts` | better-auth accounts | id, user_id (FK), provider, provider_account_id, created_at |
| `verifications` | better-auth verifications | id, identifier, value, expires_at, created_at |

**SQL must be run manually in Neon SQL editor or via `psql` before Stage 2 prompt.** Drizzle schema in `src/lib/db/schema.ts` will be created in Stage 2 to match these tables.

---

## Stage 1 — Frontend Foundation (COMPLETE)

- [x] Design system tokens updated in `src/app/globals.css` (`--color-popover`, `--color-popover-foreground`, `--font-heading` added for Base UI dialogs/sheets/selects)
- [x] Trust Layer in `src/components/trust/`: `MaterialSourceTag`, `CertificationStatus`, `DisposalGuidance`, `ClaimsBoundary`
- [x] Layout in `src/components/layout/`: `Navbar`, `Footer`, `Container`, `SectionHeading`
- [x] Products in `src/components/products/`: `ProductCard`, `ProductDetailModal` (desktop Dialog, mobile bottom Sheet), `ProductGrid` (search, category filter, price sort, loading/empty/error states)
- [x] Sample data populated in `src/lib/sample-data.ts` (4 sample products, 2 sample blog posts, all `isSample: true`, `certificationStatus: "pending"`)
- [x] Original placeholder imagery added to `public/images/` (`product-1.jpg`, `product-2.jpg`, `product-3.jpg`, `blog-1.jpg`, `blog-2.jpg`)
- [x] Home page sections (Hero, What is Zemyst?, Mission & Vision, 3-Step Approach, Featured Products Preview, Sustainability Philosophy, Newsletter UI)
- [x] About page with `SAMPLE CONTENT` labels and `[Year] — [Milestone to be added]` placeholders
- [x] Products page + dynamic `/products/[slug]` detail page + accessible modal
- [x] Blog listing + dynamic `/blog/[slug]` article pages rendered with `react-markdown` + `remark-gfm` + `rehype-sanitize`
- [x] Contact form UI (submit disabled with `aria-label="Available in Stage 5"` + `"Coming in Stage 5"`)
- [x] Cart / Checkout / Admin placeholder shells
- [x] Custom 404 (`src/app/not-found.tsx`)
- [x] SEO: root metadata, per-page metadata, dynamic `generateMetadata`, Organization JSON-LD, Breadcrumb JSON-LD, `robots.ts`, `sitemap.ts` stubs
- [x] Disabled CTAs use `aria-label="Available in Stage X"` + visible `"Coming in Stage X"` text (no tooltip imports)
- [x] No fabricated reviews (empty state `"No reviews yet"`), certifications, statistics, or company history

---

## Stage 2 — Neon + Drizzle + Products (COMPLETE)

- [x] `drizzle.config.ts` created at project root (`schema: "./src/lib/db/schema.ts"`, `out: "./drizzle"`, `dialect: "postgresql"`)
- [x] `src/lib/db/schema.ts` mapping all 16 Neon tables + exported `InferSelectModel` / `InferInsertModel` types
- [x] `src/lib/db/index.ts` server-only Drizzle client using `@neondatabase/serverless` (`neon-http`)
- [x] `src/lib/types.ts` client-safe view types (`ProductView`, `BlogPostView`, `ApprovedReviewView`, `PaginatedBlogPosts`)
- [x] `src/lib/validations.ts` Zod schemas for product, review, blog post, contact message, newsletter subscribe, and quotation
- [x] `src/lib/db/seed.ts` idempotent seed script run via `npx tsx src/lib/db/seed.ts` (`tsx` was already installed locally in `node_modules/.bin/tsx`): seeded 4 products, 8 images, 4 materials, 8 variants, 2 blog posts (`is_sample = true`, `certification_status = "pending"`, 0 reviews)
- [x] `src/lib/db/queries/` server-only query layer: `getProducts`, `getProductBySlug`, `getCategories`, `getPublishedBlogPosts`, `getBlogPostBySlug`, `getRelatedBlogPosts`, `getBlogCategories`
- [x] Updated `/`, `/products`, `/products/[slug]`, `/blog`, and `/blog/[slug]` to query Neon via Drizzle instead of `src/lib/sample-data.ts` (wrapped in `<Suspense>` for Next.js 16 `cacheComponents` compatibility)
- [x] Dynamic `generateMetadata` on `/products/[slug]` and `/blog/[slug]` now uses DB queries; unknown slugs and draft blog posts return 404 via `notFound()`
- [x] Reviews section shows approved reviews only, or `"No reviews yet"` when empty
- [x] Base UI `Button` + `Link` fix (`buttonVariants`) preserved across all pages

---

## Stage 3 — Cart + Checkout + B2B (COMPLETE)

- [x] Zustand cart store with `localStorage` persistence (`"zemyst-cart"`) in `src/lib/store/cart.ts` (hydration-safe)
- [x] `Navbar` cart icon badge wired to `useCartStore` (hidden when 0, renders after mount)
- [x] `Toaster` (`sonner`, `theme="light"`) added to `src/app/layout.tsx`
- [x] `ProductCard`, `ProductDetailModal`, and dedicated `/products/[slug]` (`ProductPageActions`) commerce CTAs enabled (`Add to Cart`, `Buy Now`, `Request a Quote`)
- [x] `RequestQuoteModal` (desktop `Dialog`, mobile bottom `Sheet`) with React Hook Form + Zod and B2B fields (`companyName`, `contactName`, `email`, `phone`, `applicationScenario`, `annualUsage`, `sampleRequested`, `message`, optional `productId`)
- [x] `/cart` page (`CartView`) with hydration skeleton, empty state, quantity `+/-`, remove item, inline clear-cart confirmation, summary card, and checkout link
- [x] `/checkout` page (`CheckoutForm`) with RHF + Zod validation, order summary, payment-pending notice, server action redirect
- [x] `/checkout/success` page querying `getOrderById(orderId)` from Neon DB and displaying order items, subtotal/total, status `Pending`, and payment status `Pending` (no fake payment success)
- [x] Server actions: `src/lib/actions/orders.ts` (`createOrder` — re-fetches authoritative product/variant prices from DB and inserts `orders` + `order_items` atomically via `db.batch`) and `src/lib/actions/quotations.ts` (`createQuotation` — inserts `status: "new"`)
- [x] Server-only order query: `src/lib/db/queries/orders.ts` (`getOrderById`)
- [x] Zod schemas added in `src/lib/validations.ts`: `checkoutSchema`, `createOrderSchema`, `orderItemInputSchema`, `quotationFormSchema`, and tightened `quotationInsertSchema`

---

## Stage 4 — Auth + Admin (COMPLETE)

- [x] `better-auth` server config in `src/lib/auth.ts` (`drizzleAdapter(db, { provider: "pg", schema })`, `emailAndPassword` enabled with `disableSignUp: true`, 7-day sliding session, `cookiePrefix: "zemyst"`, explicit `snake_case` field mappings for existing Neon tables, `getSession()` helper)
- [x] `better-auth` client in `src/lib/auth-client.ts` (`authClient`, `signIn`, `signOut`, `useSession`)
- [x] Auth API route `src/app/api/auth/[...all]/route.ts` with in-memory sliding-window rate limiter (`src/lib/rate-limit.ts`, 10 attempts / 60s per IP, HTTP 429 + `Retry-After`)
- [x] Middleware protection `src/middleware.ts` guarding `/admin/:path*` (except `/admin/login`) via `getSessionCookie`
- [x] Admin login page `src/app/admin/login/page.tsx` (RHF + Zod, Email + Password, redirects when authenticated)
- [x] Route-grouped admin dashboard shell `src/app/admin/(dashboard)/layout.tsx` with server-side `getSession()` redirect and `AdminTopNav` (NO sidebar)
- [x] Admin dashboard `/admin` with summary cards (no charts) and recent orders/quotations/pending reviews
- [x] Product management: `/admin/products` (search, category, availability filters, delete confirmation dialog blocking products referenced in orders), `/admin/products/new`, `/admin/products/[id]` (`AdminProductForm` enforcing certification rule: `obtained` requires number, non-`obtained` forbids number)
- [x] Order management: `/admin/orders`, `/admin/orders/[id]` with manual order status + payment status updates (manual note required when changing payment status away from `pending`)
- [x] Quotation management: `/admin/quotations`, `/admin/quotations/[id]` with status update control
- [x] Review moderation: `/admin/reviews` with Approve/Reject actions and public product page revalidation
- [x] Read-only admin lists: `/admin/blog`, `/admin/contact`, `/admin/newsletter`
- [x] Server actions (`admin-products.ts`, `admin-orders.ts`, `admin-quotations.ts`, `admin-reviews.ts`) — all guarded by `getSession()` + Zod validation
- [x] Admin query layer `src/lib/db/queries/admin.ts`
- [x] Idempotent admin seed script `src/lib/db/seed-admin.ts` (`npx tsx src/lib/db/seed-admin.ts`)
- [x] Stage 4 Zod schemas added to `src/lib/validations.ts` (`loginSchema`, `productFormSchema`, `orderStatusUpdateSchema`, `paymentStatusUpdateSchema`, `quotationStatusUpdateSchema`, `reviewStatusUpdateSchema`)

---

## Stage 4.5 — Consumer Auth and Navbar Integration (COMPLETE)

> Deliberate scope addition after Stage 4. Email verification and password reset deferred to Stage 5 (needs Resend). Social login deferred per Deferred Decisions.

- [x] Drizzle schema additions in `src/lib/db/schema.ts`: `customers`, `customer_sessions`, `customer_accounts`, `customer_verifications`, and nullable `orders.customer_id` FK (`on delete set null`)
- [x] Separate consumer `better-auth` instance `src/lib/customer-auth.ts` (`cookiePrefix: "zemyst_customer"`, 30-day sliding sessions, `basePath: "/api/customer-auth"`, explicit `drizzleAdapter` schema/field mappings to `snake_case` customer tables, `getCustomerSession()` helper) — admin `src/lib/auth.ts` untouched
- [x] Consumer auth client `src/lib/customer-auth-client.ts` (`basePath: "/api/customer-auth"`)
- [x] Rate-limited API route `src/app/api/customer-auth/[...all]/route.ts` reusing `src/lib/rate-limit.ts` (10 attempts / 60s per IP)
- [x] Merged consumer route protection into `src/middleware.ts` (`/account/*` requires `zemyst_customer` cookie; `/login` & `/signup` redirect authenticated customers to `/account`; admin protection unchanged)
- [x] `/signup` page (RHF + Zod `signupSchema`, immediate sign-in → `/account`)
- [x] `/login` page (RHF + Zod `consumerLoginSchema`, redirects to safe `from` param or `/account`)
- [x] `/account` page (server-side `getCustomerSession()`, profile card, last 5 orders, empty state, logout)
- [x] `/account/orders` page (paginated full order history, 10 per page)
- [x] Checkout pre-fill for logged-in customers (editable name + email; guest checkout unchanged) + `createOrder` derives `orders.customer_id` server-side from session (`NULL` for guests)
- [x] `/checkout/success` remains accessible to guests by `orderId` token
- [x] Hydration-safe `Navbar` consumer auth state (`Sign in` / `Sign up` when logged out; customer name / `Account` / `Sign out` when logged in) in both desktop nav and mobile `Sheet`
- [x] Server-only query layer `src/lib/db/queries/customer-orders.ts` (`getCustomerOrders`, `getCustomerOrderById`)
- [x] Zod schemas `signupSchema` and `consumerLoginSchema` added to `src/lib/validations.ts`
- [x] `.env.example` updated with `CUSTOMER_BETTER_AUTH_SECRET` and `CUSTOMER_BETTER_AUTH_URL`

**Auth Scope Note:** Separate consumer auth instance, separate customer tables, guest checkout preserved, `orders.customer_id` nullable FK, no email verification (Stage 5), no password reset (Stage 5), no social login (Deferred Decisions), no profile editing (gap), `/checkout/success` accessible by `orderId` (guest token).

**Navbar Hydration Note:** Uses `customerAuthClient.useSession()` gated behind a `mounted` flag (`useEffect`) so SSR HTML and initial client render both display the logged-out state, eliminating hydration mismatches.

---

## Known Gaps

Discovered and noted during Stage 4.5 implementation:
- `CUSTOMER_BETTER_AUTH_SECRET` and `CUSTOMER_BETTER_AUTH_URL` are not yet set in `.env.local` (prerequisite before live consumer sign-up/sign-in testing — `.env.local` was not modified).
- Email verification and password reset are deferred to Stage 5 (needs Resend).
- Social login (Google/Apple) is deferred per Deferred Decisions.
- Profile editing is not implemented on `/account`.
- Guest orders placed prior to sign-up are not retroactively linked by email.
- `/checkout/success?orderId=...` intentionally remains accessible without login using the UUID `orderId`.
- In-memory rate limiter (`src/lib/rate-limit.ts`) is per-instance (deferred to Stage 6 for multi-instance deployment).

Discovered and noted during Stage 4 implementation (historical):
- Image upload/storage is deferred — product images in `/admin/products` use manual paths/URLs (e.g., `/images/product-1.jpg`).
- `admin_note` column does not exist on the `orders` table yet — manual payment status notes are validated and logged server-side only (no live DB migration performed in Stage 4).
- In-memory rate limiter (`src/lib/rate-limit.ts`) is per-instance; production multi-instance deployment needs `@upstash/ratelimit` or similar (deferred to Stage 6).
- Review deletion is not implemented in Stage 4 (Approve/Reject only).
- `/admin/blog`, `/admin/contact`, and `/admin/newsletter` are read-only lists in Stage 4 (full CRUD/management is Stage 5).
- `db.batch` is used over `neon-http` for multi-statement writes in `admin-products.ts` and `seed-admin.ts`.
- Product JSON-LD, Article JSON-LD, and dynamic `sitemap.ts` routes remain Stage 6.

Discovered and noted during Stage 3 implementation (historical):
- Payment integration remains pending (no payment provider configured). All orders are recorded with `status: "pending"` and `payment_status: "pending"`, and `/checkout` + `/checkout/success` explicitly state that payment is pending.
- Standalone `/quote` page is deferred — B2B quote requests open via `RequestQuoteModal` from `ProductDetailModal` and `/products/[slug]`.
- `lucide-react` is not installed in `package.json`; `@hugeicons/react` and `@hugeicons/core-free-icons` were used for all Stage 3 icons (`Delete02Icon`, `PlusSignIcon`, `MinusSignIcon`, `ShoppingBag01Icon`, etc.).
- `src/components/ui/tooltip.tsx` remains untouched on disk and is never imported anywhere.
- Admin auth (`better-auth`) and dashboard remain Stage 4 placeholders (`/admin`).
- Contact form server action, Blog CRUD, and Resend newsletter emails remain Stage 5 (`/contact`, footer/homepage newsletter).
- Product JSON-LD, Article JSON-LD, and dynamic `sitemap.ts` routes remain Stage 6.

Discovered and noted during Stage 2 implementation (historical):
- The applied Neon SQL schema uses `TEXT` columns (not PostgreSQL `CREATE TYPE ... AS ENUM` types) for status/role/category-like fields. `src/lib/db/schema.ts` exports the requested `pgEnum` constants while mapping the table columns with `text(...).$type<...>()` to match the live DB exactly and avoid `drizzle-kit` drift.
- Seeding approach: `src/lib/db/seed.ts` executed via `npx tsx src/lib/db/seed.ts` (`tsx` was already available locally; no `/api/seed` route needed).
- `src/app/products/page.tsx` and `src/app/page.tsx` load products from Neon at request time inside `<Suspense>` boundaries because `cacheComponents: true` is enabled in `next.config.ts`.
- Cart state (Zustand), Checkout, and Request a Quote logic remain Stage 3 placeholders.
- Admin auth (`better-auth`) and dashboard remain Stage 4 placeholders.
- Blog CRUD, contact form server action, and Resend newsletter emails remain Stage 5.
- Dynamic `sitemap.ts` routes, Product JSON-LD, and Article JSON-LD remain Stage 6.

Discovered and noted during Stage 1 implementation (historical):
- `lucide-react` is not installed in `package.json` — `@hugeicons/react` and `@hugeicons/core-free-icons` (already installed and used by shadcn/ui in this repo) were used for all UI icons.
- `src/components/ui/tooltip.tsx` exists on disk (left untouched per instructions); it is NOT imported anywhere and no `TooltipProvider` is used.
- `public/images/` did not exist at the start of Stage 1 — 5 original placeholder images were generated and saved to `public/images/`.
- `src/lib/sample-data.ts` initially had empty arrays — populated with 4 sample products and 2 sample blog posts (`isSample: true`, `certificationStatus: "pending"`).
- `src/app/globals.css` was missing `--color-popover`, `--color-popover-foreground`, and `--font-heading` — added so Base UI Dialog, Sheet, and Select surfaces render cleanly.
- No `src/lib/db/` directory yet — created in Stage 2.
- No `drizzle.config.ts` yet — created in Stage 2.
- Newsletter and Contact forms are UI-only in Stage 1; live submission, validation, and duplicate prevention are Stage 5.
- Cart state (Zustand), Checkout, and Request a Quote logic are Stage 3.
- Product JSON-LD and Article JSON-LD are deferred to Stage 6 (post-DB).

Current known gaps before Stage 1 (historical):
- All `page.tsx` files currently return `null` — Antigravity will replace with real implementations
- No database schema yet — SQL must be run manually before Stage 2
- `DATABASE_URL` not set in `.env.local` — needed before Stage 2
- No `src/lib/db/` directory yet — created in Stage 2
- No `drizzle.config.ts` yet — created in Stage 2

---

## Next Stage Prerequisites

### Before Stage 2 (Neon + Drizzle + Products)
- [x] Neon project created, `DATABASE_URL` set in `.env.local`, and SQL schema applied (confirmed prior to Stage 1)
- [x] Confirm `drizzle-kit` config path (`drizzle.config.ts` created in Stage 2)
- [x] Create Drizzle schema mapping in `src/lib/db/schema.ts` matching the applied Neon tables
- [x] Replace `src/lib/sample-data.ts` reads with Drizzle queries for products, blog, and dynamic metadata

### Before Stage 3 (Cart + Checkout)
- [x] Confirm Zustand store shape (`src/lib/store/cart.ts` with `localStorage` persistence and hydration guard)
- [x] Define payment-integration-ready order status transitions (`pending` / `payment_status: "pending"` enforced server-side)
- [x] Implement server actions for `orders`, `order_items`, and B2B `quotations` using Zod schemas from `src/lib/validations.ts`

### Before Stage 4 (Auth + Admin)
- [x] Add to `.env.local`: `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
- [x] Drizzle `users`, `sessions`, `accounts`, and `verifications` tables mapped with `better-auth` field mappings
- [x] Seed admin user via `npx tsx src/lib/db/seed-admin.ts`

### Before Stage 5 (Blog + Contact + Newsletter)
- [ ] Create Resend account
- [ ] Add `RESEND_API_KEY` and `RESEND_FROM_EMAIL` to `.env.local`
- [ ] Verify sender domain in Resend

### Before Stage 6 (SEO + Production)
- [ ] Set `NEXT_PUBLIC_SITE_URL` to production domain
- [ ] Confirm all environment variables in Vercel project settings

---

## Stage History

| Stage | Status | Notes |
|-------|--------|-------|
| Stage 0 — Manual Setup | ✅ Complete | All manual setup done; build passes |
| Stage 1 — Frontend Foundation | ✅ Complete | All 11 routes, trust/layout/product components, SEO stubs, and sample data implemented; build verified |
| Stage 2 — Neon + Drizzle + Products | ✅ Complete | Schema mapped (16 tables), Neon seeded idempotently via tsx, query layer + pages migrated, build verified |
| Stage 3 — Cart + Checkout + B2B | ✅ Complete | Zustand cart, enabled CTAs, /cart, /checkout, /checkout/success, RequestQuoteModal, server actions verified |
| Stage 4 — Auth + Admin | ✅ Complete | better-auth, rate limiter, middleware, login, top-nav admin shell, CRUD/moderation/read-only routes built |
| Stage 4.5 — Consumer Auth & Navbar | ✅ Complete | Separate customer better-auth, /signup, /login, /account, /account/orders, checkout pre-fill, hydration-safe Navbar |
| Stage 5 — Blog CMS + Contact + Newsletter | ⏳ Ready | Needs Resend account + RESEND_API_KEY + RESEND_FROM_EMAIL |
| Stage 6 — SEO + Production | ⬜ Not started | Needs production domain |

---

## Rules Reminder (do not remove)

- Never access zemyst.com or any external website.
- Never fabricate reviews, certifications, statistics, company history or environmental claims.
- Never leave nonfunctional buttons. Disabled CTAs use `aria-label="Available in Stage X"` + visible text label (no tooltips).
- Never hardcode DB content in components — use `sample-data.ts` until Stage 2 replaces it with Drizzle queries.
- Never overwrite `.env.local`.
- Update this file at the end of every stage.