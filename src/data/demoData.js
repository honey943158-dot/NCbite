// Demo data for cafes and menus.
// Replaced by Cloud Firestore (cafes + cafes/{id}/menuItems) in a later phase.

const unsplash = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

// Responsive sources so phones download smaller images
const srcSet = (id, widths) => widths.map((w) => `${unsplash(id, w)} ${w}w`).join(', ')

const withImage = (item, id, w, widths) =>
  id ? { ...item, image: unsplash(id, w), imageSrcSet: srcSet(id, widths) } : { ...item, image: null }

// Shared photo pool (dishes without a matching photo fall back to an emoji tile)
const IMG = {
  hotCoffee: '1495474472287-4d71bcdd2085',
  coldCoffee: '1461023058943-07fcbe16d735',
  latte: '1509042239860-f550ce710b93',
  croissant: '1555507036-ab1f4038808a',
  sandwich: '1528735602780-2552fd46c7af',
  curry: '1585937421612-70a008356fbe',
  paneer: '1631452180519-c014fe946bc7',
  biryani: '1563379091339-03b21ab4a4f8',
  dosa: '1668236543090-82eba5ee5976',
  idli: '1589301760014-d929f3979dbc',
  pizza: '1513104890138-7c749659a591',
  margherita: '1565299624946-b28f40a0ae38',
  burger: '1568901346375-23c9450c58cd',
  fries: '1573080496219-bb080dd4f877',
  salad: '1512621776951-a57141f2eefd',
  bowl: '1546069901-ba9599a7e63c',
  iceCream: '1563805042-7684c019e1cb',
  waffle: '1562376552-0d160a2f238d',
  cake: '1578985545062-69928b1d9587',
  shake: '1572490122747-3968b75cc699',
}

export const CATEGORIES = ['All', 'Coffee', 'North Indian', 'South Indian', 'Fast Food', 'Healthy', 'Desserts']

const rawCafes = [
  {
    id: 'brew-lab',
    name: 'The Brew Lab',
    category: 'Coffee',
    specialties: 'Coffee · Shakes · Bakes',
    description:
      'Specialty coffee, cold brews and fresh bakes right next to the library — the go-to fuel stop before lectures.',
    location: 'Library Plaza',
    rating: 4.7,
    prepTime: '5–10 min',
    priceForOne: 120,
    isOpen: true,
    imageId: '1554118811-1e0d58224f24',
    emoji: '☕',
  },
  {
    id: 'spice-route',
    name: 'Spice Route Kitchen',
    category: 'North Indian',
    specialties: 'Thalis · Curries · Rolls',
    description:
      'Hearty North Indian thalis, rich curries and tandoor-fresh rotis served hot in the main canteen.',
    location: 'Main Canteen, Block B',
    rating: 4.6,
    prepTime: '15–20 min',
    priceForOne: 150,
    isOpen: true,
    imageId: '1585937421612-70a008356fbe',
    emoji: '🍛',
  },
  {
    id: 'dosa-junction',
    name: 'Dosa Junction',
    category: 'South Indian',
    specialties: 'Dosa · Idli · Filter Coffee',
    description:
      'Crispy dosas, soft idlis and strong filter coffee — classic South Indian breakfast all day long.',
    location: 'Hostel Road',
    rating: 4.8,
    prepTime: '10–15 min',
    priceForOne: 90,
    isOpen: true,
    imageId: '1589301760014-d929f3979dbc',
    emoji: '🥞',
  },
  {
    id: 'slice-stack',
    name: 'Slice & Stack',
    category: 'Fast Food',
    specialties: 'Pizza · Burgers · Fries',
    description:
      'Stone-baked pizzas, stacked burgers and loaded fries by the sports complex. Perfect after practice.',
    location: 'Sports Complex',
    rating: 4.5,
    prepTime: '12–18 min',
    priceForOne: 160,
    isOpen: true,
    imageId: '1513104890138-7c749659a591',
    emoji: '🍕',
  },
  {
    id: 'green-bowl',
    name: 'The Green Bowl',
    category: 'Healthy',
    specialties: 'Salads · Wraps · Smoothies',
    description: 'Fresh salads, protein bowls and cold-pressed smoothies for a lighter campus lunch.',
    location: 'Academic Block C',
    rating: 4.4,
    prepTime: '8–12 min',
    priceForOne: 140,
    isOpen: false,
    opensAt: '11:00 AM',
    imageId: '1512621776951-a57141f2eefd',
    emoji: '🥗',
  },
  {
    id: 'sweet-spot',
    name: 'Sweet Spot',
    category: 'Desserts',
    specialties: 'Waffles · Ice Cream · Shakes',
    description: 'Warm waffles, scoops of ice cream and thick shakes in the Student Activity Centre.',
    location: 'Student Activity Centre',
    rating: 4.6,
    prepTime: '5–8 min',
    priceForOne: 110,
    isOpen: true,
    imageId: '1563805042-7684c019e1cb',
    emoji: '🍨',
  },
]

// cafeId → menu items. `img` is a key of IMG (optional).
const rawMenus = {
  'brew-lab': [
    { id: 'cappuccino', name: 'Cappuccino', category: 'Hot Coffee', price: 90, isVeg: true, img: 'latte', emoji: '☕', bestseller: true, description: 'Double espresso with velvety steamed milk and a thick layer of foam.' },
    { id: 'americano', name: 'Americano', category: 'Hot Coffee', price: 70, isVeg: true, img: 'hotCoffee', emoji: '☕', description: 'Smooth espresso topped with hot water — bold, clean and simple.' },
    { id: 'cold-coffee', name: 'Classic Cold Coffee', category: 'Cold Drinks', price: 80, isVeg: true, img: 'coldCoffee', emoji: '🧋', bestseller: true, description: 'Chilled, creamy blended coffee with a hint of vanilla.' },
    { id: 'hazelnut-frappe', name: 'Hazelnut Frappé', category: 'Cold Drinks', price: 120, isVeg: true, img: 'shake', emoji: '🥤', description: 'Iced coffee blended with hazelnut syrup and topped with cream.' },
    { id: 'butter-croissant', name: 'Butter Croissant', category: 'Bakes', price: 85, isVeg: true, img: 'croissant', emoji: '🥐', description: 'Flaky, golden croissant baked fresh every morning.' },
    { id: 'club-sandwich', name: 'Grilled Club Sandwich', category: 'Bakes', price: 130, isVeg: false, img: 'sandwich', emoji: '🥪', description: 'Triple-decker with grilled chicken, egg, lettuce and mayo.' },
  ],
  'spice-route': [
    { id: 'paneer-thali', name: 'Paneer Butter Masala Thali', category: 'Thalis', price: 140, isVeg: true, img: 'paneer', emoji: '🍛', bestseller: true, description: 'Paneer butter masala, dal, jeera rice, two butter rotis, salad and pickle.' },
    { id: 'veg-thali', name: 'Mini Veg Thali', category: 'Thalis', price: 100, isVeg: true, img: 'curry', emoji: '🍛', description: 'Seasonal sabzi, dal tadka, rice, two rotis and raita.' },
    { id: 'chicken-biryani', name: 'Hyderabadi Chicken Biryani', category: 'Rice & Biryani', price: 160, isVeg: false, img: 'biryani', emoji: '🍗', bestseller: true, description: 'Dum-cooked basmati rice with spiced chicken, fried onions and raita.' },
    { id: 'veg-pulao', name: 'Veg Pulao', category: 'Rice & Biryani', price: 90, isVeg: true, emoji: '🍚', description: 'Fragrant basmati rice with mixed vegetables and whole spices.' },
    { id: 'dal-makhani', name: 'Dal Makhani', category: 'Curries', price: 110, isVeg: true, img: 'curry', emoji: '🥘', description: 'Slow-cooked black lentils finished with butter and cream.' },
    { id: 'paneer-roll', name: 'Paneer Tikka Roll', category: 'Rolls', price: 80, isVeg: true, emoji: '🌯', description: 'Smoky paneer tikka, onions and mint chutney wrapped in a paratha.' },
    { id: 'chicken-roll', name: 'Chicken Kathi Roll', category: 'Rolls', price: 100, isVeg: false, emoji: '🌯', description: 'Juicy chicken tikka with onions and spicy sauces in a flaky paratha.' },
  ],
  'dosa-junction': [
    { id: 'masala-dosa', name: 'Masala Dosa', category: 'Dosas', price: 70, isVeg: true, img: 'dosa', emoji: '🥞', bestseller: true, description: 'Crispy rice crêpe filled with spiced potato masala, with sambar and chutneys.' },
    { id: 'mysore-dosa', name: 'Mysore Masala Dosa', category: 'Dosas', price: 85, isVeg: true, img: 'dosa', emoji: '🥞', description: 'Dosa layered with fiery red chutney and potato masala.' },
    { id: 'ghee-roast', name: 'Ghee Roast Dosa', category: 'Dosas', price: 90, isVeg: true, emoji: '🥞', description: 'Paper-thin dosa roasted in pure ghee until golden.' },
    { id: 'idli-sambar', name: 'Idli Sambar (3 pcs)', category: 'Idli & Vada', price: 50, isVeg: true, img: 'idli', emoji: '🍚', description: 'Soft steamed idlis with hot sambar and coconut chutney.' },
    { id: 'medu-vada', name: 'Medu Vada (2 pcs)', category: 'Idli & Vada', price: 50, isVeg: true, emoji: '🍩', description: 'Crisp lentil fritters, fluffy inside, served with sambar.' },
    { id: 'filter-coffee', name: 'Filter Coffee', category: 'Beverages', price: 30, isVeg: true, img: 'hotCoffee', emoji: '☕', description: 'Strong South Indian decoction coffee with frothy milk.' },
  ],
  'slice-stack': [
    { id: 'margherita', name: 'Margherita Pizza', category: 'Pizza', price: 150, isVeg: true, img: 'margherita', emoji: '🍕', bestseller: true, description: 'Classic tomato sauce, mozzarella and fresh basil on a thin crust.' },
    { id: 'farmhouse-pizza', name: 'Farmhouse Pizza', category: 'Pizza', price: 190, isVeg: true, img: 'pizza', emoji: '🍕', description: 'Loaded with capsicum, onion, sweet corn, mushrooms and olives.' },
    { id: 'veg-burger', name: 'Crispy Veg Burger', category: 'Burgers', price: 90, isVeg: true, img: 'burger', emoji: '🍔', description: 'Crunchy veg patty, lettuce, tomato and house sauce in a toasted bun.' },
    { id: 'chicken-burger', name: 'Double Chicken Burger', category: 'Burgers', price: 150, isVeg: false, img: 'burger', emoji: '🍔', description: 'Two crispy chicken fillets, cheese and spicy mayo.' },
    { id: 'peri-fries', name: 'Peri Peri Fries', category: 'Sides', price: 80, isVeg: true, img: 'fries', emoji: '🍟', description: 'Golden fries tossed in tangy peri peri seasoning.' },
  ],
  'green-bowl': [
    { id: 'power-bowl', name: 'Quinoa Power Bowl', category: 'Bowls', price: 130, isVeg: true, img: 'bowl', emoji: '🥗', bestseller: true, description: 'Quinoa, chickpeas, roasted veggies and lemon-tahini dressing.' },
    { id: 'greek-salad', name: 'Greek Salad', category: 'Salads', price: 120, isVeg: true, img: 'salad', emoji: '🥗', description: 'Cucumber, tomato, olives, feta and oregano vinaigrette.' },
    { id: 'chicken-salad', name: 'Grilled Chicken Salad', category: 'Salads', price: 150, isVeg: false, img: 'salad', emoji: '🥗', description: 'Herb-grilled chicken over crisp greens with honey mustard.' },
    { id: 'hummus-wrap', name: 'Hummus Veggie Wrap', category: 'Wraps', price: 110, isVeg: true, emoji: '🌯', description: 'Whole-wheat wrap with hummus, falafel and fresh veggies.' },
    { id: 'berry-smoothie', name: 'Mixed Berry Smoothie', category: 'Smoothies', price: 100, isVeg: true, img: 'shake', emoji: '🍓', description: 'Strawberry, blueberry, banana and yoghurt blended smooth.' },
  ],
  'sweet-spot': [
    { id: 'choco-waffle', name: 'Belgian Chocolate Waffle', category: 'Waffles', price: 110, isVeg: true, img: 'waffle', emoji: '🧇', bestseller: true, description: 'Warm waffle drizzled with dark and milk chocolate.' },
    { id: 'nutella-waffle', name: 'Nutella Banana Waffle', category: 'Waffles', price: 130, isVeg: true, img: 'waffle', emoji: '🧇', description: 'Loaded with Nutella and sliced banana.' },
    { id: 'sundae', name: 'Hot Fudge Sundae', category: 'Ice Cream', price: 90, isVeg: true, img: 'iceCream', emoji: '🍨', description: 'Vanilla scoops, hot fudge, nuts and a cherry on top.' },
    { id: 'brownie', name: 'Sizzling Brownie', category: 'Ice Cream', price: 120, isVeg: true, img: 'cake', emoji: '🍫', description: 'Warm chocolate brownie with ice cream and hot chocolate sauce.' },
    { id: 'oreo-shake', name: 'Oreo Thick Shake', category: 'Shakes', price: 100, isVeg: true, img: 'shake', emoji: '🥤', description: 'Thick, creamy shake blended with crushed Oreos.' },
  ],
}

export const cafes = rawCafes.map(({ imageId, ...c }) => ({
  ...withImage(c, imageId, 640, [400, 640, 960]),
  // wide banner for the cafe menu page
  banner: unsplash(imageId, 1400),
  bannerSrcSet: srcSet(imageId, [640, 1024, 1600]),
}))

const cafeById = Object.fromEntries(cafes.map((c) => [c.id, c]))

/** cafeId → dishes, each carrying its cafe info for the cart */
export const menus = Object.fromEntries(
  Object.entries(rawMenus).map(([cafeId, items]) => [
    cafeId,
    items.map(({ img, ...item }) =>
      withImage(
        { ...item, key: `${cafeId}:${item.id}`, cafeId, cafeName: cafeById[cafeId].name },
        IMG[img],
        480,
        [320, 480, 720],
      ),
    ),
  ]),
)

export const getCafe = (cafeId) => cafeById[cafeId] ?? null
export const getMenu = (cafeId) => menus[cafeId] ?? []

/** Menu categories in display order */
export const getMenuCategories = (cafeId) => [...new Set(getMenu(cafeId).map((d) => d.category))]

/** Popular dishes shown on the homepage (real menu items, so they can be added to cart) */
const POPULAR = [
  ['dosa-junction', 'masala-dosa'],
  ['spice-route', 'paneer-thali'],
  ['spice-route', 'chicken-biryani'],
  ['brew-lab', 'cold-coffee'],
  ['slice-stack', 'veg-burger'],
  ['slice-stack', 'margherita'],
  ['green-bowl', 'power-bowl'],
  ['sweet-spot', 'choco-waffle'],
]
export const popularFoods = POPULAR.map(([cafeId, id]) => getMenu(cafeId).find((d) => d.id === id))

export const heroImages = {
  main: unsplash('1504674900247-0877df9cc836', 900),
  side: unsplash('1565299624946-b28f40a0ae38', 400),
  small: unsplash('1495474472287-4d71bcdd2085', 400),
}
