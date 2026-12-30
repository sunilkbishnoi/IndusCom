# IndusCom

React, TypeScript, Vite and Tailwind demo of a steel marketplace. Prices are illustrative data from `src/data/mockData.ts`. No live market feed, supplier submission service, database or authentication backend is included.

## Run

Use Node.js 22.13+ and npm. Run `npm ci` then `npm run dev`. Open the URL printed by Vite. Run `npm run lint` and `npm run build` before deploying.

## Quotation flow

Select a product, grade, size and quantity. Cart lines persist locally in the current browser when storage is available. Prices in restored carts are snapshots. The estimate uses the sample rates in the app and does not submit an order.

To check variant handling, add two sizes of the same product, change one quantity and refresh. Remove one size and verify the other remains. Select a location, preview the estimate and return to editing. Clear the cart and refresh to confirm it stays empty.
