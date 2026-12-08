export interface PriceRow {
  label: string;
  price: string;
  comparison?: string;
}

export interface DetailListItem {
  title: string;
  detail: string;
}

export interface MenuDish {
  id: string;
  categoryLabel: string;
  name: string;
  subtitle?: string;
  description: string;
  servingNote?: string;
  priceNote?: string;
  prices?: PriceRow[];
  subItemsHeading?: string;
  subItems?: DetailListItem[];
  image: string;
}

export interface OpeningHour {
  day: string;
  short: string;
  hours: string;
  isOpen: boolean;
  serviceNote: string;
}

export const IMAGES = {
  logo: '/src/assets/images/logo joy.jpg',
  crispyBox: '/src/assets/images/joy-chicken-crispy-crust-boneless.jpg',
  chippendaleNight: '/src/assets/images/joy-korean-fried-chicken-chippendale-night-view.jpg',
  sauces: '/src/assets/images/sauces .jpg',
  bonelessGlaze: '/src/assets/images/Boneless chicken.jpg',
  grifterBeerCombo: '/src/assets/images/joy-chicken-grifter-brewing-beer-combo.jpg',
  makgeolli: '/src/assets/images/chicken-kook-soon-dang-makgeolli-drink.jpg',
  room: '/src/assets/images/room.jpg',
  sweetSpicyBoneIn: '/src/assets/images/joy-chicken-sweet-spicy-bone-in.jpg',
};

export const MENU_DISHES: MenuDish[] = [
  {
    id: 'makgeolli-pairing',
    categoryLabel: 'Traditional Korean Drinks · Alcohol',
    name: 'Kook Soon Dang Draft Makgeolli (750ml)',
    priceNote: 'Dine-in & In-store menu item (available as a combo upgrade)',
    description:
      'Traditional Korean fermented rice wine (750ml bottle)—slightly fizzy, nutty, tangy, and subtly sweet with low alcohol and natural probiotics. Shake gently before opening. Best enjoyed chilled and shared with friends alongside crispy fried chicken.',
    image: IMAGES.makgeolli,
  },
  {
    id: 'signature-sauces',
    categoryLabel: 'Pantry · House-Made Sauces',
    name: 'Signature House-Made Sauces — Pantry Bottles',
    priceNote: 'Available at the counter · Take-home pantry bottles coming soon',
    subItemsHeading: '5 House-Made Flavours (Left to Right)',
    subItems: [
      {
        title: '1. Fire (Carolina Reaper)',
        detail:
          'Built with Carolina Reaper chillies for serious heat seekers—very, very, very spicy.',
      },
      {
        title: '2. Maple Chilli (Top Seller)',
        detail:
          'Pure maple syrup sweetness paired with numbing Sichuan peppercorn heat and dried chillies.',
      },
      {
        title: '3. Sweet & Spicy (Yangnyeom · Best Seller)',
        detail:
          'Our signature gochujang glaze—sweet, savoury, a touch of heat, finished with toasted sesame seeds.',
      },
      {
        title: '4. Bulgogi',
        detail:
          'Rich, savoury-sweet glaze inspired by classic Korean BBQ marinade.',
      },
      {
        title: '5. Honey Soy (No Heat)',
        detail:
          'Korean soy sauce and golden honey—sweet, savoury, and loved by everyone at the table.',
      },
    ],
    description:
      'Our 5 signature house-made sauces—crafted from scratch in our Enmore kitchen. Available to coat your chicken, as extra dipping cups, or soon in take-home pantry bottles so you can bring the Joy crunch home.',
    image: IMAGES.sauces,
  },
  {
    id: 'grifter-beer-combo',
    categoryLabel: 'Chimaek · Chicken & Local Craft Beer',
    name: 'Joy Fried Chicken × The Grifter Brewing Co.',
    subtitle:
      'Marrickville Pale Ale & Serpent’s Kiss Watermelon Pilsner paired with freshly glazed trays of Joy Korean fried chicken.',
    priceNote: 'Dine-In & Counter Pairing · 212 Enmore Road',
    prices: [
      { label: 'Bone-In Chicken (Min. 2 Pieces · Per Piece)', price: '$5.50 – $7.50 AUD' },
      { label: 'Boneless (200g Breast Fillet)', price: '$16.50 – $18.50 AUD' },
      { label: 'The Grifter Brewing Co. (Pale Ale / Serpent’s Kiss)', price: 'Cold at Counter' },
    ],
    description:
      'Local Inner West pairing at its finest: 3-day marinated, triple-fried Korean chicken—from sesame-dusted Sweet & Spicy to rich Maple Chilli—served on Joy trays with cabbage salad and house pickled radish alongside ice-cold cans from Marrickville’s The Grifter Brewing Co.',
    image: IMAGES.grifterBeerCombo,
  },
  {
    id: 'summer-sunday',
    categoryLabel: 'Signature Chicken · Best Seller',
    name: 'Sweet & Spicy Bone-In Chicken (Yangnyeom)',
    subtitle:
      'Bone-in pieces coated in glossy sweet & spicy gochujang glaze with toasted sesame seeds, served on custom Joy-lined metal trays with a wooden fork.',
    priceNote: 'In-Store Counter Price',
    prices: [
      { label: 'Bone-in (Per Piece)', price: '$6.50 AUD', comparison: 'vs $7.85 AUD on Uber Eats' },
    ],
    description:
      'Marinated in-house for 3 days and triple-fried for an ultra-crispy crust, then glazed in our signature sweet and spicy gochujang sauce and finished with toasted sesame seeds. Crispy outside, juicy inside.',
    image: IMAGES.sweetSpicyBoneIn,
  },
  {
    id: 'family-party-pack',
    categoryLabel: 'Boneless Chicken · #1 Customer Favourite',
    name: 'Crispy Crust Boneless Chicken (Original)',
    subtitle:
      'Hand-trimmed chicken breast cut into bite-sized chunks and fried golden without sauce, served with thick-cut chips, cabbage salad, and pickled radish.',
    priceNote: 'Portion Size: 200g–220g (5–6 boneless breast chunks) · In-Store Counter Price',
    prices: [
      {
        label: 'Crispy Crust Boneless (200g–220g / 5–6 Pieces)',
        price: '$16.50 AUD',
        comparison: 'vs $24.05 AUD on Uber Eats',
      },
    ],
    description:
      'Hand-trimmed chicken breast cut into 5–6 bite-sized chunks (200g–220g) and triple-fried to golden perfection—surprisingly our #1 customer favourite! Served with thick-cut chips, fresh cabbage salad, and house-made pickled radish.',
    image: IMAGES.crispyBox,
  },
  {
    id: 'boneless-original',
    categoryLabel: 'Boneless · 220g (5–6 Pieces)',
    name: 'Boneless Chicken (Maple Chilli / Crispy Crust)',
    subtitle:
      'Glossy Maple Chilli syrup speckled with aromatic Szechuan peppercorns over thick-cut boneless breast fillets.',
    priceNote: 'Portion Size: 220g chunky breast fillets (5–6 pieces) · In-Store Prices',
    prices: [
      { label: 'Crispy Crust (Original)', price: '$16.50 AUD', comparison: 'vs $24.05 AUD on Uber Eats' },
      { label: 'Honey Soy / Sweet & Spicy / Lemon & Parsley', price: '$17.50 AUD' },
      { label: 'Maple Chilli / Bulgogi', price: '$17.90 AUD', comparison: 'vs $25.87 AUD on Uber Eats' },
      { label: 'Fire (Extra Spicy)', price: '$18.50 AUD', comparison: 'vs $27.17 AUD on Uber Eats' },
    ],
    description:
      '220g of succulent, chunky chicken breast fillets (5–6 pieces), marinated for 3 days and triple-fried to golden perfection. Tossed in our top-selling Maple Chilli glaze infused with aromatic Szechuan peppercorns, served alongside crisp cabbage salad and house pickles.',
    image: IMAGES.bonelessGlaze,
  },
  {
    id: 'enmore-room',
    categoryLabel: 'Dining Room · Enmore Road',
    name: 'Our Enmore Road Hangout',
    priceNote: '212 Enmore Road, Enmore NSW 2042 · Dine-In & Takeaway',
    description:
      'Pull up a chair under the red ceiling and hand-painted chicken murals right in the heart of Enmore. Made for sharing hot plates straight out of the kitchen with mates.',
    image: IMAGES.room,
  },
];

export const OPENING_HOURS: OpeningHour[] = [
  { day: 'Monday', short: 'Mon', hours: 'Closed', isOpen: false, serviceNote: 'Marinade prep & kitchen rest' },
  { day: 'Tuesday', short: 'Tue', hours: 'Closed', isOpen: false, serviceNote: 'Marinade prep & kitchen rest' },
  { day: 'Wednesday', short: 'Wed', hours: '17:30 – 21:00', isOpen: true, serviceNote: 'Dinner Service' },
  { day: 'Thursday', short: 'Thu', hours: '17:30 – 21:00', isOpen: true, serviceNote: 'Dinner Service' },
  { day: 'Friday', short: 'Fri', hours: '12:00 – 15:00 · 17:00 – 22:00', isOpen: true, serviceNote: 'Lunch & Dinner' },
  { day: 'Saturday', short: 'Sat', hours: '12:00 – 15:00 · 17:00 – 22:00', isOpen: true, serviceNote: 'Lunch & Dinner' },
  { day: 'Sunday', short: 'Sun', hours: '12:00 – 20:00', isOpen: true, serviceNote: 'All-Day Service' },
];

export interface FullMenuItem {
  name: string;
  price: string;
  note?: string;
  dietary?: string;
}

export interface FullMenuGroup {
  groupTitle?: string;
  items: FullMenuItem[];
}

export interface FullMenuCategory {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  description?: string;
  addOn?: string;
  footnote?: string;
  unitLabel?: string;
  groups: FullMenuGroup[];
}

export const FULL_MENU_CATEGORIES: FullMenuCategory[] = [
  {
    id: 'chicken',
    index: '01',
    title: 'Chicken (Bone-In)',
    description:
      'Comes with Savoy cabbage salad & pickle. Minimum order 2 pieces. (You can pick different flavours!)',
    unitLabel: 'Per piece',
    groups: [
      {
        items: [
          { name: 'Original Crispy', price: '$5.50' },
          { name: 'Sweet & Spicy', price: '$6.50' },
          { name: 'Honey Soy', price: '$6.50' },
          { name: 'Lemon & Parsley', price: '$6.50' },
          { name: 'Maple & Chilli', price: '$6.90' },
          { name: 'Bulgogi', price: '$6.90' },
          { name: 'Fire', price: '$7.50' },
        ],
      },
    ],
  },
  {
    id: 'burger',
    index: '02',
    title: 'Burger',
    description:
      'Chicken breast with cabbage salad, cheese, and gochu-jang mayo on a soft potato bun.',
    addOn: 'Make it a combo +$8 (Small chips and a soft drink)',
    groups: [
      {
        items: [
          { name: 'Original Crispy', price: '$15.90' },
          { name: 'Sweet & Spicy', price: '$16.90' },
          { name: 'Honey Soy', price: '$16.90' },
          { name: 'Maple Chilli', price: '$17.50' },
          { name: 'Bulgogi', price: '$17.50' },
          { name: 'Holy-Eff', dietary: '(V) Vegetarian', price: '$18.50' },
          { name: 'Fire', price: '$19.50' },
        ],
      },
    ],
  },
  {
    id: 'boneless',
    index: '03',
    title: 'Boneless',
    description:
      'Comes with cabbage salad & pickles. 200g chunky breast fillet.',
    addOn: 'Make it a combo +$8 (Small chips and a soft drink)',
    groups: [
      {
        items: [
          { name: 'Original', price: '$16.50' },
          { name: 'Sweet & Spicy', price: '$17.50' },
          { name: 'Honey Soy', price: '$17.50' },
          { name: 'Maple Chilli', price: '$17.90' },
          { name: 'Bulgogi', price: '$17.90' },
          { name: 'Lemon & Parsley', price: '$17.50' },
          { name: 'Fire', price: '$18.50' },
        ],
      },
    ],
  },
  {
    id: 'joy-box',
    index: '04',
    title: 'Joy Box',
    description:
      'Each box comes with a piece of chicken, a burger, cabbage salad, pickles, chips, and a soft drink. (Chicken and burger are the same flavour.)',
    groups: [
      {
        items: [
          { name: 'Original', price: '$26.90' },
          { name: 'Sweet & Spicy', price: '$28.50' },
          { name: 'Honey Soy', price: '$28.50' },
          { name: 'Maple & Chilli', price: '$28.90' },
          { name: 'Bulgogi', price: '$28.90' },
          { name: 'Fire', price: '$29.90' },
        ],
      },
    ],
  },
  {
    id: 'something-else',
    index: '05',
    title: 'Something Else',
    subtitle: 'Sides & Sauces',
    footnote: 'Merch is available on your demand — ask at the counter.',
    groups: [
      {
        groupTitle: 'Sides',
        items: [
          { name: 'Kimchi Riceball', price: '$9' },
          { name: 'Nori Riceball', dietary: '(V) Vegetarian', price: '$8' },
          { name: 'Regular Chips with Chicken Salt', price: '$7' },
          { name: 'Large Chips with Chicken Salt', price: '$12' },
          {
            name: 'Rice Cake with Choice of Sauce',
            note: 'Sweet & Spicy, Honey Soy, or Bulgogi',
            price: '$9',
          },
        ],
      },
      {
        groupTitle: 'Dipping Sauces',
        items: [
          { name: 'Gochu-Jang Mayo', price: '$4.50' },
          { name: 'Fire Mayo', price: '$5.50' },
        ],
      },
    ],
  },
  {
    id: 'thirsty',
    index: '06',
    title: 'Thirsty?',
    subtitle: 'Drinks & Alcohol',
    groups: [
      {
        groupTitle: 'Drinks',
        items: [
          { name: 'Soft Drink / Water', price: '$5' },
          { name: 'Soju — Original', price: '$17' },
          { name: 'Soju — Flavoured', price: '$19' },
          { name: 'Korean Beer — Cass', price: '$8' },
        ],
      },
      {
        groupTitle: 'Drink Set',
        items: [
          {
            name: 'So - Mak Set',
            note: 'One bottle of Original Soju with two bottles of Cass',
            price: '$29',
          },
        ],
      },
    ],
  },
];

