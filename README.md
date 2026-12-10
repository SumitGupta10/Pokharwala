# Pokharwala store

Online store for makhana: Next.js 16 and MongoDB (Mongoose). All orders are cash on delivery; there is no online payment.

## Run it

```powershell
npm run dev
```

Open http://localhost:3100. The products are copied into MongoDB automatically the first time the site loads.

## Settings (`.env.local`)

| Setting | What it is |
| --- | --- |
| `MONGODB_URI` | Database. Local MongoDB by default; replace with your Atlas URI for hosting. |
| `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` | Sign-in for `/admin`. Already generated for you; change the password if you like. |
| `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_ADDRESS` | Contact details shown on the site. |
| `NEXT_PUBLIC_FSSAI`, `NEXT_PUBLIC_GSTIN` | Shown in the footer and on product pages once set. |
| `NEXT_PUBLIC_SITE_URL` | Your domain once the site is hosted. |

Restart `npm run dev` after changing this file.

## How cash on delivery works here

1. The buyer fills in name, mobile number and address and presses **Place order**. Nothing is paid online.
2. The server works out the amount from prices in the database, never from the browser, and saves the order as **Order confirmed**.
3. You pack it and book the courier as a **COD shipment** for the order total. The courier collects the cash and pays it to you later.
4. When the cash reaches you, press **Mark cash received** on the order in `/admin`.

Limits that keep fake orders down (change them in `src/lib/site.js` under `cod`):

- Cash on delivery up to ₹15,000 per order.
- At most 3 orders per mobile number in 24 hours.

Call new buyers to confirm before you dispatch. A refused COD parcel costs you shipping both ways.

## Daily use

- **Orders:** open `/admin`, sign in, then mark orders Packed → Shipped (with courier and tracking number) → Delivered. Buyers see this on **Track Order**.
- **Cash:** the **Cash due** filter lists delivered orders whose cash has not reached you yet.
- **Products and prices:** edit `src/lib/catalog.js`, then run `npm run seed`.
- **Out of stock:** set `inStock: false` on the product in MongoDB (the seed does not overwrite stock).
- **Brand name, business details, delivery fee, free-delivery limit:** `src/lib/site.js`. The logo text is in `src/components/Icons.js` and the pack label in `src/components/PackArt.js`.
- **Policy pages:** `src/lib/policies.js`. These are drafts; read and adjust them.

## Where things are

- `src/app` pages and API routes
- `src/components` header, footer, cart, pack illustrations, admin screens
- `src/lib` catalogue, pricing, database, validation
- `src/models` Product, Order, Enquiry
