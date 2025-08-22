const fs= require('fs');
const restaurant=[];
const images=["First","second","third","fourth","fifth","sixth","seventh","eigth","nine","tenth"];
const restaurantNames = [
  "Spice Symphony",
  "The Hungry Fork",
  "Tandoori Nights",
  "Olive Garden",
  "Burger Haven",
  "Curry Kingdom",
  "Pizza Plaza",
  "Sushi Central",
  "Urban Tadka",
  "The Pasta House",
  "Biryani Bliss",
  "Grill & Chill",
  "Masala Magic",
   "The Veggie Bowl",
  "Steak Station",
  "Chaat Street",
  "Wok Express",
  "The Breakfast Club",
  "The Royal Feast",
  "Sweet Tooth Cafe"
];
const foodTypes = [
  "Indian",
  "Chinese",
  "Italian",
  "Mexican",
  "Thai",
  "Japanese",
  "American",
  "Mediterranean",
  "French",
  "Lebanese"
];
const Locations = [
  "Connaught Place",
  "Chandni Chowk",
  "Hauz Khas",
  "Karol Bagh",
  "Saket",
  "Rajouri Garden",
  "Lajpat Nagar",
  "Dwarka",
  "Vasant Kunj",
  "Greater Kailash"
];


for(let i=0;i<100;i++){
const obj={};
obj["images"]=images[Math.floor(Math.random()*10)];
obj["names"]=restaurantNames[Math.floor(Math.random()*20)];
obj["rating"]=Math.floor(Math.random()*5+1);
obj["food_type"]=foodTypes[Math.floor(Math.random()*10)];
obj["price_for_two"]=Math.floor(Math.random(0*2401+100));
// from price 100-2500
obj["location"]=Locations[Math.floor(Math.random()*10)];
obj["distance"]=(Math.random()*10+1).toFixed(1);
obj["offers"]=Math.floor(Math.random()*30);
obj["alcohol"]=Math.random()>0.7;
obj["open_time"]=Math.floor(Math.random()*24);

obj["close_time"]=(obj["open_time"]+12)%24;

restaurant.push(obj);




}
// console.log(restaurant);

const restaurantJSON=JSON.stringify(restaurant,null,2);
fs.writeFileSync('restaurant.json',restaurantJSON,'utf-8');
console.log(" written successfully");
