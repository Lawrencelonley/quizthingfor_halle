export interface Pizza {
  name: string;
  ingredients: string;
  flavor: string;
  dietary: string;
}

export const pizzas: Pizza[] = [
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
];
