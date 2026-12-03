/**
 * Chicago Street — central menu data.
 *
 * Source: https://now.menu/chicagostreet (direct ordering site), checked 2 Dec 2026.
 * Prices are the platform's base prices. Size/option prices are ADD-ONS on the
 * platform (e.g. Medium 7" shows "+ Rs 700"), so the total = base + add-on.
 * Prices, sizes and add-ons come ONLY from now.menu. Ingredient descriptions come from
 * Chicago Street's own Foodpanda listing (checked 3 Dec 2026) — descriptions only, never
 * Foodpanda prices. Items Foodpanda doesn't describe have no description (none invented).
 * Firehouse / Mama Mia photos are from the Foodpanda listing (now.menu has none).
 * Beverage photos are AI-generated representative images (the restaurant has none) — replace with real shots.
 */

export const ORDER_URL = "https://now.menu/chicagostreet";

export type OptionValue = { label: string; add: number };
export type OptionGroup = {
  name: string;
  kind: "single" | "multi";
  values: OptionValue[];
};

export type MenuItem = {
  id: number;
  name: string;
  category: CategoryId;
  price: number;
  /** Original restaurant photo in /public/images (only when the platform has one). */
  image?: string;
  description?: string;
  /** Background-removed cut-out in /public/images/cut for showcase sections. */
  cutout?: string;
  options: OptionGroup[];
  url: string;
};

export type CategoryId =
  | "appetizers"
  | "burgers"
  | "deep-dish-pizza"
  | "sandwiches"
  | "pizza"
  | "pasta"
  | "wrap"
  | "fries"
  | "beverages"
  | "sauces";

export const categories: { id: CategoryId; name: string; url: string }[] = [
  { id: "appetizers", name: "Appetizers", url: `${ORDER_URL}/category/appetizers-2240` },
  { id: "burgers", name: "Burgers", url: `${ORDER_URL}/category/burgers-2241` },
  { id: "deep-dish-pizza", name: "Deep Dish Pizza", url: `${ORDER_URL}/category/deep-dish-pizza-2242` },
  { id: "sandwiches", name: "Sandwiches", url: `${ORDER_URL}/category/sandwiches-2243` },
  { id: "pizza", name: "Pizza", url: `${ORDER_URL}/category/pizza-2244` },
  { id: "pasta", name: "Pasta", url: `${ORDER_URL}/category/pasta-2245` },
  { id: "wrap", name: "Wrap", url: `${ORDER_URL}/category/wrap-2246` },
  { id: "fries", name: "Fries", url: `${ORDER_URL}/category/fries-2247` },
  { id: "beverages", name: "Beverages", url: `${ORDER_URL}/category/beverages-2248` },
  { id: "sauces", name: "Sauces", url: `${ORDER_URL}/category/sauces-2249` },
];

const item = (slug: string) => `${ORDER_URL}/item/${slug}`;

const sauceAddOn: OptionGroup = {
  name: "Add on — sauce",
  kind: "single",
  values: [
    { label: "Garlic Mayo", add: 59 },
    { label: "BBQ", add: 59 },
    { label: "Jalapeno sauce", add: 59 },
    { label: "Honey Mustard", add: 59 },
  ],
};

const burgerAddOns: OptionGroup = {
  name: "Add ons",
  kind: "multi",
  values: [
    { label: "Cheese", add: 50 },
    { label: "Jalapenos", add: 50 },
    { label: "Fries", add: 70 },
  ],
};

const beefOrChicken: OptionGroup = {
  name: "Option",
  kind: "single",
  values: [
    { label: "Beef", add: 0 },
    { label: "Chicken", add: 0 },
  ],
};

const deepDishSizes: OptionGroup = {
  name: "Size",
  kind: "single",
  values: [
    { label: 'Small 5"', add: 0 },
    { label: 'Medium 7"', add: 700 },
    { label: 'Large 10"', add: 1651 },
  ],
};

const pizzaSizes: OptionGroup = {
  name: "Size",
  kind: "single",
  values: [
    { label: 'Small 5"', add: 0 },
    { label: 'Medium 7"', add: 650 },
    { label: 'Large 10"', add: 1150 },
  ],
};

const sandwichAddOns: OptionGroup = {
  name: "Add ons",
  kind: "multi",
  values: [...burgerAddOns.values, { label: "Egg", add: 50 }],
};

const pizzaCheese: OptionGroup = { name: "Add ons", kind: "multi", values: [{ label: "Cheese", add: 50 }] };

export const menu: MenuItem[] = [
  // Appetizers
  { id: 12144, name: "Chicken Crispers", category: "appetizers", price: 499, image: "/images/chicken-crispers.jpg", options: [sauceAddOn], url: item("chicken-crispers-12144") },
  { id: 12146, name: "Cheezy Sticks", category: "appetizers", price: 599, image: "/images/cheezy-sticks.jpg", options: [sauceAddOn], url: item("cheezy-sticks-12146") },

  // Burgers
  { id: 12147, description: "Grilled chicken or beef patty, crispy onion rings, topped with cheese sticks.", cutout: "/images/cut/molten-lava-sq.png", name: "Chicago Special Molten Lava", category: "burgers", price: 799, image: "/images/molten-lava.jpg", options: [beefOrChicken, burgerAddOns], url: item("chicago-special-molten-lava-12147") },
  { id: 12148, description: "Smashed chicken or beef patty with bologna slice, crispy onion rings, BBQ sauce & cheese slice.", cutout: "/images/cut/smoke-house-sq.png", name: "Smoke House", category: "burgers", price: 799, image: "/images/smoke-house.jpg", options: [beefOrChicken, burgerAddOns], url: item("smoke-house-12148") },
  {
    id: 12149, description: "Homemade grilled chicken or beef patty with caramelised onion, mushroom & cheese slice.", cutout: "/images/cut/firehouse.png", name: "The Firehouse", category: "burgers", price: 599, image: "/images/firehouse.jpg",
    options: [{ name: "Option", kind: "single", values: [{ label: "Beef", add: 0 }, { label: "Chicken", add: 51 }] }, burgerAddOns],
    url: item("the-firehouse-12149"),
  },
  {
    id: 12150, description: "Juicy grilled beef patty, lettuce, tomato & cheese slice, topped with a half-fried egg.", cutout: "/images/cut/mama-mia.png", name: "The Mama Mia", category: "burgers", price: 650, image: "/images/mama-mia.jpg",
    options: [{ name: "Add ons", kind: "multi", values: [...burgerAddOns.values, { label: "Extra Beef Patty", add: 189 }] }],
    url: item("the-mama-mia-12150"),
  },
  { id: 12151, description: "Tender chicken fillet stuffed with cheese, jalapeños & black olives, with crunchy lettuce.", cutout: "/images/cut/stuffed-chicken-burger-sq.png", name: "Stuffed Chicken Burger", category: "burgers", price: 699, image: "/images/stuffed-chicken-burger.jpg", options: [burgerAddOns], url: item("stuffed-chicken-burger-12151") },
  { id: 12152, description: "Crispy-coated Thai boneless fillet, cheese slice & the house special sauce.", cutout: "/images/cut/crunch-chicken-burger-sq.png", name: "Crunch Chicken Burger", category: "burgers", price: 499, image: "/images/crunch-chicken-burger.jpg", options: [burgerAddOns], url: item("crunch-chicken-burger-12152") },

  // Deep Dish
  { id: 12153, description: "Homemade chicken in garlic butter & herb sauce, mushrooms and premium cheese.", cutout: "/images/cut/deep-dish-chicago-special.png", name: "Chicago Special Deep Dish Pizza", category: "deep-dish-pizza", price: 649, image: "/images/deep-dish-chicago-special.jpg", options: [deepDishSizes], url: item("chicago-special-deep-dish-pizza-12153") },
  { id: 12154, description: "Oven-roasted chicken breast, green chillies & quality cheese.", name: "Spicy Barbeque Deep Dish Pizza", category: "deep-dish-pizza", price: 649, image: "/images/deep-dish-spicy-bbq.jpg", options: [deepDishSizes], url: item("spicy-barbeque-deep-dish-pizza-12154") },
  { id: 12155, description: "Chicken chunks & premium cheese, topped with homemade creamy ranch.", name: "Ranch Deep Dish Pizza", category: "deep-dish-pizza", price: 649, image: "/images/deep-dish-ranch.jpg", options: [deepDishSizes], url: item("ranch-deep-dish-pizza-12155") },
  { id: 12156, description: "Homemade chicken with peri peri sauce, mushrooms, chilli flakes & premium cheese.", name: "Peri Peri Deep Dish Pizza", category: "deep-dish-pizza", price: 649, image: "/images/deep-dish-peri-peri.jpg", options: [deepDishSizes], url: item("peri-peri-deep-dish-pizza-12156") },
  {
    id: 12179, name: "Half & Half Deep Dish", category: "deep-dish-pizza", price: 649, image: "/images/half-half.jpg",
    options: [{ name: "Pizza flavours", kind: "single", values: ["Chicago Special", "Spicy Barbeque", "Ranch", "Peri Peri"].map((label) => ({ label, add: 0 })) }],
    url: item("half-half-deep-dish-12179"),
  },

  // Sandwiches
  { id: 12157, description: "Three layers of toasted bread, iceberg, tomato, grilled chicken, egg & cheese with mustard mayo. Served with fries.", name: "Club Sandwich", category: "sandwiches", price: 599, image: "/images/club-sandwich.jpg", options: [sandwichAddOns], url: item("club-sandwich-12157") },
  { id: 12158, description: "Three layers of toasted bread, sautéed vegetables, special chicken breast, cheese & homemade honey mustard.", name: "Chicago Special Sandwich", category: "sandwiches", price: 599, image: "/images/chicago-special-sandwich.jpg", options: [sandwichAddOns], url: item("chicago-special-sandwich-12158") },

  // Pizza
  { id: 12159, description: "Tomato sauce, tikka chicken, capsicum, onion, mushrooms, black olives & premium cheese.", name: "Chicken Tikka Pizza", category: "pizza", price: 599, image: "/images/pizza-chicken-tikka.jpg", options: [pizzaSizes, sauceAddOn, pizzaCheese], url: item("chicken-tikka-pizza-12159") },
  { id: 12160, description: "Tomato sauce with mozzarella, cheddar, cottage & parmesan.", name: "Cheese Lover Pizza", category: "pizza", price: 599, image: "/images/pizza-cheese-lover.jpg", options: [pizzaSizes, sauceAddOn, pizzaCheese], url: item("cheese-lover-pizza-12160") },
  { id: 12161, description: "Homemade marinara, chicken chunks, sausages, mushrooms, jalapeños, capsicum, onion, tomato, black olives & premium cheese.", name: "Chicago Special Pizza", category: "pizza", price: 599, image: "/images/pizza-chicago-special.jpg", options: [pizzaSizes, sauceAddOn, pizzaCheese], url: item("chicago-special-pizza-12161") },
  { id: 12162, name: "Spicy Barbeque Pizza", category: "pizza", price: 599, image: "/images/pizza-spicy-bbq.jpg", options: [pizzaSizes, sauceAddOn, pizzaCheese], url: item("spicy-barbeque-pizza-12162") },

  // Pasta
  { id: 12163, description: "Fettuccine in a homemade creamy sauce with chicken & cheese.", name: "Fettuccine Pasta", category: "pasta", price: 649, image: "/images/fettuccine-pasta.jpg", options: [], url: item("fettuccine-pasta-12163") },

  // Wrap
  { id: 12165, description: "Crunchy chicken strips, fries, iceberg, jalapeño & black olives.", name: "Chicago Chicken Crunch Wrap", category: "wrap", price: 599, image: "/images/chicken-crunch-wrap.jpg", options: [sauceAddOn, { name: "Add ons", kind: "multi", values: [{ label: "Fries", add: 70 }] }], url: item("chicago-chicken-crunch-wrap-12165") },

  // Fries
  { id: 12166, name: "Plain Fries", category: "fries", price: 249, image: "/images/plain-fries.jpg", options: [sauceAddOn], url: item("plain-fries-12166") },
  { id: 12167, description: "Fries tossed in masala. Serves 1.", name: "Masala Fries", category: "fries", price: 280, options: [sauceAddOn], url: item("masala-fries-12167") },
  { id: 12168, description: "Hot fries drenched in garlic mayo.", name: "Garlic Mayo Fries", category: "fries", price: 349, options: [sauceAddOn], url: item("garlic-mayo-fries-12168") },
  { id: 12169, description: "Masala loaded fries. Serves 1.", cutout: "/images/cut/loaded-fries-plate.png", name: "Loaded Fries", category: "fries", price: 599, image: "/images/loaded-fries.jpg", options: [sauceAddOn], url: item("loaded-fries-12169") },

  // Beverages
  { id: 12170, name: "Cold Drink", category: "beverages", price: 99, image: "/images/cold-drink.jpg", options: [{ name: "Size", kind: "single", values: [{ label: "350 ml", add: 0 }, { label: "500 ml", add: 20 }, { label: "1.5 litre", add: 100 }] }], url: item("cold-drink-12170") },
  { id: 12171, name: "Water", category: "beverages", price: 99, image: "/images/water.jpg", options: [{ name: "Size", kind: "single", values: [{ label: "500 ml", add: 0 }, { label: "1.5 litre", add: 41 }] }], url: item("water-12171") },
  { id: 12172, name: "Mint Margarita", category: "beverages", price: 249, image: "/images/mint-margarita.jpg", options: [], url: item("mint-margarita-12172") },
  { id: 12173, name: "Oreo Shake", category: "beverages", price: 349, image: "/images/oreo-shake.jpg", options: [], url: item("oreo-shake-12173") },

  // Sauces
  { id: 12174, name: "Garlic Mayo", category: "sauces", price: 59, options: [], url: item("garlic-mayo-12174") },
  { id: 12175, name: "Barbeque", category: "sauces", price: 59, options: [], url: item("barbeque-12175") },
  { id: 12176, name: "Jalapeno Sauce", category: "sauces", price: 59, options: [], url: item("jalapeno-sauce-12176") },
  { id: 12177, name: "Honey Mustard", category: "sauces", price: 59, options: [], url: item("honey-mustard-12177") },
];

export const byId = (id: number) => {
  const found = menu.find((m) => m.id === id);
  if (!found) throw new Error(`Menu item ${id} not found`);
  return found;
};

/** True when the item has a size/variant option that changes the price. */
export const hasPricedSizes = (m: MenuItem) =>
  m.options.some((g) => g.kind === "single" && g.name !== "Add on — sauce" && g.values.some((v) => v.add > 0));

export const sizeGroup = (m: MenuItem) =>
  m.options.find((g) => g.kind === "single" && g.name !== "Add on — sauce" && g.values.some((v) => v.add > 0));

export const formatRs = (n: number) => `Rs ${n.toLocaleString("en-PK")}`;

/** "From Rs 649" when sizes raise the price, otherwise "Rs 649". */
export const priceLabel = (m: MenuItem) => (hasPricedSizes(m) ? `From ${formatRs(m.price)}` : formatRs(m.price));

/** Short factual summary of an item's options, used instead of invented descriptions. */
export const optionSummary = (m: MenuItem) => {
  const size = sizeGroup(m) ?? m.options.find((g) => g.name === "Option" || g.name === "Pizza flavours");
  if (size) return size.values.map((v) => v.label).join(" · ");
  if (m.options.length) return m.options.map((g) => g.name.replace("Add on — sauce", "Sauce add-on")).join(" · ");
  return "";
};
