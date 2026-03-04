Project Architecture & Structure

## 1. Atomic Design System
All UI components must be categorized into the following hierarchy to ensure maximum reusability and scalability:

- *Atoms*: Smallest building blocks (e.g., Button, Input, Typography, Badge). No business logic, purely presentational.
- *Molecules*: Groups of atoms functioning together (e.g., SearchBar, FormField, CartItem). May contain local UI state.
- *Organisms*: Complex UI sections (e.g., ProductGrid, Navbar, CheckoutForm). Can interact with service hooks.
- *Pages/Screens*: Top-level components mapped to routes. Handles layout and primary data orchestration.



## 2. Data Layer Strategy (The Hybrid Approach)

To maintain a strict separation of concerns, we divide our data logic into two distinct layers: *The Instance (Lib)* and *The Action (Services)*.

### **A. The Library Layer (src/lib/)**
- *Purpose*: Configuration and initialization of third-party SDKs.
- *Medusa SDK*: Centralized in src/lib/medusa.ts as a Singleton instance.
- *Query Client*: Initialized in src/lib/query-client.ts.
- *Rule*: This layer should only contain "setup" code, not business logic.

### **B. The Service Layer (src/services/)**
- *Purpose*: Domain-specific API abstractions.
- *Logic*: All API calls (e.g., product.service.ts, cart.service.ts) must reside here.
- *Rule*: Never call the Medusa SDK directly inside a component. Components must consume data through *Custom Hooks* that call these *Services*.



## 3. React 19 Optimization
- *Auto-Memoization*: Do not use useMemo or useCallback for standard performance optimization. Trust the *React Compiler*.
- *Component Purity*: Keep components pure and move complex data transformations to the *Service* or *Utils* layer to allow the compiler to optimize effectively.

## 4. Folder Structure
```text
src/
 ├── lib/           # SDK initializations (Medusa, TanStack Query, etc.)
 ├── services/      # Domain logic & API wrappers (fetchProducts, addToCart)
 ├── components/    # UI Building blocks (atoms/, molecules/, organisms/)
 ├── features/      # Feature-specific logic & screens (auth/, shop/, checkout/)
 ├── hooks/         # Custom React hooks (Bridge between UI and Services)
 ├── store/         # Global Client State (Zustand)
 ├── theme/         # Design System tokens (colors, spacing, typography)
 ├── utils/         # Helper functions & Zod schemas
 └── types/         # Global TypeScript definitions/interfaces

 # 📜 Engineering Standards & "Do and Don't"

## The DOs
- *Strict TypeScript*: Every variable, prop, and function return must have a defined type. any is strictly prohibited. Use unknown if type is truly uncertain.
- *Functional Components*: Use functional components with Hooks. No Class components.
- *Naming Conventions*:
  - Components/Interfaces: PascalCase
  - Functions/Variables: camelCase
  - Constants/Enums: UPPER_SNAKE_CASE
- *Custom Hooks for Logic*: Extract all business logic, data fetching, and state transformations into custom hooks.
- *Error Boundaries*: Wrap critical features in Error Boundaries and provide fallback UIs.

## The DON'Ts
- *No Direct SDK Calls*: Do not call medusa.products.list() in a UI file. Use a Service + TanStack Query.
- *No Prop Drilling*: If data is needed more than 3 levels deep, use Zustand or React Context.
- *No Magic Values*: Do not use hardcoded strings or numbers for styles (e.g., padding: 15). Use the theme configuration.
- *No Massive Files*: Components exceeding 200 lines must be refactored and broken down.
- *No Inline Styles*: Use StyleSheet.create or NativeWind for better performance and readability.


# ✨ Vibe Code: Aesthetics & Performance

## 1. Readability (The Vibe)
- *Early Returns*: Use early returns to avoid nested if-else blocks.
- *Declarative Code*: Write code that describes what to do, not how to do it.
- *Meaningful Naming*: Variable names should be self-documenting (e.g., isCartLoading instead of loading).

## 2. Performance Optimization
- *Image Optimization*: Use react-native-fast-image for caching and performance.

## 3. Safe Operations
- *Optional Chaining*: Use ?. and ?? for handling potentially null/undefined data from the Medusa API.
- *Zod Validation*: Validate incoming API payloads if the schema is volatile.
