export interface MenuItem {
  name: string;
  ingredients: string;
  flavor: string;
  dietary: string;
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    name: "Pizzas",
    items: [
      { name: "BBQ Chicken", ingredients: "Chicken, BBQ sauce, onions, cilantro", flavor: "Sweet, smoky", dietary: "Dairy/Gluten" },
      { name: "Sofferton", ingredients: "Chicken, pizza sauce, cheese, bacon, Cajun spices", flavor: "Bold, savory", dietary: "Dairy/Gluten" },
      { name: "Brutus Beefcake", ingredients: "Pepperoni, bacon, ham, sausage, onions, peppers", flavor: "Meat-lover's", dietary: "Dairy/Gluten" },
      { name: "The Sleeper", ingredients: "Meatball, pepperoni, bacon, olives, banana peppers, onions, peppers", flavor: "Loaded, hearty", dietary: "Dairy/Gluten" },
      { name: "Tuscan", ingredients: "Chicken, sausage, Roma & sun-dried tomatoes, spinach, feta, cheese blend", flavor: "Mediterranean", dietary: "Dairy/Gluten" },
      { name: "Meat Baller", ingredients: "Pepperoni, cheese, meatballs, sausage, onions", flavor: "Savory, filling", dietary: "Dairy/Gluten" },
      { name: "Nacho Za", ingredients: "Chicken, salsa, peppers, onions, jalapenos, cheese, sour cream", flavor: "Nacho-inspired", dietary: "Dairy/Gluten" },
      { name: "Margherita", ingredients: "Garlic butter crust, tomatoes, cheese, basil pesto, Parmesan", flavor: "Fresh, simple", dietary: "Vegetarian" },
      { name: "Pep & Shroom", ingredients: "Pepperoni, mushrooms, cheese blend", flavor: "Classic combo", dietary: "Dairy/Gluten" },
      { name: "Nancy's Hawaiian", ingredients: "Ham, honey-garlic base, pineapple", flavor: "Sweet & savory", dietary: "Dairy/Gluten" },
      { name: "Bob the Builder", ingredients: "Build-your-own toppings", flavor: "Customizable", dietary: "Varies" }
    ]
  },
  {
    name: "Pastas",
    items: [
      { name: "Fettuccine Rockefeller", ingredients: "Fettuccine, chicken, spinach, bacon, onions, mushrooms, garlic cream", flavor: "Rich, creamy", dietary: "Dairy/Gluten" },
      { name: "GT BOLOG", ingredients: "Cavatappi, Bolognese, baked with cheese blend, garlic bread", flavor: "Hearty, baked", dietary: "Dairy/Gluten" },
      { name: "Spicy Broccolini", ingredients: "Rice noodles, broccolini, carrots, cabbage, onions, cilantro, sesame vinaigrette", flavor: "Bright, spicy", dietary: "Vegetarian option" },
      { name: "Chicken Fettuccine Alfredo", ingredients: "Fettuccine, Alfredo, chicken, Parmesan", flavor: "Creamy, classic", dietary: "Dairy/Gluten" },
      { name: "Cheesy Taco Penne", ingredients: "Penne, cheddar sauce, taco beef, onions, peppers, tomatoes, tortilla strips", flavor: "Tex-Mex, cheesy", dietary: "Dairy/Gluten" },
      { name: "Roasted Mushroom Ravioli", ingredients: "Mushroom ravioli, garlic cream, bacon, onions, Parmesan", flavor: "Savory, rich", dietary: "Pork/Dairy/Gluten" },
      { name: "Pasta Jambalaya", ingredients: "Shrimp, chicken, Cajun sausage, Creole sauce, onions, peppers, celery, jalapeno, penne", flavor: "Spicy, bold", dietary: "Shellfish" },
      { name: "Spag & Meatballs", ingredients: "Beef & pork meatballs, marinara, spaghetti", flavor: "Classic Italian", dietary: "Meat/Gluten" },
      { name: "Penne Club Med", ingredients: "Penne, marinara, sausage, garlic, sun-dried tomatoes, chicken, olives, feta", flavor: "Mediterranean, hearty", dietary: "Dairy/Gluten" },
      { name: "Spaghetti Rose", ingredients: "Spaghetti, creamy tomato Rose sauce", flavor: "Smooth, mild", dietary: "Dairy/Gluten" },
      { name: "Butter Chicken", ingredients: "Chicken, curry sauce, basmati rice, naan", flavor: "Aromatic, comforting", dietary: "Dairy/Gluten" }
    ]
  },
  {
    name: "Burgers & Sammies",
    items: [
      { name: "The Club", ingredients: "Turkey, red pepper mayo, bacon, tomatoes, lettuce, provolone, pan bread", flavor: "Classic, hearty", dietary: "Dairy/Gluten" },
      { name: "Nashville Chicken Sammy", ingredients: "Breaded spicy chicken, pepper slaw, pickles, sesame Kaiser", flavor: "Spicy, crunchy", dietary: "Gluten" },
      { name: "Southern BBQ Cheddar Burger", ingredients: "Beef patty, Jack Daniels BBQ sauce, pickles, onions, coleslaw, sesame Kaiser", flavor: "Smoky, beef", dietary: "Gluten" },
      { name: "Italian Beef Dip", ingredients: "Braised AAA beef, garlic panini, jus", flavor: "Smoky, bold", dietary: "Gluten" },
      { name: "More Than Chicken Fingers", ingredients: "Four chicken tenders, dipping sauce", flavor: "Rich, savory", dietary: "Gluten" },
      { name: "The Ram Burger", ingredients: "Beef, bacon, cheddar, mushrooms, burger sauce, lettuce, tomato, onion, pickles, Kaiser", flavor: "Creamy, classic", dietary: "Gluten" },
      { name: "The Breeze", ingredients: "Zucchini, red pepper mayo, onion, tomato, feta, pan bread", flavor: "Savory, classic", dietary: "Dairy/Gluten" },
      { name: "Roasted Turkey Club", ingredients: "Turkey, mayo, lettuce, tomato, bacon, provolone, panini", flavor: "Light, vegetarian", dietary: "Vegetarian" },
      { name: "GT Burger", ingredients: "Burger, Kaiser, burger sauce, lettuce, tomato, onion, pickles", flavor: "Classic, filling", dietary: "Dairy/Gluten" },
      { name: "Panini Parma", ingredients: "Breaded chicken, pizza sauce, cheese blend, aioli, panini roll", flavor: "Signature, simple", dietary: "Gluten" },
      { name: "Sage Burger", ingredients: "Beef burger, chipotle mayo, onions, pickles, pepper jack, bacon, bistro onions, lettuce", flavor: "Crispy, melty", dietary: "Dairy/Gluten" },
      { name: "Picnic Pork Bun", ingredients: "Pulled pork, apple BBQ, banana peppers, slaw, Kaiser", flavor: "Spicy, smoky", dietary: "Dairy/Gluten" },
      { name: "Beyond Smash Burger", ingredients: "Plant-based patty, Kaiser, burger sauce, pickles, onions, tomato, arugula", flavor: "Sweet, tangy", dietary: "Gluten" },
      { name: "French Bistro Steak Sandwich", ingredients: "Striploin, Dijon, ciabatta, fried onions", flavor: "Juicy, plant-based", dietary: "Vegan patty" },
      { name: "Cranberry Pecan Chicken Wrap", ingredients: "Crispy chicken, cranberries, greens, aioli, cucumber, nuts, pecans, tortilla", flavor: "Steakhouse vibe", dietary: "Nuts/Dairy/Gluten" }
    ]
  },
  {
    name: "Entrees",
    items: [
      { name: "Jack Daniels Baby Back Ribs", ingredients: "Full/half rack, marinated, slow-roasted, Jack Daniels BBQ sauce", flavor: "Tender, smoky-sweet", dietary: "Pork" },
      { name: "Harbour Chicken", ingredients: "Grilled chicken breast, shrimp, mushrooms, garlic cream sauce", flavor: "Rich, hearty", dietary: "Shellfish/Dairy" },
      { name: "12oz New York Strip", ingredients: "AAA Angus striploin, garlic butter jus", flavor: "Premium steak", dietary: "Gluten-free option" },
      { name: "Chicken Bruschetta", ingredients: "Grilled chicken, tomatoes, garlic, herbs, onion, Parmesan", flavor: "Fresh, herbed", dietary: "Dairy" },
      { name: "Good Thymes Rib-Eye", ingredients: "10oz AAA Angus ribeye, roasted blue-rare then charbroiled", flavor: "Flavorful, juicy", dietary: "Gluten-free option" },
      { name: "Blackened Salmon", ingredients: "Salmon, Cajun spices, Hollandaise, scallops", flavor: "Smoky, creamy", dietary: "Seafood/Dairy" },
      { name: "Tijuana Chicken", ingredients: "Pan-seared chicken, tequila lime cream, jalapeno", flavor: "Zesty, spicy", dietary: "Dairy" },
      { name: "Aztec Grilled Shrimp", ingredients: "Shrimp, roasted garlic chipotle marinade, pico", flavor: "Smoky, tangy", dietary: "Shellfish" },
      { name: "Baked Chicken Parmigiana", ingredients: "Breaded chicken, marinara, cheese, garlic cream sauce", flavor: "Classic Italian-American", dietary: "Dairy/Gluten" }
    ]
  },
  {
    name: "Appetizers",
    items: [
      { name: "Garlic Parmesan Fries", ingredients: "Fries, roasted garlic butter, parmesan, Pepperoni Aioli", flavor: "Crispy, garlicky", dietary: "Vegetarian" },
      { name: "Chipotle Chicken Quesadilla", ingredients: "Chipotle chicken breast, cheese blend, toasted corn, peppers, onions, salsa, chili lime sour cream", flavor: "Smoky, cheesy", dietary: "Dairy/Gluten" },
      { name: "Mozza Stix", ingredients: "Mozzarella sticks, garlic breading, marinara or ranch dip", flavor: "Cheesy, classic", dietary: "Vegetarian" },
      { name: "Bam Bam Thai Shrimp", ingredients: "Battered shrimp, sweet & spicy Thai sauce, sesame, aioli", flavor: "Sweet, bold, crunchy", dietary: "Shellfish" },
      { name: "Mac & Cheese Wedges", ingredients: "Seven battered wedges, ranch or aioli dip", flavor: "Comforting, crisp", dietary: "Vegetarian" },
      { name: "Gyoza", ingredients: "Chinese pork dumplings, soy dipping sauce", flavor: "Savory, pan-fried", dietary: "Pork" },
      { name: "DFD's", ingredients: "Dill pickle wedges, herbal breading, ranch, garlic", flavor: "Crispy, tangy", dietary: "Vegetarian" },
      { name: "G-Teaser Dry Ribs", ingredients: "Boneless pork, light breading, Mediterranean spices", flavor: "Tender, shareable", dietary: "Pork" },
      { name: "Bruschetta Italia", ingredients: "Tomatoes, onions, garlic, Parmesan, basil, grilled pita", flavor: "Fresh, light", dietary: "Vegetarian" },
      { name: "GT Wings", ingredients: "Roaster wings, choice of sauces, ranch dip", flavor: "Crisp, customizable", dietary: "Meat" },
      { name: "Spinach & Artichoke Dip", ingredients: "Spinach, artichoke, cream cheese, garlic, cheese blend, tortilla chips or pita", flavor: "Creamy, savory", dietary: "Vegetarian" },
      { name: "Jalapeno Chips", ingredients: "Potato chips with jalapeno blend, chile lime sour cream", flavor: "Spicy, crunchy", dietary: "Vegetarian" },
      { name: "Spinach Sampler", ingredients: "Zucchini sticks, mac wedges, jalapeno chips, cauliflower, DFD's, spinach dip", flavor: "Variety platter", dietary: "Vegetarian" },
      { name: "Mexican Street Tacos", ingredients: "Shrimp or chicken, tortillas, cabbage, guacamole, pico, aioli, cilantro", flavor: "Zesty, street-style", dietary: "Shellfish option" },
      { name: "Baked Nachos", ingredients: "Tortilla chips, cheese, chicken, peppers, onions, jalapenos, salsa, sour cream", flavor: "Cheesy, sharable", dietary: "Meat/Veg option" },
      { name: "Smokey Bacon Cheddar Sliders", ingredients: "Mini burgers, Jack Daniels BBQ sauce, pickles, cheddar, onions", flavor: "Smoky, hearty", dietary: "Gluten/Dairy" }
    ]
  },
  {
    name: "Salads",
    items: [
      { name: "House Salad", ingredients: "Lettuces, cucumber, tomato, onion, sun-dried tomato vinaigrette", flavor: "Fresh, simple", dietary: "Vegetarian" },
      { name: "Caesar Salad", ingredients: "Romaine, croutons, bacon, Caesar dressing, Parmesan", flavor: "Classic, savory", dietary: "Bacon/Dairy" },
      { name: "Greek Island Fiasco", ingredients: "Romaine, olives, feta, peppers, onions, tomatoes, cucumbers, dressing", flavor: "Mediterranean, tangy", dietary: "Vegetarian" },
      { name: "Beachy Greens", ingredients: "Arugula, spinach, oranges, cranberries, cucumbers, walnuts, goat cheese, onion, carrots", flavor: "Sweet, nutty, fresh", dietary: "Vegetarian/Nuts" },
      { name: "Chicken Border Buster", ingredients: "Iceberg, chicken, cheese, onions, peppers, salsa, tortilla chips, ranch", flavor: "Tex-Mex, crunchy", dietary: "Dairy" },
      { name: "Rocket Beet Salad", ingredients: "Beets, arugula, onion, goat cheese, carrots, walnuts, vinaigrette", flavor: "Earthy, tangy", dietary: "Vegetarian/Nuts" },
      { name: "Chipotle Lime Chicken Salad", ingredients: "Romaine, tomatoes, onions, olives, bacon, cheese, smoky ranch, chipotle chicken, tortilla strips", flavor: "Zesty, hearty", dietary: "Bacon/Dairy" }
    ]
  }
];
