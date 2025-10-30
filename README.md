# MyProlist Store - E-commerce Application

A modern, responsive e-commerce application built with React and Vite, featuring product browsing, search, filtering, and detailed product views.

## Features

- **Product Catalog**: Browse products fetched from FakeStore API
- **Search & Filter**: Real-time search and multiple sorting options
- **Product Details**: Detailed product view with ratings and descriptions
- **Pagination**: Efficient pagination for large product lists
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Mobile-first responsive layout
- **Loading States**: Skeleton loading for better UX
- **Error Handling**: Graceful error handling for API failures

## How to Run the Project

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation & Setup

1. **Clone the repository** (if applicable):
   ```bash
   git clone https://github.com/programm3d/MyProlist.git
   cd ecom
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Preview production build**:
   ```bash
   npm run preview
   ```

6. **Run linting**:
   ```bash
   npm run lint
   ```

## Architecture & Technical Decisions

### Tech Stack
- **React 19.1.1**: Latest React with modern hooks and features
- **Vite**: Fast build tool with HMR (Hot Module Replacement)
- **Rolldown-Vite**: Enhanced Vite build performance
- **ESLint**: Code quality and consistency

### Architecture Patterns

#### 1. Context API for State Management
- **Decision**: Used React Context API instead of external state management libraries
- **Rationale**: For this scale of application, Context API provides sufficient state management without additional dependencies
- **Implementation**: `StoreContext` manages global state including products, search, pagination, and UI state

#### 2. Component-Based Architecture
- **Modular Components**: Each feature is encapsulated in its own component
- **Single Responsibility**: Components have clear, focused responsibilities
- **Reusable Design**: Components like `ProductCard` and `Pagination` are designed for reusability

#### 3. Performance Optimizations
- **useMemo**: Expensive operations like filtering and sorting are memoized
- **Lazy Loading**: Images use `loading="lazy"` attribute
- **Pagination**: Reduces DOM nodes by showing limited products per page
- **Skeleton Loading**: Improves perceived performance during data fetching

#### 4. API Integration
- **External API**: Uses FakeStore API for product data
- **Error Handling**: Comprehensive error handling for network failures
- **Loading States**: Clear loading indicators for better UX

### File Structure
```
src/
├── EcommerceApp.jsx    # Main application component with all features
├── EcommerceApp.css    # Styles for the application
├── App.css            # Additional styles
└── index.css          # Global styles
```

## Known Issues & Trade-offs

### Current Issues
1. **Unused Imports**: ESLint warnings for unused React and useCallback imports
2. **Single File Architecture**: All components are in one file for simplicity

### Trade-offs Made

#### 1. Single File vs. Multiple Files
- **Current**: All components in `EcommerceApp.jsx`
- **Trade-off**: Easier to understand and maintain for small projects, but less scalable
- **Future**: Should be split into separate files as the application grows

#### 2. Context API vs. Redux/Zustand
- **Current**: React Context API
- **Trade-off**: Simpler setup but less powerful for complex state management
- **Consideration**: May need migration for larger applications

#### 3. CSS-in-JS vs. CSS Files
- **Current**: Separate CSS files
- **Trade-off**: Better performance but less component encapsulation
- **Alternative**: Could use styled-components or CSS modules for better isolation

#### 4. Client-Side Pagination vs. Server-Side
- **Current**: Client-side pagination with all data fetched at once
- **Trade-off**: Simpler implementation but not scalable for large datasets
- **Future**: Should implement server-side pagination for production

#### 5. No Shopping Cart Persistence
- **Current**: "Add to Cart" button is placeholder
- **Trade-off**: Focused on product browsing experience
- **Future**: Needs cart state management and persistence

### Performance Considerations
- **Bundle Size**: Minimal dependencies keep bundle size small
- **API Calls**: Single API call on mount reduces server load
- **Memory Usage**: Pagination limits DOM nodes for better performance

### Accessibility
- **Keyboard Navigation**: Basic keyboard support
- **ARIA Labels**: Theme toggle has proper aria-label
- **Future**: Needs more comprehensive accessibility features

## Future Enhancements
- Shopping cart functionality
- User authentication
- Product categories navigation
- Wishlist feature
- Product reviews and ratings
- Server-side pagination
- Progressive Web App (PWA) features
- Unit and integration tests
