// Demo data for the Phase 1 landing page.
// From Phase 4 onwards this is replaced by data from Cloud Firestore.

const unsplash = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

// Responsive sources so phones download smaller images
const srcSet = (id, widths) => widths.map((w) => `${unsplash(id, w)} ${w}w`).join(', ')

const withImage = (item, id, w, widths) => ({
  ...item,
  image: unsplash(id, w),
  imageSrcSet: srcSet(id, widths),
})

export const CATEGORIES = ['All', 'Coffee', 'North Indian', 'South Indian', 'Fast Food', 'Healthy', 'Desserts']

const rawCafes = [
  {
    id: 'brew-lab',
    name: 'The Brew Lab',
    category: 'Coffee',
    specialties: 'Coffee · Shakes · Bakes',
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
    location: 'Student Activity Centre',
    rating: 4.6,
    prepTime: '5–8 min',
    priceForOne: 110,
    isOpen: true,
    imageId: '1563805042-7684c019e1cb',
    emoji: '🍨',
  },
]

const rawFoods = [
  {
    id: 'masala-dosa',
    name: 'Masala Dosa',
    cafe: 'Dosa Junction',
    price: 70,
    isVeg: true,
    bestseller: true,
    imageId: '1668236543090-82eba5ee5976',
    emoji: '🥞',
  },
  {
    id: 'paneer-thali',
    name: 'Paneer Butter Masala Thali',
    cafe: 'Spice Route Kitchen',
    price: 140,
    isVeg: true,
    bestseller: true,
    imageId: '1631452180519-c014fe946bc7',
    emoji: '🍛',
  },
  {
    id: 'chicken-biryani',
    name: 'Hyderabadi Chicken Biryani',
    cafe: 'Spice Route Kitchen',
    price: 160,
    isVeg: false,
    bestseller: false,
    imageId: '1563379091339-03b21ab4a4f8',
    emoji: '🍗',
  },
  {
    id: 'cold-coffee',
    name: 'Classic Cold Coffee',
    cafe: 'The Brew Lab',
    price: 80,
    isVeg: true,
    bestseller: true,
    imageId: '1461023058943-07fcbe16d735',
    emoji: '🧋',
  },
  {
    id: 'veg-burger',
    name: 'Crispy Veg Burger',
    cafe: 'Slice & Stack',
    price: 90,
    isVeg: true,
    bestseller: false,
    imageId: '1568901346375-23c9450c58cd',
    emoji: '🍔',
  },
  {
    id: 'margherita',
    name: 'Margherita Pizza',
    cafe: 'Slice & Stack',
    price: 150,
    isVeg: true,
    bestseller: false,
    imageId: '1565299624946-b28f40a0ae38',
    emoji: '🍕',
  },
  {
    id: 'power-bowl',
    name: 'Quinoa Power Bowl',
    cafe: 'The Green Bowl',
    price: 130,
    isVeg: true,
    bestseller: false,
    imageId: '1546069901-ba9599a7e63c',
    emoji: '🥗',
  },
  {
    id: 'choco-waffle',
    name: 'Belgian Chocolate Waffle',
    cafe: 'Sweet Spot',
    price: 110,
    isVeg: true,
    bestseller: true,
    imageId: '1562376552-0d160a2f238d',
    emoji: '🧇',
  },
]

export const cafes = rawCafes.map(({ imageId, ...c }) => withImage(c, imageId, 640, [400, 640, 960]))

export const popularFoods = rawFoods.map(({ imageId, ...f }) => withImage(f, imageId, 480, [320, 480, 720]))

export const heroImages = {
  main: unsplash('1504674900247-0877df9cc836', 900),
  side: unsplash('1565299624946-b28f40a0ae38', 400),
  small: unsplash('1495474472287-4d71bcdd2085', 400),
}
