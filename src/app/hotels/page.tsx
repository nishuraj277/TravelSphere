"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  CalendarDays,
  Users,
  MapPin,
  Heart,
  ChevronDown,
  Minus,
  Plus,
  Wifi,
  Coffee,
} from "lucide-react";

const stays = [
  {
    type: "HOTEL",
    name: "The Highland Resort",
    location: "Manali, Himachal Pradesh",
    price: "2,799",
    rating: "4.6",
    reviews: "256 reviews",
    description: "A luxury retreat surrounded by majestic mountains and serene valleys.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Hotels",
      "Balcony",
      "Private Terrace",
      "Mountain View",
      "Garden View",
      "King Bed",
      "Kitchen",
      "Couple",
      "Family Friendly",
      "Friends Group Stay",
      "Quiet / Peaceful",
      "Honeymoon",
      "Solo",
      "Non-Smoking",
      "Ground Floor",
      "Elevator",
      "Private Entrance",
      "Swimming Pool",
      "Gym",
      "Parking",
      "Restaurant",
      "Cafe",
      "Rooftop",
      "Garden",
      "Bonfire",
      "Indoor Games",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "Couple Package",
      "Family Package",
    ],
  },
  {
    type: "RESORT",
    name: "Snow Valley Resort",
    location: "Shimla, Himachal Pradesh",
    price: "2,499",
    rating: "4.5",
    reviews: "189 reviews",
    description: "Comfortable rooms with breathtaking views and modern amenities.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Resorts",
      "Balcony",
      "Mountain View",
      "Lake / River View",
      "Garden View",
      "King Bed",
      "Twin Beds",
      "Family Friendly",
      "Friends Group Stay",
      "Quiet / Peaceful",
      "Honeymoon",
      "Solo",
      "Non-Smoking",
      "Elevator",
      "Swimming Pool",
      "Rooftop Pool",
      "Gym",
      "Parking",
      "Restaurant",
      "Cafe",
      "Rooftop",
      "Garden",
      "BBQ",
      "Bonfire",
      "Kids Play Area",
      "Indoor Games",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Car Rental",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "All Inclusive",
      "Family Package",
      "Long Stay Discount",
    ],
  },
  {
    type: "HOMESTAY",
    name: "Apple Orchard Homestay",
    location: "Manali, Himachal Pradesh",
    price: "1,799",
    rating: "4.8",
    reviews: "310 reviews",
    description: "Cozy local heritage home situated right amidst lush apple orchards.",
    image:
      "https://images.unsplash.com/photo-1544986581-efac024faf62?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Homestays",
      "Balcony",
      "Mountain View",
      "Garden View",
      "Kitchen",
      "Couple",
      "Family Friendly",
      "Quiet / Peaceful",
      "Honeymoon",
      "Solo",
      "Non-Smoking",
      "Ground Floor",
      "Private Entrance",
      "Parking",
      "Garden",
      "Bonfire",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Family Package",
      "Long Stay Discount",
    ],
  },
  {
    type: "GUEST HOUSE",
    name: "Old Town Guest House",
    location: "Jaipur, Rajasthan",
    price: "1,499",
    rating: "4.3",
    reviews: "142 reviews",
    description: "Traditional Rajasthani architecture offering an authentic cultural stay.",
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Guest Houses",
      "City View",
      "Garden View",
      "Twin Beds",
      "Family Friendly",
      "Friends Group Stay",
      "Solo",
      "Non-Smoking",
      "Ground Floor",
      "Elevator",
      "Private Entrance",
      "Parking",
      "Restaurant",
      "Cafe",
      "Garden",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Car Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Family Package",
      "Long Stay Discount",
    ],
  },
  {
    type: "VILLA",
    name: "Mountain View Private Villa",
    location: "Mussoorie, Uttarakhand",
    price: "6,999",
    rating: "4.9",
    reviews: "98 reviews",
    description: "Ultra-luxury private villa featuring a heated indoor pool and private chef.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Villas",
      "Balcony",
      "Private Terrace",
      "Mountain View",
      "Private Pool",
      "Bathtub",
      "King Bed",
      "Kitchen",
      "Couple",
      "Family Friendly",
      "Friends Group Stay",
      "Quiet / Peaceful",
      "Honeymoon",
      "Non-Smoking",
      "Private Entrance",
      "Swimming Pool",
      "Parking",
      "Restaurant",
      "Rooftop",
      "Garden",
      "BBQ",
      "Bonfire",
      "Indoor Games",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "All Inclusive",
      "Couple Package",
      "Family Package",
    ],
  },
  {
    type: "APARTMENT",
    name: "Lake View Serviced Apartment",
    location: "Udaipur, Rajasthan",
    price: "3,299",
    rating: "4.7",
    reviews: "215 reviews",
    description: "Scenic waterfront apartment with panoramic views of Lake Pichola.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Apartments",
      "Private Terrace",
      "Lake / River View",
      "City View",
      "King Bed",
      "Twin Beds",
      "Kitchen",
      "Family Friendly",
      "Friends Group Stay",
      "Solo",
      "Non-Smoking",
      "Elevator",
      "Private Entrance",
      "Parking",
      "Restaurant",
      "Cafe",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Car Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Family Package",
      "Long Stay Discount",
    ],
  },
  {
    type: "COTTAGE",
    name: "Pine Forest Cottage",
    location: "Dalhousie, Himachal Pradesh",
    price: "2,299",
    rating: "4.6",
    reviews: "178 reviews",
    description: "Rustic wooden cabin nestled deep inside dense pine woodlands.",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Cottages",
      "Balcony",
      "Private Terrace",
      "Mountain View",
      "Garden View",
      "King Bed",
      "Kitchen",
      "Couple",
      "Family Friendly",
      "Quiet / Peaceful",
      "Honeymoon",
      "Solo",
      "Non-Smoking",
      "Ground Floor",
      "Private Entrance",
      "Parking",
      "Garden",
      "BBQ",
      "Bonfire",
      "Indoor Games",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Couple Package",
      "Family Package",
    ],
  },
  {
    type: "HOTEL",
    name: "Beachside Palm Hotel",
    location: "Goa",
    price: "3,899",
    rating: "4.7",
    reviews: "420 reviews",
    description: "Steps away from the golden shoreline with vibrant beach shack access.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Hotels",
      "Balcony",
      "Private Terrace",
      "Sea / Beach View",
      "Garden View",
      "King Bed",
      "Couple",
      "Family Friendly",
      "Friends Group Stay",
      "Honeymoon",
      "Non-Smoking",
      "Elevator",
      "Swimming Pool",
      "Rooftop Pool",
      "Parking",
      "Restaurant",
      "Bar",
      "Cafe",
      "Rooftop",
      "Garden",
      "Beach Access",
      "Free Wi-Fi",
      "Airport Transfer",
      "Car Rental",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "Couple Package",
    ],
  },
  {
    type: "RESORT",
    name: "Backwater Luxury Resort",
    location: "Alleppey, Kerala",
    price: "5,499",
    rating: "4.9",
    reviews: "284 reviews",
    description: "Tranquil lagoon-front resort offering traditional houseboat cruises.",
    image:
      "https://images.unsplash.com/photo-1582610116397-edb318620f90?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Resorts",
      "Balcony",
      "Private Terrace",
      "Lake / River View",
      "Garden View",
      "Private Pool",
      "Bathtub",
      "King Bed",
      "Couple",
      "Family Friendly",
      "Quiet / Peaceful",
      "Honeymoon",
      "Non-Smoking",
      "Private Entrance",
      "Swimming Pool",
      "Indoor Pool",
      "Gym",
      "Parking",
      "Restaurant",
      "Bar",
      "Cafe",
      "Rooftop",
      "Garden",
      "BBQ",
      "Bonfire",
      "Free Wi-Fi",
      "Airport Transfer",
      "Car Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "All Inclusive",
      "Couple Package",
      "Long Stay Discount",
    ],
  },
  {
    type: "HOMESTAY",
    name: "Kerala Traditional Home",
    location: "Munnar, Kerala",
    price: "2,099",
    rating: "4.6",
    reviews: "165 reviews",
    description: "Surrounded by endless misty green tea plantations and cool breezes.",
    image:
      "https://images.unsplash.com/photo-1596178060810-72f53ce9a65c?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Homestays",
      "Balcony",
      "Mountain View",
      "Garden View",
      "Kitchen",
      "Family Friendly",
      "Quiet / Peaceful",
      "Honeymoon",
      "Solo",
      "Non-Smoking",
      "Ground Floor",
      "Private Entrance",
      "Parking",
      "Garden",
      "Bonfire",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "Family Package",
    ],
  },
  {
    type: "GUEST HOUSE",
    name: "Heritage Haveli Guest House",
    location: "Jodhpur, Rajasthan",
    price: "1,999",
    rating: "4.5",
    reviews: "190 reviews",
    description: "Overlooking the majestic blue city and Mehrangarh fort.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Guest Houses",
      "Private Terrace",
      "City View",
      "Garden View",
      "Twin Beds",
      "Family Friendly",
      "Friends Group Stay",
      "Quiet / Peaceful",
      "Solo",
      "Non-Smoking",
      "Ground Floor",
      "Restaurant",
      "Cafe",
      "Rooftop",
      "Garden",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Car Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Family Package",
      "Long Stay Discount",
    ],
  },
  {
    type: "VILLA",
    name: "Goa Sunset Pool Villa",
    location: "North Goa",
    price: "8,499",
    rating: "4.9",
    reviews: "312 reviews",
    description: "Stunning contemporary estate complete with a private party deck and pool.",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Villas",
      "Balcony",
      "Private Terrace",
      "Sea / Beach View",
      "Private Pool",
      "Bathtub",
      "King Bed",
      "Kitchen",
      "Couple",
      "Family Friendly",
      "Friends Group Stay",
      "Quiet / Peaceful",
      "Honeymoon",
      "Non-Smoking",
      "Private Entrance",
      "Swimming Pool",
      "Rooftop Pool",
      "Parking",
      "Bar",
      "Rooftop",
      "Garden",
      "BBQ",
      "Bonfire",
      "Outdoor Games",
      "Beach Access",
      "Free Wi-Fi",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "All Inclusive",
      "Couple Package",
      "Family Package",
    ],
  },
  {
    type: "APARTMENT",
    name: "City Center Premium Apartment",
    location: "Bengaluru, Karnataka",
    price: "2,899",
    rating: "4.4",
    reviews: "118 reviews",
    description: "Sleek urban hub located right in the vibrant heart of the garden city.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Apartments",
      "Balcony",
      "City View",
      "King Bed",
      "Twin Beds",
      "Kitchen",
      "Family Friendly",
      "Friends Group Stay",
      "Solo",
      "Non-Smoking",
      "Elevator",
      "Private Entrance",
      "Swimming Pool",
      "Gym",
      "Parking",
      "Cafe",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Car Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Long Stay Discount",
    ],
  },
  {
    type: "COTTAGE",
    name: "Valley Mist Cottage",
    location: "Kasauli, Himachal Pradesh",
    price: "2,699",
    rating: "4.7",
    reviews: "154 reviews",
    description: "Charming colonial-era cottage surrounded by tranquil oak forests.",
    image:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Cottages",
      "Balcony",
      "Private Terrace",
      "Mountain View",
      "Garden View",
      "King Bed",
      "Kitchen",
      "Couple",
      "Family Friendly",
      "Quiet / Peaceful",
      "Honeymoon",
      "Solo",
      "Non-Smoking",
      "Ground Floor",
      "Private Entrance",
      "Parking",
      "Garden",
      "BBQ",
      "Bonfire",
      "Indoor Games",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Couple Package",
      "Family Package",
    ],
  },
  {
    type: "HOTEL",
    name: "Ganga View Boutique Hotel",
    location: "Rishikesh, Uttarakhand",
    price: "2,399",
    rating: "4.6",
    reviews: "230 reviews",
    description: "Awaken to spiritual chants and direct scenic views of the holy Ganges.",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Hotels",
      "Balcony",
      "Lake / River View",
      "City View",
      "King Bed",
      "Couple",
      "Family Friendly",
      "Friends Group Stay",
      "Quiet / Peaceful",
      "Solo",
      "Non-Smoking",
      "Elevator",
      "Swimming Pool",
      "Gym",
      "Parking",
      "Restaurant",
      "Cafe",
      "Rooftop",
      "Garden",
      "Bonfire",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Airport Transfer",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "Couple Package",
      "Long Stay Discount",
    ],
  },
  {
    type: "RESORT",
    name: "Desert Luxury Camp Resort",
    location: "Jaisalmer, Rajasthan",
    price: "4,799",
    rating: "4.8",
    reviews: "267 reviews",
    description: "Starlit Swiss tent camping paired with majestic golden sand dunes safari.",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Resorts",
      "Private Terrace",
      "Garden View",
      "King Bed",
      "Couple",
      "Family Friendly",
      "Friends Group Stay",
      "Quiet / Peaceful",
      "Honeymoon",
      "Non-Smoking",
      "Ground Floor",
      "Restaurant",
      "Bar",
      "Garden",
      "BBQ",
      "Bonfire",
      "Kids Play Area",
      "Indoor Games",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Car Rental",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "All Inclusive",
      "Couple Package",
      "Family Package",
    ],
  },
  {
    type: "HOMESTAY",
    name: "Meghalaya Cloud Homestay",
    location: "Shillong, Meghalaya",
    price: "1,899",
    rating: "4.7",
    reviews: "135 reviews",
    description: "Nestled in the Scotland of the East amidst rolling hills and waterfalls.",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Homestays",
      "Balcony",
      "Mountain View",
      "Garden View",
      "Kitchen",
      "Family Friendly",
      "Friends Group Stay",
      "Quiet / Peaceful",
      "Solo",
      "Non-Smoking",
      "Ground Floor",
      "Private Entrance",
      "Parking",
      "Garden",
      "Bonfire",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "Family Package",
      "Long Stay Discount",
    ],
  },
  {
    type: "GUEST HOUSE",
    name: "Temple Lane Guest House",
    location: "Varanasi, Uttar Pradesh",
    price: "1,299",
    rating: "4.2",
    reviews: "95 reviews",
    description: "A peaceful cultural retreat steps away from ancient historical ghats.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Guest Houses",
      "City View",
      "Twin Beds",
      "Family Friendly",
      "Friends Group Stay",
      "Solo",
      "Quiet / Peaceful",
      "Non-Smoking",
      "Ground Floor",
      "Private Entrance",
      "Restaurant",
      "Cafe",
      "Rooftop",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Airport Transfer",
      "Car Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Family Package",
    ],
  },
  {
    type: "VILLA",
    name: "Coorg Coffee Estate Villa",
    location: "Coorg, Karnataka",
    price: "5,999",
    rating: "4.8",
    reviews: "210 reviews",
    description: "Private plantation estate surrounded by rich aroma of coffee and spice trees.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Villas",
      "Balcony",
      "Private Terrace",
      "Mountain View",
      "Garden View",
      "Private Pool",
      "Bathtub",
      "King Bed",
      "Kitchen",
      "Couple",
      "Family Friendly",
      "Friends Group Stay",
      "Quiet / Peaceful",
      "Honeymoon",
      "Non-Smoking",
      "Ground Floor",
      "Private Entrance",
      "Swimming Pool",
      "Gym",
      "Parking",
      "Restaurant",
      "Garden",
      "BBQ",
      "Bonfire",
      "Kids Play Area",
      "Indoor Games",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "Couple Package",
      "Family Package",
      "Long Stay Discount",
    ],
  },
  {
    type: "APARTMENT",
    name: "Marine Drive Sea View Apartment",
    location: "Mumbai, Maharashtra",
    price: "4,499",
    rating: "4.6",
    reviews: "340 reviews",
    description: "Iconic art deco style luxury apartment overlooking the Arabian Sea.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Apartments",
      "Balcony",
      "Sea / Beach View",
      "City View",
      "King Bed",
      "Twin Beds",
      "Kitchen",
      "Family Friendly",
      "Friends Group Stay",
      "Solo",
      "Non-Smoking",
      "Elevator",
      "Private Entrance",
      "Swimming Pool",
      "Gym",
      "Parking",
      "Restaurant",
      "Cafe",
      "Rooftop",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Airport Transfer",
      "Car Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Long Stay Discount",
    ],
  },
  {
    type: "COTTAGE",
    name: "Lakeside Pine Cottage",
    location: "Nainital, Uttarakhand",
    price: "3,199",
    rating: "4.7",
    reviews: "188 reviews",
    description: "Picturesque English-style cottage sitting right on the lake edge.",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Cottages",
      "Balcony",
      "Private Terrace",
      "Lake / River View",
      "Mountain View",
      "Garden View",
      "King Bed",
      "Kitchen",
      "Couple",
      "Family Friendly",
      "Quiet / Peaceful",
      "Honeymoon",
      "Solo",
      "Non-Smoking",
      "Ground Floor",
      "Private Entrance",
      "Parking",
      "Garden",
      "BBQ",
      "Bonfire",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Couple Package",
      "Family Package",
    ],
  },
  {
    type: "HOTEL",
    name: "Old Palace Boutique Hotel",
    location: "Udaipur, Rajasthan",
    price: "3,699",
    rating: "4.8",
    reviews: "390 reviews",
    description: "Royal heritage hospitality with courtyard dining and antique furnishings.",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Hotels",
      "Private Terrace",
      "Lake / River View",
      "City View",
      "Garden View",
      "Bathtub",
      "King Bed",
      "Couple",
      "Family Friendly",
      "Friends Group Stay",
      "Quiet / Peaceful",
      "Honeymoon",
      "Solo",
      "Non-Smoking",
      "Elevator",
      "Swimming Pool",
      "Rooftop Pool",
      "Gym",
      "Parking",
      "Restaurant",
      "Bar",
      "Cafe",
      "Rooftop",
      "Garden",
      "Bonfire",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Car Rental",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "Couple Package",
      "Family Package",
    ],
  },
  {
    type: "RESORT",
    name: "Forest Edge Wellness Resort",
    location: "Wayanad, Kerala",
    price: "4,299",
    rating: "4.7",
    reviews: "205 reviews",
    description: "Holistic ayurvedic spa resort set amidst dense tropical rainforest canopy.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85",
    filters: [
      "Resorts",
      "Balcony",
      "Private Terrace",
      "Mountain View",
      "Garden View",
      "Private Pool",
      "Bathtub",
      "King Bed",
      "Couple",
      "Family Friendly",
      "Quiet / Peaceful",
      "Honeymoon",
      "Non-Smoking",
      "Ground Floor",
      "Private Entrance",
      "Swimming Pool",
      "Indoor Pool",
      "Gym",
      "Parking",
      "Restaurant",
      "Cafe",
      "Garden",
      "BBQ",
      "Bonfire",
      "Kids Play Area",
      "Indoor Games",
      "Outdoor Games",
      "Free Wi-Fi",
      "Luggage Storage",
      "Laundry",
      "Airport Transfer",
      "Car Rental",
      "Bike Rental",
      "All Room Amenities",
      "Free Cancellation",
      "Breakfast Included",
      "Meals Included",
      "All Inclusive",
      "Couple Package",
      "Family Package",
      "Long Stay Discount",
    ],
  },
];

const indiaLocations = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const formatDisplayDate = (date: Date) => {
  const day = date.getDate();
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  const month = monthNames[date.getMonth()];
  return `${day} ${month}`;
};

export default function HotelsPage() {
  const [showSortBy, setShowSortBy] = useState(false);

  // State to track which filter category header is open (accordion style), including "STAY TYPE"
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  const [selectedStayTypes, setSelectedStayTypes] = useState<string[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const [sortBy, setSortBy] = useState("default");
  const [searchPerformed, setSearchPerformed] = useState(false);

  const [destination, setDestination] = useState("");

  const defaultCheckIn = new Date();
  const defaultCheckOut = new Date();
  defaultCheckOut.setDate(defaultCheckIn.getDate() + 1);

  const [checkIn, setCheckIn] = useState(formatDisplayDate(defaultCheckIn));
  const [checkOut, setCheckOut] = useState(formatDisplayDate(defaultCheckOut));

  const [showCheckInCalendar, setShowCheckInCalendar] = useState(false);
  const [showCheckOutCalendar, setShowCheckOutCalendar] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  const checkInCalendarRef = useRef<HTMLDivElement>(null);
  const checkOutCalendarRef = useRef<HTMLDivElement>(null);

  const [showGuests, setShowGuests] = useState(false);

  const guestsDropdownRef = useRef<HTMLDivElement>(null);
  const sortByDropdownRef = useRef<HTMLDivElement>(null);

  const [visibleCount, setVisibleCount] = useState(16);

  const toggleSortByDropdown = () => {
    setShowSortBy((prev) => !prev);
    setShowGuests(false);
    setShowCheckInCalendar(false);
    setShowCheckOutCalendar(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        guestsDropdownRef.current &&
        !guestsDropdownRef.current.contains(target)
      ) {
        setShowGuests(false);
      }

      if (
        sortByDropdownRef.current &&
        !sortByDropdownRef.current.contains(target)
      ) {
        setShowSortBy(false);
      }

      if (
        checkInCalendarRef.current &&
        !checkInCalendarRef.current.contains(target)
      ) {
        setShowCheckInCalendar(false);
      }

      if (
        checkOutCalendarRef.current &&
        !checkOutCalendarRef.current.contains(target)
      ) {
        setShowCheckOutCalendar(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);

  const [favorites, setFavorites] = useState<string[]>([]);

  const stayTypes = [
    "Hotels",
    "Resorts",
    "Homestays",
    "Guest Houses",
    "Villas",
    "Apartments",
    "Cottages",
  ];

  const sortOptions = [
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating-high", label: "Rating: High to Low" },
    { value: "rating-low", label: "Rating: High to Low" },
  ];

  const sortLabel =
    sortOptions.find((option) => option.value === sortBy)?.label ||
    "Price / Rating";

  const filterGroups = [
    {
      title: "ROOM FEATURES",
      options: [
        "Balcony",
        "Sea / Beach View",
        "Private Terrace",
        "Lake / River View",
        "Mountain View",
        "Garden View",
        "City View",
        "King Bed",
        "Private Pool",
        "Twin Beds",
        "Bathtub",
        "Kitchen",
      ],
    },
    {
      title: "GUEST / STAY PREFERENCE",
      options: [
        "Couple",
        "Honeymoon",
        "Solo",
        "Quiet / Peaceful",
        "Friends Group Stay",
        "Family Friendly",
      ],
    },
    {
      title: "SPECIAL",
      options: [
        "Smoking Allowed",
        "Ground Floor",
        "Private Entrance",
        "Non-Smoking",
        "Elevator",
      ],
    },
    {
      title: "PROPERTY FACILITIES",
      options: [
        "Swimming Pool",
        "Indoor Pool",
        "Rooftop Pool",
        "Gym",
        "Parking",
        "Restaurant",
        "Bar",
        "Cafe",
        "Rooftop",
        "Garden",
        "BBQ",
        "Bonfire",
        "Kids Play Area",
        "Indoor Games",
        "Outdoor Games",
        "Beach Access",
      ],
    },
    {
      title: "CONVENIENCE",
      options: [
        "Free Wi-Fi",
        "Laundry",
        "Car Rental",
        "Bike Rental",
        "Airport Transfer",
        "Luggage Storage",
        "All Room Amenities",
      ],
    },
    {
      title: "BOOKING",
      options: [
        "Free Cancellation",
        "Meals Included",
        "Couple Package",
        "Family Package",
        "Long Stay Discount",
        "All Inclusive",
        "Breakfast Included",
      ],
    },
  ];

  const guestSummary = useMemo(() => {
    const totalGuests = adults + children;
    return `${totalGuests} Guest${
      totalGuests !== 1 ? "s" : ""
    }, ${rooms} Room${rooms !== 1 ? "s" : ""}`;
  }, [adults, children, rooms]);

  const daysInMonth = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const date = new Date(year, month, 1);
    const days = [];
    const firstDayIndex = date.getDay();

    for (let i = 0; i < firstDayIndex; i++) {
      days.push(null);
    }

    const lastDay = new Date(year, month + 1, 0).getDate();
    for (let i = 1; i <= lastDay; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  }, [calendarMonth]);

  const increaseAdults = () => setAdults((c) => c + 1);
  const decreaseAdults = () => setAdults((c) => Math.max(1, c - 1));
  const increaseChildren = () => setChildren((c) => c + 1);
  const decreaseChildren = () => setChildren((c) => Math.max(0, c - 1));
  const increaseRooms = () => setRooms((c) => c + 1);
  const decreaseRooms = () => setRooms((c) => Math.max(1, c - 1));

  const handleSearch = () => {
    setSearchPerformed(false);
    if (!destination.trim()) return;
    setSearchPerformed(true);
    setVisibleCount(16);
  };

  const toggleStayType = (type: string) => {
    setSelectedStayTypes((current) =>
      current.includes(type) ? current.filter((i) => i !== type) : [...current, type]
    );
  };

  const toggleExtraFilter = (filter: string) => {
    setSelectedFilters((current) =>
      current.includes(filter) ? current.filter((i) => i !== filter) : [...current, filter]
    );
  };

  const handleClearAll = () => {
    setSelectedStayTypes([]);
    setSelectedFilters([]);
    setSortBy("default");
    setDestination("");
    setCheckIn(formatDisplayDate(new Date()));
    const nextDay = new Date();
    nextDay.setDate(nextDay.getDate() + 1);
    setCheckOut(formatDisplayDate(nextDay));
    setAdults(2);
    setChildren(0);
    setRooms(1);
    setSearchPerformed(false);
    setVisibleCount(16);
    setOpenCategory(null);
  };

  const filteredStays = useMemo(() => {
    const query = destination.trim().toLowerCase();
    let result = stays.filter((stay) => {
      if (query) {
        const locationLower = stay.location.toLowerCase();
        const nameLower = stay.name.toLowerCase();
        const matchesDestination =
          locationLower.includes(query) ||
          nameLower.includes(query) ||
          query.includes(locationLower);
        if (!matchesDestination) return false;
      }
      if (selectedStayTypes.length > 0) {
        const stayTypeMatches = selectedStayTypes.some((type) =>
          stay.filters.includes(type)
        );
        if (!stayTypeMatches) return false;
      }
      if (selectedFilters.length > 0) {
        const allFiltersMatch = selectedFilters.every((filter) =>
          stay.filters.includes(filter)
        );
        if (!allFiltersMatch) return false;
      }
      return true;
    });

    if (sortBy === "price-low") {
      result = [...result].sort(
        (a, b) => Number(a.price.replace(/,/g, "")) - Number(b.price.replace(/,/g, ""))
      );
    } else if (sortBy === "price-high") {
      result = [...result].sort(
        (a, b) => Number(b.price.replace(/,/g, "")) - Number(a.price.replace(/,/g, ""))
      );
    } else if (sortBy === "rating-high") {
      result = [...result].sort((a, b) => Number(b.rating) - Number(a.rating));
    } else if (sortBy === "rating-low") {
      result = [...result].sort((a, b) => Number(a.rating) - Number(b.rating));
    }
    return result;
  }, [destination, selectedStayTypes, selectedFilters, sortBy]);

  const displayedStays = useMemo(() => {
    return filteredStays.slice(0, visibleCount);
  }, [filteredStays, visibleCount]);

  const hasActiveCustomizations =
    selectedStayTypes.length > 0 ||
    selectedFilters.length > 0 ||
    sortBy !== "default" ||
    destination.trim().length > 0 ||
    adults !== 2 ||
    children !== 0 ||
    rooms !== 1;

  const toggleFavorite = (name: string) => {
    setFavorites((current) =>
      current.includes(name) ? current.filter((i) => i !== name) : [...current, name]
    );
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8fafc] text-slate-800 font-sans selection:bg-cyan-500 selection:text-white">
      {/* HERO BANNER SECTION - Mountain View with Traditional Hut, Greenery, and Winter Snowed Mountains, Height reduced by 10% */}
      <div className="relative h-67.5 w-full overflow-hidden bg-slate-950 sm:h-80">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-[0.7] contrast-105 scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=90')",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0c162d]/95 via-[#0c162d]/50 to-transparent" />

        <div className="relative mx-auto flex h-full max-w-350 flex-col justify-end px-6 pb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-light tracking-wide">Experience</span>
            <span className="font-bold text-amber-400 text-4xl sm:text-6xl tracking-tight drop-shadow-md">
              Luxury
            </span>
            <span className="font-light tracking-wide">Hotels</span>
          </h2>
          <p className="mt-2 text-sm text-slate-200 sm:text-base font-medium tracking-wide">
            Traditional alpine stays and scenic mountain retreats.
          </p>
        </div>
      </div>

      <div className="mx-auto w-[92%] max-w-350 pb-24 -mt-8 sm:-mt-10 relative z-20">
        {/* PREMIUM SEARCH & BOOKING BAR */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6">
          <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr_1fr_1.1fr_150px]">
            {/* DESTINATION */}
            <div className="relative z-30">
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-cyan-600 uppercase">
                Destination
              </label>
              <div className="flex h-13 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition-all duration-300 focus-within:border-cyan-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-cyan-500/20">
                <MapPin size={18} className="shrink-0 text-cyan-500" />
                <input
                  type="text"
                  list="india-locations"
                  value={destination}
                  onChange={(event) => {
                    setDestination(event.target.value);
                    if (!searchPerformed) {
                      setSearchPerformed(true);
                    }
                  }}
                  placeholder="Manali, Himachal Pradesh"
                  className="w-full bg-transparent text-xs text-slate-900 outline-none placeholder:text-slate-400 font-semibold"
                />
                <datalist id="india-locations">
                  {indiaLocations.map((location) => (
                    <option key={location} value={location} />
                  ))}
                </datalist>
              </div>
            </div>

            {/* CHECK IN WITH SMOOTH ANIMATED CALENDAR POPUP */}
            <div ref={checkInCalendarRef} className="relative z-40">
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-cyan-600 uppercase">
                Check In
              </label>
              <div
                onClick={() => {
                  setShowCheckInCalendar((prev) => !prev);
                  setShowCheckOutCalendar(false);
                  setShowGuests(false);
                }}
                className="flex h-13 cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 transition hover:bg-slate-100"
              >
                <div className="flex items-center gap-3">
                  <CalendarDays size={18} className="shrink-0 text-cyan-500" />
                  <span className="text-xs text-slate-800 font-semibold">{checkIn}</span>
                </div>
                <ChevronDown size={14} className="text-slate-400" />
              </div>

              {showCheckInCalendar && (
                <div className="absolute left-0 top-20.5 z-50 w-75 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-xs font-bold text-slate-800">
                      {calendarMonth.toLocaleString("default", {
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          const prev = new Date(calendarMonth);
                          prev.setMonth(prev.getMonth() - 1);
                          setCalendarMonth(prev);
                        }}
                        className="p-1 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next = new Date(calendarMonth);
                          next.setMonth(next.getMonth() + 1);
                          setCalendarMonth(next);
                        }}
                        className="p-1 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                      >
                        ›
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 mb-2">
                    <span>Su</span>
                    <span>Mo</span>
                    <span>Tu</span>
                    <span>We</span>
                    <span>Th</span>
                    <span>Fr</span>
                    <span>Sa</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs">
                    {daysInMonth.map((date, idx) => {
                      if (!date) return <div key={`empty-${idx}`} />;
                      const formatted = formatDisplayDate(date);
                      const isSelected = checkIn === formatted;

                      return (
                        <button
                          key={date.toISOString()}
                          type="button"
                          onClick={() => {
                            setCheckIn(formatted);
                            setShowCheckInCalendar(false);
                          }}
                          className={`h-8 w-8 mx-auto flex items-center justify-center rounded-xl font-semibold cursor-pointer transition ${
                            isSelected
                              ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/20"
                              : "hover:bg-slate-100 text-slate-700"
                          }`}
                        >
                          {date.getDate()}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* CHECK OUT WITH SMOOTH ANIMATED CALENDAR POPUP */}
            <div ref={checkOutCalendarRef} className="relative z-40">
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-cyan-600 uppercase">
                Check Out
              </label>
              <div
                onClick={() => {
                  if (!checkIn) return;
                  setShowCheckOutCalendar((prev) => !prev);
                  setShowCheckInCalendar(false);
                  setShowGuests(false);
                }}
                className={`flex h-13 items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 transition ${
                  !checkIn ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <CalendarDays size={18} className="shrink-0 text-cyan-500" />
                  <span className="text-xs text-slate-800 font-semibold">{checkOut}</span>
                </div>
                <ChevronDown size={14} className="text-slate-400" />
              </div>

              {showCheckOutCalendar && (
                <div className="absolute left-0 top-20.5 z-50 w-75 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-xs font-bold text-slate-800">
                      {calendarMonth.toLocaleString("default", {
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          const prev = new Date(calendarMonth);
                          prev.setMonth(prev.getMonth() - 1);
                          setCalendarMonth(prev);
                        }}
                        className="p-1 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next = new Date(calendarMonth);
                          next.setMonth(next.getMonth() + 1);
                          setCalendarMonth(next);
                        }}
                        className="p-1 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                      >
                        ›
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 mb-2">
                    <span>Su</span>
                    <span>Mo</span>
                    <span>Tu</span>
                    <span>We</span>
                    <span>Th</span>
                    <span>Fr</span>
                    <span>Sa</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs">
                    {daysInMonth.map((date, idx) => {
                      if (!date) return <div key={`empty-out-${idx}`} />;
                      const formatted = formatDisplayDate(date);
                      const isSelected = checkOut === formatted;

                      return (
                        <button
                          key={date.toISOString()}
                          type="button"
                          onClick={() => {
                            setCheckOut(formatted);
                            setShowCheckOutCalendar(false);
                          }}
                          className={`h-8 w-8 mx-auto flex items-center justify-center rounded-xl font-semibold cursor-pointer transition ${
                            isSelected
                              ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/20"
                              : "hover:bg-slate-100 text-slate-700"
                          }`}
                        >
                          {date.getDate()}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* GUESTS & ROOMS */}
            <div ref={guestsDropdownRef} className="relative z-50">
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-cyan-600 uppercase">
                Guests & Rooms
              </label>
              <button
                type="button"
                onClick={() => {
                  setShowGuests((current) => !current);
                  setShowCheckInCalendar(false);
                  setShowCheckOutCalendar(false);
                }}
                className="flex h-13 w-full cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 text-left transition hover:bg-slate-100"
              >
                <Users size={18} className="shrink-0 text-cyan-500" />
                <span className="flex-1 truncate text-xs text-slate-800 font-semibold">
                  {guestSummary}
                </span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-slate-400 transition duration-300 ${
                    showGuests ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showGuests && (
                <div className="absolute left-0 right-0 top-20.5 z-50 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-xs font-bold text-slate-800">Adults</p>
                      <p className="mt-0.5 text-[10px] text-slate-500">Ages 13 or above</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={decreaseAdults}
                        disabled={adults <= 1}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 disabled:opacity-30"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="w-5 text-center text-xs font-bold text-slate-800">
                        {adults}
                      </span>

                      <button
                        type="button"
                        onClick={increaseAdults}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-b border-slate-100 py-4">
                    <div>
                      <p className="text-xs font-bold text-slate-800">Children</p>
                      <p className="mt-0.5 text-[10px] text-slate-500">Ages 0 to 12</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={decreaseChildren}
                        disabled={children <= 0}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 disabled:opacity-30"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="w-5 text-center text-xs font-bold text-slate-800">
                        {children}
                      </span>

                      <button
                        type="button"
                        onClick={increaseChildren}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <div>
                      <p className="text-xs font-bold text-slate-800">Rooms</p>
                      <p className="mt-0.5 text-[10px] text-slate-500">Required spaces</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={decreaseRooms}
                        disabled={rooms <= 1}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 disabled:opacity-30"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="w-5 text-center text-xs font-bold text-slate-800">
                        {rooms}
                      </span>

                      <button
                        type="button"
                        onClick={increaseRooms}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowGuests(false)}
                    className="mt-5 h-10 w-full cursor-pointer rounded-xl bg-cyan-500 text-xs font-bold text-white shadow-md shadow-cyan-500/25 transition hover:bg-cyan-600"
                  >
                    Apply Selection
                  </button>
                </div>
              )}
            </div>

            {/* SEARCH */}
            <div className="flex items-end">
              <button
                type="button"
                onClick={handleSearch}
                className="flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cyan-500 text-xs font-bold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:bg-cyan-600 active:scale-[0.98]"
              >
                <Search size={17} />
                Search Hotels
              </button>
            </div>
          </div>
        </div>

        {/* MAIN BODY LAYOUT (LISTINGS LEFT + MAP & FILTERS RIGHT) */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px] items-start">
          {/* LEFT COLUMN: LISTINGS (Added min-h-150 to prevent layout collapse when 0 hotels match) */}
          <div className="min-h-150">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">
                  {destination.trim() ? `Stays in ${destination}` : "Recommended Hotels"}
                </h2>
                <p className="text-xs text-slate-500">Handpicked stays for you</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-semibold">Sort by:</span>
                <div ref={sortByDropdownRef} className="relative z-20">
                  <button
                    type="button"
                    onClick={toggleSortByDropdown}
                    className="flex h-9 min-w-37.5 cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 outline-none transition hover:border-slate-300"
                  >
                    <span>{sortLabel}</span>
                    <ChevronDown size={13} className="text-slate-400" />
                  </button>

                  {showSortBy && (
                    <div className="absolute right-0 top-10.5 mt-1 z-30 w-45 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                      {sortOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setSortBy(option.value);
                            setShowSortBy(false);
                          }}
                          className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 transition hover:bg-slate-50 hover:text-cyan-600"
                        >
                          <span>{option.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* STAY CARDS - HORIZONTAL BANNER STYLE MATCHING REFERENCE */}
            <div className="grid gap-6">
              {displayedStays.map((stay) => {
                const isFavorite = favorites.includes(stay.name);

                return (
                  <div
                    key={stay.name}
                    className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:border-cyan-500/40"
                  >
                    {/* Fixed image container with default 5% scale preview and safe inner clipping */}
                    <div className="relative h-50 sm:w-80 sm:h-auto shrink-0 overflow-hidden bg-slate-100">
                      <div
                        className="absolute inset-[-5%] h-[110%] w-[110%] bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                        style={{
                          backgroundImage: `url('${stay.image}')`,
                        }}
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-transparent" />

                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleFavorite(stay.name);
                        }}
                        aria-label={`Favorite ${stay.name}`}
                        className={`absolute right-3.5 top-3.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-slate-950/40 backdrop-blur-md transition ${
                          isFavorite
                            ? "border-rose-500 bg-rose-500/20 text-rose-400"
                            : "text-white hover:bg-slate-950/60"
                        }`}
                      >
                        <Heart size={15} fill={isFavorite ? "currentColor" : "none"} />
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-base font-bold text-slate-900 tracking-tight group-hover:text-cyan-600 transition-colors">
                                {stay.name}
                              </h3>
                              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 uppercase tracking-wide">
                                Premium
                              </span>
                            </div>

                            <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                              <MapPin size={13} className="text-cyan-500 shrink-0" />
                              <span>{stay.location}</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-lg font-black text-slate-900 tracking-tight">
                              ₹{stay.price}
                            </div>
                            <div className="text-[10px] text-slate-400 font-medium">/ night</div>
                            <div className="text-[9px] text-slate-400">Includes taxes</div>
                          </div>
                        </div>

                        {/* Amenities preview tags */}
                        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                          <span className="flex items-center gap-1.5">
                            <MapPin size={13} className="text-slate-400" /> Mountain View
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Wifi size={13} className="text-slate-400" /> Free WiFi
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Coffee size={13} className="text-slate-400" /> Breakfast
                          </span>
                        </div>

                        <p className="mt-3 text-xs text-slate-500 line-clamp-1 leading-relaxed">
                          {stay.description}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                            ★ {stay.rating}
                          </span>
                          <span className="text-xs text-slate-500 font-medium underline cursor-pointer hover:text-slate-800">
                            ({stay.reviews})
                          </span>
                        </div>

                        <button
                          type="button"
                          className="cursor-pointer rounded-xl bg-cyan-500 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-cyan-500/20 transition hover:bg-cyan-600"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* VIEW MORE / PAGINATION BUTTON */}
            {visibleCount < filteredStays.length && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 8)}
                  className="cursor-pointer rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-8 py-3.5 text-xs font-bold tracking-wider text-cyan-600 uppercase backdrop-blur-xl transition-all duration-300 hover:bg-cyan-500 hover:text-white shadow-sm"
                >
                  View More Stays
                </button>
              </div>
            )}

            {filteredStays.length === 0 && (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
                <p className="text-sm font-semibold text-slate-800">
                  No properties match your exact criteria.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Try selecting alternative locations or clearing filters to discover more.
                </p>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: FILTER RESULTS WIDGET ON TOP & MAP BELOW (Sticky positioning so it stays stable while scrolling) */}
          <div className="space-y-6 sticky top-6">
            {/* FILTER RESULTS SIDEBAR WIDGET WITH FIXED MAX-HEIGHT & SCROLLING */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                  Filter Results
                </h3>
                {hasActiveCustomizations && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="text-xs font-bold text-cyan-600 hover:underline cursor-pointer"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="max-h-110 overflow-y-auto pr-1 filter-scroll space-y-3">
                {/* STAY TYPE ACCORDION CATEGORY */}
                <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenCategory(openCategory === "STAY TYPE" ? null : "STAY TYPE")
                    }
                    className="w-full flex items-center justify-between p-3 text-left font-bold text-xs text-slate-700 uppercase tracking-wider hover:bg-slate-100/80 transition cursor-pointer"
                  >
                    <span>STAY TYPE</span>
                    <ChevronDown
                      size={14}
                      className={`text-slate-400 transition-transform duration-200 ${
                        openCategory === "STAY TYPE" ? "rotate-180 text-cyan-600" : ""
                      }`}
                    />
                  </button>

                  {openCategory === "STAY TYPE" && (
                    <div className="p-3 pt-1 space-y-2.5 bg-white border-t border-slate-100 animate-in fade-in duration-200">
                      {stayTypes.map((type) => {
                        const active = selectedStayTypes.includes(type);
                        return (
                          <label
                            key={type}
                            className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-700 select-none hover:text-slate-900"
                          >
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() => toggleStayType(type)}
                              className="h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500 cursor-pointer"
                            />
                            <span>{type}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* ACCORDION CATEGORY FILTER GROUPS */}
                {filterGroups.map((group) => {
                  const isCategoryOpen = openCategory === group.title;
                  return (
                    <div
                      key={group.title}
                      className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenCategory(isCategoryOpen ? null : group.title)
                        }
                        className="w-full flex items-center justify-between p-3 text-left font-bold text-xs text-slate-700 uppercase tracking-wider hover:bg-slate-100/80 transition cursor-pointer"
                      >
                        <span>{group.title}</span>
                        <ChevronDown
                          size={14}
                          className={`text-slate-400 transition-transform duration-200 ${
                            isCategoryOpen ? "rotate-180 text-cyan-600" : ""
                          }`}
                        />
                      </button>

                      {isCategoryOpen && (
                        <div className="p-3 pt-1 space-y-2.5 bg-white border-t border-slate-100 animate-in fade-in duration-200">
                          {group.options.map((option) => {
                            const active = selectedFilters.includes(option);
                            return (
                              <label
                                key={option}
                                className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-700 select-none hover:text-slate-900"
                              >
                                <input
                                  type="checkbox"
                                  checked={active}
                                  onChange={() => toggleExtraFilter(option)}
                                  className="h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500 cursor-pointer"
                                />
                                <span>{option}</span>
                              </label>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* EXPLORE ON MAP WIDGET */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                  Explore on Map
                </h3>
                <span className="text-xs font-bold text-cyan-600 cursor-pointer hover:underline">
                  View all
                </span>
              </div>

              <div className="relative h-55 w-full overflow-hidden rounded-xl border border-slate-100 bg-emerald-50">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[16px_16px]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute top-12 left-16 rounded-full bg-cyan-600 text-white text-[10px] font-bold px-2.5 py-1 shadow-lg ring-4 ring-cyan-500/20">
                    ₹2.4K
                  </div>
                  <div className="absolute top-20 right-12 rounded-full bg-cyan-600 text-white text-[10px] font-bold px-2.5 py-1 shadow-lg ring-4 ring-cyan-500/20">
                    ₹3.2K
                  </div>
                  <div className="absolute bottom-16 left-24 rounded-full bg-cyan-600 text-white text-[10px] font-bold px-2.5 py-1 shadow-lg ring-4 ring-cyan-500/20">
                    ₹4.5K
                  </div>
                  <div className="absolute bottom-10 right-20 rounded-full bg-cyan-600 text-white text-[10px] font-bold px-2.5 py-1 shadow-lg ring-4 ring-cyan-500/20">
                    ₹3.8K
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        button,
        [role="button"] {
          cursor: pointer;
        }

        input[type="date"] {
          color-scheme: light;
        }

        input:disabled {
          cursor: not-allowed;
        }

        .filter-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .filter-scroll::-webkit-scrollbar-track {
          background: transparent;
        }

        .filter-scroll::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 999px;
        }
      `}</style>
    </main>
  );
}