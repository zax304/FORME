/**
 * FORME public product catalogue feed.
 * This script is READ-ONLY: it exposes only active product information.
 * Keep the spreadsheet private. Never add customer names, addresses, or payment data.
 */
const SPREADSHEET_ID = 'PASTE_THE_GOOGLE_SHEET_ID_HERE';
const SHEET_NAME = 'Products';

function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  const callback = String(params.callback || '');
  const validCallback = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback);
  let payload;

  try {
    if (SPREADSHEET_ID === 'PASTE_THE_GOOGLE_SHEET_ID_HERE') {
      throw new Error('Spreadsheet ID has not been configured.');
    }
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error('Products sheet was not found.');
    const values = sheet.getDataRange().getValues();
    if (values.length < 2) {
      payload = { ok: true, updatedAt: new Date().toISOString(), products: [] };
    } else {
      const headers = values[0].map(value => String(value).trim().toLowerCase());
      const required = ['id', 'name', 'category', 'price', 'stock', 'image', 'active'];
      const missing = required.filter(name => headers.indexOf(name) === -1);
      if (missing.length) throw new Error('Missing columns: ' + missing.join(', '));
      const col = name => headers.indexOf(name);
      const products = values.slice(1).map(row => {
        const activeValue = String(row[col('active')]).trim().toLowerCase();
        const active = ['yes', 'true', 'active', '1'].indexOf(activeValue) !== -1;
        const price = Number(row[col('price')]);
        const stock = Math.max(0, Math.floor(Number(row[col('stock')]) || 0));
        return {
          id: String(row[col('id')]).trim(),
          name: String(row[col('name')]).trim(),
          category: String(row[col('category')]).trim(),
          price: price,
          stock: stock,
          image: String(row[col('image')]).trim(),
          description: col('description') === -1 ? '' : String(row[col('description')]).trim(),
          tag: col('tag') === -1 ? '' : String(row[col('tag')]).trim(),
          active: active
        };
      }).filter(product => product.active && product.id && product.name && Number.isFinite(product.price) && product.price >= 0 && /^https:\/\//i.test(product.image))
        .map(({ active, ...product }) => product);
      payload = { ok: true, updatedAt: new Date().toISOString(), products: products };
    }
  } catch (error) {
    // Do not expose spreadsheet IDs, internal details, or stack traces publicly.
    payload = { ok: false, error: 'Catalogue is not available. Check the store setup.' };
    console.error(error);
  }

  const output = validCallback
    ? callback + '(' + JSON.stringify(payload).replace(/</g, '\\u003c') + ');'
    : JSON.stringify(payload);
  return ContentService.createTextOutput(output)
    .setMimeType(validCallback ? ContentService.MimeType.JAVASCRIPT : ContentService.MimeType.JSON);
}
