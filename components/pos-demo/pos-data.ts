export type MenuItem = {
  id: string
  name: string
  category: string
  description: string
  price: number
  image: string
  badge?: string
  available: boolean
}

export type CartLine = {
  product: MenuItem
  quantity: number
  note: string
}

export type OrderStatus = "new" | "preparing" | "ready" | "completed" | "cancelled"

export type KitchenOrder = {
  id: string
  status: OrderStatus
  type: "Dine in" | "Takeaway" | "Delivery"
  table?: string
  customer?: string
  phone?: string
  address?: string
  guests?: number
  items: { name: string; quantity: number; note?: string }[]
  total: number
  time: string
}

export type RestaurantFees = {
  taxRate: number
  serviceRate: number
  deliveryFee: number
}

export const initialMenu: MenuItem[] = [
  {
    id: "burger-smash",
    name: "Kijani smash burger",
    category: "Burgers",
    description: "Double smash, cheddar, house sauce",
    price: 850,
    image: "/menu/burger.png",
    badge: "Bestseller",
    available: true,
  },
  {
    id: "burger-classic",
    name: "Classic cheeseburger",
    category: "Burgers",
    description: "Grilled onions, mature cheddar",
    price: 720,
    image: "/menu/burger.png",
    available: true,
  },
  {
    id: "fries-masala",
    name: "Masala fries",
    category: "Sides",
    description: "Crispy fries, house masala dust",
    price: 320,
    image: "/menu/fries.png",
    badge: "Popular",
    available: true,
  },
  {
    id: "fries-loaded",
    name: "Loaded peri-peri fries",
    category: "Sides",
    description: "Cheddar, spring onion, peri-peri",
    price: 580,
    image: "/menu/fries.png",
    available: true,
  },
  {
    id: "pasta-creamy",
    name: "Creamy chicken pasta",
    category: "Pasta",
    description: "Grilled chicken, parmesan, herbs",
    price: 940,
    image: "/menu/pasta.png",
    available: true,
  },
  {
    id: "spaghetti-bolognese",
    name: "Spaghetti bolognese",
    category: "Spaghetti",
    description: "Slow-cooked beef ragu, parmesan",
    price: 880,
    image: "/menu/pasta.png",
    available: true,
  },
  {
    id: "hotdog-beef",
    name: "Beef boerewors dog",
    category: "Hot dogs",
    description: "Char-grilled sausage, tomato relish",
    price: 650,
    image: "/menu/hotdog.png",
    available: true,
  },
  {
    id: "dessert-chocolate",
    name: "Chocolate fudge slice",
    category: "Desserts",
    description: "Dark chocolate, whipped cream",
    price: 480,
    image: "/menu/dessert.png",
    badge: "New",
    available: true,
  },
  {
    id: "dessert-mandazi",
    name: "Mandazi & masala chai",
    category: "Desserts",
    description: "Two warm mandazi, spiced Kenyan tea",
    price: 300,
    image: "/menu/mandazi.png",
    available: true,
  },
  {
    id: "tea-kenyan",
    name: "Kenyan chai",
    category: "Tea & coffee",
    description: "Locally grown tea, steamed milk",
    price: 180,
    image: "/menu/mandazi.png",
    available: true,
  },
  {
    id: "coffee-flat-white",
    name: "Flat white",
    category: "Tea & coffee",
    description: "Single-origin espresso, silky milk",
    price: 280,
    image: "/menu/coffee.png",
    available: true,
  },
  {
    id: "shake-strawberry",
    name: "Strawberry shake",
    category: "Shakes",
    description: "Fresh berries, vanilla ice cream",
    price: 420,
    image: "/menu/shake.png",
    available: true,
  },
  {
    id: "chapati",
    name: "Soft layered chapati",
    category: "Kenyan plates",
    description: "Hand-rolled, cooked to order",
    price: 90,
    image: "/menu/chapati.png",
    available: true,
  },
  {
    id: "mandazi",
    name: "Coconut mandazi",
    category: "Kenyan plates",
    description: "Lightly spiced, coconut milk",
    price: 120,
    image: "/menu/mandazi.png",
    available: true,
  },
  {
    id: "ugali-sukuma",
    name: "Ugali & sukuma wiki",
    category: "Kenyan plates",
    description: "Soft maize meal, sautéed greens",
    price: 520,
    image: "/menu/beans.png",
    badge: "Local favourite",
    available: true,
  },
  {
    id: "tilapia-ugali",
    name: "Grilled tilapia plate",
    category: "Kenyan plates",
    description: "Whole tilapia, ugali, kachumbari",
    price: 1250,
    image: "/menu/local-plate.png",
    available: true,
  },
  {
    id: "beans-coconut",
    name: "Coconut bean stew",
    category: "Kenyan plates",
    description: "Slow-simmered beans, chapati",
    price: 450,
    image: "/menu/beans.png",
    available: true,
  },
  {
    id: "steak-sirloin",
    name: "Grilled sirloin steak",
    category: "Kenyan plates",
    description: "Pepper sauce, greens, crispy potatoes",
    price: 1480,
    image: "/menu/steak.png",
    badge: "Chef's pick",
    available: true,
  },
]

export const menuCategories = [
  "All items",
  "Burgers",
  "Sides",
  "Pasta",
  "Spaghetti",
  "Hot dogs",
  "Kenyan plates",
  "Desserts",
  "Tea & coffee",
  "Shakes",
]

export const initialOrders: KitchenOrder[] = [
  {
    id: "1041",
    status: "preparing",
    type: "Dine in",
    table: "T04",
    guests: 2,
    items: [
      { name: "Kijani smash burger", quantity: 2, note: "One without onions" },
      { name: "Masala fries", quantity: 1 },
    ],
    total: 2690,
    time: "12:42 PM",
  },
  {
    id: "1040",
    status: "new",
    type: "Takeaway",
    customer: "Amina K.",
    items: [
      { name: "Grilled tilapia plate", quantity: 1 },
      { name: "Kenyan chai", quantity: 2 },
    ],
    total: 1726,
    time: "12:39 PM",
  },
  {
    id: "1039",
    status: "ready",
    type: "Dine in",
    table: "T02",
    guests: 3,
    items: [
      { name: "Creamy chicken pasta", quantity: 1 },
      { name: "Strawberry shake", quantity: 2 },
    ],
    total: 1948,
    time: "12:33 PM",
  },
  {
    id: "1038",
    status: "completed",
    type: "Delivery",
    customer: "Peter M.",
    items: [{ name: "Classic cheeseburger", quantity: 2 }],
    total: 2052,
    time: "12:21 PM",
  },
]

export const defaultFees: RestaurantFees = {
  taxRate: 16,
  serviceRate: 5,
  deliveryFee: 250,
}

export function formatKes(amount: number) {
  return `KSh ${Math.round(amount).toLocaleString("en-KE")}`
}
