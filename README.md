# GiftMe - Social Wishlist Platform

A modern, production-ready full-stack social wishlist and gifting platform built with Node.js, NestJS, GraphQL, PostgreSQL, React, and TypeScript.

## 🎯 Overview

GiftMe allows users to:
- Create and manage wishlists for any occasion
- Add products from any online store with automatic metadata extraction
- Share wishlists with friends and family
- Avoid duplicate gifts through purchase tracking
- Connect with friends and view their wishlists
- Track activity feed of friend interactions

## 🏗️ Architecture

### Backend (Node.js + NestJS + TypeScript)
- **API Layer**: GraphQL API using Apollo Server
- **Database**: PostgreSQL with Prisma ORM
- **Caching & Jobs**: Redis with Bull queues for background processing
- **Authentication**: JWT-based authentication with refresh tokens
- **Product Extraction**: Custom OpenGraph metadata parser

### Frontend (React + Apollo Client)
- **Styling**: TailwindCSS with custom design system
- **State Management**: Apollo Client cache
- **Routing**: React Router v6
- **UI Components**: Shadcn/ui with Radix UI primitives
- **Design**: Modern minimal professional style (Stripe/Linear inspired)

### Database Schema
- **Users**: Authentication and profile management
- **Wishlists**: Wishlist creation with visibility controls (Private/Friends/Public)
- **WishlistItems**: Product items with metadata (name, URL, image, price)
- **Friendships**: Friend connections with request/accept flow
- **Activities**: Social activity feed events

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- Yarn 1.22+

### Local Development Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd giftme
```

2. **Backend Setup**
```bash
cd backend
yarn install

# Configure environment variables
cp .env.example .env
# Edit .env with your database credentials

# Run database migrations
yarn prisma:migrate

# Start backend server
yarn start:dev
```

Backend will run on `http://localhost:8001`
GraphQL Playground: `http://localhost:8001/api/graphql`

3. **Frontend Setup**
```bash
cd frontend
yarn install

# Configure environment variables
cp .env.example .env
# Set REACT_APP_BACKEND_URL=http://localhost:8001

# Start frontend server
yarn start
```

Frontend will run on `http://localhost:3000`

### Docker Setup (Recommended)

**Run entire stack with Docker Compose:**

```bash
# Build and start all services
docker-compose up --build

# Run in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Services:
- Frontend: http://localhost:3000
- Backend: http://localhost:8001
- GraphQL Playground: http://localhost:8001/api/graphql
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## 📁 Project Structure

```
giftme/
├── backend/
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── wishlists/      # Wishlist management
│   │   ├── items/          # Wishlist items & product extraction
│   │   ├── friends/        # Friend connections
│   │   ├── activity/       # Activity feed & background jobs
│   │   ├── database/       # Prisma service
│   │   ├── graphql/        # GraphQL schema
│   │   ├── common/         # Guards, decorators, filters
│   │   ├── app.module.ts   # Root module
│   │   └── main.ts         # Bootstrap file
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── apollo/         # Apollo Client setup & queries
│   │   ├── pages/          # React pages
│   │   ├── components/     # Reusable components
│   │   ├── App.js          # Main app component
│   │   └── index.js        # Entry point
│   ├── public/
│   ├── package.json
│   └── .env
├── docker-compose.yml
├── backend.Dockerfile
├── frontend.Dockerfile
└── README.md
```

## 🔑 Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://giftme_user:giftme_password@localhost:5432/giftme?schema=public"
REDIS_URL="redis://localhost:6379"
REDIS_HOST="localhost"
REDIS_PORT=6379
JWT_SECRET="your-super-secret-jwt-key"
JWT_REFRESH_SECRET="your-refresh-secret-key"
PORT=8001
CORS_ORIGINS="*"
```

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

## 🎨 Design System

**Colors:**
- Primary: Vivid Indigo (#5A45FF)
- Accent: Rose/Pink for gift interactions
- Background: Clean white with subtle gray tones
- Text: Zinc palette for hierarchy

**Typography:**
- Headings: Manrope (600, 700, 800)
- Body: Inter (400, 500)

**Components:**
- Card-based UI with subtle shadows
- Pill-shaped buttons with hover animations
- Bento grid layout for wishlists
- Sidebar navigation for desktop
- Bottom navigation for mobile

## 🔌 GraphQL API

### Key Queries
- `me`: Get current user
- `getMyWishlists`: Get user's wishlists
- `getWishlist(id)`: Get specific wishlist
- `getFriendWishlists`: Get friends' wishlists
- `getActivityFeed`: Get social activity feed
- `extractProductMetadata(url)`: Extract product info from URL

### Key Mutations
- `signup/login`: Authentication
- `createWishlist/updateWishlist/deleteWishlist`: Wishlist management
- `addItemToWishlist/deleteItem`: Item management
- `markItemPurchased/markItemReserved`: Purchase tracking
- `sendFriendRequest/acceptFriendRequest`: Friend connections

## 🛠️ Tech Stack

**Backend:**
- Node.js 20
- NestJS 10
- TypeScript
- GraphQL (Apollo Server)
- PostgreSQL
- Prisma ORM
- Redis
- Bull (job queues)
- JWT
- Bcrypt
- Axios + Cheerio (web scraping)

**Frontend:**
- React 19
- Apollo Client
- React Router
- TailwindCSS
- Shadcn/ui
- Lucide Icons
- Framer Motion
- Sonner (toasts)

## 🧪 Testing

Run backend tests:
```bash
cd backend
yarn test
```

Run frontend tests:
```bash
cd frontend
yarn test
```

## 🚀 Production Deployment

1. Update environment variables with production values
2. Set strong JWT secrets
3. Configure CORS_ORIGINS to your production domain
4. Set up SSL/TLS certificates
5. Use managed PostgreSQL and Redis services
6. Set up proper monitoring and logging
7. Configure backup strategy for database

## 📝 Features

### ✅ Implemented
- User authentication (signup, login, JWT)
- Wishlist CRUD operations
- Wishlist visibility controls (Private/Friends/Public)
- Product item management
- Product URL metadata extraction (OpenGraph)
- Friend system (send/accept requests)
- Activity feed
- Real-time updates via Apollo Client cache
- Background job processing with Bull
- Responsive design (mobile & desktop)
- Modern UI with animations

### 🔮 Future Enhancements
- Email notifications
- Push notifications
- Advanced product search
- Price tracking
- Gift recommendations AI
- Multiple wishlists per occasion
- Wishlist templates
- Gift coordination (avoid duplicate purchases)
- Wishlist sharing via unique URLs
- Social media integration

## 📄 License

MIT License

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🙋 Support

For support, please open an issue in the GitHub repository.
