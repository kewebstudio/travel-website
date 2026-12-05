
export const mainNavigation = [
  {
    id: 1,
    label: "Home",
    path: "/",
    type: "link",
  },
  {
    id: 2,
    label: "Destinations",
    path: "/destinations",
    type: "dropdown",
    children: [
      {
        label: "All Destinations",
        path: "/destinations",
      },
      {
        label: "Domestic",
        path: "/destinations?type=domestic",
      },
      {
        label: "International",
        path: "/destinations?type=international",
      },
    ],
  },
  {
    id: 3,
    label: "Experiences",
    path: "/experiences",
    type: "dropdown",
    children: [
      {
        label: "Beach & Island Escapes",
        path: "/experiences?category=beaches",
      },
      {
        label: "Adventure & Wildlife",
        path: "/experiences?category=adventure",
      },
      {
        label: "Family Holidays",
        path: "/experiences?category=family",
      },
      {
        label: "Cultural Experiences",
        path: "/experiences?category=culture",
      },
      {
        label: "Luxury Stays",
        path: "/experiences?category=luxury",
      },
      {
        label: "Nature & Mountains",
        path: "/experiences?category=nature",
      },
      {
        label: "Water Adventures",
        path: "/experiences?category=adventure",
      },
      {
        label: "City Exploration",
        path: "/experiences?category=city",
      },
    ],
  },
  {
    id: 4,
    label: "Packages",
    path: "/packages",
    type: "link",
  },
  {
    id: 5,
    label: "About Us",
    path: "/about",
    type: "link",
  },
  {
    id: 6,
    label: "Contact",
    path: "/contact",
    type: "link",
  },
];

export const footerNavigation = {
  explore: [
    {
      label: "Destinations",
      path: "/destinations",
    },
    {
      label: "Experiences",
      path: "/experiences",
    },
    {
      label: "Tour Packages",
      path: "/packages",
    },
    {
      label: "Plan Your Trip",
      path: "/plan-your-trip",
    },
  ],

  company: [
    {
      label: "About Us",
      path: "/about",
    },
    {
      label: "Contact Us",
      path: "/contact",
    },
    {
      label: "FAQs",
      path: "/faq",
    },
  ],

  legal: [
    {
      label: "Privacy Policy",
      path: "/privacy-policy",
    },
    {
      label: "Terms & Conditions",
      path: "/terms-and-conditions",
    },
  ],
};

export const navigationCTA = {
  label: "Plan Your Trip",
  path: "/plan-your-trip",
};

export default mainNavigation;
