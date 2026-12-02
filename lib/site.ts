/**
 * Restaurant facts. Every value here was verified on 2 Dec 2026 against:
 * - now.menu/chicagostreet (address, phone, hours, coordinates)
 * - Google Maps listings (branch addresses, ratings, reviews)
 * - instagram.com/chicagostreetdha bio (branch phone numbers)
 */
export const site = {
  name: "Chicago Street",
  tagline: "Chicago’s Deepest Secret in Every Bite.",
  url: "https://chicagostreet.vercel.app",
  orderUrl: "https://now.menu/chicagostreet",
  instagram: "https://www.instagram.com/chicagostreetdha/",
  instagramHandle: "@chicagostreetdha",
  foodpanda: "https://www.foodpanda.pk/restaurant/cl3h/chicago-street",
  hours: "3 PM – 2 AM",
  hoursNote: "Daily, as listed on the Chicago Street ordering site",
  google: { rating: 4.1, count: 572, url: "https://maps.google.com/?cid=18142731517291609648" },
};

export type Branch = {
  name: string;
  address: string;
  phone: string;
  tel: string;
  lat: number;
  lng: number;
};

export const flagship: Branch = {
  name: "DHA Phase 1",
  address: "32/2, Street 14, Sector A Commercial, DHA Phase 1, Lahore, Pakistan",
  phone: "+92 326 0779977",
  tel: "+923260779977",
  lat: 31.485335817590716,
  lng: 74.38667153600237,
};

export const branches: Branch[] = [
  flagship,
  {
    name: "DHA Phase 6",
    address: "158 CCA, Sector C, DHA Phase 6, Lahore, Pakistan",
    phone: "+92 321 0302333",
    tel: "+923210302333",
    lat: 31.4687346,
    lng: 74.4501997,
  },
  {
    name: "Shalimar Bagh",
    address: "Shalimar Chowk, Shalamar Town, Lahore, Pakistan",
    phone: "+92 326 3779977",
    tel: "+923263779977",
    lat: 31.5839805,
    lng: 74.3808994,
  },
];

export const directionsUrl = (b: Branch) =>
  `https://www.google.com/maps/dir/?api=1&destination=${b.lat}%2C${b.lng}`;

export const mapEmbedUrl = `https://maps.google.com/maps?q=${flagship.lat},${flagship.lng}&z=17&output=embed`;

/**
 * Genuine public Google reviews of the DHA Phase 1 branch (5-star),
 * quoted as excerpts. Names shortened to first name + initial.
 */
export const reviews = [
  {
    name: "Rashid",
    meta: "Local Guide · Google review",
    rating: 5,
    when: "2 years ago",
    quote:
      "The deep dish pizza from Chicago is truly amazing. I deeply appreciate how rich and tasty it is, with its thick, buttery crust and a hearty layer of cheese and toppings.",
  },
  {
    name: "Muhammad S.",
    meta: "Local Guide · Google review",
    rating: 5,
    when: "2 years ago",
    quote:
      "Chicago Street offers a warm and inviting atmosphere that is ideal for enjoying a meal with friends and family.",
  },
  {
    name: "Fareed J.",
    meta: "Google review",
    rating: 5,
    when: "3 months ago",
    quote: "Best ever deep dish pizzza … with good service.",
  },
  {
    name: "Hafiz Asad W.",
    meta: "Local Guide · Google review",
    rating: 5,
    when: "3 years ago",
    quote:
      "The food was incredible, the service was top-notch, and the atmosphere was warm and inviting.",
  },
];
