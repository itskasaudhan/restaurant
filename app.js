const restaurants=[
  {
    "images": "nine",
    "names": "Sweet Tooth Cafe",
    "rating": 1,
    "food_type": "French",
    "price_for_two": 220,
    "location": "Saket",
    "distance": "8.4",
    "offers": 18,
    "alcohol": false,
    "open_time": 3,
    "close_time": 15
  },
  {
    "images": "seventh",
    "names": "The Pasta House",
    "rating": 5,
    "food_type": "Japanese",
    "price_for_two": 500,
    "location": "Dwarka",
    "distance": "9.2",
    "offers": 22,
    "alcohol": true,
    "open_time": 3,
    "close_time": 15
  },
  {
    "images": "seventh",
    "names": "Steak Station",
    "rating": 2,
    "food_type": "Italian",
    "price_for_two": 480,
    "location": "Karol Bagh",
    "distance": "10.0",
    "offers": 3,
    "alcohol": true,
    "open_time": 0,
    "close_time": 12
  },
  {
    "images": "fourth",
    "names": "Steak Station",
    "rating": 5,
    "food_type": "Japanese",
    "price_for_two": 600,
    "location": "Connaught Place",
    "distance": "4.3",
    "offers": 24,
    "alcohol": false,
    "open_time": 22,
    "close_time": 10
  },
  {
    "images": "sixth",
    "names": "Biryani Bliss",
    "rating": 3,
    "food_type": "Mexican",
    "price_for_two": 970,
    "location": "Lajpat Nagar",
    "distance": "4.4",
    "offers": 3,
    "alcohol": true,
    "open_time": 5,
    "close_time": 17
  },
  {
    "images": "nine",
    "names": "Steak Station",
    "rating": 5,
    "food_type": "American",
    "price_for_two": 299,
    "location": "Lajpat Nagar",
    "distance": "10.9",
    "offers": 9,
    "alcohol": false,
    "open_time": 23,
    "close_time": 11
  },
  {
    "images": "third",
    "names": "The Royal Feast",
    "rating": 1,
    "food_type": "Thai",
    "price_for_two": 199,
    "location": "Karol Bagh",
    "distance": "2.4",
    "offers": 28,
    "alcohol": false,
    "open_time": 1,
    "close_time": 13
  },
  {
    "images": "third",
    "names": "The Hungry Fork",
    "rating": 3,
    "food_type": "Mediterranean",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "9.6",
    "offers": 3,
    "alcohol": true,
    "open_time": 23,
    "close_time": 11
  },
  {
    "images": "tenth",
    "names": "Chaat Street",
    "rating": 1,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "7.9",
    "offers": 1,
    "alcohol": false,
    "open_time": 2,
    "close_time": 14
  },
  {
    "images": "second",
    "names": "Sweet Tooth Cafe",
    "rating": 2,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "7.5",
    "offers": 20,
    "alcohol": true,
    "open_time": 0,
    "close_time": 12
  },
  {
    "images": "fifth",
    "names": "The Breakfast Club",
    "rating": 4,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Saket",
    "distance": "2.0",
    "offers": 21,
    "alcohol": false,
    "open_time": 22,
    "close_time": 10
  },
  {
    "images": "second",
    "names": "Chaat Street",
    "rating": 4,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Greater Kailash",
    "distance": "6.7",
    "offers": 19,
    "alcohol": true,
    "open_time": 23,
    "close_time": 11
  },
  {
    "images": "fifth",
    "names": "The Breakfast Club",
    "rating": 1,
    "food_type": "Italian",
    "price_for_two": 0,
    "location": "Hauz Khas",
    "distance": "1.2",
    "offers": 2,
    "alcohol": false,
    "open_time": 13,
    "close_time": 1
  },
  {
    "images": "tenth",
    "names": "Urban Tadka",
    "rating": 1,
    "food_type": "French",
    "price_for_two": 0,
    "location": "Dwarka",
    "distance": "5.4",
    "offers": 28,
    "alcohol": true,
    "open_time": 14,
    "close_time": 2
  },
  {
    "images": "tenth",
    "names": "Olive Garden",
    "rating": 5,
    "food_type": "Japanese",
    "price_for_two": 0,
    "location": "Connaught Place",
    "distance": "8.2",
    "offers": 2,
    "alcohol": false,
    "open_time": 20,
    "close_time": 8
  },
  {
    "images": "seventh",
    "names": "Biryani Bliss",
    "rating": 5,
    "food_type": "Chinese",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "7.1",
    "offers": 0,
    "alcohol": true,
    "open_time": 17,
    "close_time": 5
  },
  {
    "images": "third",
    "names": "Biryani Bliss",
    "rating": 2,
    "food_type": "Indian",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "6.1",
    "offers": 26,
    "alcohol": false,
    "open_time": 1,
    "close_time": 13
  },
  {
    "images": "fourth",
    "names": "Curry Kingdom",
    "rating": 4,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "7.6",
    "offers": 6,
    "alcohol": true,
    "open_time": 2,
    "close_time": 14
  },
  {
    "images": "nine",
    "names": "Burger Haven",
    "rating": 3,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "2.6",
    "offers": 13,
    "alcohol": false,
    "open_time": 14,
    "close_time": 2
  },
  {
    "images": "third",
    "names": "Wok Express",
    "rating": 5,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Connaught Place",
    "distance": "10.3",
    "offers": 27,
    "alcohol": false,
    "open_time": 16,
    "close_time": 4
  },
  {
    "images": "third",
    "names": "Biryani Bliss",
    "rating": 5,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Saket",
    "distance": "6.9",
    "offers": 24,
    "alcohol": false,
    "open_time": 0,
    "close_time": 12
  },
  {
    "images": "seventh",
    "names": "Spice Symphony",
    "rating": 4,
    "food_type": "Mexican",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "6.7",
    "offers": 21,
    "alcohol": true,
    "open_time": 9,
    "close_time": 21
  },
  {
    "images": "sixth",
    "names": "The Hungry Fork",
    "rating": 2,
    "food_type": "French",
    "price_for_two": 0,
    "location": "Lajpat Nagar",
    "distance": "9.8",
    "offers": 29,
    "alcohol": false,
    "open_time": 16,
    "close_time": 4
  },
  {
    "images": "nine",
    "names": "The Veggie Bowl",
    "rating": 1,
    "food_type": "Mediterranean",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "9.1",
    "offers": 29,
    "alcohol": true,
    "open_time": 18,
    "close_time": 6
  },
  {
    "images": "fourth",
    "names": "Spice Symphony",
    "rating": 3,
    "food_type": "French",
    "price_for_two": 0,
    "location": "Connaught Place",
    "distance": "5.0",
    "offers": 6,
    "alcohol": true,
    "open_time": 13,
    "close_time": 1
  },
  {
    "images": "second",
    "names": "The Royal Feast",
    "rating": 5,
    "food_type": "French",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "4.2",
    "offers": 24,
    "alcohol": true,
    "open_time": 11,
    "close_time": 23
  },
  {
    "images": "nine",
    "names": "The Hungry Fork",
    "rating": 1,
    "food_type": "Mediterranean",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "6.4",
    "offers": 6,
    "alcohol": false,
    "open_time": 5,
    "close_time": 17
  },
  {
    "images": "fourth",
    "names": "Sushi Central",
    "rating": 3,
    "food_type": "Mexican",
    "price_for_two": 0,
    "location": "Dwarka",
    "distance": "1.8",
    "offers": 9,
    "alcohol": true,
    "open_time": 18,
    "close_time": 6
  },
  {
    "images": "fifth",
    "names": "Urban Tadka",
    "rating": 1,
    "food_type": "Japanese",
    "price_for_two": 0,
    "location": "Saket",
    "distance": "7.4",
    "offers": 14,
    "alcohol": false,
    "open_time": 11,
    "close_time": 23
  },
  {
    "images": "First",
    "names": "Wok Express",
    "rating": 4,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Saket",
    "distance": "3.4",
    "offers": 3,
    "alcohol": false,
    "open_time": 13,
    "close_time": 1
  },
  {
    "images": "third",
    "names": "The Pasta House",
    "rating": 1,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Lajpat Nagar",
    "distance": "10.2",
    "offers": 22,
    "alcohol": true,
    "open_time": 2,
    "close_time": 14
  },
  {
    "images": "First",
    "names": "Tandoori Nights",
    "rating": 4,
    "food_type": "Chinese",
    "price_for_two": 0,
    "location": "Dwarka",
    "distance": "3.4",
    "offers": 28,
    "alcohol": false,
    "open_time": 2,
    "close_time": 14
  },
  {
    "images": "third",
    "names": "Urban Tadka",
    "rating": 5,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Connaught Place",
    "distance": "6.1",
    "offers": 17,
    "alcohol": false,
    "open_time": 16,
    "close_time": 4
  },
  {
    "images": "second",
    "names": "Grill & Chill",
    "rating": 4,
    "food_type": "Chinese",
    "price_for_two": 0,
    "location": "Hauz Khas",
    "distance": "8.8",
    "offers": 6,
    "alcohol": true,
    "open_time": 19,
    "close_time": 7
  },
  {
    "images": "seventh",
    "names": "Sushi Central",
    "rating": 2,
    "food_type": "Japanese",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "6.7",
    "offers": 0,
    "alcohol": true,
    "open_time": 9,
    "close_time": 21
  },
  {
    "images": "second",
    "names": "The Royal Feast",
    "rating": 4,
    "food_type": "Indian",
    "price_for_two": 0,
    "location": "Greater Kailash",
    "distance": "2.6",
    "offers": 25,
    "alcohol": false,
    "open_time": 8,
    "close_time": 20
  },
  {
    "images": "third",
    "names": "Wok Express",
    "rating": 1,
    "food_type": "French",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "4.5",
    "offers": 11,
    "alcohol": false,
    "open_time": 5,
    "close_time": 17
  },
  {
    "images": "eigth",
    "names": "Pizza Plaza",
    "rating": 5,
    "food_type": "French",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "5.9",
    "offers": 11,
    "alcohol": false,
    "open_time": 3,
    "close_time": 15
  },
  {
    "images": "second",
    "names": "The Hungry Fork",
    "rating": 3,
    "food_type": "Japanese",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "7.4",
    "offers": 15,
    "alcohol": false,
    "open_time": 10,
    "close_time": 22
  },
  {
    "images": "fourth",
    "names": "Biryani Bliss",
    "rating": 3,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Vasant Kunj",
    "distance": "5.9",
    "offers": 7,
    "alcohol": true,
    "open_time": 9,
    "close_time": 21
  },
  {
    "images": "nine",
    "names": "Chaat Street",
    "rating": 5,
    "food_type": "Mediterranean",
    "price_for_two": 0,
    "location": "Saket",
    "distance": "5.5",
    "offers": 10,
    "alcohol": false,
    "open_time": 2,
    "close_time": 14
  },
  {
    "images": "seventh",
    "names": "Masala Magic",
    "rating": 2,
    "food_type": "Japanese",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "5.0",
    "offers": 24,
    "alcohol": true,
    "open_time": 22,
    "close_time": 10
  },
  {
    "images": "tenth",
    "names": "Olive Garden",
    "rating": 3,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Dwarka",
    "distance": "1.3",
    "offers": 18,
    "alcohol": false,
    "open_time": 23,
    "close_time": 11
  },
  {
    "images": "seventh",
    "names": "Chaat Street",
    "rating": 3,
    "food_type": "Mediterranean",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "4.3",
    "offers": 29,
    "alcohol": false,
    "open_time": 0,
    "close_time": 12
  },
  {
    "images": "eigth",
    "names": "Biryani Bliss",
    "rating": 2,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "8.4",
    "offers": 6,
    "alcohol": true,
    "open_time": 4,
    "close_time": 16
  },
  {
    "images": "eigth",
    "names": "Masala Magic",
    "rating": 5,
    "food_type": "Mexican",
    "price_for_two": 0,
    "location": "Greater Kailash",
    "distance": "1.8",
    "offers": 27,
    "alcohol": true,
    "open_time": 2,
    "close_time": 14
  },
  {
    "images": "fourth",
    "names": "Grill & Chill",
    "rating": 1,
    "food_type": "Chinese",
    "price_for_two": 0,
    "location": "Dwarka",
    "distance": "6.5",
    "offers": 21,
    "alcohol": true,
    "open_time": 9,
    "close_time": 21
  },
  {
    "images": "fifth",
    "names": "Sushi Central",
    "rating": 5,
    "food_type": "Mexican",
    "price_for_two": 0,
    "location": "Dwarka",
    "distance": "5.0",
    "offers": 11,
    "alcohol": false,
    "open_time": 7,
    "close_time": 19
  },
  {
    "images": "third",
    "names": "The Hungry Fork",
    "rating": 3,
    "food_type": "Japanese",
    "price_for_two": 0,
    "location": "Hauz Khas",
    "distance": "5.5",
    "offers": 23,
    "alcohol": true,
    "open_time": 14,
    "close_time": 2
  },
  {
    "images": "second",
    "names": "Olive Garden",
    "rating": 4,
    "food_type": "Chinese",
    "price_for_two": 0,
    "location": "Vasant Kunj",
    "distance": "2.4",
    "offers": 8,
    "alcohol": false,
    "open_time": 12,
    "close_time": 0
  },
  {
    "images": "tenth",
    "names": "Sushi Central",
    "rating": 1,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Lajpat Nagar",
    "distance": "2.8",
    "offers": 6,
    "alcohol": false,
    "open_time": 19,
    "close_time": 7
  },
  {
    "images": "First",
    "names": "Chaat Street",
    "rating": 2,
    "food_type": "French",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "6.4",
    "offers": 14,
    "alcohol": false,
    "open_time": 8,
    "close_time": 20
  },
  {
    "images": "seventh",
    "names": "The Royal Feast",
    "rating": 4,
    "food_type": "Japanese",
    "price_for_two": 0,
    "location": "Hauz Khas",
    "distance": "7.3",
    "offers": 16,
    "alcohol": false,
    "open_time": 4,
    "close_time": 16
  },
  {
    "images": "seventh",
    "names": "The Hungry Fork",
    "rating": 1,
    "food_type": "Chinese",
    "price_for_two": 0,
    "location": "Greater Kailash",
    "distance": "3.4",
    "offers": 9,
    "alcohol": true,
    "open_time": 22,
    "close_time": 10
  },
  {
    "images": "nine",
    "names": "Spice Symphony",
    "rating": 1,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "6.8",
    "offers": 18,
    "alcohol": true,
    "open_time": 9,
    "close_time": 21
  },
  {
    "images": "second",
    "names": "Spice Symphony",
    "rating": 1,
    "food_type": "Mexican",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "9.6",
    "offers": 6,
    "alcohol": true,
    "open_time": 16,
    "close_time": 4
  },
  {
    "images": "tenth",
    "names": "Spice Symphony",
    "rating": 4,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Hauz Khas",
    "distance": "4.0",
    "offers": 6,
    "alcohol": true,
    "open_time": 1,
    "close_time": 13
  },
  {
    "images": "nine",
    "names": "Urban Tadka",
    "rating": 5,
    "food_type": "Indian",
    "price_for_two": 0,
    "location": "Dwarka",
    "distance": "2.3",
    "offers": 16,
    "alcohol": true,
    "open_time": 22,
    "close_time": 10
  },
  {
    "images": "fourth",
    "names": "The Hungry Fork",
    "rating": 4,
    "food_type": "Indian",
    "price_for_two": 0,
    "location": "Connaught Place",
    "distance": "10.1",
    "offers": 4,
    "alcohol": false,
    "open_time": 10,
    "close_time": 22
  },
  {
    "images": "third",
    "names": "Grill & Chill",
    "rating": 5,
    "food_type": "Chinese",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "10.9",
    "offers": 9,
    "alcohol": false,
    "open_time": 8,
    "close_time": 20
  },
  {
    "images": "fifth",
    "names": "Olive Garden",
    "rating": 3,
    "food_type": "Italian",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "5.2",
    "offers": 20,
    "alcohol": false,
    "open_time": 22,
    "close_time": 10
  },
  {
    "images": "tenth",
    "names": "Masala Magic",
    "rating": 3,
    "food_type": "Mediterranean",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "10.5",
    "offers": 12,
    "alcohol": false,
    "open_time": 18,
    "close_time": 6
  },
  {
    "images": "third",
    "names": "Burger Haven",
    "rating": 3,
    "food_type": "Chinese",
    "price_for_two": 0,
    "location": "Connaught Place",
    "distance": "7.4",
    "offers": 14,
    "alcohol": false,
    "open_time": 23,
    "close_time": 11
  },
  {
    "images": "sixth",
    "names": "Wok Express",
    "rating": 4,
    "food_type": "Japanese",
    "price_for_two": 0,
    "location": "Vasant Kunj",
    "distance": "4.1",
    "offers": 21,
    "alcohol": false,
    "open_time": 22,
    "close_time": 10
  },
  {
    "images": "sixth",
    "names": "Spice Symphony",
    "rating": 1,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Lajpat Nagar",
    "distance": "3.1",
    "offers": 16,
    "alcohol": false,
    "open_time": 11,
    "close_time": 23
  },
  {
    "images": "First",
    "names": "Masala Magic",
    "rating": 4,
    "food_type": "Mexican",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "4.9",
    "offers": 3,
    "alcohol": false,
    "open_time": 5,
    "close_time": 17
  },
  {
    "images": "seventh",
    "names": "Curry Kingdom",
    "rating": 2,
    "food_type": "Indian",
    "price_for_two": 0,
    "location": "Dwarka",
    "distance": "10.6",
    "offers": 29,
    "alcohol": false,
    "open_time": 19,
    "close_time": 7
  },
  {
    "images": "seventh",
    "names": "Grill & Chill",
    "rating": 1,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Lajpat Nagar",
    "distance": "2.8",
    "offers": 24,
    "alcohol": true,
    "open_time": 1,
    "close_time": 13
  },
  {
    "images": "First",
    "names": "Biryani Bliss",
    "rating": 3,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Saket",
    "distance": "4.3",
    "offers": 16,
    "alcohol": false,
    "open_time": 8,
    "close_time": 20
  },
  {
    "images": "fourth",
    "names": "Chaat Street",
    "rating": 2,
    "food_type": "Chinese",
    "price_for_two": 0,
    "location": "Hauz Khas",
    "distance": "6.7",
    "offers": 16,
    "alcohol": false,
    "open_time": 13,
    "close_time": 1
  },
  {
    "images": "eigth",
    "names": "Burger Haven",
    "rating": 3,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Greater Kailash",
    "distance": "9.7",
    "offers": 13,
    "alcohol": true,
    "open_time": 8,
    "close_time": 20
  },
  {
    "images": "fifth",
    "names": "The Breakfast Club",
    "rating": 2,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "10.2",
    "offers": 7,
    "alcohol": false,
    "open_time": 5,
    "close_time": 17
  },
  {
    "images": "First",
    "names": "Grill & Chill",
    "rating": 2,
    "food_type": "Chinese",
    "price_for_two": 0,
    "location": "Vasant Kunj",
    "distance": "6.9",
    "offers": 10,
    "alcohol": false,
    "open_time": 23,
    "close_time": 11
  },
  {
    "images": "eigth",
    "names": "Wok Express",
    "rating": 4,
    "food_type": "Mediterranean",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "5.6",
    "offers": 29,
    "alcohol": true,
    "open_time": 19,
    "close_time": 7
  },
  {
    "images": "eigth",
    "names": "Biryani Bliss",
    "rating": 5,
    "food_type": "Indian",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "6.1",
    "offers": 26,
    "alcohol": true,
    "open_time": 12,
    "close_time": 0
  },
  {
    "images": "fourth",
    "names": "Steak Station",
    "rating": 5,
    "food_type": "Indian",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "9.2",
    "offers": 20,
    "alcohol": true,
    "open_time": 10,
    "close_time": 22
  },
  {
    "images": "sixth",
    "names": "Masala Magic",
    "rating": 2,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Lajpat Nagar",
    "distance": "5.0",
    "offers": 15,
    "alcohol": false,
    "open_time": 15,
    "close_time": 3
  },
  {
    "images": "First",
    "names": "The Hungry Fork",
    "rating": 5,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "1.3",
    "offers": 3,
    "alcohol": true,
    "open_time": 17,
    "close_time": 5
  },
  {
    "images": "tenth",
    "names": "Urban Tadka",
    "rating": 5,
    "food_type": "Italian",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "9.9",
    "offers": 18,
    "alcohol": false,
    "open_time": 8,
    "close_time": 20
  },
  {
    "images": "fourth",
    "names": "Tandoori Nights",
    "rating": 1,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "5.5",
    "offers": 23,
    "alcohol": false,
    "open_time": 20,
    "close_time": 8
  },
  {
    "images": "nine",
    "names": "Urban Tadka",
    "rating": 5,
    "food_type": "Italian",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "9.6",
    "offers": 29,
    "alcohol": true,
    "open_time": 16,
    "close_time": 4
  },
  {
    "images": "fifth",
    "names": "The Breakfast Club",
    "rating": 3,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "4.6",
    "offers": 1,
    "alcohol": false,
    "open_time": 18,
    "close_time": 6
  },
  {
    "images": "nine",
    "names": "Spice Symphony",
    "rating": 4,
    "food_type": "Mediterranean",
    "price_for_two": 0,
    "location": "Hauz Khas",
    "distance": "5.8",
    "offers": 2,
    "alcohol": true,
    "open_time": 10,
    "close_time": 22
  },
  {
    "images": "third",
    "names": "The Royal Feast",
    "rating": 4,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Hauz Khas",
    "distance": "10.5",
    "offers": 19,
    "alcohol": true,
    "open_time": 8,
    "close_time": 20
  },
  {
    "images": "second",
    "names": "The Royal Feast",
    "rating": 3,
    "food_type": "Mediterranean",
    "price_for_two": 0,
    "location": "Greater Kailash",
    "distance": "9.8",
    "offers": 28,
    "alcohol": false,
    "open_time": 14,
    "close_time": 2
  },
  {
    "images": "nine",
    "names": "Burger Haven",
    "rating": 2,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Dwarka",
    "distance": "2.0",
    "offers": 13,
    "alcohol": false,
    "open_time": 20,
    "close_time": 8
  },
  {
    "images": "eigth",
    "names": "The Royal Feast",
    "rating": 4,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Connaught Place",
    "distance": "2.8",
    "offers": 9,
    "alcohol": false,
    "open_time": 0,
    "close_time": 12
  },
  {
    "images": "seventh",
    "names": "Curry Kingdom",
    "rating": 2,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Connaught Place",
    "distance": "2.4",
    "offers": 26,
    "alcohol": false,
    "open_time": 14,
    "close_time": 2
  },
  {
    "images": "sixth",
    "names": "Chaat Street",
    "rating": 2,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Greater Kailash",
    "distance": "9.1",
    "offers": 16,
    "alcohol": false,
    "open_time": 14,
    "close_time": 2
  },
  {
    "images": "seventh",
    "names": "Pizza Plaza",
    "rating": 3,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Dwarka",
    "distance": "3.5",
    "offers": 3,
    "alcohol": false,
    "open_time": 9,
    "close_time": 21
  },
  {
    "images": "tenth",
    "names": "Biryani Bliss",
    "rating": 5,
    "food_type": "Mexican",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "8.5",
    "offers": 25,
    "alcohol": false,
    "open_time": 18,
    "close_time": 6
  },
  {
    "images": "tenth",
    "names": "Urban Tadka",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 0,
    "location": "Greater Kailash",
    "distance": "6.4",
    "offers": 0,
    "alcohol": false,
    "open_time": 7,
    "close_time": 19
  },
  {
    "images": "seventh",
    "names": "Grill & Chill",
    "rating": 5,
    "food_type": "French",
    "price_for_two": 0,
    "location": "Rajouri Garden",
    "distance": "2.9",
    "offers": 22,
    "alcohol": false,
    "open_time": 0,
    "close_time": 12
  },
  {
    "images": "tenth",
    "names": "Sweet Tooth Cafe",
    "rating": 1,
    "food_type": "Thai",
    "price_for_two": 0,
    "location": "Saket",
    "distance": "5.2",
    "offers": 28,
    "alcohol": false,
    "open_time": 11,
    "close_time": 23
  },
  {
    "images": "First",
    "names": "The Veggie Bowl",
    "rating": 4,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Chandni Chowk",
    "distance": "7.2",
    "offers": 17,
    "alcohol": false,
    "open_time": 0,
    "close_time": 12
  },
  {
    "images": "third",
    "names": "Sushi Central",
    "rating": 1,
    "food_type": "Lebanese",
    "price_for_two": 0,
    "location": "Lajpat Nagar",
    "distance": "1.6",
    "offers": 23,
    "alcohol": true,
    "open_time": 12,
    "close_time": 0
  },
  {
    "images": "sixth",
    "names": "Steak Station",
    "rating": 2,
    "food_type": "Indian",
    "price_for_two": 0,
    "location": "Greater Kailash",
    "distance": "3.7",
    "offers": 24,
    "alcohol": false,
    "open_time": 20,
    "close_time": 8
  },
  {
    "images": "First",
    "names": "Pizza Plaza",
    "rating": 3,
    "food_type": "American",
    "price_for_two": 0,
    "location": "Connaught Place",
    "distance": "1.0",
    "offers": 25,
    "alcohol": false,
    "open_time": 22,
    "close_time": 10
  },
  {
    "images": "tenth",
    "names": "Curry Kingdom",
    "rating": 5,
    "food_type": "Japanese",
    "price_for_two": 0,
    "location": "Karol Bagh",
    "distance": "10.2",
    "offers": 2,
    "alcohol": false,
    "open_time": 18,
    "close_time": 6
  },
  {
    "images": "First",
    "names": "Sushi Central",
    "rating": 3,
    "food_type": "Italian",
    "price_for_two": 0,
    "location": "Lajpat Nagar",
    "distance": "7.2",
    "offers": 24,
    "alcohol": true,
    "open_time": 5,
    "close_time": 17
  }
]
function getrestaurant(restaurants){
    const root=document.getElementById('root');


    restaurants.forEach(restaurant => {
        // create a card
        // 1 image 
        // 2 card content 
               // i.card header(name and rating)
              // ii.card footer (food type,price)
              // iii. card location (rest location,distance)     
              
              



              // create a card
               const card=document.createElement('div');
               card.classList.add('card');

               // create image 
              const images= document.createElement('img');
              console.log(restaurant);
              images.src=`${restaurant.images}.jpg`;
              
              

              // card content 
              const Card_content=document.createElement('div');
              Card_content.classList.add('card-content');

              // card header 
              const Card_header=document.createElement('div');
              Card_header.classList.add('card-header');
              // rest name

              const h3=document.createElement('h3');
              h3.textContent=restaurant.names;
              // rest rating


              const rate=document.createElement('span');
              rate.textContent="Rating :" + restaurant.rating;
              rate.classList.add('rating');
              // add them into header

              Card_header.appendChild(h3);
              Card_header.appendChild(rate);



              // card footer 
              const Card_footer=document.createElement('div');
              Card_footer.classList.add('card-footer');
              // food name 
            const  food=document.createElement('span');
            food.textContent=restaurant.food_type;
            // price

            const price=document.createElement('span');
            price.textContent="₹" + restaurant.price_for_two;

            Card_footer.appendChild(food);
            Card_footer.appendChild(price);
              // card location
             const Card_location=document.createElement('div');
              Card_location.classList.add('card-location');


               const  location=document.createElement('span');
            location.textContent=restaurant.location;
            

            const distance=document.createElement('span');
            distance.textContent=restaurant.distance + "km";

            Card_location.appendChild(location);
            Card_location.appendChild(distance);

            Card_content.appendChild(Card_header);
            Card_content.appendChild(Card_footer);
            Card_content.appendChild(Card_location);

            card.appendChild(images);
            card.appendChild(Card_content);

            root.appendChild(card);





    });
}




getrestaurant(restaurants);



document.getElementById('Alcohol').addEventListener('click',()=>{
  const result= restaurants.filter ((obj)=>obj.alcohol);
  document.getElementById('root').innerHTML="";

  getrestaurant(result);

})

document.getElementById('Rating').addEventListener('click',()=>{
  const result= restaurants.filter ((obj)=>obj.rating>4);
  document.getElementById('root').innerHTML="";

  getrestaurant(result);

})


document.getElementById('Offers').addEventListener('click',()=>{
  const result= restaurants.filter ((obj)=>obj.offers>18);
  document.getElementById('root').innerHTML="";

  getrestaurant(result);

})

document.getElementById('Filters').addEventListener('click',()=>{
  document.getElementById('filterPopup').classList.remove("hidden");
})
document.getElementById("closeFilter").addEventListener("click", () => {
    const filterPopup = document.getElementById("filterPopup");
    filterPopup.classList.add("hidden"); // Hide the filter options
});

document.getElementById('applyFilter').addEventListener("click",()=>{
    const selected = document.querySelector('input[name="filterOption"]:checked').value;

    if(selected==="rating"){
        restaurants.sort((a,b)=> b.rating-a.rating);
    }
    else if(selected==="highlow"){
        restaurants.sort((a,b)=> b.price_for_two -a.price_for_two); // sorting in descending 
    }
    else if(selected==="Cost"){
        restaurants.sort((a,b)=> a.price_for_two - b.price_for_two);
    }
    else if(selected==="distance"){
        restaurants.sort((a,b)=> a.distance- b.distance);
    }

    document.getElementById('root').replaceChildren();
    document.getElementById("filterPopup").classList.add('hidden');
    getrestaurant(restaurants);
})


