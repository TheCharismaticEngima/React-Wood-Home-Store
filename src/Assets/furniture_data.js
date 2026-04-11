const all_furniture = [
  // --- LIVING ROOM (12 Items) ---
  { id: 1, name: "Scandinavian Oak Chair", category: "living", image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600", new_price: 120.0, old_price: 180.0 },
  { id: 3, name: "Velvet Emerald Sofa", category: "living", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600", new_price: 850.0, old_price: 1200.0 },
  { id: 4, name: "Minimalist Coffee Table", category: "living", image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600", new_price: 210.0, old_price: 300.0 },
  { id: 8, name: "Rattan Lounge Chair", category: "living", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600", new_price: 175.0, old_price: 250.0 },
  { id: 16, name: "Mid-Century TV Stand", category: "living", image: "https://static.povison.com/filters:quality(80)/filters:strip_exif()/media/catalog/product/tv/stands/202405161136039074.jpg", new_price: 290.0, old_price: 380.0 },
  { id: 17, name: "Charcoal Sectional Sofa", category: "living", image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600", new_price: 1100.0, old_price: 1500.0 },
  { id: 18, name: "Industrial Nesting Tables", category: "living", image: "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?w=600", new_price: 140.0, old_price: 195.0 },
  { id: 19, name: "Boucle Accent Chair", category: "living", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600", new_price: 340.0, old_price: 450.0 },
  { id: 42, name: "Leather Recliner", category: "living", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600", new_price: 520.0, old_price: 700.0 },
  { id: 43, name: "Marble Side Table", category: "living", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600", new_price: 190.0, old_price: 260.0 },
  { id: 44, name: "Teak Wood Bench", category: "living", image: "https://solidbench.com/cdn/shop/files/1-IMG_3010web.jpg?v=1713363131", new_price: 230.0, old_price: 310.0 },
  { id: 45, name: "Grey Ottoman", category: "living", image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600", new_price: 85.0, old_price: 120.0 },

  // --- BEDROOM (12 Items) ---
  { id: 9, name: "Walnut Dressing Table", category: "bedroom", image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600", new_price: 320.0, old_price: 450.0 },
  { id: 23, name: "Oak Chest of Drawers", category: "bedroom", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600", new_price: 420.0, old_price: 580.0 },
  { id: 26, name: "Floating Bedside Shelf", category: "bedroom", image: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=600", new_price: 40.0, old_price: 65.0 },
  { id: 46, name: "King Size Memory Foam", category: "bedroom", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600", new_price: 890.0, old_price: 1100.0 },
  { id: 47, name: "Woven Blanket Box", category: "bedroom", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTemia9_31Pk4nAUeowwQrJP2hjLJ8ixA0BCg&s", new_price: 120.0, old_price: 160.0 },
  { id: 48, name: "Pine Wardrobe", category: "bedroom", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600", new_price: 550.0, old_price: 720.0 },
  { id: 49, name: "Blackout Curtains", category: "bedroom", image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=600", new_price: 65.0, old_price: 90.0 },
  { id: 50, name: "Jewelry Armoire", category: "bedroom", image: "https://www.sierralivingconcepts.com/images/thumbs/0400949_tudor-brass-inlay-and-distressed-solid-mango-wood-jewelry-armoire.jpeg", new_price: 210.0, old_price: 280.0 },
  { id: 51, name: "Upholstered Bench", category: "bedroom", image: "https://images.unsplash.com/photo-1512212621149-107ffe572d2f?w=600", new_price: 140.0, old_price: 190.0 },

  // --- OFFICE (12 Items) ---
  { id: 6, name: "Ergonomic Office Desk", category: "office", image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600", new_price: 320.0, old_price: 450.0 },
  { id: 13, name: "Executive Leather Chair", category: "office", image: "https://images.unsplash.com/photo-1505797149-43b007662973?w=600", new_price: 410.0, old_price: 550.0 },
  { id: 14, name: "Rustic Pine Bookshelf", category: "office", image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600", new_price: 190.0, old_price: 280.0 },
  { id: 29, name: "Mesh Task Chair", category: "office", image: "https://images.unsplash.com/photo-1589384273441-c5171767023c?w=600", new_price: 210.0, old_price: 290.0 },
  { id: 30, name: "Solid Oak L-Desk", category: "office", image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=600", new_price: 540.0, old_price: 720.0 },
  { id: 32, name: "File Storage Cabinet", category: "office", image: "https://images.unsplash.com/photo-1544383178-a2626ef47e0d?w=600", new_price: 130.0, old_price: 180.0 },
  { id: 52, name: "Electric Sit-Stand Desk", category: "office", image: "https://images.unsplash.com/photo-1595844730298-b960ff98fee0?w=600", new_price: 680.0, old_price: 850.0 },
  { id: 53, name: "Under-Desk Pedestal", category: "office", image: "https://images.unsplash.com/photo-1504437484202-61d00c1e091f?w=600", new_price: 110.0, old_price: 150.0 },
  { id: 54, name: "Meeting Room Table", category: "office", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600", new_price: 900.0, old_price: 1200.0 },
  { id: 55, name: "Dual Monitor Arm", category: "office", image: "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?w=600", new_price: 75.0, old_price: 110.0 },
  { id: 56, name: "Cork Bulletin Board", category: "office", image: "https://images.unsplash.com/photo-1598438005324-42b7849d4722?w=600", new_price: 30.0, old_price: 50.0 },
  { id: 57, name: "Office Floor Mat", category: "office", image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=600", new_price: 45.0, old_price: 70.0 },

  // --- DECOR (14 Items) ---
  { id: 10, name: "Pendant Hanging Light", category: "decor", image: "https://images.thdstatic.com/productImages/31051d30-8261-447c-8de8-03b66ad194ba/svn/black-hampton-bay-pendant-lights-af-1032r-bk-e1_600.jpg", new_price: 45.0, old_price: 80.0 },
  { id: 20, name: "Woven Area Rug", category: "decor", image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=600", new_price: 125.0, old_price: 180.0 },
  { id: 24, name: "Full Length Arc Mirror", category: "decor", image: "https://images.unsplash.com/photo-1618220252344-8ec99ec624b1?w=600", new_price: 180.0, old_price: 240.0 },
  { id: 31, name: "Adjustable Desk Lamp", category: "decor", image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=600", new_price: 55.0, old_price: 85.0 },
  { id: 40, name: "Ceramic Minimalist Vase", category: "decor", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ83_uUJl7e5vIC8uFrB6HMXof32wN0oYMH6w&s", new_price: 35.0, old_price: 60.0 },
  { id: 58, name: "Succulent Plant Set", category: "decor", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600", new_price: 25.0, old_price: 40.0 },
  { id: 59, name: "Gold Pillar Candles", category: "decor", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600", new_price: 20.0, old_price: 35.0 },
  { id: 60, name: "Wicker Storage Basket", category: "decor", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-OSmkAMYIQ7VZNuXhCz58mNR7NzsWTWrWYw&s", new_price: 38.0, old_price: 55.0 },
  { id: 61, name: "Boho Wall Macrame", category: "decor", image: "https://i5.walmartimages.com/seo/Nice-Dream-Macrame-Wall-Hanging-Dream-Catchers-for-Bedroom-Boho-Wall-Decor-Large-Dream-Catcher-Wall-Tapestry-with-3-Woven-Leaves-Tassels_6d1ff650-575e-4bb9-b25c-988686b15abb.2cdb210f502c9b19735cfac60c1dc536.jpeg", new_price: 45.0, old_price: 70.0 },
  { id: 62, name: "Brass Table Clock", category: "decor", image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600", new_price: 30.0, old_price: 50.0 },
  { id: 64, name: "Terracotta Planter", category: "decor", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600", new_price: 15.0, old_price: 25.0 },
];

export default all_furniture;