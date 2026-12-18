# FORME client demo — setup guide

This kit contains a storefront, a portfolio page, a Google Sheets product template, and a read-only Google Apps Script catalogue feed.

## Files

- `portfolio.html` — your portfolio page. Replace `YOUR NAME` and `your-email@example.com` before sharing it.
- `forme-store.html` — the FORME clothing storefront concept.
- `products-template.csv` — starter catalogue to import into Google Sheets.
- `Code.gs` — the read-only script that lets the storefront read the Google Sheet.

## 1. Set up the product spreadsheet

1. Open Google Sheets and create a blank spreadsheet.
2. Use **File → Import → Upload** and import `products-template.csv`.
3. Name the sheet tab exactly `Products`.
4. Keep the spreadsheet private. Do not publish the spreadsheet itself.
5. Edit the rows. Use one unique ID per product. Prices are numbers in naira, without the ₦ sign. Stock must be a whole number. Set `active` to `yes` to show a product or `no` to hide it.

The columns mean:

| Column | What the owner edits |
|---|---|
| `id` | Unique product ID. Do not reuse an ID for another product. |
| `name` | Product name. |
| `category` | Category shown in the filters, e.g. Tops, Bottoms, Accessories. |
| `price` | Price in naira, digits only, e.g. `28000`. |
| `stock` | Available quantity, e.g. `6`. Use `0` for sold out. |
| `image` | Public HTTPS image URL. |
| `description` | Short product detail, such as fabric and colour. |
| `tag` | Optional label such as New or Bestseller. |
| `active` | `yes` to display, `no` to hide. |

To add a product, add a new row. To remove a product from the public catalogue without deleting its information, set `active` to `no`.

## 2. Connect Google Sheets to the storefront

1. Open the spreadsheet. Copy the long ID between `/d/` and `/edit` in its browser address.
2. Open Google Apps Script and create a new project.
3. Replace the starter code with the contents of `Code.gs`.
4. In `Code.gs`, replace `PASTE_THE_GOOGLE_SHEET_ID_HERE` with the spreadsheet ID. Keep the quotation marks.
5. Save the project.
6. Choose **Deploy → New deployment**. Select **Web app**.
7. Set **Execute as** to your Google account (the deploying account). Set access so public website visitors can read the catalogue. Google may show different access choices depending on the account or organisation.
8. Deploy and copy the web app URL ending in `/exec`.
9. Open `forme-store.html` in a code editor. Near the beginning of the script, find `const CATALOGUE_ENDPOINT = "";` and paste the URL between the quotes.

The Apps Script feed is read-only. It only returns active product information. It does not provide a way for website visitors to edit the spreadsheet. The spreadsheet itself should remain private.

## 3. Set the store's WhatsApp number

In `forme-store.html`, find `const WHATSAPP_NUMBER = "2348012345678";` and replace the example digits with the shop's WhatsApp number in international format. For a Nigerian number, use `234` followed by the number without its first `0`, plus sign or spaces.

The customer reviews the prepared order in WhatsApp and presses Send. The site does not take payments.

## 4. Test before showing it to a business

1. Open `forme-store.html` in a browser. Confirm the products load and the status says **Live collection**.
2. Change one product's price in Google Sheets. Refresh the store and check the price changed.
3. Set one product's stock to `0`. Refresh and confirm it shows **Out of stock** and cannot be added to the bag.
4. Set `active` to `no`. Refresh and confirm the product disappears.
5. Test the bag and WhatsApp checkout with a store number you control and test customer details. Do not send fake orders to an unrelated business.
6. Check the page on a phone-sized screen before publishing it.

When a spreadsheet edit is made, use **Refresh collection** on the storefront. The page also checks for updates periodically while it stays open.

## Important limitations

- The Google Sheet is the product manager. The shop owner edits prices and stock in the sheet, not directly on the web page.
- WhatsApp orders do not automatically reserve or deduct stock. The owner must update the stock quantity in the sheet after confirming an order.
- This is not a full e-commerce payment system. It does not process card transfers, calculate delivery fees, or manage customer accounts.
- The public catalogue feed exposes product details that customers are meant to see. Never place customer names, phone numbers, addresses, payment details, supplier costs or other private information in the Products sheet.
- The product photos are remote stock-photo URLs. Replace them with photos the actual shop has permission to use before a real client launch. A photo fallback appears if an individual product image fails to load.
- The demo WhatsApp number and portfolio email are placeholders. Replace them before presenting the project as ready for a real shop.
- Opening the HTML file locally is only a preview. To let customers visit it, the website files must later be uploaded to a web host.

## Portfolio notes

The portfolio describes FORME honestly as a self-directed concept project. Do not describe it as a paid client project or claim sales/results it has not produced. Before sharing the portfolio, replace `YOUR NAME`, add your real contact method, and make sure the storefront demo link works from the same folder or hosting location.
