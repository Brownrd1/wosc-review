// Full beans / pods page structure, built on two products first.
// Facts come from the bag labels (coffee_label_facts.csv). Brewing, storage and delivery answers are general or unconfirmed.
(function () {
  const CONFIRM = ' <strong class="to-confirm">* To be confirmed with WOSC</strong>';
  const DETAIL = {
    'mi-amor-coffee': {
      line: 'City Roast · Medium body · Almonds and passion fruit · 85+ SCA',
      specs: [['Blend', 'Papua New Guinea, Colombia (Hector Rivas), Tanzania (Utengule)'], ['Processing', 'Anaerobic natural, washed and honey'], ['Altitude', '1400 to 2000 m above sea level'], ['Roast', 'City Roast'], ['Body', 'Medium'], ['Tasting notes', 'Almonds and passion fruit'], ['SCA score', '85+'], ['Pack sizes', '250g, 500g, 1kg, 3kg'], ['Grind options', 'Beans, Filter, Espresso'], ['Brew methods', 'French press, percolator, AeroPress, espresso pot, Chemex, V60 pour over, syphon, espresso machine, bean-to-cup']],
      story: ['Mi Amor, “no greater LOVE than this”, is a blend of coffees from three origins: Papua New Guinea, Colombia’s Hector Rivas and Tanzania’s Utengule, grown between 1400 and 2000 metres.', 'It brings together anaerobic natural, washed and honey processing, and is roasted to a City Roast. In the cup it has a medium body with notes of almonds and passion fruit, and the bag shows an SCA score of 85+.', 'Buy whole beans if you grind at home, or choose the grind that matches your brewer.'],
      brewTitle: 'Choose your grind',
      brew: [['Espresso machine', 'Pick the espresso grind.'], ['Filter or cafetiere', 'Pick the filter grind.'], ['Grinder at home', 'Pick whole beans and grind just before brewing.']],
      storage: 'Store in airtight containers, away from oxygen, heat, sunlight and humidity.', storageConfirmed: true,
      faq: [['Which grind should I choose?', 'Match it to your brewer. If you have a grinder, buy whole beans.'], ['How long does delivery take?', 'Delivery times and areas still need to be set.' + CONFIRM], ['Can I order for my café?', 'Yes, ask about <a href="wosc-business.html">wholesale supply</a>.' + CONFIRM]],
      seo: [['Search title', 'Mi Amor Coffee Beans | City Roast, 85+ SCA | WOSC'], ['Search summary', 'Mi Amor is a medium-bodied City Roast blend with notes of almonds and passion fruit. Buy whole beans or ground to suit your brewer.'], ['Photo description', 'Mi Amor coffee blend, front of the bag with label'], ['Categories', 'Coffee Beans, Signature Blends'], ['Tags', 'City roast, Medium body'], ['Web address', 'Keep the existing one']]
    },
    'pods-colombia': {
      line: 'City Roast · Slim body · Floral and fruity with chocolate · Nespresso compatible',
      specs: [['Origin', 'Colombia (Excelso)'], ['Processing', 'Washed and sun-dried'], ['Variety', 'Caturra, Castillo, Typica'], ['Altitude', '1500 to 1700 m above sea level'], ['Harvest', 'November to January'], ['Roast', 'City Roast'], ['Body', 'Slim'], ['Tasting notes', 'Floral and fruity with chocolate'], ['Capsules', 'Nespresso compatible'], ['Capsules per pack', '20 or 100']],
      story: ['Colombia Excelso in capsules made to fit Nespresso machines.', 'The coffee is washed and sun-dried, from the Caturra, Castillo and Typica varieties, grown between 1500 and 1700 metres and harvested from November to January.', 'Roasted to a City Roast, it has a slim body that is floral and fruity with chocolate.'],
      brewTitle: 'Getting the best cup',
      brew: [['1. Load', 'Put a capsule in your Nespresso-compatible machine.'], ['2. Set the time', 'The label suggests pressing and holding the espresso button for 32 seconds, then releasing.'], ['3. Brew', 'Your machine then uses that setting.']],
      storage: 'Keep the capsules in their closed pouch in a cool, dry cupboard, out of direct sun.',
      faq: [['Which machines do they fit?', 'The label says Nespresso compatible. Check your machine takes Nespresso-style capsules.'], ['How many capsules are in a pack?', 'Packs of 20 or 100.'], ['How long does delivery take?', 'Delivery times and areas still need to be set.' + CONFIRM]],
      seo: [['Search title', 'Colombia Coffee Pods, Nespresso Compatible | WOSC'], ['Search summary', 'Colombia Excelso capsules for Nespresso machines. City Roast with a slim body, floral and fruity with chocolate.'], ['Photo description', 'Colombia Excelso Nespresso-compatible coffee capsules, pack label'], ['Categories', 'Coffee Pods'], ['Tags', 'City roast, Nespresso compatible'], ['Web address', 'Keep the existing one']]
    }
  };
  const id = new URLSearchParams(location.search).get('product');
  const d = DETAIL[id];
  const about = document.querySelector('#retail-about');
  const care = document.querySelector('#retail-care');
  if (!d || !about || !care) return;

  const rows = list => list.map(([k, v]) => '<tr><th>' + k + '</th><td>' + v + '</td></tr>').join('');
  const intro = document.querySelector('.product-purchase .intro');
  if (intro) intro.textContent = d.line;

  about.innerHTML = '<div class="product-about-text"><h2>Description</h2>' + d.story.map(p => '<p>' + p + '</p>').join('') +
    '</div><div class="product-about-specs"><h3>Specifications</h3><table class="spec-table"><tbody>' + rows(d.specs) + '</tbody></table></div>';

  care.innerHTML = '<p class="brand-kicker">BREWING</p><h2>' + d.brewTitle + '</h2><div class="product-fresh-grid">' +
    d.brew.map(([h, p]) => '<div><h3>' + h + '</h3><p>' + p + '</p></div>').join('') + '</div>' +
    '<h3 class="coffee-sub">Storage</h3><p>' + d.storage + (d.storageConfirmed ? '' : CONFIRM) + '</p>';

  care.insertAdjacentHTML('afterend', '<section class="product-editorial product-faq" id="retail-faq"><p class="brand-kicker">GOOD TO KNOW</p><h2>Questions</h2>' +
    d.faq.map(([q, a]) => '<details><summary>' + q + '</summary><p>' + a + '</p></details>').join('') +
    '<details class="seo-fields"><summary>Search settings for Odoo (internal, not shown to customers)</summary><table class="spec-table"><tbody>' + rows(d.seo) + '</tbody></table></details></section>');

  const get = k => d.seo.find(x => x[0] === k)[1];
  document.title = get('Search title');
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
  meta.content = get('Search summary');
  const photo = document.querySelector('.product-gallery img');
  if (photo) photo.alt = get('Photo description');
})();
