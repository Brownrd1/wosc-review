// One page format for shop items that are not coffee, machines or parts. Two examples first: a pantry item and an accessory.
// Facts come from the pack photo and the product variants in Odoo. Anything not confirmed carries the flag.
(function () {
  const CONFIRM = ' <strong class="to-confirm">* To be confirmed with WOSC</strong>';
  const DELIVERY = ['How long does delivery take?', 'Delivery times and areas still need to be set.' + CONFIRM];
  const ITEMS = {
    'hot-choc-powders': {
      kicker: 'PANTRY & HOT DRINKS',
      line: 'Dark, milk or white · 500g to 5kg',
      options: [['Flavour', ['Milk', 'Dark', 'White']], ['Pack size', ['500g', '1kg', '2kg', '5kg']]],
      priceNote: 'Each flavour and size takes its own price from Odoo.',
      about: 'Bean Authentic hot chocolate powder in dark, milk and white, for hot or cold drinks at home, in the office or behind a café counter. Choose a small pack to try a flavour, or a larger one if you serve it every day. The recipes below come from the pack labels.',
      specs: [['Brand', 'Bean Authentic'], ['Flavours', 'Milk, dark, white'], ['Pack sizes', '500g, 1kg, 2kg, 5kg'], ['Ingredients: dark', 'Milk creamer, whey powder, sugar, cocoa, raw cacao, salt'], ['Ingredients: white', 'Milk creamer, whey powder, sugar, white chocolate nibs, salt'], ['Ingredients: milk', 'The label photo cannot be read.' + CONFIRM], ['Allergens', 'Milk (all three labels)'], ['On the pack', 'No preservatives, no artificial colourants']],
      useKicker: 'HOW TO USE', useTitle: 'Make a 350ml drink',
      use: [['Hot', 'Blend 20g of powder with milk or a milk alternative: 250ml on the white label, 350ml on the dark label.' + CONFIRM], ['Cold', 'Blend 40g of powder with 120ml of milk or a milk alternative and 350ml of ice.'], ['Storage', 'Store in a cool, dry place.']],
      faq: [['How should I store it?', 'The pack says to store it in a cool, dry place.'], ['Can I use a milk alternative?', 'Yes. The pack recipe allows milk or a milk alternative. Check the allergens: the powder itself contains milk.'], DELIVERY],
      seo: [['Search title', 'Dark, Milk and White Hot Chocolate Powder | WOSC'], ['Search summary', 'Hot chocolate powder in dark, milk and white, 500g to 5kg. Order from WOSC, Cape Town.'], ['Photo description', 'Bean Authentic milk hot chocolate powder, front of the pack'], ['Categories', 'Pantry & Hot Drinks, Hot Chocolate, Chai & Powders'], ['Web address', 'Keep the existing one']]
    },
    'milk-pitcher': {
      kicker: 'BARISTA TOOLS',
      line: '350ml to 1.5 litre · Colour choice in 600ml',
      options: [['Size', ['350ml', '600ml', '1 litre', '1.5 litre', '600ml white', '600ml black', '600ml blue', '600ml turquoise', '600ml purple', '600ml green', '600ml grey', '600ml multi colour', '600ml with thermometer']]],
      priceNote: 'Each size and colour takes its own price from Odoo.',
      about: 'A milk pitcher for steaming and pouring milk at your espresso machine, with a pointed spout and a side handle. It comes in four sizes, from 350ml up to 1.5 litre, so you can match the jug to the number of cups you pour at once. The 600ml size also comes in several colours.',
      specs: [['Sizes', '350ml, 600ml, 1 litre, 1.5 litre'], ['600ml colours', 'White, black, blue, turquoise, purple, green, grey, multi colour'], ['Also', '600ml with thermometer'], ['Material', 'Looks like stainless steel in the photo.' + CONFIRM], ['Brand', 'Not known yet.' + CONFIRM], ['In the box', 'One pitcher.' + CONFIRM]],
      useKicker: 'CARE', useTitle: 'Keeping it clean',
      use: [['After each use', 'Rinse straight away, before milk dries on the inside.'], ['Washing', 'Wash with warm soapy water and a soft cloth.'], ['Dishwasher', 'Not confirmed.' + CONFIRM]],
      faq: [['Which size should I choose?', 'Smaller jugs suit one drink at a time, larger ones suit several. A size guide by cup is still needed.' + CONFIRM], ['Does it work on an induction hob?', 'It is meant for the steam wand. Hob use is not confirmed.' + CONFIRM], DELIVERY],
      seo: [['Search title', 'Milk Pitcher, 350ml to 1.5L | WOSC'], ['Search summary', 'Milk pitchers in 350ml, 600ml, 1 litre and 1.5 litre, with colours in 600ml. Order from WOSC, Cape Town.'], ['Photo description', 'Silver milk pitcher with pointed spout and side handle'], ['Categories', 'Coffee Gear, Espresso Tools'], ['Web address', 'Keep the existing one']]
    }
  };
  const d = ITEMS[new URLSearchParams(location.search).get('product')];
  const next = document.querySelector('.retail-recommendations');
  if (!d || !next) return;

  const rows = list => list.map(([k, v]) => '<tr><th>' + k + '</th><td>' + v + '</td></tr>').join('');
  document.querySelector('.product-purchase .brand-kicker').textContent = d.kicker;
  document.querySelector('.product-purchase .intro').textContent = d.line;
  document.querySelector('#retail-price').insertAdjacentHTML('afterend', '<p class="price-note">' + d.priceNote + CONFIRM + '</p>');

  const choices = document.querySelector('.product-choices');
  choices.insertAdjacentHTML('afterbegin', d.options.map(([label, values]) =>
    '<label>' + label + '<select class="item-option">' + values.map(v => '<option>' + v + '</option>').join('') + '</select></label>').join(''));
  const picks = [...choices.querySelectorAll('.item-option')];
  const choose = () => { document.querySelector('#retail-format').value = picks.map(s => s.value).join(' · '); update(); };
  picks.forEach(s => s.onchange = choose);
  choose();

  next.insertAdjacentHTML('beforebegin',
    '<section class="product-editorial product-about" id="retail-about"><div class="product-about-text"><h2>Description</h2><p>' + d.about + '</p></div>' +
    '<div class="product-about-specs"><h3>Specifications</h3><table class="spec-table"><tbody>' + rows(d.specs) + '</tbody></table></div></section>' +
    '<section class="product-editorial product-fresh" id="retail-care"><p class="brand-kicker">' + d.useKicker + '</p><h2>' + d.useTitle + '</h2><div class="product-fresh-grid">' +
    d.use.map(([h, p]) => '<div><h3>' + h + '</h3><p>' + p + '</p></div>').join('') + '</div></section>' +
    '<section class="product-editorial product-faq" id="retail-faq"><p class="brand-kicker">GOOD TO KNOW</p><h2>Questions</h2>' +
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
