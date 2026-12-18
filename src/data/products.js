
export const products = [
    {
      id: "autobase-motor",
      name: "Autobase Motor Insurance",
      category: "Motor Insurance",
      description:
        "Explore Singlepoint's Autobase motor insurance offering and request assistance selecting suitable protection.",
      icon: "car",
      featured: true,
    },
    {
      id: "third-party-motor",
      name: "Third-Party Vehicle Insurance",
      category: "Motor Insurance",
      description:
        "Explore third-party motor insurance options and the requirements for setting up a policy.",
      icon: "car-front",
    },
    {
      id: "comprehensive-motor",
      name: "Comprehensive Motor Insurance",
      category: "Motor Insurance",
      description:
        "Enquire about comprehensive motor coverage and available policy options.",
      icon: "shield-check",
    },
    {
      id: "home-property",
      name: "Home & Property Insurance",
      category: "Property Insurance",
      description:
        "Insurance solutions for homes, buildings and other property-related risks.",
      icon: "house",
    },
    {
      id: "business",
      name: "Business Insurance",
      category: "Business Insurance",
      description:
        "Explore protection for business assets, liabilities and operational risks.",
      icon: "briefcase-business",
    },
    {
      id: "health",
      name: "Health Insurance",
      category: "Life & Health",
      description:
        "Find out about health insurance options available through Singlepoint.",
      icon: "heart-pulse",
    },
    {
      id: "group-life",
      name: "Group Life Insurance",
      category: "Employee Benefits",
      description:
        "Explore group life and employee protection arrangements.",
      icon: "users",
    },
    {
      id: "goods-in-transit",
      name: "Goods-in-Transit Insurance",
      category: "Marine & Transit",
      description:
        "Enquire about insurance for goods being transported.",
      icon: "truck",
    },
    {
      id: "marine",
      name: "Marine Insurance",
      category: "Marine & Transit",
      description:
        "Explore marine risk protection and related insurance arrangements.",
      icon: "ship",
    },
  ];
  
  export const productCategories = [
    "All Products",
    ...new Set(products.map((product) => product.category)),
  ];
  