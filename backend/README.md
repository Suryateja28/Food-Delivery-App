# ZomatoPro Backend

Usage:

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies: `npm install` in the `backend` folder.
3. Run: `npm run dev` (requires `nodemon`) or `npm start`.

APIs:
- `POST /api/auth/register` {name, email, password, adminKey?}
- `POST /api/auth/login` {email, password}
- `GET /api/restaurants` list restaurants
- `GET /api/restaurants/:id` get restaurant + foods
- Admin routes (require Bearer token of admin):
  - `POST /api/restaurants` create
  - `PUT /api/restaurants/:id` update
  - `DELETE /api/restaurants/:id` delete
  - `POST /api/restaurants/:id/foods` add food
  - `PUT /api/restaurants/foods/:foodId` update food
  - `DELETE /api/restaurants/foods/:foodId` delete food
