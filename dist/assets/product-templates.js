// One product page template per category. Used by the coffee shop and the equipment product pages.
// A field with no value shows "To be added": that is the list of information to collect for Odoo.
// Values come from the bag labels (coffee_label_facts.csv) and the product options already on this site.
// Pages with their own fuller text (coffee-detail.js, shop-item-detail.js) are left as they are.
(function () {
  const TEMPLATES = {
    coffee: { name: 'Coffee beans', specs: ['Origin or blend', 'Processing', 'Variety', 'Altitude', 'Harvest', 'Roast', 'Body', 'Tasting notes', 'SCA score', 'Pack sizes'],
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
    'vreugde-coffee': bean('Papua New Guinea and Tanzania Utengule', 'Washed and honey', 'City Roast', 'Medium', 'Creamy milk chocolate with a hint of prunes', { 'Altitude': '1500 to 1700 m', 'SCA score': '83' }),
    'mi-amor-coffee': bean('Papua New Guinea, Colombia Hector Rivas, Tanzania Utengule', 'Anaerobic natural, washed and honey', 'City Roast', 'Medium', 'Almonds and passion fruit', { 'Altitude': '1400 to 2000 m', 'SCA score': '85+' }),
    'imani-coffee': bean('Papua New Guinea, Brazil Cerrado, Tanzania Utengule', 'Washed, sundried and honey', 'Full City Roast', 'Full', 'Nutty dark chocolate with stewed fruit sweetness', { 'Altitude': '1400 to 2000 m', 'SCA score': '83' }),
    'gracia-coffee': bean('Papua New Guinea and Tanzania Utengule', 'Washed and honey', 'City Roast', 'Full', 'Dark chocolate with brown sugar molasses', { 'Altitude': '1500 to 1700 m', 'SCA score': '84' }),
    'deluxe-gourmet-coffee': bean('Blend (origins not printed)', '', 'Full City+ Roast', 'Medium', 'Chocolate with hints of floral', { 'Pack sizes': '1 kg and 3 kg on the label' }),
    'decaf-ethiopia-sugarcane-coffee': bean('Ethiopia, Wallaga (Lekempti)', 'Natural, sugar cane decaf', 'City Roast', 'Full', 'Well balanced, citrus and juicy', { 'Variety': 'Heirloom', 'Altitude': '1500 to 2200 m', 'Harvest': 'October to January' }),
    'decaf-colombia-coffee': bean('Colombia', 'Sparkling water decaf', 'City Roast', 'Slim', 'Floral and fruity with chocolate', { 'Variety': 'Various', 'Altitude': '1800 m', 'Harvest': 'February', 'SCA score': '82' }),
    'decaf-ethiopia-swiss-water-coffee': bean('Ethiopia Sidamo', 'Swiss Water decaf', '', 'Full', 'Well balanced, citrus and juicy', { 'SCA score': '84+' }),
    'guatemala-washed-coffee': bean('Guatemala, Barillas Estate, Fraijanes Plateau', 'Fully washed', 'City Roast', 'Medium-full', 'Chocolate with a slight floral sweetness', { 'Variety': 'Centroamericano H1', 'Altitude': '1650 m', 'Harvest': 'November to April', 'SCA score': '83.5', 'Pack sizes': '1 kg on the label' }),
    'guatemala-natural-250gr': bean('Guatemala, Barillas estate, Fraijanes Plateau', 'Natural', 'City Roast', 'Full', 'Wild ferment, candy floss', { 'Variety': 'Centroamericano H1', 'Altitude': '1650 m', 'Harvest': 'November to April', 'SCA score': '85.5' }),
    'guatemala-natural-finca-250gr': bean('Guatemala', 'Natural', '', '', '', { 'Pack sizes': '250g' }),
    'pods-colombia': pod('Colombia Excelso', 'City Roast', 'Slim', 'Floral and fruity with chocolate'),
    'pods-imani': pod('iMANI Blend', 'Full City Roast', 'Full', 'Nutty dark chocolate and stewed fruit sweetness'),
    'pods-mixed-variety': pod('iMANI Blend and Colombia Excelso', 'Full City (iMANI), City (Colombia)', 'Full (iMANI), slim (Colombia)', 'See the iMANI and Colombia pods'),
    'pods-decaf': ['pods', {}],
    'hot-choc-powders': ['pantry', {}],
    'instabean-powder-blends-1kg': ['pantry', { 'Brand': 'Instabean', 'Flavours or types': 'Caramel, coffee, coffee sugar free, easy chino, indulgent chocolate, pistachio, salted caramel, vanilla, vanilla milkshake, white chocolate, yogurt', 'Pack sizes': '1 kg' }],
    'spicy-chai': ['pantry', { 'Flavours or types': 'Spicy chai, chai latte, extra spicy chai', 'Pack sizes': '250g to 5kg' }],
    'coffee-freezo': ['pantry', { 'Pack sizes': '250g, 500g, 1kg, 2kg, 5kg' }],
    'instant-foamer-250g': ['pantry', { 'Pack sizes': '250g' }],
    'alternative-milk-vegan-1lt': ['pantry', { 'Brand': 'Buttanut and Giraf', 'Flavours or types': 'Almond (sweetened or unsweetened), oat, macadamia (original, unsweetened, vanilla), macadamia oat', 'Pack sizes': '1 litre' }],
    'rooibos-tea': ['pantry', { 'Flavours or types': 'Teabags, pods, espresso rooibos', 'Pack sizes': 'Several (list needed)' }],
    'honey-craft-squeez-1kg': ['pantry', { 'Brand': 'Honey Craft', 'Pack sizes': '1 kg squeeze pack' }],
    'sweetener-sachet-ba-1000': ['pantry', { 'Flavours or types': 'Sweetener sachets', 'Pack sizes': '1000 per box' }],
    'sugar-tubes-white-1000': ['pantry', { 'Flavours or types': 'White sugar tubes', 'Pack sizes': '1000 per box' }],
    'sugar-tubes-brown-1000': ['pantry', { 'Flavours or types': 'Brown sugar tubes', 'Pack sizes': '1000 per box' }],
    'aeropress': ['brew', { 'Brand': 'AeroPress', 'Models or sizes': 'Original, Go, Clear; filters (100) and spare rubber plunger' }],
    'coffee-plunger': ['brew', { 'Models or sizes': '350ml, 600ml, 800ml' }],
    'milk-pitcher': ['tools', {}],
    'measure-s-s-espresso-90mm': ['tools', { 'Models or sizes': '90 mm', 'Material': 'Stainless steel' }],
    'brew-coffee-timer-scale-lithium': ['tools', { 'Models or sizes': 'Lithium version, with timer' }],
    'lebrew-burrs': ['tools', { 'Brand': 'LeBrew', 'Models or sizes': '64, 65, 78 and 83mm', 'Material': 'TiAlN-coated DC53 steel, 60-62 HRC' }],
    'stainless-steel-blind-filter': ['tools', { 'Material': 'Stainless steel' }],
    'espresso-puk-screen': ['tools', {}], 'dosing-ring': ['tools', {}], 'brush-grouphead-each': ['tools', {}],
    'coffee-filters-1-pk-of-250-each': ['tools', { 'Models or sizes': 'Pack of 250' }],
    'tamper-matts': ['tools', { 'Models or sizes': 'Single or double mat with corner' }],
    'coffee-distributor': ['tools', { 'Models or sizes': 'Macaron, needle gears, rotary magnetic needle; 51, 53 and 58mm' }],
    'tamper': ['tools', { 'Models or sizes': 'Brewtool, dynamometric, wooden, plastic black, Macaron, distributor and tamper set; 51, 53 and 58mm' }],
    'macaron-tamper-distributor': ['tools', { 'Models or sizes': '51, 53 and 58mm' }],
    'lizzard-flasks': ['flasks', { 'Brand': 'Lizzard', 'Capacity': '200ml to 1200ml', 'Colours': 'Black and white' }],
    'vacuum-pump-flask-2-2lt-s-steel': ['flasks', { 'Capacity': '2.2 litre', 'Material': 'Stainless steel' }],
    'vacuum-pump-flask-3-5lt-s-steel': ['flasks', { 'Capacity': '3.5 litre', 'Material': 'Stainless steel' }],
    'caffenu-detergents': ['cleaning', { 'Brand': 'Caffenu', 'Products in the range': 'Acidic milk cleaner, alkaline milk cleaner, cleaning tablets, detergent', 'Used for': 'Coffee equipment' }],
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
    "instant-foamer-250g": ["Instant Foamer 250g | South Africa | WOSC", "Instant foamer powder, 250 g. Order online in South Africa from WOSC.", "Instant foamer, 250 g", "Pantry & Hot Drinks, Hot Chocolate, Chai & Powders"],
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
    "rooibos-tea": ["Rooibos Tea: Teabags, Pods and Espresso | WOSC", "Rooibos tea as teabags, pods and espresso rooibos, in several pack sizes. Order online in South Africa from WOSC.", "Rooibos tea", "Pantry & Hot Drinks, Tea & Infusions"],
    "decaf-ethiopia-swiss-water-coffee": ["Decaf Ethiopia Sidamo Coffee | Swiss Water, 84+ SCA | WOSC", "Swiss Water decaf Ethiopia Sidamo: full body, well balanced, citrus and juicy. 84+ SCA. 250g to 1kg, as whole beans or ground for filter or espresso.", "Decaf Ethiopia Sidamo Swiss Water coffee pack, front; flavour card; pack, back label", "Coffee Beans, Decaf"],
    "coffee-distributor": ["Coffee Distributors 51, 53 and 58mm | WOSC", "Macaron, needle and rotary magnetic needle coffee distributors for 51mm, 53mm and 58mm portafilters. Order online in South Africa from WOSC.", "Coffee distributor for espresso", "Coffee Gear, Espresso Tools"],
    "tamper": ["Espresso Tampers 51, 53 and 58mm | WOSC", "Espresso tampers in 51, 53 and 58mm: Brewtool, dynamometric, wooden, plastic and Macaron distributor models. Order online in South Africa from WOSC.", "Espresso tamper", "Coffee Gear, Espresso Tools"],
    "macaron-tamper-distributor": ["Macaron Tamper Distributor 51, 53, 58mm | WOSC", "Macaron tamper and distributor in 51mm, 53mm and 58mm sizes. Order online in South Africa from WOSC.", "Macaron tamper and distributor", "Coffee Gear, Espresso Tools"],
    "guatemala-natural-finca-250gr": ["Guatemala Natural Finca Coffee Beans 250g | WOSC", "Guatemala Natural Finca coffee beans in a 250g pack from World of Specialty Coffee. Choose your grind and order online in South Africa.", "Pack of Guatemala Natural Finca coffee beans, 250g", "Coffee Beans, Single Origin"],
    "caffenu-detergents": ["Caffenu Milk Cleaners, Tablets and Detergent | WOSC", "Caffenu acidic and alkaline milk cleaners, cleaning tablets and detergent for coffee equipment. Order online in South Africa from WOSC.", "Caffenu detergent", "Cafe Supplies, Cleaning & Consumables"]
  };
  const CONFIRM = ' <strong class="to-confirm">* To be confirmed with WOSC</strong>';
  const ADD = '<span class="to-add">To be added</span>';
  const id = new URLSearchParams(location.search).get('product') || (document.querySelector('#product-page') ? 'wega-rover' : 'vreugde-coffee');
  const entry = PRODUCTS[id];
  const retail = document.querySelector('#retail-product');
  const host = retail || document.querySelector('#product-page');
  if (!entry || !host || document.querySelector('#retail-faq')) return;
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
    t.use.map(([h, p]) => '<div><h3>' + h + '</h3><p>' + (p || ADD) + '</p></div>').join('') + '</div></section>' +
    '<section class="product-editorial product-faq" id="retail-faq"><h2>Questions</h2>' +
    t.faq.concat([delivery]).map(([q, a]) => '<details><summary>' + q + '</summary><p>' + (a || ADD) + '</p></details>').join('') +
    '<details class="seo-fields"><summary>Template and search settings for Odoo (internal, not shown to customers)</summary><table class="spec-table"><tbody>' + rows([['Template', t.name]].concat(seo)) + '</tbody></table></details></section>';

  host.querySelectorAll('#retail-about, #retail-care').forEach(e => e.remove());
  const next = host.querySelector('.retail-recommendations, #compatible-parts');
  if (next) next.insertAdjacentHTML('beforebegin', html); else host.insertAdjacentHTML('beforeend', html);
})();
