// One product page template per category. Used by the coffee shop and the equipment product pages.
// A field with no value shows "To be added": that is the list of information to collect for Odoo.
// Values come from the bag labels (coffee_label_facts.csv) and the product options already on this site.
// Pages with their own fuller text (coffee-detail.js, shop-item-detail.js) are left as they are.
(function () {
  const TEMPLATES = {
    coffee: { name: 'Coffee beans', specs: ['Origin or blend', 'Processing', 'Variety', 'Altitude', 'Harvest', 'Roast', 'Body', 'Tasting notes', 'SCA score', 'Pack sizes', 'Grind options', 'Brew methods'],
      useTitle: 'Brewing and storage', use: [['Grind', 'Match the grind to your brewer. If you have a grinder, buy whole beans.'], ['Storage', 'Keep the bag closed in a cool, dark cupboard, not the fridge.']],
      faq: [['Which grind should I choose?', 'Match it to your brewer. If you have a grinder, buy whole beans.'], ['Can I order for my café?', null]] },
    pods: { name: 'Coffee pods', specs: ['Origin or blend', 'Processing', 'Roast', 'Body', 'Tasting notes', 'Capsule system', 'Capsules per pack'],
      useTitle: 'Brewing and storage', use: [['Brewing', null], ['Storage', 'Keep the capsules in their closed pouch in a cool, dry cupboard.']],
      faq: [['Which machines do they fit?', null], ['How many capsules are in a pack?', null]] },
    pantry: { name: 'Pantry and hot drinks', specs: ['Brand', 'Flavours or types', 'Pack sizes', 'Ingredients', 'Allergens', 'Shelf life'],
      useTitle: 'How to use', use: [['Preparation', null], ['Storage', null]], faq: [['How should I store it?', null]] },
    brew: { name: 'Brewing equipment', specs: ['Brand', 'Models or sizes', 'Material', 'In the box', 'Filters it takes', 'Warranty'],
      useTitle: 'How to use and care', use: [['Brewing', null], ['Cleaning', null]], faq: [['Which size should I choose?', null], ['Are spare parts available?', null]] },
    tools: { name: 'Barista tools and parts', specs: ['Brand', 'Models or sizes', 'Material', 'Fits', 'In the box'],
      useTitle: 'How to use and care', use: [['Use', null], ['Cleaning', null]], faq: [['Will it fit my machine?', null]] },
    flasks: { name: 'Flasks and drinkware', specs: ['Brand', 'Capacity', 'Colours', 'Material', 'Keeps drinks hot for', 'In the box'],
      useTitle: 'Care', use: [['Cleaning', null], ['Dishwasher', null]], faq: [['How long does it keep drinks hot?', null]] },
    packaging: { name: 'Cups and packaging', specs: ['Sizes', 'Colours or options', 'Pack quantity', 'Material'],
      useTitle: 'Good to know', use: [['Use with', null], ['Storage', null]], faq: [['Do the lids fit?', null], ['Can they be printed with my logo?', null]] },
    cleaning: { name: 'Cleaning products', specs: ['Brand', 'Products in the range', 'Used for', 'Pack sizes', 'Safety information'],
      useTitle: 'How to use', use: [['Dosage', null], ['How often', null], ['Safety', null]], faq: [['Which product do I need?', null], ['Is it safe for my machine?', null]] },
    machine: { name: 'Coffee machines and dispensing', specs: ['Brand', 'Type', 'Capacity', 'Power', 'Water connection', 'Dimensions and weight', 'In the box', 'Warranty'],
      useTitle: 'Installation and service', use: [['Installation', null], ['Daily cleaning', null], ['Servicing', null]], faq: [['Do you install it?', null], ['Which parts and cleaning products fit?', null]] },
    analyser: { name: 'Roasting and measuring equipment', specs: ['Brand', 'Measures', 'Accuracy', 'Power', 'Connectivity', 'In the box', 'Warranty'],
      useTitle: 'Setup and calibration', use: [['Setup', null], ['Calibration', null]], faq: [['Which software does it work with?', null], ['Is training included?', null]] }
  };
  const bean = (origin, processing, roast, body, notes, extra) => ['coffee', Object.assign({ 'Origin or blend': origin, 'Processing': processing, 'Roast': roast, 'Body': body, 'Tasting notes': notes }, extra)];
  const pod = (origin, roast, body, notes, extra) => ['pods', Object.assign({ 'Origin or blend': origin, 'Roast': roast, 'Body': body, 'Tasting notes': notes, 'Capsule system': 'Nespresso compatible', 'Capsules per pack': '20 and 100 printed on the pack' }, extra)];
  const PRODUCTS = {
    "brazil-coffee": ["coffee", {"Origin or blend": "Brazil, Cerrado", "Processing": "Natural", "Variety": "Catuai", "Altitude": "950 m", "Harvest": "May to September", "Roast": "Full City Roast", "Body": "Full", "Tasting notes": "Caramelised brown sugar and roasted nut", "SCA score": "81", "Pack sizes": "250g, 500g, 1kg", "Grind options": "Beans, Filter, Espresso", "Brew methods": "French press, percolator, AeroPress, espresso pot, Chemex, V60 pour over, syphon, espresso machine, bean-to-cup"}],
    "valentia-vienna-coffee": ["coffee", {"Origin or blend": "Papua New Guinea and Ethiopia Guji", "Processing": "Washed and natural", "Altitude": "1700 to 1950 m", "Roast": "Vienna Roast", "Body": "Full", "Tasting notes": "Dark chocolate, molasses sweetness", "SCA score": "84", "Pack sizes": "250g, 500g, 1kg", "Grind options": "Beans, Filter, Espresso"}],
    "tanzania-natural": ["coffee", {"Origin or blend": "Tanzania, Mbeya, Utengule Coffee Estate", "Processing": "Honey", "Variety": "SL28, Catuai, R11", "Altitude": "1400 m", "Harvest": "May to November", "Roast": "City Roast", "Body": "Medium", "Tasting notes": "Stone fruit and peach", "SCA score": "84", "Pack sizes": "250g, 500g", "Grind options": "Beans, Filter, Espresso"}],
    "nettari-gourmet-syrup": ["pantry", {"Brand": "Nettari", "Flavours or types": "Many flavours, for example hazelnut, caramel, vanilla, chocolate and fruit flavours", "Pack sizes": "250ml, 750ml"}],
    "nettari-fruit-puree": ["pantry", {"Brand": "Nettari", "Flavours or types": "Kiwi, mango, mixed berry, passion fruit, peach, pina colada, raspberry, strawberry", "Pack sizes": "250ml, 1 litre"}],
    "bean-authentic-syrup": ["pantry", {"Brand": "Bean Authentic", "Flavours or types": "Hazelnut, American fudge, salted caramel, vanilla"}],
    "nettari-milkshakes": ["pantry", {"Brand": "Nettari", "Flavours or types": "Banana, bubblegum, chocolate, creme soda, lime, strawberry, cherry melon, peanut butter", "Pack sizes": "750ml, 5 litre"}],
    "nettari-dispenser-pump": ["tools", {"Brand": "Nettari", "Models or sizes": "5ml, 10ml, 15ml (puree only)"}],
    "milk-powder-1kg": ["pantry", {"Pack sizes": "1 kg"}],
    "cream-bomb-10s": ["pantry", {"Pack sizes": "Pack of 10"}],
    "hario-v60-filters": ["tools", {"Brand": "Hario", "Models or sizes": "01, 02, 03; 100 per pack"}],
    "mocca-filter-papers": ["tools", {"Models or sizes": "1x4, 40 per pack"}],
    "thermometer-sticker": ["tools", {}],
    "double-wall-paper-cups": ["packaging", {"Sizes": "100ml, 250ml, 350ml, 500ml", "Colours or options": "Black, white, kraft, red, turquoise, yellow", "Pack quantity": "25 or 500"}],
    "carrier-tray": ["packaging", {"Sizes": "2 cup, 4 cup", "Pack quantity": "180"}],
    "birchwood-spoon": ["packaging", {"Sizes": "16 cm", "Pack quantity": "100", "Material": "Birchwood"}],
    "paper-film-coffee-spill": ["packaging", {"Pack quantity": "500"}],
    "sanremo-zoe-2gr": ["machine", {"Brand": "Sanremo", "Type": "Espresso machine, 2 group"}],
    "mythos-phoenix-2gr-gas": ["machine", {"Brand": "Mythos", "Type": "Espresso machine, 2 group automatic, gas"}],
    "mythos-phoenix-2gr": ["machine", {"Brand": "Mythos", "Type": "Espresso machine, 2 group automatic"}],
    "mythos-titan-2gr": ["machine", {"Brand": "Mythos"}],
    "casadio-nettuno": ["machine", {"Brand": "Casadio", "Type": "1 group or 2 group"}],
    "ceado-rev-titan": ["machine", {"Brand": "Ceado"}],
    "hey-cafe-buddy-grinder": ["machine", {"Brand": "Hey Cafe", "Type": "Grinder"}],
    "cinoart-pt2-tamper": ["machine", {"Brand": "Cinoart", "Type": "Automatic tamper"}],
    "percolator-15lt": ["machine", {"Type": "Percolator", "Capacity": "15 litre"}],
    "shg902-blender": ["machine", {"Type": "Blender with sound proof cover", "Capacity": "1.5 litre"}],
    "ipak-versatile-pro": ["machine", {"Brand": "iPak", "Type": "Automatic sealing machine"}],
    "grinder-cleaner-pellets": ["cleaning", {"Products in the range": "Grinder cleaner pellets", "Used for": "Cleaning coffee grinders", "Pack sizes": "450g"}],
    'vreugde-coffee': [(bean('Papua New Guinea and Tanzania Utengule', 'Washed and honey', 'City Roast', 'Medium', 'Creamy milk chocolate with a hint of prunes', { 'Altitude': '1500 to 1700 m', 'SCA score': '83' }))[0], Object.assign({}, (bean('Papua New Guinea and Tanzania Utengule', 'Washed and honey', 'City Roast', 'Medium', 'Creamy milk chocolate with a hint of prunes', { 'Altitude': '1500 to 1700 m', 'SCA score': '83' }))[1], { 'Pack sizes': '250g, 500g, 1kg, 3kg', 'Grind options': 'Beans, Filter, Espresso', 'Brew methods': 'French press, percolator, AeroPress, espresso pot, Chemex, V60 pour over, syphon, espresso machine, bean-to-cup' })],
    'mi-amor-coffee': [(bean('Papua New Guinea, Colombia Hector Rivas, Tanzania Utengule', 'Anaerobic natural, washed and honey', 'City Roast', 'Medium', 'Almonds and passion fruit', { 'Altitude': '1400 to 2000 m', 'SCA score': '85+' }))[0], Object.assign({}, (bean('Papua New Guinea, Colombia Hector Rivas, Tanzania Utengule', 'Anaerobic natural, washed and honey', 'City Roast', 'Medium', 'Almonds and passion fruit', { 'Altitude': '1400 to 2000 m', 'SCA score': '85+' }))[1], { 'Pack sizes': '250g, 500g, 1kg, 3kg', 'Grind options': 'Beans, Filter, Espresso', 'Brew methods': 'French press, percolator, AeroPress, espresso pot, Chemex, V60 pour over, syphon, espresso machine, bean-to-cup' })],
    'imani-coffee': [(bean('Papua New Guinea, Brazil Cerrado, Tanzania Utengule', 'Washed, sundried and honey', 'Full City Roast', 'Full', 'Nutty dark chocolate with stewed fruit sweetness', { 'Altitude': '1400 to 2000 m', 'SCA score': '83' }))[0], Object.assign({}, (bean('Papua New Guinea, Brazil Cerrado, Tanzania Utengule', 'Washed, sundried and honey', 'Full City Roast', 'Full', 'Nutty dark chocolate with stewed fruit sweetness', { 'Altitude': '1400 to 2000 m', 'SCA score': '83' }))[1], { 'Pack sizes': '250g, 500g, 1kg, 3kg', 'Grind options': 'Beans, Filter, Espresso' })],
    'gracia-coffee': [(bean('Papua New Guinea and Tanzania Utengule', 'Washed and honey', 'City Roast', 'Full', 'Dark chocolate with brown sugar molasses', { 'Altitude': '1500 to 1700 m', 'SCA score': '84' }))[0], Object.assign({}, (bean('Papua New Guinea and Tanzania Utengule', 'Washed and honey', 'City Roast', 'Full', 'Dark chocolate with brown sugar molasses', { 'Altitude': '1500 to 1700 m', 'SCA score': '84' }))[1], { 'Pack sizes': '250g, 500g, 1kg, 3kg', 'Grind options': 'Beans, Filter, Espresso', 'Brew methods': 'French press, percolator, AeroPress, espresso pot, Chemex, V60 pour over, syphon, espresso machine, bean-to-cup' })],
    'deluxe-gourmet-coffee': [(bean('Blend (origins not printed)', '', 'Full City+ Roast', 'Medium', 'Chocolate with hints of floral', { 'Pack sizes': '1 kg and 3 kg on the label' }))[0], Object.assign({}, (bean('Blend (origins not printed)', '', 'Full City+ Roast', 'Medium', 'Chocolate with hints of floral', { 'Pack sizes': '1 kg and 3 kg on the label' }))[1], { 'Pack sizes': '250g, 500g, 1kg, 3kg', 'Grind options': 'Beans, Filter, Espresso' })],
    'decaf-ethiopia-sugarcane-coffee': [(bean('Ethiopia, Wallaga (Lekempti)', 'Natural, sugar cane decaf', 'City Roast', 'Full', 'Well balanced, citrus and juicy', { 'Variety': 'Heirloom', 'Altitude': '1500 to 2200 m', 'Harvest': 'October to January' }))[0], Object.assign({}, (bean('Ethiopia, Wallaga (Lekempti)', 'Natural, sugar cane decaf', 'City Roast', 'Full', 'Well balanced, citrus and juicy', { 'Variety': 'Heirloom', 'Altitude': '1500 to 2200 m', 'Harvest': 'October to January' }))[1], { 'Pack sizes': '250g, 500g, 1kg', 'Grind options': 'Beans, Filter, Espresso' })],
    'decaf-colombia-coffee': [(bean('Colombia', 'Sparkling water decaf', 'City Roast', 'Slim', 'Floral and fruity with chocolate', { 'Variety': 'Various', 'Altitude': '1800 m', 'Harvest': 'February', 'SCA score': '82' }))[0], Object.assign({}, (bean('Colombia', 'Sparkling water decaf', 'City Roast', 'Slim', 'Floral and fruity with chocolate', { 'Variety': 'Various', 'Altitude': '1800 m', 'Harvest': 'February', 'SCA score': '82' }))[1], { 'Pack sizes': '250g, 500g, 1kg', 'Grind options': 'Beans, Filter, Espresso', 'Brew methods': 'French press, percolator, AeroPress, espresso pot, Chemex, V60 pour over, syphon, espresso machine, bean-to-cup' })],
    'decaf-ethiopia-swiss-water-coffee': bean('Ethiopia Sidamo', 'Swiss Water decaf', '', 'Full', 'Well balanced, citrus and juicy', { 'SCA score': '84+' }),
    'guatemala-washed-coffee': [(bean('Guatemala, Barillas Estate, Fraijanes Plateau', 'Fully washed', 'City Roast', 'Medium-full', 'Chocolate with a slight floral sweetness', { 'Variety': 'Centroamericano H1', 'Altitude': '1650 m', 'Harvest': 'November to April', 'SCA score': '83.5', 'Pack sizes': '1 kg on the label' }))[0], Object.assign({}, (bean('Guatemala, Barillas Estate, Fraijanes Plateau', 'Fully washed', 'City Roast', 'Medium-full', 'Chocolate with a slight floral sweetness', { 'Variety': 'Centroamericano H1', 'Altitude': '1650 m', 'Harvest': 'November to April', 'SCA score': '83.5', 'Pack sizes': '1 kg on the label' }))[1], { 'Pack sizes': '250g, 500g, 1kg', 'Grind options': 'Beans, Filter, Espresso' })],
    'guatemala-natural-250gr': [(bean('Guatemala, Barillas estate, Fraijanes Plateau', 'Natural', 'City Roast', 'Full', 'Wild ferment, candy floss', { 'Variety': 'Centroamericano H1', 'Altitude': '1650 m', 'Harvest': 'November to April', 'SCA score': '85.5' }))[0], Object.assign({}, (bean('Guatemala, Barillas estate, Fraijanes Plateau', 'Natural', 'City Roast', 'Full', 'Wild ferment, candy floss', { 'Variety': 'Centroamericano H1', 'Altitude': '1650 m', 'Harvest': 'November to April', 'SCA score': '85.5' }))[1], { 'Pack sizes': '250g' })],
    'guatemala-natural-finca-250gr': bean('Guatemala', 'Natural', '', '', '', { 'Pack sizes': '250g' }),
    'pods-colombia': [(pod('Colombia Excelso', 'City Roast', 'Slim', 'Floral and fruity with chocolate'))[0], Object.assign({}, (pod('Colombia Excelso', 'City Roast', 'Slim', 'Floral and fruity with chocolate'))[1], { 'Capsules per pack': '20 or 100' })],
    'pods-imani': [(pod('iMANI Blend', 'Full City Roast', 'Full', 'Nutty dark chocolate and stewed fruit sweetness'))[0], Object.assign({}, (pod('iMANI Blend', 'Full City Roast', 'Full', 'Nutty dark chocolate and stewed fruit sweetness'))[1], { 'Capsules per pack': '20 or 100' })],
    'pods-mixed-variety': [(pod('iMANI Blend and Colombia Excelso', 'Full City (iMANI), City (Colombia)', 'Full (iMANI), slim (Colombia)', 'See the iMANI and Colombia pods'))[0], Object.assign({}, (pod('iMANI Blend and Colombia Excelso', 'Full City (iMANI), City (Colombia)', 'Full (iMANI), slim (Colombia)', 'See the iMANI and Colombia pods'))[1], { 'Capsules per pack': '20 or 100' })],
    'pods-decaf': ['pods', {}],
    'hot-choc-powders': ['pantry', { 'Brand': 'Bean Authentic', 'Flavours or types': 'Milk, dark, white', 'Pack sizes': '500g, 1kg, 2kg, 5kg', 'Ingredients': 'Dark and white from the label', 'Allergens': 'Milk' }],
    'instabean-powder-blends-1kg': ['pantry', { 'Brand': 'Instabean', 'Flavours or types': 'Caramel, coffee, coffee sugar free, easy chino, indulgent chocolate, pistachio, salted caramel, vanilla, vanilla milkshake, white chocolate, yogurt', 'Pack sizes': '1 kg' }],
    'spicy-chai': ['pantry', { 'Brand': 'Bean Authentic', 'Flavours or types': 'Spicy chai, chai latte, extra spicy chai', 'Pack sizes': '250g, 500g, 1kg, 2kg, 5kg', 'Ingredients': 'Spicy chai: milk creamer, whey powder, sugar, ground spices', 'Allergens': 'Milk (spicy chai label)' }],
    'coffee-freezo': ['pantry', { 'Brand': 'Bean Authentic', 'Pack sizes': '250g, 500g, 1kg, 2kg, 5kg', 'Ingredients': 'Milk creamer, whey powder, sugar, cocoa, coffee, salt', 'Allergens': 'Milk' }],
    'instant-foamer-250g': ['pantry', { 'Brand': 'Instabean', 'Flavours or types': 'Foaming agent for sours and fizz cocktails', 'Pack sizes': '250g', 'Ingredients': 'Inulin, egg albumen solids (egg), acidity regulator, foaming agent', 'Allergens': 'Egg. Made in a factory that uses milk derivatives, soya, gluten and egg' }],
    'alternative-milk-vegan-1lt': ['pantry', { 'Brand': 'Buttanut and Giraf', 'Flavours or types': 'Almond (sweetened or unsweetened), oat, macadamia (original, unsweetened, vanilla), macadamia oat', 'Pack sizes': '1 litre' }],
    'rooibos-tea': ['pantry', { 'Brand': 'Bean Authentic', 'Flavours or types': 'Ground rooibos espresso, Nespresso-compatible capsules', 'Pack sizes': 'Ground 250g or 1kg; capsules 20 or 100', 'Ingredients': '100% organic rooibos, naturally caffeine free', 'Allergens': 'None' }],
    'honey-craft-squeez-1kg': ['pantry', { 'Brand': 'Honey Craft', 'Pack sizes': '1 kg squeeze pack' }],
    'sweetener-sachet-ba-1000': ['pantry', { 'Flavours or types': 'Sweetener sachets', 'Pack sizes': '1000 per box' }],
    'sugar-tubes-white-1000': ['pantry', { 'Flavours or types': 'White sugar tubes', 'Pack sizes': '1000 per box' }],
    'sugar-tubes-brown-1000': ['pantry', { 'Flavours or types': 'Brown sugar tubes', 'Pack sizes': '1000 per box' }],
    'aeropress': ['brew', { 'Brand': 'AeroPress', 'Models or sizes': 'Original, Go, Clear; filters (100) and spare rubber plunger' }],
    'coffee-plunger': ['brew', { 'Models or sizes': '350ml, 600ml, 800ml' }],
    'milk-pitcher': ['tools', { 'Models or sizes': '350ml, 600ml, 1 litre, 1.5 litre. 600ml also in white, black, blue, turquoise, purple, green, grey, multi colour, or with thermometer' }],
    'measure-s-s-espresso-90mm': ['tools', { 'Models or sizes': '90 mm', 'Material': 'Stainless steel' }],
    'brew-coffee-timer-scale-lithium': ['tools', { 'Models or sizes': 'Lithium version, with timer' }],
    'lebrew-burrs': ['tools', { 'Brand': 'LeBrew', 'Models or sizes': '64, 65, 78 and 83mm', 'Material': 'TiAlN-coated DC53 steel, 60-62 HRC', 'Fits': 'Mahlkonig E65S, Anfim Luna (tested by LeBrew)' }],
    'stainless-steel-blind-filter': ['tools', { 'Material': 'Stainless steel' }],
    'espresso-puk-screen': ['tools', {}], 'dosing-ring': ['tools', {}], 'brush-grouphead-each': ['tools', {}],
    'coffee-filters-1-pk-of-250-each': ['tools', { 'Models or sizes': 'Pack of 250' }],
    'tamper-matts': ['tools', { 'Models or sizes': 'Single or double mat with corner' }],
    'coffee-distributor': ['tools', { 'Models or sizes': 'Macaron, coffee needle, needle gears, rotary magnetic needle; 51, 53 and 58mm' }],
    'tamper': ['tools', { 'Models or sizes': 'Brewtool, dynamometric, wooden, plastic black, Macaron, distributor and tamper set; 51, 53 and 58mm' }],
    'macaron-tamper-distributor': ['tools', { 'Models or sizes': '51, 53 and 58mm' }],
    'lizzard-flasks': [(['flasks', { 'Brand': 'Lizzard', 'Capacity': '200ml to 1200ml', 'Colours': 'Black and white' }])[0], Object.assign({}, (['flasks', { 'Brand': 'Lizzard', 'Capacity': '200ml to 1200ml', 'Colours': 'Black and white' }])[1], { 'Capacity': '200, 360, 415, 480, 500, 650 and 1200ml' })],
    'vacuum-pump-flask-2-2lt-s-steel': ['flasks', { 'Capacity': '2.2 litre', 'Material': 'Stainless steel' }],
    'vacuum-pump-flask-3-5lt-s-steel': ['flasks', { 'Capacity': '3.5 litre', 'Material': 'Stainless steel' }],
    'caffenu-detergents': [(['cleaning', { 'Brand': 'Caffenu', 'Products in the range': 'Acidic milk cleaner, alkaline milk cleaner, cleaning tablets, detergent', 'Used for': 'Coffee equipment' }])[0], Object.assign({}, (['cleaning', { 'Brand': 'Caffenu', 'Products in the range': 'Acidic milk cleaner, alkaline milk cleaner, cleaning tablets, detergent', 'Used for': 'Coffee equipment' }])[1], { 'Pack sizes': '1L, 2.5g (60), 450g, 900g' })],
    'wega-rover': ['machine', { 'Brand': 'Wega', 'Type': 'Espresso machine' }],
    'mythos-iris-machine': ['machine', { 'Brand': 'Mythos', 'Type': 'One-touch bean-to-cup, 7-inch touch screen, silent grinder', 'Capacity': '750g bean hopper, 3L water tank, 20+ selections, around 60 cups a day' }],
    'flojet-dispensing-system': ['machine', { 'Brand': 'Flojet', 'Type': 'Dispensing system' }],
    'lebrew-roast-see-next': ['analyser', { 'Brand': 'LeBrew', 'Measures': 'Roast degree, with real-time roast profiling camera' }],
    'lebrew-roast-see-fusion': ['analyser', { 'Brand': 'LeBrew', 'Measures': 'Agtron profile, moisture, density' }],
    'lebrew-brewmaster-thermo': ['analyser', { 'Brand': 'LeBrew', 'Measures': 'Brew temperature' }]
  };
  // Draft search settings from the staging sheet: title, summary, photo description, category. Not yet approved.
  const SEO = {
    "lebrew-burrs": ["LeBrew HyperBurrs 64, 65, 78 and 83mm | WOSC", "LeBrew HyperBurrs for grinders in 64, 65, 78 and 83mm, made from TiAlN-coated DC53 steel at 60-62 HRC. Order online from WOSC, South Africa.", "LeBrew HyperBurrs grinder burrs", "Commercial Equipment, Roast Analysis & QC (LeBrew)"],
    "lebrew-roast-see-next": ["Lebrew Roast See Next | South Africa | WOSC", "", "LeBrew Roast See Next", "Commercial Equipment, Roast Analysis & QC (LeBrew)"],
    "lebrew-roast-see-fusion": ["LeBrew RoastSee Fusion Roast Analyzer | WOSC", "LeBrew RoastSee Fusion analyzer: one system for Agtron profiling, moisture verification and density calculation. Order online from WOSC, South Africa.", "LeBrew RoastSee Fusion roast analyzer", "Commercial Equipment, Roast Analysis & QC (LeBrew)"],
    "lebrew-brewmaster-thermo": ["LeBrew BrewMaster Thermo Temperature Analyzer | WOSC", "LeBrew BrewMaster Thermo temperature analyzer: high-precision thermal tracking for every stage of your brew. Order online from WOSC, South Africa.", "LeBrew BrewMaster Thermo temperature analyzer", "Commercial Equipment, Roast Analysis & QC (LeBrew)"],
    "lizzard-flasks": ["Lizzard Flasks 200ml to 1200ml | WOSC", "Lizzard flasks from 200ml to 1200ml, in black and white. Order online in South Africa from WOSC.", "Lizzard flask", "Coffee Gear, Flasks & Airpots"],
    "instabean-powder-blends-1kg": ["Instabean Powder Blends, 11 Flavours | WOSC", "Instabean powder blends in 11 flavours including caramel, coffee, pistachio, vanilla and yogurt. 1 kg packs. Order online in South Africa from WOSC.", "Instabean powder blend, 1 kg", "Pantry & Hot Drinks, Hot Chocolate, Chai & Powders"],
    "milk-pitcher": ["Milk Pitchers 350ml to 1.5L | South Africa | WOSC", "Milk pitchers in 350ml, 600ml, 1L and 1.5L sizes, with 600ml in several colours. Order online in South Africa from WOSC.", "Stainless steel milk pitcher", "Coffee Gear, Espresso Tools"],
    "coffee-plunger": ["Coffee Plungers 350ml, 600ml and 800ml | WOSC", "Coffee plungers (French press) in 350ml, 600ml and 800ml sizes. Order online in South Africa from WOSC.", "Coffee plunger", "Coffee Gear, French Press & Plungers"],
    "spicy-chai": ["Spicy Chai, Chai Latte and Extra Spicy | WOSC", "Spicy chai, chai latte and extra spicy chai powders in 250g to 5kg packs. Order online in South Africa from WOSC.", "Spicy chai powder", "Pantry & Hot Drinks, Hot Chocolate, Chai & Powders"],
    "hot-choc-powders": ["Dark, Milk and White Hot Chocolate Powder | WOSC", "Dark, milk and white hot chocolate powders in 500g, 1kg, 2kg and 5kg packs. Order online in South Africa from WOSC.", "Hot chocolate powder", "Pantry & Hot Drinks, Hot Chocolate, Chai & Powders"],
    "coffee-freezo": ["Coffee Freezo Powder 250g to 5kg | WOSC", "Coffee Freezo drink powder in 250g, 500g, 1kg, 2kg and 5kg packs. Order online in South Africa from WOSC.", "Coffee Freezo drink powder", "Pantry & Hot Drinks, Hot Chocolate, Chai & Powders"],
    "vreugde-coffee": ["Vreugde Blend Coffee | City Roast, 83 SCA | WOSC", "Vreugde Blend: medium body, creamy milk chocolate with a hint of prunes. Papua New Guinea and Tanzania Utengule. City Roast, SCA 83. Order online.", "Vreugde Blend coffee bag", "Coffee Beans, Signature Blends"],
    "pods-mixed-variety": ["Variety Pack Nespresso-Compatible Coffee Pods | WOSC", "Variety pack of Nespresso-compatible coffee capsules: iMANI Blend and Colombia Excelso. Order online in South Africa.", "Variety pack of iMANI Blend and Colombia Excelso coffee capsules", "Coffee Beans, Coffee Pods"],
    "pods-imani": ["iMANI Blend Nespresso-Compatible Coffee Pods | WOSC", "iMANI Blend coffee capsules compatible with Nespresso machines. Full body, nutty dark chocolate with stewed fruit sweetness. Full City roast.", "iMANI Blend Nespresso-compatible coffee capsules pouch", "Coffee Beans, Coffee Pods"],
    "pods-decaf": ["Decaf Coffee Pods | World of Specialty Coffee", "Decaf coffee pods from World of Specialty Coffee. Choose your pack size and order online in South Africa.", "Decaf coffee pods", "Coffee Beans, Coffee Pods"],
    "pods-colombia": ["Colombia Excelso Nespresso-Compatible Pods | WOSC", "Colombia Excelso coffee capsules compatible with Nespresso machines. Slim body, floral and fruity with chocolate. City roast. Order online.", "Colombia Excelso Nespresso-compatible coffee capsules pack", "Coffee Beans, Coffee Pods"],
    "mi-amor-coffee": ["Mi Amor Blend Coffee | City Roast, 85+ SCA | WOSC", "Mi Amor Blend: medium body, almonds and passion fruit. Papua New Guinea, Colombia Hector Rivas, Tanzania Utengule. City Roast, SCA 85+.", "Mi Amor Blend coffee bag", "Coffee Beans, Signature Blends"],
    "imani-coffee": ["iMANI Blend Coffee | Full City Roast, 83 SCA | WOSC", "iMANI Blend: full body, nutty dark chocolate with stewed fruit sweetness. Papua New Guinea, Brazil Cerrado, Tanzania Utengule. Full City Roast.", "iMANI Blend coffee bag", "Coffee Beans, Signature Blends"],
    "gracia-coffee": ["Gracia Blend Coffee | City Roast, 84 SCA | WOSC", "Gracia Blend: full body, dark chocolate with brown sugar molasses. Papua New Guinea and Tanzania Utengule, City Roast, SCA 84. Order online.", "Gracia Blend coffee bag", "Coffee Beans, Signature Blends"],
    "deluxe-gourmet-coffee": ["Gourmet Deluxe Blend Coffee, Full City+ Roast | WOSC", "Gourmet Deluxe Blend: a Full City+ roast with medium body, chocolate and hints of floral. Whole bean or ground, online.", "Gourmet Deluxe Blend coffee label", "Coffee Beans, Signature Blends"],
    "decaf-ethiopia-sugarcane-coffee": ["Ethiopia Lekempti Decaf Coffee Beans | WOSC", "Ethiopia Lekempti decaf from Wallaga, sugar cane process. Full body, well balanced, citrus and juicy. City roast. Whole beans or ground, online.", "Ethiopia Lekempti Decaf coffee label", "Coffee Beans, Decaf"],
    "decaf-colombia-coffee": ["Colombia Decaf Coffee Beans, City Roast | WOSC", "Colombia decaf coffee, sparkling water process. City roast, slim body, floral and fruity with chocolate. SCA 82. Whole beans or ground, online.", "Bean Authentic Colombia Decaf coffee bag", "Coffee Beans, Decaf"],
    "alternative-milk-vegan-1lt": ["Alternative Milk 1L: Almond, Oat, Macadamia | WOSC", "Vegan alternative milk in 1 litre packs: Buttanut almond and oat, Giraf macadamia and macadamia oat. Order online in South Africa from WOSC.", "Buttanut and Giraf vegan alternative milk, 1 litre", "Pantry & Hot Drinks, Alternative Milks"],
    "vacuum-pump-flask-2-2lt-s-steel": ["Vacuum Pump Flask 2.2L Stainless Steel | WOSC", "Stainless steel vacuum pump flask, 2.2 litres. Order online from World of Specialty Coffee, South Africa.", "Stainless steel vacuum pump flask, 2.2 litre", "Coffee Gear, Flasks & Airpots"],
    "vacuum-pump-flask-3-5lt-s-steel": ["Vacuum Pump Flask 3.5L Stainless Steel | WOSC", "Stainless steel vacuum pump flask, 3.5 litres. Order online from World of Specialty Coffee, South Africa.", "Stainless steel vacuum pump flask, 3.5 litre", "Coffee Gear, Flasks & Airpots"],
    "stainless-steel-blind-filter": ["Stainless Steel Blind Filter | Espresso | WOSC", "Stainless steel blind filter for cleaning espresso machine group heads. Order online from World of Specialty Coffee, South Africa.", "Stainless steel blind filter for espresso machine cleaning", "Coffee Gear, (other, commercial, later)"],
    "measure-s-s-espresso-90mm": ["Stainless Steel Espresso Measure 90mm | WOSC", "Stainless steel espresso measure, 90 mm. Order online from World of Specialty Coffee, South Africa.", "Stainless steel espresso measure, 90 mm", "Coffee Gear, Espresso Tools"],
    "instant-foamer-250g": ["Instabean Instant Foamer 250g for Cocktails | WOSC", "Instabean instant foamer, 250g: a foaming agent for sours and fizz cocktails. Contains egg. Order from WOSC, Cape Town.", "Instabean instant foamer tub, 250g, back label", "Pantry & Hot Drinks, Hot Chocolate, Chai & Powders"],
    "guatemala-washed-coffee": ["Guatemala Barillas Washed Coffee Beans | WOSC", "Guatemala Barillas fully washed: medium-full body, balanced acidity, chocolate with a floral sweetness. City Roast, SCA 83.5. Order online.", "Guatemala Barillas washed coffee bag", "Coffee Beans, Single Origin"],
    "guatemala-natural-250gr": ["Guatemala Barillas Natural Coffee Beans | WOSC", "Guatemala Barillas natural: full body, wild ferment notes of candy floss. Fraijanes Plateau, 1650 masl, City Roast, SCA 85.5. Order online.", "Guatemala Barillas natural coffee label", "Coffee Beans, Single Origin"],
    "sweetener-sachet-ba-1000": ["Sweetener Sachets, Box of 1000 | WOSC", "Sweetener sachets, 1000 per box, for cafes and offices. Order online in South Africa from WOSC.", "Sweetener sachets, 1000 per box", "Pantry & Hot Drinks, Sugar, Sweeteners & Honey"],
    "sugar-tubes-white-1000": ["White Sugar Tubes, Box of 1000 | WOSC", "White sugar tubes, 1000 per box, for cafes and offices. Order online in South Africa from WOSC.", "White sugar tubes, 1000 per box", "Pantry & Hot Drinks, Sugar, Sweeteners & Honey"],
    "sugar-tubes-brown-1000": ["Brown Sugar Tubes, Box of 1000 | WOSC", "Brown sugar tubes, 1000 per box, for cafes and offices. Order online in South Africa from WOSC.", "Brown sugar tubes, 1000 per box", "Pantry & Hot Drinks, Sugar, Sweeteners & Honey"],
    "honey-craft-squeez-1kg": ["Honey Craft Squeeze Honey 1kg | WOSC", "Honey Craft squeeze honey, 1 kg. Order online in South Africa from WOSC.", "Honey Craft squeeze honey, 1 kg", "Pantry & Hot Drinks, Sugar, Sweeteners & Honey"],
    "wega-rover": ["Wega Rover Espresso Machine | South Africa | WOSC", "Wega Rover espresso machine. See the price and order or enquire online from WOSC, South Africa.", "Wega Rover espresso machine", "Commercial Equipment, Espresso Machines"],
    "mythos-iris-machine": ["Mythos Iris One Touch Bean-to-Cup Coffee Machine | WOSC", "Mythos Iris one-touch bean-to-cup coffee machine: 7 inch touch screen, 750g bean hopper, 3L tank, 20+ programmable drinks. Order from WOSC.", "Mythos Iris one touch bean-to-cup coffee machine", "Commercial Equipment, Bean-to-Cup Machines"],
    "flojet-dispensing-system": ["Flojet Dispensing System | South Africa | WOSC", "Flojet dispensing system. Order online in South Africa from WOSC.", "Flojet dispensing system", "Commercial Equipment, Parts, Machine Parts"],
    "espresso-puk-screen": ["Espresso Puck Screen | South Africa | WOSC", "Espresso puck screen for the portafilter. Order online from World of Specialty Coffee, South Africa.", "Espresso puck screen", "Coffee Gear, Espresso Tools"],
    "dosing-ring": ["Espresso Dosing Ring | South Africa | WOSC", "Dosing ring for espresso portafilters. Order online from World of Specialty Coffee, South Africa.", "Espresso dosing ring", "Coffee Gear, Espresso Tools"],
    "coffee-filters-1-pk-of-250-each": ["Coffee Filter Papers, Pack of 250 | WOSC", "Coffee filter papers, 1 pack of 250. Order online from World of Specialty Coffee, South Africa.", "Coffee filter papers, pack of 250", "Coffee Gear, Pour-Over Drippers & Filters"],
    "brush-grouphead-each": ["Group Head Brush | Espresso Cleaning | WOSC", "Group head cleaning brush for espresso machines, sold each. Order online from World of Specialty Coffee, South Africa.", "Espresso machine group head brush", "Coffee Gear, Cleaning & Maintenance"],
    "brew-coffee-timer-scale-lithium": ["Brew Coffee Timer Scale (Lithium) | WOSC", "Brew coffee scale with built-in timer, lithium version. Order online from World of Specialty Coffee, South Africa.", "Brew coffee timer scale, lithium version", "Coffee Gear, Scales, Timers & Thermometers"],
    "aeropress": ["AeroPress Original, Go and Clear | WOSC", "AeroPress Original, Go and Clear coffee makers, plus filters and a spare rubber plunger. Order online in South Africa from WOSC.", "AeroPress coffee maker", "Coffee Gear, AeroPress & Specialty Brewers"],
    "tamper-matts": ["Espresso Tamper Mats, Single and Double | WOSC", "Single and double tamper mats with corner, for the espresso bar. Order online in South Africa from WOSC.", "Espresso tamper mat", "Coffee Gear, Espresso Tools"],
    "rooibos-tea": ["Rooibos Espresso and Rooibos Capsules | WOSC", "100% organic rooibos, ground for espresso-style brewing or in Nespresso-compatible capsules. Order from WOSC, Cape Town.", "Rooibos tea", "Pantry & Hot Drinks, Tea & Infusions"],
    "decaf-ethiopia-swiss-water-coffee": ["Decaf Ethiopia Sidamo Coffee | Swiss Water, 84+ SCA | WOSC", "Swiss Water decaf Ethiopia Sidamo: full body, well balanced, citrus and juicy. 84+ SCA. 250g to 1kg, as whole beans or ground for filter or espresso.", "Decaf Ethiopia Sidamo Swiss Water coffee pack, front; flavour card; pack, back label", "Coffee Beans, Decaf"],
    "coffee-distributor": ["Coffee Distributors 51, 53 and 58mm | WOSC", "Macaron, needle and rotary magnetic needle coffee distributors for 51mm, 53mm and 58mm portafilters. Order online in South Africa from WOSC.", "Coffee distributor for espresso", "Coffee Gear, Espresso Tools"],
    "tamper": ["Espresso Tampers 51, 53 and 58mm | WOSC", "Espresso tampers in 51, 53 and 58mm: Brewtool, dynamometric, wooden, plastic and Macaron distributor models. Order online in South Africa from WOSC.", "Espresso tamper", "Coffee Gear, Espresso Tools"],
    "macaron-tamper-distributor": ["Macaron Tamper Distributor 51, 53, 58mm | WOSC", "Macaron tamper and distributor in 51mm, 53mm and 58mm sizes. Order online in South Africa from WOSC.", "Macaron tamper and distributor", "Coffee Gear, Espresso Tools"],
    "guatemala-natural-finca-250gr": ["Guatemala Natural Finca Coffee Beans 250g | WOSC", "Guatemala Natural Finca coffee beans in a 250g pack from World of Specialty Coffee. Choose your grind and order online in South Africa.", "Pack of Guatemala Natural Finca coffee beans, 250g", "Coffee Beans, Single Origin"],
    "caffenu-detergents": ["Caffenu Milk Cleaners, Tablets and Detergent | WOSC", "Caffenu acidic and alkaline milk cleaners, cleaning tablets and detergent for coffee equipment. Order online in South Africa from WOSC.", "Caffenu detergent", "Cafe Supplies, Cleaning & Consumables"],
    "brazil-coffee": ["Brazil Coffee | WOSC", "Brazil Cerrado single origin, a full-bodied Full City Roast scoring 81 SCA, with caramelised brown sugar and roasted nut. Order from WOSC, Cape Town.", "Brazil Coffee", "Coffee Beans, Single Origin"],
    "valentia-vienna-coffee": ["Valentia Vienna Coffee | WOSC", "Valentia blend, a full-bodied Vienna Roast scoring 84 SCA, with dark chocolate and molasses sweetness. Order from WOSC, Cape Town.", "Valentia Vienna Coffee", "Coffee Beans, Signature Blends"],
    "tanzania-natural": ["Tanzania Natural | WOSC", "Tanzania Utengule single origin, a medium-bodied City Roast scoring 84 SCA, with stone fruit and peach. Order from WOSC, Cape Town.", "Tanzania Natural", "Coffee Beans, Single Origin"],
    "nettari-gourmet-syrup": ["Nettari Gourmet Syrup | WOSC", "Nettari gourmet syrup in many flavours, in 250ml and 750ml bottles. Order from WOSC, Cape Town.", "Nettari Gourmet Syrup", "Cafe Supplies, Syrups, Purees & Dispensers"],
    "nettari-fruit-puree": ["Nettari Fruit Puree | WOSC", "Nettari fruit puree in eight flavours, in 250ml and 1 litre. Order from WOSC, Cape Town.", "Nettari Fruit Puree", "Cafe Supplies, Syrups, Purees & Dispensers"],
    "bean-authentic-syrup": ["Bean Authentic Syrup | WOSC", "Bean Authentic syrup in hazelnut, American fudge, salted caramel and vanilla. Order from WOSC, Cape Town.", "Bean Authentic Syrup", "Cafe Supplies, Syrups, Purees & Dispensers"],
    "nettari-milkshakes": ["Nettari Milkshakes | WOSC", "Nettari milkshake flavours in 750ml and 5 litre. Order from WOSC, Cape Town.", "Nettari Milkshakes", "Cafe Supplies, Syrups, Purees & Dispensers"],
    "nettari-dispenser-pump": ["Nettari Dispenser Pump | WOSC", "Dispenser pump for syrups and purees, in 5ml, 10ml and 15ml (15ml for puree only). Order from WOSC, Cape Town.", "Nettari Dispenser Pump", "Cafe Supplies, Syrups, Purees & Dispensers"],
    "milk-powder-1kg": ["Milk Powder 1 kg | WOSC", "Milk powder in a 1 kg pack. Order from WOSC, Cape Town.", "Milk Powder 1 kg", "Pantry & Hot Drinks, Food & Pantry"],
    "cream-bomb-10s": ["Cream Bomb (10 Pack) | WOSC", "Cream Bomb, pack of 10. Order from WOSC, Cape Town.", "Cream Bomb (10 Pack)", "Coffee Gear, (other, commercial, later)"],
    "hario-v60-filters": ["Hario V60 Filters (100) | WOSC", "Hario V60 paper filters, 100 per pack, in sizes 01, 02 and 03. Order from WOSC, Cape Town.", "Hario V60 Filters (100)", "Coffee Gear, Pour-Over Drippers & Filters"],
    "mocca-filter-papers": ["Mocca Filter Papers 1x4 (40) | WOSC", "Mocca filter papers, size 1x4, 40 per pack. Order from WOSC, Cape Town.", "Mocca Filter Papers 1x4 (40)", "Coffee Gear, Pour-Over Drippers & Filters"],
    "thermometer-sticker": ["Thermometer Sticker | WOSC", "Thermometer sticker. Order from WOSC, Cape Town.", "Thermometer Sticker", "Coffee Gear, Scales, Timers & Thermometers"],
    "double-wall-paper-cups": ["Double Wall Paper Cups | WOSC", "Double wall paper cups in 100ml, 250ml, 350ml and 500ml, in packs of 25 or 500. Order from WOSC, Cape Town.", "Double Wall Paper Cups", "Cafe Supplies, Cups, Lids & Straws"],
    "carrier-tray": ["Carrier Tray (180) | WOSC", "Cup carrier trays for 2 or 4 cups. Order from WOSC, Cape Town.", "Carrier Tray (180)", "Cafe Supplies, Packaging"],
    "birchwood-spoon": ["Birchwood Spoon 16 cm (100) | WOSC", "Birchwood spoons, 16 cm, 100 per pack. Order from WOSC, Cape Town.", "Birchwood Spoon 16 cm (100)", "Cafe Supplies, Cups, Lids & Straws"],
    "paper-film-coffee-spill": ["Paper Film Coffee Spill (500) | WOSC", "Paper film for coffee spills, 500 per pack. Order from WOSC, Cape Town.", "Paper Film Coffee Spill (500)", "Coffee Gear, Cleaning & Maintenance"],
    "sanremo-zoe-2gr": ["Sanremo Zoe 2 Group | WOSC", "Sanremo Zoe two group espresso machine. Order from WOSC, Cape Town.", "Sanremo Zoe 2 Group", "Commercial Equipment, Espresso Machines"],
    "mythos-phoenix-2gr-gas": ["Mythos Phoenix 2 Group Auto Gas | WOSC", "Mythos Phoenix two group automatic espresso machine, gas model. Order from WOSC, Cape Town.", "Mythos Phoenix 2 Group Auto Gas", "Commercial Equipment, Espresso Machines"],
    "mythos-phoenix-2gr": ["Mythos Phoenix 2 Group Auto | WOSC", "Mythos Phoenix two group automatic espresso machine. Order from WOSC, Cape Town.", "Mythos Phoenix 2 Group Auto", "Commercial Equipment, Espresso Machines"],
    "mythos-titan-2gr": ["Mythos Titan 2 Group | WOSC", "Mythos Titan two group. Order from WOSC, Cape Town.", "Mythos Titan 2 Group", ""],
    "casadio-nettuno": ["Casadio Nettuno | WOSC", "Casadio Nettuno, in one or two group. Order from WOSC, Cape Town.", "Casadio Nettuno", "Commercial Equipment, Espresso Machines"],
    "ceado-rev-titan": ["Ceado Rev Titan ODG | WOSC", "Ceado Rev Titan ODG. Order from WOSC, Cape Town.", "Ceado Rev Titan ODG", "Commercial Equipment, Commercial Grinders"],
    "hey-cafe-buddy-grinder": ["Hey Cafe Buddy Grinder | WOSC", "Hey Cafe Buddy grinder. Order from WOSC, Cape Town.", "Hey Cafe Buddy Grinder", "Commercial Equipment, Commercial Grinders"],
    "cinoart-pt2-tamper": ["Cinoart PT2 Automatic Tamper | WOSC", "Cinoart PT2 automatic tamper. Order from WOSC, Cape Town.", "Cinoart PT2 Automatic Tamper", "Commercial Equipment, Automatic Tampers & Packaging"],
    "percolator-15lt": ["Percolator 15 L | WOSC", "15 litre percolator. Order from WOSC, Cape Town.", "Percolator 15 L", "Commercial Equipment, Batch Brew & Hot Water"],
    "shg902-blender": ["SHG902 Blender with Sound Cover 1.5 L | WOSC", "SHG902 blender with sound proof cover, 1.5 litre. Order from WOSC, Cape Town.", "SHG902 Blender with Sound Cover 1.5 L", "Commercial Equipment, Blenders"],
    "ipak-versatile-pro": ["iPak Versatile Pro Automatic | WOSC", "iPak Versatile Pro automatic sealing machine. Order from WOSC, Cape Town.", "iPak Versatile Pro Automatic", "Commercial Equipment, Automatic Tampers & Packaging"],
    "grinder-cleaner-pellets": ["Grinder Cleaner Pellets 450 g | WOSC", "Grinder cleaner pellets, 450g. Order from WOSC, Cape Town.", "Grinder Cleaner Pellets 450 g", "Coffee Gear, Cleaning & Maintenance"]
  };
  const NAMES = {"lebrew-burrs": "LeBrew Burrs", "lebrew-roast-see-next": "LeBrew RoastSee Next", "lebrew-roast-see-fusion": "LeBrew RoastSee Fusion", "lebrew-brewmaster-thermo": "LeBrew BrewMaster Thermo", "lizzard-flasks": "Lizzard Flasks", "instabean-powder-blends-1kg": "Instabean Powder Blends 1 kg", "milk-pitcher": "Milk Pitcher", "coffee-plunger": "Coffee Plunger", "spicy-chai": "Spicy Chai", "hot-choc-powders": "Hot Choc Powders", "coffee-freezo": "Coffee Freezo", "vreugde-coffee": "Vreugde Coffee", "pods-mixed-variety": "Pods Mixed Variety", "pods-imani": "Pods Imani", "pods-decaf": "Pods Decaf", "pods-colombia": "Pods Colombia", "mi-amor-coffee": "Mi Amor Coffee", "imani-coffee": "Imani Coffee", "gracia-coffee": "Gracia Coffee", "deluxe-gourmet-coffee": "Deluxe Gourmet Coffee", "decaf-ethiopia-sugarcane-coffee": "Decaf Ethiopia Sugarcane Coffee", "decaf-colombia-coffee": "Decaf Colombia Coffee", "alternative-milk-vegan-1lt": "Alternative Milk (Vegan) 1 L", "vacuum-pump-flask-2-2lt-s-steel": "Vacuum Pump Flask 2.2 L Stainless Steel", "vacuum-pump-flask-3-5lt-s-steel": "Vacuum Pump Flask 3.5 L Stainless Steel", "stainless-steel-blind-filter": "Stainless Steel Blind Filter", "measure-s-s-espresso-90mm": "Stainless Steel Espresso Measure 90 mm", "instant-foamer-250g": "Instant Foamer 250 g", "guatemala-washed-coffee": "Guatemala Washed Coffee", "guatemala-natural-250gr": "Guatemala Natural 250 g", "sweetener-sachet-ba-1000": "Sweetener Sachets BA (1000)", "sugar-tubes-white-1000": "White Sugar Tubes (1000)", "sugar-tubes-brown-1000": "Brown Sugar Tubes (1000)", "honey-craft-squeez-1kg": "Honey Craft Squeeze 1 kg", "wega-rover": "Wega Rover", "mythos-iris-machine": "Mythos Iris", "flojet-dispensing-system": "Flojet Dispensing System", "espresso-puk-screen": "Espresso Puck Screen", "dosing-ring": "Dosing Ring", "coffee-filters-1-pk-of-250-each": "Coffee Filters (Pack of 250)", "brush-grouphead-each": "Group Head Brush", "brew-coffee-timer-scale-lithium": "Brew Coffee Timer Scale (Lithium)", "aeropress": "AeroPress", "tamper-matts": "Tamper Mats", "rooibos-tea": "Rooibos Tea", "decaf-ethiopia-swiss-water-coffee": "Decaf Ethiopia Swiss Water Coffee", "coffee-distributor": "Coffee Distributor", "tamper": "Tamper", "macaron-tamper-distributor": "Macaron Tamper Distributor", "guatemala-natural-finca-250gr": "Guatemala Natural Finca 250 g", "caffenu-detergents": "Caffenu Detergents", "brazil-coffee": "Brazil Coffee", "valentia-vienna-coffee": "Valentia Vienna Coffee", "tanzania-natural": "Tanzania Natural", "nettari-gourmet-syrup": "Nettari Gourmet Syrup", "nettari-fruit-puree": "Nettari Fruit Puree", "bean-authentic-syrup": "Bean Authentic Syrup", "nettari-milkshakes": "Nettari Milkshakes", "nettari-dispenser-pump": "Nettari Dispenser Pump", "milk-powder-1kg": "Milk Powder 1 kg", "cream-bomb-10s": "Cream Bomb (10 Pack)", "hario-v60-filters": "Hario V60 Filters (100)", "mocca-filter-papers": "Mocca Filter Papers 1x4 (40)", "thermometer-sticker": "Thermometer Sticker", "double-wall-paper-cups": "Double Wall Paper Cups", "carrier-tray": "Carrier Tray (180)", "birchwood-spoon": "Birchwood Spoon 16 cm (100)", "paper-film-coffee-spill": "Paper Film Coffee Spill (500)", "sanremo-zoe-2gr": "Sanremo Zoe 2 Group", "mythos-phoenix-2gr-gas": "Mythos Phoenix 2 Group Auto Gas", "mythos-phoenix-2gr": "Mythos Phoenix 2 Group Auto", "mythos-titan-2gr": "Mythos Titan 2 Group", "casadio-nettuno": "Casadio Nettuno", "ceado-rev-titan": "Ceado Rev Titan ODG", "hey-cafe-buddy-grinder": "Hey Cafe Buddy Grinder", "cinoart-pt2-tamper": "Cinoart PT2 Automatic Tamper", "percolator-15lt": "Percolator 15 L", "shg902-blender": "SHG902 Blender with Sound Cover 1.5 L", "ipak-versatile-pro": "iPak Versatile Pro Automatic", "grinder-cleaner-pellets": "Grinder Cleaner Pellets 450 g"};

  const STICKER_STORAGE = 'Store in airtight containers, away from oxygen, heat, sunlight and humidity.';
  // How to use / care text read from pack labels
  const USE = {
    'vreugde-coffee': { Storage: STICKER_STORAGE }, 'mi-amor-coffee': { Storage: STICKER_STORAGE }, 'gracia-coffee': { Storage: STICKER_STORAGE }, 'decaf-colombia-coffee': { Storage: STICKER_STORAGE }, 'brazil-coffee': { Storage: STICKER_STORAGE },
    'pods-imani': { Brewing: 'Press and hold the espresso button for 32 seconds, then release, to set your extraction time.' },
    'pods-mixed-variety': { Brewing: 'Press and hold the espresso button for 32 seconds, then release, to set your extraction time.' },
    'coffee-freezo': { Preparation: 'Cold, 350ml: blend 40g of powder with 120ml milk or a milk alternative and 350ml ice.', Storage: 'Store in a cool, dry place.' },
    'spicy-chai': { Preparation: 'Spicy chai, 350ml. Hot: blend 20g with 350ml milk or a milk alternative. Cold: blend 40g with 120ml and 350ml ice.', Storage: 'Store in a cool, dry place.' },
    'instant-foamer-250g': { Preparation: 'Use 2 bar spoons per drink.', Storage: 'Store in a cool, dry place away from moisture, with the lid tightly sealed.' },
    'rooibos-tea': { Preparation: 'Ground, in a plunger: one rounded tablespoon per cup. Cover with room temperature water, add boiling water, stir, brew 3 minutes and plunge.', Storage: 'Store in a cool, dry place.' }
  };
  // Fields a page needs before it can go live
  const REQUIRED = {
    coffee: ['Origin or blend', 'Roast', 'Body', 'Tasting notes', 'Pack sizes'], pods: ['Origin or blend', 'Roast', 'Body', 'Tasting notes', 'Capsules per pack'],
    pantry: ['Pack sizes', 'Ingredients', 'Allergens'], packaging: ['Sizes', 'Pack quantity', 'Material'], brew: ['Models or sizes', 'Material', 'In the box'], tools: ['Models or sizes', 'Material'], flasks: ['Capacity', 'Material'],
    cleaning: ['Products in the range', 'Used for', 'Pack sizes', 'Safety information'], machine: ['Type', 'Power', 'Water connection', 'In the box', 'Warranty'], analyser: ['Measures', 'Power', 'In the box', 'Warranty']
  };
  const ZERO_PRICE = ['tanzania-natural', 'milk-powder-1kg', 'sanremo-zoe-2gr', 'mythos-phoenix-2gr-gas', 'mythos-phoenix-2gr', 'mythos-titan-2gr', 'casadio-nettuno', 'ceado-rev-titan', 'hey-cafe-buddy-grinder', 'cinoart-pt2-tamper', 'percolator-15lt', 'ipak-versatile-pro', 'guatemala-natural-250gr', 'instant-foamer-250g', 'sweetener-sachet-ba-1000', 'sugar-tubes-white-1000', 'sugar-tubes-brown-1000', 'honey-craft-squeez-1kg', 'wega-rover', 'tamper-matts', 'caffenu-detergents'];
  const UNPUBLISHED = ['pods-decaf', 'mythos-iris-machine', 'decaf-ethiopia-swiss-water-coffee', 'guatemala-natural-finca-250gr'];
  const NO_PHOTO = ['milk-powder-1kg', 'mocca-filter-papers', 'thermometer-sticker', 'paper-film-coffee-spill', 'sanremo-zoe-2gr', 'mythos-phoenix-2gr-gas', 'mythos-phoenix-2gr', 'casadio-nettuno', 'ceado-rev-titan', 'hey-cafe-buddy-grinder', 'percolator-15lt', 'shg902-blender', 'ipak-versatile-pro', 'grinder-cleaner-pellets'];
  // Questions that block the page
  const ASK = {
    "tanzania-natural": ["The product is named \"Natural\" but its label says Honey Process. Which is right?"],
    "thermometer-sticker": ["What is it for, and what comes in the pack?"],
    'hot-choc-powders': ['The milk flavour label photo cannot be read. Please send a clean milk label.', 'Hot drink: the dark label says 350ml of milk, the white label says 250ml. Which is right?'],
    'spicy-chai': ['Only the spicy chai label is in Odoo. Please send the chai latte and extra spicy labels (ingredients and allergens).'],
    'instant-foamer-250g': ['The label says it is a foaming agent for cocktails. Which shop category should it be in?']
  };
  // Worth checking, but the page can go live without it
  const SAME_STICKER = 'Does the coffee back sticker (brew methods and storage) apply to this one too?';
  const BAG = 'Our wording follows the bag, which differs from the current website. Please confirm.';
  const NOTE = {
    "brazil-coffee": ["The bag shows 81 SCA, but the website says only 83+ coffee leaves the roastery."],
    "valentia-vienna-coffee": ["The altitude was read from a small label photo. Please check it.", "Does the coffee back sticker (brew methods and storage) apply to this one too?"],
    "tanzania-natural": ["Does the coffee back sticker (brew methods and storage) apply to this one too?"],
    'vreugde-coffee': [BAG], 'mi-amor-coffee': [BAG], 'gracia-coffee': [BAG], 'imani-coffee': [BAG, SAME_STICKER], 'deluxe-gourmet-coffee': [BAG, SAME_STICKER],
    'decaf-ethiopia-sugarcane-coffee': [SAME_STICKER], 'guatemala-washed-coffee': [SAME_STICKER], 'guatemala-natural-250gr': [SAME_STICKER],
    'decaf-colombia-coffee': ['The bag shows 82 SCA, but the website says only 83+ coffee leaves the roastery.'],
    'pods-imani': ['The label spells "perserverance".'],
    'rooibos-tea': ['The capsule label spells "caffeinee".', 'Odoo has no teabag option, so we removed teabags from the description.'],
    'wega-rover': ['Odoo has the Wega Rover 2-group service kit contents, which could feed the parts section.'],
    'coffee-freezo': ['The label shows 500g, 1kg and 2kg. Odoo also sells 250g and 5kg.']
  };
  const statusOf = pid => {
    const [key, facts] = PRODUCTS[pid];
    const ask = [];
    if (UNPUBLISHED.includes(pid)) ask.push('Not published in Odoo. Should it be sold online?');
    if (ZERO_PRICE.includes(pid)) ask.push('The website shows R 0.00 for this product. What is the price?');
    if (NO_PHOTO.includes(pid)) ask.push('There is no photo on the website. Please send one.');
    const missing = REQUIRED[key].filter(f => !facts[f]);
    if (missing.length) ask.push('We still need: ' + missing.join(', ').toLowerCase() + '.');
    ask.push(...(ASK[pid] || []));
    const count = ask.length - (missing.length ? 1 : 0) + missing.length;
    const level = count === 0 ? 'ready' : count <= 2 ? 'nearly' : 'needs';
    return { id: pid, name: NAMES[pid], template: TEMPLATES[key].name, level, ask, note: NOTE[pid] || [] };
  };
  window.WOSC_STATUS = Object.keys(PRODUCTS).map(statusOf);
  window.WOSC_LEVELS = { ready: 'Ready for sign-off', nearly: 'Nearly ready', needs: 'Needs information' };
  const CONFIRM = ' <strong class="to-confirm">* To be confirmed with WOSC</strong>';
  const ADD = '<span class="to-add">To be added</span>';
  const id = new URLSearchParams(location.search).get('product') || (document.querySelector('#product-page') ? 'wega-rover' : 'vreugde-coffee');
  const entry = PRODUCTS[id];
  const retail = document.querySelector('#retail-product');
  const host = retail || document.querySelector('#product-page');
  if (!entry || !host) return;
  const st = statusOf(id);
  const items = list => '<ul>' + list.map(q => '<li>' + q + '</li>').join('') + '</ul>';
  host.querySelector('.product-top').insertAdjacentHTML('afterend', '<aside class="page-status is-' + st.level + '"><p><strong>' + window.WOSC_LEVELS[st.level] + '</strong> <span>Internal note, not for customers</span></p>' +
    (st.ask.length ? items(st.ask) : '<p>The facts this page needs come from Odoo and the pack labels. The owner still has to approve it.</p>') +
    (st.note.length ? '<p class="page-status-sub">Worth checking</p>' + items(st.note) : '') + '<p><a href="wosc-product-status.html">See all products ↗</a></p></aside>');
  if (document.querySelector('#retail-faq')) return;
  const [key, facts] = entry;
  const t = TEMPLATES[key];
  const list = typeof retailProducts !== 'undefined' ? retailProducts : products;
  const product = list.find(p => p.id === id);
  const [title, summary, alt, category] = SEO[id];
  const seo = [['Search title', title], ['Search summary', summary || ADD], ['Photo description', alt], ['Categories', category], ['Web address', 'Keep the existing one']];
  const rows = pairs => pairs.map(([k, v]) => '<tr><th>' + k + '</th><td>' + v + '</td></tr>').join('');
  const delivery = ['How long does delivery take?', 'Delivery times and areas still need to be set.' + CONFIRM];
  const html =
    '<section class="product-editorial product-about" id="retail-about"><div class="product-about-text"><h2>Description</h2><p>' + product.description + '</p></div>' +
    '<div class="product-about-specs"><h3>Specifications</h3><table class="spec-table"><tbody>' + rows(t.specs.map(f => [f, facts[f] || ADD])) + '</tbody></table></div></section>' +
    '<section class="product-editorial product-fresh" id="retail-care"><h2>' + t.useTitle + '</h2><div class="product-fresh-grid">' +
    t.use.map(([h, p]) => '<div><h3>' + h + '</h3><p>' + ((USE[id] || {})[h] || p || ADD) + '</p></div>').join('') + '</div></section>' +
    '<section class="product-editorial product-faq" id="retail-faq"><h2>Questions</h2>' +
    t.faq.concat([delivery]).map(([q, a]) => '<details><summary>' + q + '</summary><p>' + (a || ADD) + '</p></details>').join('') +
    '<details class="seo-fields"><summary>Template and search settings for Odoo (internal, not shown to customers)</summary><table class="spec-table"><tbody>' + rows([['Template', t.name]].concat(seo)) + '</tbody></table></details></section>';

  host.querySelectorAll('#retail-about, #retail-care').forEach(e => e.remove());
  const next = host.querySelector('.retail-recommendations, #compatible-parts');
  if (next) next.insertAdjacentHTML('beforebegin', html); else host.insertAdjacentHTML('beforeend', html);
})();
