/* Menu data for Baker's Heaven.
   NOTE: prices and any item without a real photo are PLACEHOLDERS for this class project.
   Photos named without the "web-" prefix are real photos of the bakery's work.
   img: null  -> an emoji tile is shown instead (see "ph"). All items now have photos. */
window.MENU = [
  {
    id: 'cakes', name: 'Cakes', emoji: '🎂',
    items: [
      { id: 'pineapple', name: 'Pineapple Eggless Cake', best: true, eggless: true, custom: true,
        desc: 'Soft eggless sponge layered with fresh pineapple and light whipped cream.',
        img: 'images/pineapple-cake.jpg',
        options: [{ label: '500 g', price: 550 }, { label: '1 kg', price: 1000 }, { label: '2 kg', price: 1900 }] },
      { id: 'redvelvet', name: 'Red Velvet Cake', best: true, custom: true,
        desc: 'Moist red velvet layers with silky cream cheese frosting.',
        img: 'images/red-velvet-cake.jpg',
        options: [{ label: '500 g', price: 700 }, { label: '1 kg', price: 1300 }, { label: '2 kg', price: 2500 }] },
      { id: 'rasmalai', name: 'Rasmalai Cake', best: true, custom: true,
        desc: 'Cardamom-scented sponge soaked in rasmalai milk, topped with rose petals and pistachio.',
        img: 'images/rasmalai-cake.jpg',
        options: [{ label: '500 g', price: 750 }, { label: '1 kg', price: 1400 }, { label: '2 kg', price: 2700 }] },
      { id: 'truffle', name: 'Chocolate Truffle Cake', custom: true,
        desc: 'Rich dark chocolate sponge with a glossy ganache drip.',
        img: 'images/web-chocolate-truffle-cake.jpg',
        options: [{ label: '500 g', price: 600 }, { label: '1 kg', price: 1100 }, { label: '2 kg', price: 2100 }] },
      { id: 'berry', name: 'Vanilla Berry Cake', eggless: true, custom: true,
        desc: 'Fluffy vanilla cake with fresh cream and a crown of berries.',
        img: 'images/web-berry-cake.jpg',
        options: [{ label: '500 g', price: 650 }, { label: '1 kg', price: 1200 }, { label: '2 kg', price: 2300 }] },
      { id: 'mango', name: 'Fresh Mango Cake', custom: true,
        desc: 'Seasonal. Soft sponge, natural mango pulp and fresh mango pieces.',
        img: 'images/web-rainbow-layer-cake.jpg',
        options: [{ label: '500 g', price: 700 }, { label: '1 kg', price: 1300 }, { label: '2 kg', price: 2500 }] }
    ]
  },
  {
    id: 'theme', name: 'Theme & Custom Cakes', emoji: '🎨',
    items: [
      { id: 'butterfly', name: 'Butterfly Birthday Cake', best: true, custom: true,
        desc: 'Pastel buttercream with edible-look butterflies and a gold topper.',
        img: 'images/butterfly-cake.jpg',
        options: [{ label: '1 kg', price: 1500 }, { label: '2 kg', price: 2900 }] },
      { id: 'anniv', name: 'Anniversary Floral Cake', custom: true,
        desc: 'Elegant white cake with fresh-look flowers and a "Happy Anniversary" topper.',
        img: 'images/anniversary-cake.jpg',
        options: [{ label: '1 kg', price: 1400 }, { label: '2 kg', price: 2700 }] },
      { id: 'drip', name: 'Pink Drip Cake', custom: true,
        desc: 'Colourful sprinkle cake with a pink drip. Perfect for kids’ parties.',
        img: 'images/web-pink-drip-cake.jpg',
        options: [{ label: '1 kg', price: 1600 }, { label: '2 kg', price: 3100 }] },
      { id: 'custom', name: 'Your Own Design Cake', best: true, custom: true,
        desc: 'Share your Pinterest idea or photo in the notes. We’ll quote and match it. Price shown is the starting price.',
        img: 'images/web-rainbow-layer-cake.jpg',
        options: [{ label: '1 kg (starting)', price: 1800 }, { label: '2 kg (starting)', price: 3400 }] }
    ]
  },
  {
    id: 'cupcakes', name: 'Cupcakes', emoji: '🧁',
    items: [
      { id: 'cc-box', name: 'Assorted Cupcakes (Box of 4)', best: true,
        desc: 'Chocolate, vanilla, strawberry and butterscotch swirls in one box.',
        img: 'images/cupcake-box.jpg',
        options: [{ label: 'Box of 4', price: 280 }] },
      { id: 'cc-mango', name: 'Mango Cupcakes (Box of 4)', custom: false,
        desc: 'Mango-scented cupcakes with cream swirl and mango topping.',
        img: 'images/mango-cupcake.jpg',
        options: [{ label: 'Box of 4', price: 320 }] },
      { id: 'cc-straw', name: 'Strawberry Cupcakes (Box of 4)',
        desc: 'Strawberry cream swirl topped with white chocolate drizzle.',
        img: 'images/web-strawberry-cupcake.jpg',
        options: [{ label: 'Box of 4', price: 340 }] },
      { id: 'cc-cherry', name: 'Cherry Vanilla Cupcakes (Box of 6)', eggless: true,
        desc: 'Vanilla cupcakes with a pink swirl, sprinkles and a cherry on top.',
        img: 'images/web-cherry-cupcake.jpg',
        options: [{ label: 'Box of 6', price: 420 }] }
    ]
  },
  {
    id: 'desserts', name: 'Desserts', emoji: '🍮',
    items: [
      { id: 'd-choco', name: 'Chocolate Dessert Cup', best: true,
        desc: 'Layers of chocolate cake crumb and cream in a cup. Grab and go.',
        img: 'images/choco-dessert-cup.jpg',
        options: [{ label: '1 cup', price: 120 }] },
      { id: 'd-apple', name: 'Apple Cinnamon Cake',
        desc: 'Rose-arranged apple slices baked on a cinnamon sponge. Less sugar.',
        img: 'images/apple-cake.jpg',
        options: [{ label: '500 g', price: 450 }] },
      { id: 'd-tiramisu', name: 'Tiramisu',
        desc: 'Coffee-soaked layers with mascarpone cream and cocoa dusting.',
        img: 'images/web-tiramisu.jpg',
        options: [{ label: '1 cup', price: 180 }] },
      { id: 'd-jar', name: 'Strawberry Panna Cotta Jar', eggless: true,
        desc: 'Silky vanilla panna cotta topped with fresh strawberries.',
        img: 'images/web-dessert-jar.jpg',
        options: [{ label: '1 jar', price: 160 }] },
      { id: 'd-tart', name: 'Lemon Meringue Tart',
        desc: 'Crisp tart shell, tangy lemon curd and toasted meringue.',
        img: 'images/web-lemon-tart.jpg',
        options: [{ label: '6-inch tart', price: 480 }] }
    ]
  },
  {
    id: 'puffs', name: 'Puffs & Savouries', emoji: '🥐',
    items: [
      { id: 'p-veg', name: 'Veg Puff', eggless: true, img: 'images/web-veg-puff.jpg',
        desc: 'Flaky, buttery pastry with a spiced vegetable filling.',
        options: [{ label: 'Pack of 4', price: 160 }] },
      { id: 'p-paneer', name: 'Paneer Puff', eggless: true, img: 'images/web-paneer-puff.jpg',
        desc: 'Golden puff pastry stuffed with masala paneer.',
        options: [{ label: 'Pack of 4', price: 200 }] },
      { id: 'p-corn', name: 'Cheese Puff', eggless: true, img: 'images/web-cheese-puff.jpg',
        desc: 'Golden puff pastry with a soft, melting cheese filling.',
        options: [{ label: 'Pack of 4', price: 220 }] }
    ]
  },
  {
    id: 'sweets', name: 'Sweets', emoji: '🍬',
    items: [
      { id: 's-jamun', name: 'Gulab Jamun', eggless: true, img: 'images/web-gulab-jamun.jpg',
        desc: 'Soft homemade jamuns soaked in cardamom syrup.',
        options: [{ label: 'Box of 6', price: 220 }] },
      { id: 's-mysore', name: 'Mysore Pak', eggless: true, img: 'images/web-mysore-pak.jpg',
        desc: 'Ghee-rich traditional Mysore pak that melts in the mouth.',
        options: [{ label: '250 g', price: 300 }] },
      { id: 's-laddu', name: 'Motichoor Laddu', eggless: true, img: 'images/web-laddu.jpg',
        desc: 'Soft, melt-in-the-mouth laddus topped with sliced almonds.',
        options: [{ label: 'Box of 6', price: 340 }] }
    ]
  },
  {
    id: 'icecream', name: 'Homemade Ice Cream', emoji: '🍨',
    items: [
      { id: 'i-butterscotch', name: 'Butterscotch Ice Cream', best: true,
        desc: 'Creamy homemade ice cream with crunchy butterscotch bits. A customer favourite.',
        img: 'images/web-ice-cream-tubs.jpg',
        options: [{ label: '500 ml', price: 280 }, { label: '1 litre', price: 520 }] },
      { id: 'i-mango', name: 'Mango Ice Cream',
        desc: 'Made with real mango pulp. Seasonal.',
        img: 'images/web-ice-cream-cones.jpg',
        options: [{ label: '500 ml', price: 300 }, { label: '1 litre', price: 560 }] },
      { id: 'i-vanilla', name: 'Vanilla Bean Ice Cream',
        desc: 'Classic, smooth and not too sweet.',
        img: 'images/web-ice-cream-tubs.jpg',
        options: [{ label: '500 ml', price: 260 }, { label: '1 litre', price: 480 }] }
    ]
  }
];

window.REVIEWS = [
  { name: 'Deepa V.', text: 'Red velvet cake is top of the world.. must try one. It really enhanced our celebration. And must say the baker Vasantha is very friendly and prepare the cake as per our requirement without compromising on quality.' },
  { name: 'Adarsh U.', text: 'We ordered a 2 kg Spider-Man themed Rasmalai cake for our son’s 3rd birthday party, and it was absolutely amazing! The cake looked stunning with its creative Spider-Man design, and the taste was equally wonderful.' },
  { name: 'Google review', text: 'The mango cake was absolutely delicious! It was fresh, soft, moist, and full of natural mango flavor. It’s amazing to get such professional quality from a home baker. Highly recommended!' },
  { name: 'Google review', text: 'I requested a white chocolate and raspberry 2 tier cake from a Pinterest inspo and the baker replicated the exact model. I also asked for less cream and less sugar, and she did exactly that. Worth the price.' },
  { name: 'Vijayabhaskar N.', text: 'I had Butterscotch ice cream from Baker’s Heaven at a function and was surprised to know it was homemade ice cream prepared by Vasantha Madam. Really awesome!' },
  { name: 'Google review', text: 'We ordered cupcakes and a photo cake from Baker’s Heaven for an office celebration, and everything was absolutely awesome!' }
];
