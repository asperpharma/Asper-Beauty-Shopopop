# Asper E-commerce Shop

A modern, high-performance e-commerce application built with React 18 and integrated with Shopify Storefront API.

## 🚀 Tech Stack

This project uses a cutting-edge tech stack optimized for performance and developer experience:

- **Framework**: React 18 + Vite (TypeScript)
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: Zustand (Cart & Wishlist)
- **Routing**: React Router v6
- **Data Fetching**: TanStack Query (React Query)
- **Backend**: Shopify Storefront API

## 📚 Documentation

For comprehensive documentation on the architecture, tech stack, and usage, see [ARCHITECTURE.md](./ARCHITECTURE.md).

## 🏗️ Quick Start

### Prerequisites

- Node.js 16+ and npm installed ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating))

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>
cd Asper-sshop

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:8080`

## 📜 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run build:dev    # Build for development
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
```

## 🏛️ Project Structure

```
src/
├── components/      # React components
│   ├── ui/         # shadcn/ui components
│   └── ...         # Custom components
├── hooks/          # Custom React hooks
├── lib/            # Utilities and API integrations
├── pages/          # Page components
├── stores/         # Zustand stores (Cart & Wishlist)
├── test/           # Test files
├── App.tsx         # Main app component
└── main.tsx        # Application entry point
```

## 🎯 Key Features

### State Management

- **Cart Store**: Full Shopify integration with persistent storage
- **Wishlist Store**: Local wishlist management with persistence
- Both stores use Zustand with localStorage persistence

### Routing

- Home page with product grid
- Product detail pages
- 404 error page
- Client-side routing with React Router v6

### Data Fetching

- TanStack Query for efficient server state management
- Automatic caching and background refetching
- Custom hooks: `useProducts()`, `useProductByHandle()`

### Shopify Integration

- Full Storefront API integration
- Cart operations (create, add, update, remove)
- Product queries and mutations
- Checkout URL generation

## 🧪 Testing

Tests are written using Vitest and React Testing Library:

```bash
npm run test        # Run all tests
npm run test:watch  # Run tests in watch mode
```

## 🎨 Styling

The project uses Tailwind CSS with a custom design system:

- Utility-first CSS approach
- shadcn/ui component library
- CSS variables for theming
- Responsive design

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_STOREFRONT_TOKEN=your-storefront-access-token
```

**Note**: Currently, credentials are in `src/lib/shopify.ts`. Move them to environment variables for production.

## 📦 Deployment

Build the application:

```bash
npm run build
```

Deploy the `dist/` folder to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📖 Additional Resources

- [Architecture Documentation](./ARCHITECTURE.md)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TanStack Query](https://tanstack.com/query/latest)
- [Zustand](https://zustand-demo.pmnd.rs)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Shopify Storefront API](https://shopify.dev/docs/api/storefront)

## 📄 License

This project is private and proprietary.
