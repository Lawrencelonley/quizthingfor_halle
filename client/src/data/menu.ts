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
      {
        name: "BBQ Chicken",
        ingredients: "Chicken, BBQ sauce, onions, cilantro",
        flavor: "Sweet, smoky",
        dietary: "Dairy/Gluten"
      },
      {
        name: "Sofferton",
        ingredients: "Chicken, pizza sauce, cheese, bacon, Cajun spices",
        flavor: "Bold, savory",
        dietary: "Dairy/Gluten"
      },
      {
        name: "Brutus Beefcake",
        ingredients: "Pepperoni, bacon, ham, sausage, onions, peppers",
        flavor: "Meat-lover's",
        dietary: "Dairy/Gluten"
      },
      {
        name: "The Sleeper",
        ingredients: "Meatball, pepperoni, bacon, olives, banana peppers, onions, peppers",
        flavor: "Loaded, hearty",
        dietary: "Dairy/Gluten"
      },
      {
        name: "Tuscan",
        ingredients: "Chicken, sausage, Roma & sun-dried tomatoes, spinach, feta, cheese blend",
        flavor: "Mediterranean",
        dietary: "Dairy/Gluten"
      },
      {
        name: "Meat Baller",
        ingredients: "Pepperoni, cheese, meatballs, sausage, onions",
        flavor: "Savory, filling",
        dietary: "Dairy/Gluten"
      },
      {
        name: "Nacho Za",
        ingredients: "Chicken, salsa, peppers, onions, jalapeños, cheese, sour cream",
        flavor: "Zesty, filling",
        dietary: "Dairy/Gluten"
      },
      {
        name: "Margherita",
        ingredients: "Garlic butter crust, tomatoes, cheese, basil pesto, Parmesan",
        flavor: "Fresh, simple",
        dietary: "Vegetarian"
      },
      {
        name: "Pep & Shroom",
        ingredients: "Pepperoni, mushrooms, cheese blend",
        flavor: "Classic combo",
        dietary: "Dairy/Gluten"
      },
      {
        name: "Nancy's Hawaiian",
        ingredients: "Ham, honey-garlic base, pineapple",
        flavor: "Sweet & savory",
        dietary: "Dairy/Gluten"
      }
    ]
  },
  {
    name: "Salads",
    items: [
      {
        name: "House Salad",
        ingredients: "Lettuces, cucumber, tomato, onion, sun-dried tomato vinaigrette",
        flavor: "Fresh, simple",
        dietary: "Vegetarian"
      },
      {
        name: "Caesar Salad",
        ingredients: "Romaine, croutons, bacon, Caesar dressing, Parmesan",
        flavor: "Classic, savory",
        dietary: "Bacon/Dairy"
      },
      {
        name: "Greek Island Fiasco",
        ingredients: "Romaine, olives, feta, peppers, onions, tomatoes, cucumbers, dressing",
        flavor: "Mediterranean, tangy",
        dietary: "Vegetarian"
      },
      {
        name: "Beachy Greens",
        ingredients: "Arugula, spinach, oranges, cranberries, cucumbers, goat cheese, vinaigrette, onion, carrots",
        flavor: "Sweet, nutty, fresh",
        dietary: "Vegetarian/Nuts"
      },
      {
        name: "Chicken Border Buster",
        ingredients: "Iceberg, chicken, cheese, onions, peppers, salsa, tortilla chips, ranch",
        flavor: "Tex-Mex, crunchy",
        dietary: "Dairy"
      },
      {
        name: "Rocket Beet Salad",
        ingredients: "Beets, arugula, onion, goat cheese, carrots, walnuts, vinaigrette",
        flavor: "Earthy, tangy",
        dietary: "Vegetarian/Nuts"
      },
      {
        name: "Chipotle Lime Chicken Salad",
        ingredients: "Romaine, tomatoes, olives, bacon, cheese, smoky ranch, chipotle chicken, tortilla chips",
        flavor: "Zesty, hearty",
        dietary: "Bacon/Dairy"
      }
    ]
  },
  {
    name: "Burgers & Sammies",
    items: [
      {
        name: "The Club",
        ingredients: "Turkey, red pepper mayo, bacon, tomatoes, lettuce, provolone, panini",
        flavor: "Classic, hearty",
        dietary: "Dairy/Gluten"
      }
    ]
  }
];
