const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const FoodItem = require('./models/FoodItem');

(async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/zomatopro');
        const updates = {
            'Gulab Jamun': 'https://images.unsplash.com/photo-1605192554106-4543d4107936?w=400',
            'Masala Dosa': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400',
            'Filter Coffee': 'https://images.unsplash.com/photo-1544233726-9f1d2b27be8b?w=400',
            'Chicken Wings': 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400',
            'Sweet Corn Soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400',
            'Spring Rolls': 'https://images.unsplash.com/photo-1606525437817-8e189bbc80ad?w=400',
            'Manchurian': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
            'Fried Rice': 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
            'Hakka Noodles': 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400',
            'Tiramisu': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
            'Pasta Alfredo': 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400',
            'Garlic Bread': 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=400',
            'Pepperoni Pizza': 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
            'Margherita Pizza': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400'
        };

        for (const [name, url] of Object.entries(updates)) {
            const res = await FoodItem.updateMany({ name }, { $set: { image: url } });
            console.log(`Updated ${name}: ${res.modifiedCount} items`);
        }
        await mongoose.disconnect();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
})();
