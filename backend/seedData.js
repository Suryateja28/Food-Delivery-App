const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Restaurant = require('./models/Restaurant');
const FoodItem = require('./models/FoodItem');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/zomatopro';

const restaurants = [
    {
        name: 'Biryani House',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600',
        description: 'Authentic Hyderabadi biryani and kebabs',
        address: 'MG Road, Bangalore',
        isActive: true,
        foods: [
            { name: 'Chicken Biryani', price: 250, category: 'Main Course', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400' },
            { name: 'Mutton Biryani', price: 350, category: 'Main Course', image: 'https://images.unsplash.com/photo-1630851840633-f96999247032?w=400' },
            { name: 'Veg Biryani', price: 180, category: 'Main Course', image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400' },
            { name: 'Seekh Kebab', price: 200, category: 'Starters', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400' },
            { name: 'Raita', price: 50, category: 'Sides', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
            { name: 'Gulab Jamun', price: 80, category: 'Desserts', image: 'https://images.unsplash.com/photo-1666190843627-2d24e0401825?w=400' },
        ]
    },
    {
        name: 'Pizza Paradise',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
        description: 'Wood-fired pizzas and Italian classics',
        address: 'Koramangala, Bangalore',
        isActive: true,
        foods: [
            { name: 'Margherita Pizza', price: 299, category: 'Pizzas', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400' },
            { name: 'Pepperoni Pizza', price: 399, category: 'Pizzas', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400' },
            { name: 'Garlic Bread', price: 149, category: 'Starters', image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=400' },
            { name: 'Pasta Alfredo', price: 279, category: 'Pasta', image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400' },
            { name: 'Tiramisu', price: 199, category: 'Desserts', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
        ]
    },
    {
        name: 'Dragon Wok',
        image: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=600',
        description: 'Chinese and Asian fusion cuisine',
        address: 'Indiranagar, Bangalore',
        isActive: true,
        foods: [
            { name: 'Hakka Noodles', price: 180, category: 'Main Course', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400' },
            { name: 'Manchurian', price: 160, category: 'Starters', image: 'https://images.unsplash.com/photo-1645696996834-55c3c0baf56c?w=400' },
            { name: 'Fried Rice', price: 170, category: 'Main Course', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400' },
            { name: 'Spring Rolls', price: 140, category: 'Starters', image: 'https://images.unsplash.com/photo-1606525437817-8e189bbc80ad?w=400' },
            { name: 'Sweet Corn Soup', price: 120, category: 'Soups', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400' },
        ]
    },
    {
        name: 'Burger Junction',
        image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600',
        description: 'Juicy burgers, fries, and shakes',
        address: 'HSR Layout, Bangalore',
        isActive: true,
        foods: [
            { name: 'Classic Burger', price: 199, category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
            { name: 'Cheese Burger', price: 249, category: 'Burgers', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400' },
            { name: 'French Fries', price: 99, category: 'Sides', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400' },
            { name: 'Chicken Wings', price: 229, category: 'Starters', image: 'https://images.unsplash.com/photo-1608039829572-9b0188780509?w=400' },
            { name: 'Chocolate Shake', price: 149, category: 'Beverages', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400' },
        ]
    },
    {
        name: 'South Spice',
        image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=600',
        description: 'Authentic South Indian delights – dosa, idli & more',
        address: 'Jayanagar, Bangalore',
        isActive: true,
        foods: [
            { name: 'Masala Dosa', price: 90, category: 'Main Course', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400' },
            { name: 'Idli Sambar', price: 70, category: 'Main Course', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400' },
            { name: 'Vada', price: 50, category: 'Starters', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400' },
            { name: 'Filter Coffee', price: 40, category: 'Beverages', image: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=400' },
            { name: 'Pongal', price: 80, category: 'Main Course', image: 'https://images.unsplash.com/photo-1630851840633-f96999247032?w=400' },
        ]
    }
];

async function seedData() {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    for (const r of restaurants) {
        const existing = await Restaurant.findOne({ name: r.name });
        if (existing) {
            console.log(`Restaurant "${r.name}" already exists, skipping`);
            continue;
        }

        const restaurant = await Restaurant.create({
            name: r.name,
            image: r.image,
            description: r.description,
            address: r.address,
            isActive: r.isActive
        });
        console.log(`Created restaurant: ${r.name}`);

        for (const f of r.foods) {
            await FoodItem.create({
                restaurantId: restaurant._id,
                name: f.name,
                image: f.image,
                price: f.price,
                category: f.category,
                isAvailable: true
            });
        }
        console.log(`  → Added ${r.foods.length} food items`);
    }

    await mongoose.disconnect();
    console.log('\nDone! Sample data seeded successfully.');
}

seedData().catch(err => {
    console.error(err);
    process.exit(1);
});
