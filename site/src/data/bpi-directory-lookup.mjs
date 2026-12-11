// English-only BPI directory lookup guide for /bpi-vs-fsc-certification/.
// Directory URL, field labels and the single "Company" search result were checked on the live
// BPI Certified Products directory on 2026-12-11. Certificate facts repeat the Quality page
// (certificate 10529571-1, ASTM D6400, printed paper straws up to 352 g/m²) and add no new scope.
export const BPI_DIRECTORY_URL = 'https://products.bpiworld.org/';
export const BPI_COMPANY_URL = 'https://products.bpiworld.org/companies/ningbo-corncomp-tech-co-ltd';
export const BPI_FIND_PRODUCTS_URL = 'https://bpiworld.org/find-certified-products';
export const BPI_LOOKUP_SLUG = 'bpi-vs-fsc-certification';
export const BPI_DIRECTORY_CHECKED = '11 December 2026';

export const BPI_LOOKUP_SECTION = `<h2 id="bpi-directory-lookup">How to verify Corncomp’s BPI certification in the BPI directory</h2>
<p>BPI publishes a public directory of the products it lists as certified. Use it to confirm who holds the listing and which items are named, rather than relying on a certificate copy alone. These steps were checked against the live directory on ${BPI_DIRECTORY_CHECKED}; BPI may change its layout.</p>
<ol>
<li><strong>Open the directory.</strong> Go to the <a href="${BPI_DIRECTORY_URL}">BPI Certified Products directory</a>. BPI’s own site links to it as “Find Certified Products” (<a href="${BPI_FIND_PRODUCTS_URL}">bpiworld.org/find-certified-products</a>).</li>
<li><strong>Search by company.</strong> Under “Show results by”, keep <em>Company</em> selected. In the search box (“Company or product name, SKU, or keyword”), type <em>CornComp</em>, leave the category unselected and click <em>Search</em>. BPI notes that if you cannot find what you are looking for, you should search without a category.</li>
<li><strong>Open the company listing.</strong> The search returns one company: “Ningbo CornComp Tech Co., Ltd.” BPI spells the name with a capital C in “Comp”; if a search returns nothing, try both spellings. You can also go straight to the <a href="${BPI_COMPANY_URL}">Corncomp company listing</a>.</li>
<li><strong>Check the holder.</strong> Under “Company Info”, confirm the Ningbo, China address and the BPI company number #10529571. That is the number before the “-1” in certificate number 10529571-1; the full document number and the company number are not the same.</li>
<li><strong>Match your item to the product list.</strong> Under “Products Manufactured by this Company”, compare the Brand, SKU, Name, Category, Subcategory, Color &amp; Printed / Unprinted and Commercial Thickness / Grammage / Usage columns with the item you plan to buy. Only rows that appear in the list are listed under this company; the separate Home Certified columns are not a substitute for the commercial listing.</li>
<li><strong>Compare with the certificate.</strong> Our <a href="/quality/#documents">Quality page</a> shows certificate 10529571-1 under ASTM D6400, covering printed paper straws with a maximum grammage of 352 g/m². When we checked on ${BPI_DIRECTORY_CHECKED}, the company listing contained paper straws only, in the Foodservice category, Straws subcategory.</li>
</ol>
<p>If an item is not in the product list, treat it as not covered by this listing and ask us before ordering. Always match the exact item, material, coating and printing to your order.</p>`;

export const BPI_LOOKUP_FAQ = `<h2 id="bpi-directory-faq">BPI directory lookup: common questions</h2>
<h3>Why can’t I find “Corncomp” in the BPI directory?</h3>
<p>BPI lists the company as “Ningbo CornComp Tech Co., Ltd.”, with a capital C in “Comp”. Search for <em>CornComp</em>, try the other spelling, search without a category, or open the <a href="${BPI_COMPANY_URL}">company listing</a> directly.</p>
<h3>Does the directory show that every Corncomp product is BPI certified?</h3>
<p>No. Only items named in the product list are listed under the company. The certificate we display covers printed paper straws up to 352 g/m²; it is not evidence for our paper cups, PLA items or bagasse products.</p>
<h3>Does a commercial listing also mean home compostability?</h3>
<p>No. The directory has a separate Home Certified option and column. Our displayed certificate covers commercial compostability only, and home compostability must be verified for the specific item.</p>
<h3>Does a directory listing mean my local composter will accept the product?</h3>
<p>No. A listing confirms certification status, not local acceptance. Confirm that separately with your composter or waste hauler.</p>`;

export function withBpiDirectoryLookup(slug, language, html) {
  if (slug !== BPI_LOOKUP_SLUG || language !== 'en') return html;
  const marker = '<h2>How to verify before ordering</h2>';
  if (!html.includes(marker)) throw new Error(`${slug}: expected heading "How to verify before ordering" not found`);
  return `${html.replace(marker, `${BPI_LOOKUP_SECTION}\n${marker}`)}\n${BPI_LOOKUP_FAQ}`;
}
