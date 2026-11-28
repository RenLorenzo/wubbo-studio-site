# Connect the site to Whop

The site doesn't take payments itself. Every "Get access" button opens your Whop checkout. Whop takes the payment and gives the buyer access to what you sell.

## 1. Set up the product on Whop

1. Go to **whop.com**, sign up and create your business (store).
2. Create a **product**, e.g. "Wubbo Studio pipeline".
3. Decide **what buyers get** by adding it to the product. Whop delivers access for you. For example:
   - a **file** (a ZIP of the pipeline and the setup guide)
   - access to a **Discord** server or role
   - a **course** or a page of links
4. Add a **pricing plan**: one-time payment at the same price as on the site (`$49` right now).

## 2. Copy your checkout link

In the Whop dashboard, open **Checkout links**, create a link for that plan and copy it.

## 3. Paste it into the site

Open `src/config/site.ts` and fill in:

```ts
whopCheckoutUrl: "PASTE YOUR CHECKOUT LINK HERE",
price: "$49",          // same as the Whop plan
compareAt: "",         // optional old price, e.g. "$79"
offerEnds: "",         // optional REAL sale end date, e.g. "2026-12-05T23:59:00Z"
guarantee: "",         // only if you really offer one, e.g. "14-day money-back guarantee"
```

Optional:
- `whopStoreUrl`: your Whop store page.
- `supportEmail`, `termsUrl`, `privacyUrl`, `refundUrl`: footer links.

## 4. Rebuild

From the `website` folder, build the site:

```powershell
npm run build
```

Then commit and push it to GitHub:

```powershell
git add -A
```

```powershell
git commit -m "Connect Whop checkout"
```

```powershell
git push
```

The local server at http://localhost:8080 serves the new `out/` folder straight away; just refresh the page.

## 5. Test it

1. Click **Get access** on the site. Whop's checkout should open in a new tab with your product and price.
2. To try a whole purchase without paying, create a 100 % off promo code in Whop and use it at checkout.
3. After paying, log in at **whop.com** with the purchase email. The product should be under your memberships.

## Important

Customers can only buy once the site is **online**. Right now it only runs on your PC (`localhost`). When you want it public, host the `out/` folder on any static host. GitHub Pages works from this repo.
