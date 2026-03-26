import ListImg from '../assets/images/List.png';
import List1Img from '../assets/images/List1.png';
import List2Img from '../assets/images/List2.png';
import List3Img from '../assets/images/List3.png';

export const products = [
  {
    id: 1,
    name: "Classic Margarita Mixer",
    description: "Fresh lime, organic agave, and a hint of orange. Just add tequila and ice.",
    price: "$38",
    volume: "500ml",
    image: ListImg,
    category: "cocktail-bases"
  },
  {
    id: 2,
    name: "Smoky Negroni Base",
    description: "Bitter, bold, and beautifully complex with Campari-style bitters and vermouth.",
    price: "$44",
    volume: "500ml",
    image: List1Img,
    category: "cocktail-bases"
  },
  {
    id: 3,
    name: "Old Fashioned Syrup",
    description: "Demerara sugar, Angostura bitters, and orange zest for the perfect whiskey companion.",
    price: "$36",
    volume: "350ml",
    image: List2Img,
    category: "artisan-mixers"
  },
  {
    id: 4,
    name: "Black Truffle Martini Elixir",
    description: "Real Australian black truffle meets dry vermouth and botanicals. Limited to 200 bottles.",
    price: "$68",
    volume: "250ml",
    image: List3Img,
    category: "espresso-martini-base"
  },
  {
    id: 5,
    name: "Smoky Negroni Base",
    description: "Bitter, bold, and beautifully complex with Campari-style bitters and vermouth.",
    price: "$44",
    volume: "500ml",
    image: List1Img,
    category: "cocktail-bases"
  },
  {
    id: 6,
    name: "Classic Margarita Mixer",
    description: "Fresh lime, organic agave, and a hint of orange. Just add tequila and ice.",
    price: "$38",
    volume: "500ml",
    image: ListImg,
    category: "cocktail-bases"
  },
  {
    id: 7,
    name: "Black Truffle Martini Elixir",
    description: "Real Australian black truffle meets dry vermouth and botanicals. Limited to 200 bottles.",
    price: "$68",
    volume: "250ml",
    image: List3Img,
    category: "espresso-martini-base"
  },
  {
    id: 8,
    name: "Old Fashioned Syrup",
    description: "Demerara sugar, Angostura bitters, and orange zest for the perfect whiskey companion.",
    price: "$36",
    volume: "350ml",
    image: List2Img,
    category: "artisan-mixers"
  }
];

export const categories = [
  { id: 'alcoholic-range', name: 'Alcoholic Range', displayName: 'Alcoholic Range' },
  { id: 'cocktail-bases', name: 'Cocktail Bases', displayName: 'Cocktail Bases' },
  { id: 'artisan-mixers', name: 'Artisan Mixers', displayName: 'Artisan Mixers' },
  { id: 'espresso-martini-base', name: 'eSPRESSO MARTINI BASE', displayName: 'eSPRESSO MARTINI BASE' }
];
