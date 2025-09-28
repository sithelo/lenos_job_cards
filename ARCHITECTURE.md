# 🏗️ Feature-Based Architecture (Micro-Frontend Style)

This project follows a **Domain-Driven Design** approach with micro-frontend style architecture. Each business domain is self-contained with its own features, components, services, and types.

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│   └── (dashboard)/             # Route groups
├── domains/                     # 🎯 Business Domains
│   ├── e-commerce/
│   ├── user-management/
│   └── analytics/
├── shared/                      # Cross-domain shared code
├── infrastructure/              # External concerns & config
└── lib/                         # External library configs
```

## 🏢 Domain Structure

Each domain follows this consistent pattern:

```
domains/domain-name/
├── features/                    # Feature modules
│   ├── feature-name/
│   │   ├── components/         # Feature-specific components
│   │   ├── hooks/             # Feature-specific hooks
│   │   ├── services/          # Feature-specific services
│   │   └── types/             # Feature-specific types
├── shared/                     # Domain-wide shared code
│   ├── components/            # Shared domain components
│   ├── hooks/                # Shared domain hooks
│   ├── services/             # Shared domain services
│   └── utils/                # Domain utilities
├── types/                     # Domain-wide types
└── index.ts                   # Domain exports (barrel)
```

## 🎯 Current Domains

### **E-commerce Domain** (`/domains/e-commerce`)
- **Features:**
  - `product-catalog/` - Product listing, filtering, search
  - `shopping-cart/` - Cart management
  - `order-management/` - Order processing
- **Shared:** Product services, common e-commerce components
- **Types:** Product, Order, Cart interfaces

### **User Management Domain** (`/domains/user-management`)
- **Features:**
  - `authentication/` - Login, register, password reset
  - `user-profile/` - Profile management
  - `user-settings/` - User preferences
- **Shared:** Auth services, user components
- **Types:** User, Auth interfaces

### **Analytics Domain** (`/domains/analytics`)
- **Features:**
  - `dashboard/` - Main analytics dashboard
  - `reports/` - Report generation and viewing
- **Shared:** Analytics services, chart components

## 🔧 Shared Resources

### **`/shared`** - Cross-Domain Shared Code
- `components/` - UI components used across domains
- `hooks/` - Global React hooks
- `utils/` - Utility functions
- `layouts/` - Layout components
- `types/` - Global type definitions

### **`/infrastructure`** - External Concerns
- `config/` - App configuration, routes, constants
- `api/` - API clients and configurations
- `services/` - External service integrations

## 📦 Import Strategy

### Domain Imports (Barrel Exports)
```typescript
// ✅ Good - Import from domain barrel
import { ProductList, ProductService } from '@/domains/e-commerce';
import { User, AuthService } from '@/domains/user-management';

// ❌ Avoid - Direct deep imports
import { ProductList } from '@/domains/e-commerce/features/product-catalog/components/product-list';
```

### Shared Imports
```typescript
// ✅ Shared components
import { Modal, SearchInput } from '@/shared/components';

// ✅ Shared hooks
import { useMediaQuery } from '@/shared/hooks';

// ✅ Infrastructure
import { routes, siteConfig } from '@/infrastructure/config';
```

## 🎨 Component Organization

### Feature Components
- Located within specific feature directories
- Import from domain's shared resources
- Export through domain barrel

### Shared Components
- Located in `/shared/components`
- Used across multiple domains
- Generic and reusable

### Domain Shared Components
- Located in `domains/[domain]/shared/components`
- Specific to domain but used across features
- Business logic specific to domain

## 🔄 Data Flow

```
App Router Pages → Domain Features → Domain Services → Infrastructure API
                ↑                  ↑                 ↑
         Feature Components    Shared Services    External APIs
```

## 🚀 Benefits

1. **Team Scalability** - Teams can own entire domains
2. **Clear Boundaries** - Business logic is domain-isolated
3. **Reusability** - Shared code is explicit and organized
4. **Maintainability** - Changes are localized to domains
5. **Testing** - Each domain can be tested independently

## 📝 Development Guidelines

### Adding New Features
1. Identify the appropriate domain
2. Create feature directory structure
3. Implement components, hooks, services
4. Add exports to domain barrel
5. Update domain documentation

### Creating New Domains
1. Follow the established domain structure
2. Create domain barrel exports
3. Document domain purpose and boundaries
4. Set up domain-specific types and interfaces

### Cross-Domain Communication
- Use shared types and interfaces
- Communicate through shared services
- Avoid direct domain-to-domain imports
- Use event-driven patterns when needed

## 🔧 Migration Notes

The following files have been moved:
- `src/components/` → `src/shared/components/`
- `src/hooks/` → `src/shared/hooks/`
- `src/utils/` → `src/shared/utils/`
- `src/config/` → `src/infrastructure/config/`
- `src/layouts/` → `src/shared/layouts/`

Update import paths accordingly in your existing files.
