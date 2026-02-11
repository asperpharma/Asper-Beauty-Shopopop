# Tech Stack & Architecture Documentation

## Overview

This project is a modern e-commerce application built with a carefully selected tech stack optimized for performance, developer experience, and maintainability.

## Tech Stack

### Framework: React 18 + Vite (TypeScript)

- **React 18**: Latest version of React with concurrent features and automatic batching
- **Vite**: Lightning-fast build tool with HMR (Hot Module Replacement)
- **TypeScript**: Type-safe development with full IntelliSense support

**Configuration Files:**
- `vite.config.ts`: Vite configuration with path aliases and plugins
- `tsconfig.json`: TypeScript compiler options
- `tsconfig.app.json`: App-specific TypeScript configuration
- `tsconfig.node.json`: Node.js specific TypeScript configuration

### Styling: Tailwind CSS with shadcn/ui

- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **shadcn/ui**: High-quality, accessible component library built on Radix UI
- **CSS Variables**: Dynamic theming support

**Configuration Files:**
- `tailwind.config.ts`: Tailwind configuration with custom theme and colors
- `postcss.config.js`: PostCSS configuration for processing CSS
- `components.json`: shadcn/ui configuration
- `src/index.css`: Global styles with Tailwind directives

**Available Components:**
All shadcn/ui components are available in `src/components/ui/`:
- Form components: Input, Select, Checkbox, Radio, Switch, Slider
- Feedback components: Toast, Alert Dialog, Dialog, Popover, Tooltip
- Layout components: Card, Separator, Tabs, Accordion, Sheet
- Navigation: Dropdown Menu, Navigation Menu, Menubar
- And many more...

### State Management: Zustand

Zustand is used for client-side state management with persistence support.

#### Cart Store (`src/stores/cartStore.ts`)

**Features:**
- Persistent cart storage using localStorage
- Full Shopify Storefront API integration
- Automatic cart synchronization
- Optimistic UI updates

**Usage:**
```typescript
import { useCartStore } from '@/stores/cartStore';

const MyComponent = () => {
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const checkoutUrl = useCartStore((state) => state.checkoutUrl);
  
  // ... component logic
};
```

**Available Methods:**
- `addItem(item)`: Add item to cart with Shopify sync
- `updateQuantity(variantId, quantity)`: Update item quantity
- `removeItem(variantId)`: Remove item from cart
- `clearCart()`: Clear all items
- `syncCart()`: Sync cart state with Shopify
- `getCheckoutUrl()`: Get Shopify checkout URL

#### Wishlist Store (`src/stores/wishlistStore.ts`)

**Features:**
- Persistent wishlist storage using localStorage
- Simple add/remove operations
- Item count tracking

**Usage:**
```typescript
import { useWishlist } from '@/hooks/useWishlist';

const MyComponent = () => {
  const { 
    items, 
    toggleWishlist, 
    isInWishlist, 
    getItemCount 
  } = useWishlist();
  
  // ... component logic
};
```

**Available Methods:**
- `addItem(product)`: Add product to wishlist
- `removeItem(productId)`: Remove product from wishlist
- `toggleWishlist(product)`: Toggle product in wishlist with toast notifications
- `isInWishlist(productId)`: Check if product is in wishlist
- `clearWishlist()`: Clear all items
- `getItemCount()`: Get total item count

### Routing: React Router v6

React Router v6 is configured for client-side routing with the following structure:

**Configuration (`src/App.tsx`):**
```typescript
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/product/:handle" element={<ProductDetail />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</BrowserRouter>
```

**Available Pages:**
- `/` - Home page with product grid
- `/product/:handle` - Product detail page
- `*` - 404 Not Found page

**Navigation:**
Use React Router's navigation hooks:
```typescript
import { useNavigate, useParams } from 'react-router-dom';

const navigate = useNavigate();
const { handle } = useParams();
```

### Data Fetching: TanStack Query

TanStack Query (formerly React Query) is used for server state management, caching, and data fetching.

**Configuration (`src/App.tsx`):**
```typescript
const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
  {/* App content */}
</QueryClientProvider>
```

**Custom Hooks (`src/hooks/useProducts.ts`):**

**useProducts:**
```typescript
import { useProducts } from '@/hooks/useProducts';

const { data: products, isLoading, error } = useProducts(20);
```

**useProductByHandle:**
```typescript
import { useProductByHandle } from '@/hooks/useProducts';

const { data: product, isLoading, error } = useProductByHandle('product-handle');
```

**Features:**
- Automatic caching and background refetching
- Loading and error states
- Query invalidation and refetching
- Optimistic updates

### Backend: Shopify Storefront API

The application is structured to consume the Shopify Storefront API for all e-commerce operations.

**Configuration (`src/lib/shopify.ts`):**
- API Version: 2025-07
- Store Domain: Configured via environment variables
- Authentication: Storefront Access Token

**Available Functions:**

**storefrontApiRequest:**
```typescript
import { storefrontApiRequest } from '@/lib/shopify';

const data = await storefrontApiRequest(query, variables);
```

**GraphQL Queries:**
- `PRODUCTS_QUERY`: Fetch multiple products
- `PRODUCT_BY_HANDLE_QUERY`: Fetch single product by handle
- `CART_QUERY`: Fetch cart details
- `CART_CREATE_MUTATION`: Create a new cart
- `CART_LINES_ADD_MUTATION`: Add items to cart
- `CART_LINES_UPDATE_MUTATION`: Update cart items
- `CART_LINES_REMOVE_MUTATION`: Remove items from cart

**Product Type:**
```typescript
interface ShopifyProduct {
  node: {
    id: string;
    title: string;
    description: string;
    handle: string;
    priceRange: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    images: { edges: Array<{ node: { url: string; altText: string | null } }> };
    variants: { edges: Array<{ node: { /* variant fields */ } }> };
    options: Array<{ name: string; values: string[] }>;
  };
}
```

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── Hero.tsx        # Hero section component
│   ├── ProductGrid.tsx # Product listing component
│   └── NavLink.tsx     # Navigation link component
├── hooks/              # Custom React hooks
│   ├── useProducts.ts  # Product fetching hooks
│   ├── useWishlist.ts  # Wishlist management hook
│   ├── useCartSync.ts  # Cart synchronization hook
│   └── use-toast.ts    # Toast notifications hook
├── lib/                # Utilities and helpers
│   ├── shopify.ts      # Shopify API integration
│   └── utils.ts        # General utilities
├── pages/              # Page components
│   ├── Index.tsx       # Home page
│   ├── ProductDetail.tsx # Product detail page
│   └── NotFound.tsx    # 404 page
├── stores/             # Zustand stores
│   ├── cartStore.ts    # Cart state management
│   └── wishlistStore.ts # Wishlist state management
├── App.tsx             # Main app component with providers
├── main.tsx            # Application entry point
└── index.css           # Global styles

```

## Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Build for development
npm run build:dev

# Preview production build
npm run preview

# Run linter
npm run lint

# Run tests
npm run test

# Run tests in watch mode
npm run test:watch
```

## Environment Setup

The project uses Vite for environment variables. Create a `.env` file in the root directory:

```env
VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_STOREFRONT_TOKEN=your-storefront-access-token
```

**Note:** The current implementation has the Shopify credentials hardcoded in `src/lib/shopify.ts`. For production, these should be moved to environment variables.

## Key Features

### 1. Type Safety
- Full TypeScript coverage
- Type-safe API calls
- IntelliSense support

### 2. Performance
- Vite's lightning-fast HMR
- Code splitting and lazy loading
- Optimized production builds
- TanStack Query caching

### 3. Developer Experience
- Hot module replacement
- Path aliases (@/)
- ESLint configuration
- Vitest for testing

### 4. User Experience
- Persistent cart and wishlist
- Toast notifications
- Loading states
- Error handling
- Responsive design

### 5. Accessibility
- Radix UI primitives
- Keyboard navigation
- ARIA attributes
- Focus management

## Best Practices

### Component Development
1. Use TypeScript for all components
2. Leverage shadcn/ui components
3. Follow React hooks rules
4. Use proper prop types

### State Management
1. Use Zustand stores for global state
2. Use TanStack Query for server state
3. Keep components stateless when possible
4. Persist critical state to localStorage

### Styling
1. Use Tailwind utility classes
2. Follow the design system in tailwind.config.ts
3. Use CSS variables for theming
4. Keep styles consistent with shadcn/ui

### API Integration
1. Use TanStack Query for all API calls
2. Handle loading and error states
3. Implement proper error boundaries
4. Cache responses appropriately

## Testing

The project uses Vitest for testing:

**Configuration:**
- `vitest.config.ts`: Vitest configuration
- `@testing-library/react`: React testing utilities
- `@testing-library/jest-dom`: Custom matchers

**Example Test:**
```typescript
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

## Deployment

The application can be deployed to any static hosting service:

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist/` folder** to your hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3 + CloudFront
   - Any static hosting

## Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [Zustand Documentation](https://zustand-demo.pmnd.rs)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [React Router Documentation](https://reactrouter.com)
- [Shopify Storefront API](https://shopify.dev/docs/api/storefront)

## Support

For issues or questions, please refer to the documentation links above or create an issue in the project repository.
