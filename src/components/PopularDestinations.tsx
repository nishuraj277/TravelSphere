"use client";

import { useEffect, useMemo, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";
import {
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MousePointer2,
  Star,
} from "lucide-react";

type GeoFeature = {
  type: "Feature";
  properties?: Record<string, unknown>;
  geometry: {
    type: string;
    coordinates: unknown;
  };
};

type GeoJSONCollection = {
  type: "FeatureCollection";
  features: GeoFeature[];
};

type Destination = {
  title: string;
  state: string;
  image: string;
  nights: string;
  price: string;
  rating: string;
  coordinates: [number, number];
};

type StateConfig = {
  name: string;
  slug: string;
  destinations: Destination[];
};

/* =========================================================
   MAP URLS
========================================================= */

const INDIA_GEOJSON_URL =
  "https://raw.githubusercontent.com/udit-001/india-maps-data/main/geojson/india.geojson";

const STATE_GEOJSON_BASE =
  "https://raw.githubusercontent.com/udit-001/india-maps-data/main/geojson/states";

/* =========================================================
   STATE MAP CONFIG
========================================================= */

const STATE_CONFIGS: Record<string, StateConfig> = {
  Rajasthan: {
    name: "Rajasthan",
    slug: "rajasthan",
    destinations: [
      {
        title: "Jaipur",
        state: "Rajasthan",
        image:
          "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,999",
        rating: "4.7",
        coordinates: [75.7873, 26.9124],
      },
      {
        title: "Udaipur",
        state: "Rajasthan",
        image:
          "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹10,999",
        rating: "4.8",
        coordinates: [73.7125, 24.5854],
      },
      {
        title: "Jaisalmer",
        state: "Rajasthan",
        image:
          "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
        nights: "4 Nights",
        price: "₹11,499",
        rating: "4.8",
        coordinates: [70.9083, 26.9157],
      },
      {
        title: "Jodhpur",
        state: "Rajasthan",
        image:
          "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,499",
        rating: "4.7",
        coordinates: [73.0243, 26.2389],
      },
      {
        title: "Pushkar",
        state: "Rajasthan",
        image:
          "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
        nights: "2 Nights",
        price: "₹7,999",
        rating: "4.6",
        coordinates: [74.5572, 26.4897],
      },
    ],
  },

  "Himachal Pradesh": {
    name: "Himachal Pradesh",
    slug: "himachal-pradesh",
    destinations: [
      {
        title: "Shimla",
        state: "Himachal Pradesh",
        image:
          "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=85",
        nights: "4 Nights",
        price: "₹12,499",
        rating: "4.7",
        coordinates: [77.1734, 31.1048],
      },
      {
        title: "Manali",
        state: "Himachal Pradesh",
        image:
          "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
        nights: "4 Nights",
        price: "₹11,499",
        rating: "4.6",
        coordinates: [77.1892, 32.2396],
      },
      {
        title: "Spiti Valley",
        state: "Himachal Pradesh",
        image:
          "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=85",
        nights: "5 Nights",
        price: "₹13,999",
        rating: "4.8",
        coordinates: [78.0222, 32.246],
      },
      {
        title: "Dharamshala",
        state: "Himachal Pradesh",
        image:
          "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,999",
        rating: "4.7",
        coordinates: [76.3234, 32.219],
      },
      {
        title: "Kasol",
        state: "Himachal Pradesh",
        image:
          "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,999",
        rating: "4.6",
        coordinates: [77.315, 32.01],
      },
    ],
  },

  Goa: {
    name: "Goa",
    slug: "goa",
    destinations: [
      {
        title: "North Goa",
        state: "Goa",
        image:
          "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
        nights: "4 Nights",
        price: "₹10,999",
        rating: "4.8",
        coordinates: [73.756, 15.55],
      },
      {
        title: "South Goa",
        state: "Goa",
        image:
          "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
        nights: "4 Nights",
        price: "₹11,499",
        rating: "4.8",
        coordinates: [73.96, 15.25],
      },
      {
        title: "Baga Beach",
        state: "Goa",
        image:
          "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,999",
        rating: "4.7",
        coordinates: [73.7517, 15.5557],
      },
      {
        title: "Calangute",
        state: "Goa",
        image:
          "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,499",
        rating: "4.7",
        coordinates: [73.755, 15.543],
      },
    ],
  },

  Kerala: {
    name: "Kerala",
    slug: "kerala",
    destinations: [
      {
        title: "Munnar",
        state: "Kerala",
        image:
          "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹10,499",
        rating: "4.8",
        coordinates: [77.0595, 10.0889],
      },
      {
        title: "Alleppey",
        state: "Kerala",
        image:
          "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,999",
        rating: "4.7",
        coordinates: [76.3388, 9.4981],
      },
      {
        title: "Varkala",
        state: "Kerala",
        image:
          "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,999",
        rating: "4.7",
        coordinates: [76.7162, 8.7379],
      },
      {
        title: "Wayanad",
        state: "Kerala",
        image:
          "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,499",
        rating: "4.6",
        coordinates: [76.132, 11.6854],
      },
    ],
  },

  Uttarakhand: {
    name: "Uttarakhand",
    slug: "uttarakhand",
    destinations: [
      {
        title: "Rishikesh",
        state: "Uttarakhand",
        image:
          "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,999",
        rating: "4.7",
        coordinates: [78.2676, 30.0869],
      },
      {
        title: "Mussoorie",
        state: "Uttarakhand",
        image:
          "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,499",
        rating: "4.7",
        coordinates: [78.1025, 30.4598],
      },
      {
        title: "Nainital",
        state: "Uttarakhand",
        image:
          "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,999",
        rating: "4.8",
        coordinates: [79.4542, 29.3919],
      },
      {
        title: "Kedarnath",
        state: "Uttarakhand",
        image:
          "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=85",
        nights: "4 Nights",
        price: "₹11,999",
        rating: "4.8",
        coordinates: [79.0669, 30.7352],
      },
    ],
  },

  "Uttar Pradesh": {
    name: "Uttar Pradesh",
    slug: "uttar-pradesh",
    destinations: [
      {
        title: "Varanasi",
        state: "Uttar Pradesh",
        image:
          "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,499",
        rating: "4.7",
        coordinates: [82.9739, 25.3176],
      },
      {
        title: "Agra",
        state: "Uttar Pradesh",
        image:
          "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,999",
        rating: "4.8",
        coordinates: [78.0081, 27.1767],
      },
      {
        title: "Ayodhya",
        state: "Uttar Pradesh",
        image:
          "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=85",
        nights: "2 Nights",
        price: "₹7,999",
        rating: "4.7",
        coordinates: [82.1998, 26.7922],
      },
      {
        title: "Mathura",
        state: "Uttar Pradesh",
        image:
          "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85",
        nights: "2 Nights",
        price: "₹7,499",
        rating: "4.6",
        coordinates: [77.6737, 27.4924],
      },
    ],
  },

  "Tamil Nadu": {
    name: "Tamil Nadu",
    slug: "tamil-nadu",
    destinations: [
      {
        title: "Ooty",
        state: "Tamil Nadu",
        image:
          "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,499",
        rating: "4.7",
        coordinates: [76.6932, 11.4064],
      },
      {
        title: "Chennai",
        state: "Tamil Nadu",
        image:
          "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,999",
        rating: "4.6",
        coordinates: [80.2707, 13.0827],
      },
      {
        title: "Madurai",
        state: "Tamil Nadu",
        image:
          "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=85",
        nights: "2 Nights",
        price: "₹7,999",
        rating: "4.7",
        coordinates: [78.1198, 9.9252],
      },
      {
        title: "Rameswaram",
        state: "Tamil Nadu",
        image:
          "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=85",
        nights: "2 Nights",
        price: "₹8,499",
        rating: "4.7",
        coordinates: [79.3129, 9.2876],
      },
    ],
  },

  Maharashtra: {
    name: "Maharashtra",
    slug: "maharashtra",
    destinations: [
      {
        title: "Mumbai",
        state: "Maharashtra",
        image:
          "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹10,999",
        rating: "4.7",
        coordinates: [72.8777, 19.076],
      },
      {
        title: "Lonavala",
        state: "Maharashtra",
        image:
          "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=85",
        nights: "2 Nights",
        price: "₹8,499",
        rating: "4.7",
        coordinates: [73.4072, 18.7546],
      },
      {
        title: "Mahabaleshwar",
        state: "Maharashtra",
        image:
          "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,499",
        rating: "4.8",
        coordinates: [73.655, 17.93],
      },
      {
        title: "Konkan",
        state: "Maharashtra",
        image:
          "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,999",
        rating: "4.6",
        coordinates: [73.5, 16.5],
      },
    ],
  },

  Karnataka: {
    name: "Karnataka",
    slug: "karnataka",
    destinations: [
      {
        title: "Bengaluru",
        state: "Karnataka",
        image:
          "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,999",
        rating: "4.6",
        coordinates: [77.5946, 12.9716],
      },
      {
        title: "Coorg",
        state: "Karnataka",
        image:
          "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,499",
        rating: "4.8",
        coordinates: [75.7397, 12.3375],
      },
      {
        title: "Hampi",
        state: "Karnataka",
        image:
          "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,999",
        rating: "4.7",
        coordinates: [76.463, 15.335],
      },
      {
        title: "Gokarna",
        state: "Karnataka",
        image:
          "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,999",
        rating: "4.7",
        coordinates: [74.4917, 14.5479],
      },
    ],
  },

  Sikkim: {
    name: "Sikkim",
    slug: "sikkim",
    destinations: [
      {
        title: "Gangtok",
        state: "Sikkim",
        image:
          "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹10,499",
        rating: "4.8",
        coordinates: [88.6139, 27.3389],
      },
      {
        title: "North Sikkim",
        state: "Sikkim",
        image:
          "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
        nights: "4 Nights",
        price: "₹12,499",
        rating: "4.8",
        coordinates: [88.75, 27.65],
      },
      {
        title: "Pelling",
        state: "Sikkim",
        image:
          "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹9,999",
        rating: "4.7",
        coordinates: [88.215, 27.305],
      },
    ],
  },

  Bihar: {
    name: "Bihar",
    slug: "bihar",
    destinations: [
      {
        title: "Gaya",
        state: "Bihar",
        image:
          "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=85",
        nights: "2 Nights",
        price: "₹7,499",
        rating: "4.6",
        coordinates: [84.9994, 24.7914],
      },
      {
        title: "Nalanda",
        state: "Bihar",
        image:
          "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=85",
        nights: "2 Nights",
        price: "₹7,999",
        rating: "4.6",
        coordinates: [85.4439, 25.1367],
      },
      {
        title: "Rajgir",
        state: "Bihar",
        image:
          "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=85",
        nights: "2 Nights",
        price: "₹7,999",
        rating: "4.7",
        coordinates: [85.4125, 25.028],
      },
      {
        title: "Valmiki Nagar",
        state: "Bihar",
        image:
          "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,999",
        rating: "4.7",
        coordinates: [84.25, 27.55],
      },
    ],
  },

  "West Bengal": {
    name: "West Bengal",
    slug: "west-bengal",
    destinations: [
      {
        title: "Kolkata",
        state: "West Bengal",
        image:
          "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹8,999",
        rating: "4.6",
        coordinates: [88.3639, 22.5726],
      },
      {
        title: "Darjeeling",
        state: "West Bengal",
        image:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85",
        nights: "3 Nights",
        price: "₹10,499",
        rating: "4.8",
        coordinates: [88.2636, 27.041],
      },
      {
        title: "Digha",
        state: "West Bengal",
        image:
          "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=85",
        nights: "2 Nights",
        price: "₹7,999",
        rating: "4.6",
        coordinates: [87.5167, 21.628],
      },
    ],
  },
};

/* =========================================================
   INDIA FEATURED DESTINATIONS
========================================================= */

const INDIA_DESTINATIONS: Destination[] = [
  {
    title: "Agra",
    state: "Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85",
    nights: "3 Nights",
    price: "₹9,999",
    rating: "4.8",
    coordinates: [78.0081, 27.1767],
  },
  {
    title: "Varanasi",
    state: "Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=85",
    nights: "3 Nights",
    price: "₹8,499",
    rating: "4.7",
    coordinates: [82.9739, 25.3176],
  },
  {
    title: "Goa",
    state: "Goa",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
    nights: "4 Nights",
    price: "₹10,999",
    rating: "4.8",
    coordinates: [74.124, 15.2993],
  },
];

/* =========================================================
   HELPERS
========================================================= */

const normalizeStateName = (name: string) => {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\s+/g, " ")
    .trim();
};

const getFeatureName = (feature: GeoFeature) => {
  const properties = feature.properties || {};

  const possibleNames = [
    properties.name,
    properties.NAME,
    properties.NAME_1,
    properties.st_nm,
    properties.ST_NM,
    properties.state,
    properties.State,
    properties["State/UT"],
    properties["state_name"],
  ];

  const found = possibleNames.find(
    (value) =>
      typeof value === "string" &&
      value.trim().length > 0
  );

  return found ? String(found) : "Unknown";
};

/* =========================================================
   COMPONENT
========================================================= */

export default function PopularDestinations() {
  const [indiaMap, setIndiaMap] =
    useState<GeoJSONCollection | null>(null);

  const [stateMap, setStateMap] =
    useState<GeoJSONCollection | null>(null);

  const [loadingIndia, setLoadingIndia] =
    useState(true);

  const [loadingState, setLoadingState] =
    useState(false);

  const [selectedState, setSelectedState] =
    useState<string | null>(null);

  const [hoveredState, setHoveredState] =
    useState<string | null>(null);

  const [hoveredDestination, setHoveredDestination] =
    useState<string | null>(null);

  const [destinationIndex, setDestinationIndex] =
    useState(0);

  const [mapView, setMapView] =
    useState<"india" | "state">("india");

  const [showComingSoon, setShowComingSoon] =
    useState(false);

  /* =========================================================
     CURRENT DESTINATIONS
  ========================================================= */

  const currentDestinations = useMemo(() => {
    if (
      mapView === "state" &&
      selectedState &&
      STATE_CONFIGS[selectedState]
    ) {
      return STATE_CONFIGS[selectedState].destinations;
    }

    return INDIA_DESTINATIONS;
  }, [mapView, selectedState]);

  /* =========================================================
     LOAD INDIA MAP
  ========================================================= */

  useEffect(() => {
    let cancelled = false;

    const loadIndiaMap = async () => {
      try {
        setLoadingIndia(true);

        const response = await fetch(
          INDIA_GEOJSON_URL
        );

        if (!response.ok) {
          throw new Error(
            "India map could not be loaded."
          );
        }

        const data =
          (await response.json()) as GeoJSONCollection;

        if (!cancelled) {
          setIndiaMap(data);
        }
      } catch (error) {
        console.error(
          "India map loading error:",
          error
        );
      } finally {
        if (!cancelled) {
          setLoadingIndia(false);
        }
      }
    };

    loadIndiaMap();

    return () => {
      cancelled = true;
    };
  }, []);

  /* =========================================================
     LOAD SELECTED STATE MAP
  ========================================================= */

  useEffect(() => {
    if (
      mapView !== "state" ||
      !selectedState ||
      !STATE_CONFIGS[selectedState]
    ) {
      return;
    }

    const config = STATE_CONFIGS[selectedState];

    let cancelled = false;

    const loadStateMap = async () => {
      try {
        setLoadingState(true);
        setStateMap(null);

        const response = await fetch(
          `${STATE_GEOJSON_BASE}/${config.slug}.geojson`
        );

        if (!response.ok) {
          throw new Error(
            `${selectedState} map could not be loaded.`
          );
        }

        const data =
          (await response.json()) as GeoJSONCollection;

        if (!cancelled) {
          setStateMap(data);
        }
      } catch (error) {
        console.error(
          `${selectedState} map loading error:`,
          error
        );
      } finally {
        if (!cancelled) {
          setLoadingState(false);
        }
      }
    };

    loadStateMap();

    return () => {
      cancelled = true;
    };
  }, [mapView, selectedState]);

  /* =========================================================
     INDIA PROJECTION
  ========================================================= */

  const indiaProjection = useMemo(() => {
    if (!indiaMap) {
      return null;
    }

    return geoMercator().fitSize(
      [850, 850],
      indiaMap as any
    );
  }, [indiaMap]);

  const indiaPath = useMemo(() => {
    if (!indiaProjection) {
      return null;
    }

    return geoPath(indiaProjection);
  }, [indiaProjection]);

  /* =========================================================
     STATE PROJECTION
  ========================================================= */

  const stateProjection = useMemo(() => {
    if (!stateMap) {
      return null;
    }

    return geoMercator().fitSize(
      [850, 850],
      stateMap as any
    );
  }, [stateMap]);

  const statePath = useMemo(() => {
    if (!stateProjection) {
      return null;
    }

    return geoPath(stateProjection);
  }, [stateProjection]);

  /* =========================================================
     STATE CLICK
  ========================================================= */

  const handleStateClick = (stateName: string) => {
    const normalized =
      normalizeStateName(stateName);

    const matchingState =
      Object.keys(STATE_CONFIGS).find(
        (state) =>
          normalizeStateName(state) === normalized
      );

    if (matchingState) {
      setSelectedState(matchingState);
      setShowComingSoon(false);
      setMapView("state");
      setDestinationIndex(0);
      setHoveredState(null);

      return;
    }

    setSelectedState(stateName);
    setShowComingSoon(true);
  };

  /* =========================================================
     BACK TO INDIA
  ========================================================= */

  const handleBackToIndia = () => {
    setMapView("india");
    setSelectedState(null);
    setStateMap(null);
    setHoveredState(null);
    setHoveredDestination(null);
    setShowComingSoon(false);
    setDestinationIndex(0);
  };

  /* =========================================================
     PREVIOUS
  ========================================================= */

  const previousDestination = () => {
    setDestinationIndex((current) => {
      return current === 0
        ? currentDestinations.length - 1
        : current - 1;
    });
  };

  /* =========================================================
     NEXT
  ========================================================= */

  const nextDestination = () => {
    setDestinationIndex((current) => {
      return current === currentDestinations.length - 1
        ? 0
        : current + 1;
    });
  };

  /* =========================================================
     SELECT DESTINATION
  ========================================================= */

  const selectDestination = (index: number) => {
    setDestinationIndex(index);
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <section className="relative overflow-hidden bg-[#020817] py-12 text-white">
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="absolute right-[-150px] top-[20%] h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[160px]" />

        <div className="absolute bottom-[-200px] left-[35%] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,130,246,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.25) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 90%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1550px] px-6 lg:px-10">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-cyan-400">
              {mapView === "india"
                ? "Explore India"
                : `Explore ${selectedState}`}
            </p>

            <h2 className="text-3xl font-black leading-tight tracking-tight md:text-4xl lg:text-5xl">
              Discover Top Destinations

              <span className="block bg-gradient-to-r from-white via-blue-200 to-cyan-400 bg-clip-text text-transparent">
                Across{" "}
                {mapView === "india"
                  ? "India"
                  : selectedState}
              </span>
            </h2>
          </div>

          {/* Instruction Card */}

          <div className="hidden rounded-2xl border border-blue-400/20 bg-[#071326]/80 px-6 py-5 shadow-[0_0_40px_rgba(37,99,235,0.08)] backdrop-blur-xl md:block">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10">
                <MousePointer2
                  size={26}
                  className="text-cyan-400"
                />
              </div>

              <div>
                <p className="font-semibold text-white">
                  {mapView === "india"
                    ? "Explore a state"
                    : "Explore destinations"}
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  {mapView === "india"
                    ? "Click any highlighted state"
                    : "Click a destination marker"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            MAIN CONTENT
        ===================================================== */}

        <div className="grid items-center gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* ===================================================
              LEFT SIDE
          =================================================== */}

          <div className="relative">
            <div className="relative mx-auto flex h-[540px] max-w-[700px] items-center justify-center">
              {/* Previous */}

              <button
                type="button"
                onClick={previousDestination}
                className="absolute left-0 z-30 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-blue-400/30 bg-[#071326]/90 text-blue-200 shadow-xl backdrop-blur-xl transition hover:scale-110 hover:border-cyan-400 hover:bg-blue-600/30"
                aria-label="Previous destination"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Cards */}

              <div className="flex items-center justify-center gap-3 sm:gap-5">
                {[
                  currentDestinations[
                    (destinationIndex +
                      currentDestinations.length -
                      1) %
                      currentDestinations.length
                  ],

                  currentDestinations[
                    destinationIndex
                  ],

                  currentDestinations[
                    (destinationIndex + 1) %
                      currentDestinations.length
                  ],
                ].map((destination, index) => {
                  const active = index === 1;

                  const realIndex =
                    currentDestinations.findIndex(
                      (item) =>
                        item.title ===
                        destination.title
                    );

                  return (
                    <button
                      type="button"
                      key={`${destination.title}-${index}`}
                      onClick={() => {
                        if (realIndex >= 0) {
                          selectDestination(realIndex);
                        }
                      }}
                      className={[
                        "group relative shrink-0 overflow-hidden rounded-[24px] border text-left",
                        "transition-all duration-500 ease-out",
                        "cursor-pointer focus:outline-none",

                        active
                          ? "h-[432px] w-[230px] border-blue-400 shadow-[0_0_40px_rgba(37,99,235,0.35)]"
                          : "h-[383px] w-[171px] border-blue-400/20 opacity-70 hover:opacity-90",
                      ].join(" ")}
                    >
                      {/* Image */}

                      <img
                        src={destination.image}
                        alt={destination.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Overlay */}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/35 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#020817]/95 via-[#020817]/50 to-transparent" />

                      {/* Content */}

                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p
                          className={[
                            "font-black text-white drop-shadow-lg",
                            active
                              ? "text-xl"
                              : "text-lg",
                          ].join(" ")}
                        >
                          {destination.title}
                        </p>

                        <div className="mt-2 flex items-center gap-2 text-sm text-slate-300">
                          <MapPin
                            size={15}
                            className="shrink-0 text-cyan-400"
                          />

                          <span>
                            {destination.state}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-sm text-slate-200">
                            <CalendarDays
                              size={15}
                              className="text-blue-400"
                            />

                            <span>
                              {destination.nights}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 rounded-lg bg-[#071b46]/90 px-2 py-1 text-sm font-semibold text-white backdrop-blur-md">
                            <Star
                              size={14}
                              className="fill-yellow-400 text-yellow-400"
                            />

                            {destination.rating}
                          </div>
                        </div>

                        <p
                          className={[
                            "font-black text-blue-400",
                            active
                              ? "mt-4 text-xl"
                              : "mt-3 text-base",
                          ].join(" ")}
                        >
                          {destination.price}

                          <span className="ml-1 text-xs font-normal text-slate-400">
                            /person
                          </span>
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Next */}

              <button
                type="button"
                onClick={nextDestination}
                className="absolute right-0 z-30 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-blue-400/30 bg-[#071326]/90 text-blue-200 shadow-xl backdrop-blur-xl transition hover:scale-110 hover:border-cyan-400 hover:bg-blue-600/30"
                aria-label="Next destination"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* =================================================
                SLIDER INDICATORS
            ================================================= */}

            <div className="mt-2 flex justify-center gap-2">
              {currentDestinations.map(
                (destination, index) => (
                  <button
                    key={destination.title}
                    type="button"
                    onClick={() =>
                      selectDestination(index)
                    }
                    className={[
                      "h-1.5 cursor-pointer rounded-full transition-all",
                      index === destinationIndex
                        ? "w-10 bg-blue-500"
                        : "w-6 bg-blue-400/30 hover:bg-blue-400/60",
                    ].join(" ")}
                    aria-label={`Show ${destination.title}`}
                  />
                )
              )}
            </div>
          </div>

          {/* ===================================================
              RIGHT MAP
          =================================================== */}

          <div className="relative flex min-h-[570px] items-center justify-center">
            {/* Back Button */}

            {mapView === "state" && (
              <button
                type="button"
                onClick={handleBackToIndia}
                className="absolute left-2 top-2 z-50 flex cursor-pointer items-center gap-2 rounded-full border border-blue-400/30 bg-[#071326]/90 px-5 py-3 text-sm font-semibold text-blue-200 shadow-xl backdrop-blur-xl transition hover:border-cyan-400 hover:bg-blue-500/20"
              >
                <ArrowLeft size={17} />

                Back to India
              </button>
            )}

            {/* Map Glow */}

            <div className="pointer-events-none absolute inset-10 rounded-full bg-blue-600/10 blur-[100px]" />

            {/* =================================================
                INDIA MAP
            ================================================= */}

            {mapView === "india" && (
              <div className="relative h-[570px] w-full max-w-[750px]">
                {loadingIndia && (
                  <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-400/20 border-t-blue-400" />

                      <p className="text-sm text-slate-400">
                        Loading India map...
                      </p>
                    </div>
                  </div>
                )}

                {indiaMap && indiaPath && (
                  <svg
                    viewBox="0 0 850 850"
                    className="h-full w-full overflow-visible"
                    role="img"
                    aria-label="Interactive map of India"
                  >
                    <defs>
                      <filter
                        id="indiaGlow"
                        x="-100%"
                        y="-100%"
                        width="300%"
                        height="300%"
                      >
                        <feGaussianBlur
                          stdDeviation="7"
                          result="blur"
                        />

                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>

                      <linearGradient
                        id="indiaFill"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#123a9f"
                        />

                        <stop
                          offset="50%"
                          stopColor="#0b2b82"
                        />

                        <stop
                          offset="100%"
                          stopColor="#061b59"
                        />
                      </linearGradient>

                      <linearGradient
                        id="supportedStateFill"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#2563eb"
                        />

                        <stop
                          offset="50%"
                          stopColor="#123ea8"
                        />

                        <stop
                          offset="100%"
                          stopColor="#061b59"
                        />
                      </linearGradient>
                    </defs>

                    {indiaMap.features.map(
                      (feature, index) => {
                        const stateName =
                          getFeatureName(feature);

                        const normalized =
                          normalizeStateName(
                            stateName
                          );

                        const matchingState =
                          Object.keys(
                            STATE_CONFIGS
                          ).find(
                            (state) =>
                              normalizeStateName(
                                state
                              ) === normalized
                          );

                        const isSupported =
                          Boolean(matchingState);

                        const isHovered =
                          hoveredState ===
                          stateName;

                        const isSelected =
                          selectedState ===
                          stateName;

                        const pathData =
                          indiaPath(feature as any);

                        if (!pathData) {
                          return null;
                        }

                        return (
                          <g
                            key={`${stateName}-${index}`}
                          >
                            <path
                              d={pathData}
                              fill={
                                isSupported
                                  ? "url(#supportedStateFill)"
                                  : "url(#indiaFill)"
                              }
                              stroke={
                                isHovered ||
                                isSelected
                                  ? "#67e8f9"
                                  : isSupported
                                  ? "#60a5fa"
                                  : "#3b82f6"
                              }
                              strokeWidth={
                                isHovered ||
                                isSelected
                                  ? 2.4
                                  : isSupported
                                  ? 1.3
                                  : 0.9
                              }
                              strokeLinejoin="round"
                              className="cursor-pointer outline-none transition-all duration-200"
                              style={{
                                filter:
                                  isHovered ||
                                  isSelected
                                    ? "drop-shadow(0 0 8px rgba(56,189,248,0.9))"
                                    : "none",

                                opacity:
                                  hoveredState &&
                                  hoveredState !==
                                    stateName
                                    ? 0.72
                                    : 1,
                              }}
                              onMouseEnter={() =>
                                setHoveredState(
                                  stateName
                                )
                              }
                              onMouseLeave={() =>
                                setHoveredState(null)
                              }
                              onClick={() =>
                                handleStateClick(
                                  stateName
                                )
                              }
                            />
                          </g>
                        );
                      }
                    )}
                  </svg>
                )}

                {/* Hover Label */}

                {hoveredState && (
                  <div className="pointer-events-none absolute right-4 top-16 z-30 rounded-xl border border-cyan-400/30 bg-[#071326]/95 px-4 py-3 shadow-[0_0_30px_rgba(34,211,238,0.15)] backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-wider text-cyan-400">
                      State / UT
                    </p>

                    <p className="mt-1 font-bold text-white">
                      {hoveredState}
                    </p>

                    {STATE_CONFIGS[
                      hoveredState
                    ] && (
                      <p className="mt-1 text-xs text-blue-300">
                        Click to explore
                      </p>
                    )}
                  </div>
                )}

                {/* Coming Soon */}

                {showComingSoon && (
                  <div className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2 rounded-2xl border border-blue-400/30 bg-[#071326]/95 px-6 py-4 text-center shadow-[0_0_35px_rgba(37,99,235,0.18)] backdrop-blur-xl">
                    <p className="font-bold text-white">
                      {selectedState}
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      Destinations for this state
                      are coming soon.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* =================================================
                STATE MAP
            ================================================= */}

            {mapView === "state" && (
              <div className="relative flex w-full max-w-[720px] flex-col items-center">
                <div className="relative h-[500px] w-full max-w-[720px]">
                  {loadingState && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center">
                      <div className="flex flex-col items-center gap-4">
                        <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-400/20 border-t-blue-400" />

                        <p className="text-sm text-slate-400">
                          Opening{" "}
                          {selectedState}...
                        </p>
                      </div>
                    </div>
                  )}

                  {stateMap && statePath && stateProjection && (
                    <svg
                      viewBox="0 0 850 850"
                      className="h-full w-full overflow-visible"
                      role="img"
                      aria-label={`${selectedState} map`}
                    >
                      <defs>
                        <filter
                          id="stateMapGlow"
                          x="-100%"
                          y="-100%"
                          width="300%"
                          height="300%"
                        >
                          <feGaussianBlur
                            stdDeviation="7"
                            result="blur"
                          />

                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>

                        <linearGradient
                          id="stateMapFill"
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#2563eb"
                          />

                          <stop
                            offset="50%"
                            stopColor="#123ea8"
                          />

                          <stop
                            offset="100%"
                            stopColor="#061b59"
                          />
                        </linearGradient>
                      </defs>

                      {/* =================================================
                          STATE SHAPE
                      ================================================= */}

                      {stateMap.features.map(
                        (feature, index) => {
                          const pathData =
                            statePath(
                              feature as any
                            );

                          if (!pathData) {
                            return null;
                          }

                          return (
                            <g
                              key={`state-${index}`}
                            >
                              <path
                                d={pathData}
                                fill="url(#stateMapFill)"
                                stroke="#3b82f6"
                                strokeWidth="1.2"
                                strokeLinejoin="round"
                                filter="url(#stateMapGlow)"
                              />

                              <path
                                d={pathData}
                                fill="none"
                                stroke="#60a5fa"
                                strokeWidth="1.5"
                                opacity="0.65"
                              />
                            </g>
                          );
                        }
                      )}

                      {/* =================================================
                          DESTINATION MARKERS
                      ================================================= */}

                      {currentDestinations.map(
                        (destination, index) => {
                          const projected =
                            stateProjection(
                              destination.coordinates
                            );

                          if (!projected) {
                            return null;
                          }

                          const [x, y] = projected;

                          const active =
                            index ===
                            destinationIndex;

                          /*
                           * ONLY CHANGE:
                           * Destination label box made larger
                           * so names like Mahabaleshwar
                           * are clearly visible.
                           */
                          const labelWidth =
                            Math.max(
                              190,
                              destination.title
                                .length *
                                11 +
                                60
                            );

                          const labelX =
                            x + 24;

                          const labelY =
                            y - 42;

                          const safeLabelX =
                            Math.min(
                              Math.max(
                                labelX,
                                20
                              ),
                              850 -
                                labelWidth -
                                20
                            );

                          const safeLabelY =
                            Math.min(
                              Math.max(
                                labelY,
                                20
                              ),
                              750
                            );

                          return (
                            <g
                              key={`${destination.title}-${index}`}
                              className="cursor-pointer"
                              onMouseEnter={() =>
                                setHoveredDestination(
                                  destination.title
                                )
                              }
                              onMouseLeave={() =>
                                setHoveredDestination(
                                  null
                                )
                              }
                              onClick={() =>
                                selectDestination(
                                  index
                                )
                              }
                            >
                              {/* Outer pulse */}

                              <circle
                                cx={x}
                                cy={y}
                                r={
                                  active
                                    ? 15
                                    : 11
                                }
                                fill="rgba(34,211,238,0.18)"
                                className={
                                  active
                                    ? "animate-pulse"
                                    : ""
                                }
                              />

                              {/* Main marker */}

                              <circle
                                cx={x}
                                cy={y}
                                r={
                                  active
                                    ? 9
                                    : 7
                                }
                                fill="#22d3ee"
                                stroke="#061326"
                                strokeWidth="2"
                              />

                              {/* Center */}

                              <circle
                                cx={x}
                                cy={y}
                                r="3"
                                fill="white"
                              />

                              {/* =================================================
                                  UPDATED DESTINATION LABEL
                              ================================================= */}

                              {(active ||
                                hoveredDestination ===
                                  destination.title) && (
                                <>
                                  <rect
                                    x={safeLabelX}
                                    y={safeLabelY}
                                    width={
                                      labelWidth
                                    }
                                    height="82"
                                    rx="16"
                                    fill="#061326"
                                    stroke="#2563eb"
                                    strokeWidth="1.5"
                                    opacity="0.98"
                                  />

                                  <text
                                    x={
                                      safeLabelX +
                                      18
                                    }
                                    y={
                                      safeLabelY +
                                      31
                                    }
                                    fill="white"
                                    fontSize="19"
                                    fontWeight="700"
                                  >
                                    {
                                      destination.title
                                    }
                                  </text>

                                  <text
                                    x={
                                      safeLabelX +
                                      18
                                    }
                                    y={
                                      safeLabelY +
                                      61
                                    }
                                    fill="#67e8f9"
                                    fontSize="13"
                                    fontWeight="500"
                                  >
                                    📍{" "}
                                    {
                                      destination.title
                                    }
                                  </text>
                                </>
                              )}
                            </g>
                          );
                        }
                      )}
                    </svg>
                  )}

                  {/* =================================================
                      SELECTED DESTINATION INFO
                  ================================================= */}

                  {selectedState &&
                    currentDestinations[
                      destinationIndex
                    ] && (
                      <div className="pointer-events-none absolute -bottom-16 left-1/2 z-30 -translate-x-1/2 rounded-2xl border border-blue-400/20 bg-[#071326]/90 px-5 py-3 text-center shadow-[0_0_30px_rgba(37,99,235,0.15)] backdrop-blur-xl">
                        <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
                          Selected Destination
                        </p>

                        <p className="mt-1 font-bold text-white">
                          {
                            currentDestinations[
                              destinationIndex
                            ].title
                          }
                        </p>
                      </div>
                    )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}