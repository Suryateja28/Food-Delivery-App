const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Restaurant = require('./models/Restaurant');
const FoodItem = require('./models/FoodItem');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/zomatopro';

async function seedPunjab() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        const existing = await Restaurant.findOne({ name: 'Punjab Da Dhaba' });
        if (existing) {
            console.log('Punjab Da Dhaba already exists');
            process.exit(0);
        }

        const r = await Restaurant.create({
            name: 'Punjab Da Dhaba',
            image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600',
            description: 'Authentic Punjabi cuisine – butter chicken, naan, lassi & more',
            address: 'Sector 17, Chandigarh, Punjab',
            isActive: true
        });

        const foods = [
            { name: 'Butter Chicken', price: 320, category: 'Main Course', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400' },
            { name: 'Dal Makhani', price: 220, category: 'Main Course', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400' },
            { name: 'Tandoori Roti', price: 30, category: 'Breads', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400' },
            { name: 'Butter Naan', price: 50, category: 'Breads', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
            { name: 'Paneer Tikka', price: 250, category: 'Starters', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400' },
            { name: 'Chole Bhature', price: 150, category: 'Main Course', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400' },
            { name: 'Amritsari Kulcha', price: 120, category: 'Breads', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400' },
            { name: 'Lassi', price: 80, category: 'Beverages', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400' },
            { name: 'Chicken Tikka', price: 280, category: 'Starters', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400' },
            { name: 'Gulab Jamun', price: 90, category: 'Desserts', image: 'https://images.unsplash.com/photo-1666190843627-2d24e0401825?w=400' }
        ];

        for (const f of foods) {
            await FoodItem.create({
                restaurantId: r._id,
                name: f.name,
                image: f.image,
                price: f.price,
                category: f.category,
                isAvailable: true
            });
        }

        console.log(`Punjab Da Dhaba created with ${foods.length} items!`);
        await mongoose.disconnect();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seedPunjab();
