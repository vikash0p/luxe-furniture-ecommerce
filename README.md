<div align="center">

<h1 style="font-size:clamp(72px,12vw,200px);line-height:.82;margin:0 0 32px;font-weight:800;letter-spacing:-.08em;">
  Luxe Furniture
</h1>

**A premium furniture experience, thoughtfully designed for every screen.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Now-813bdd?style=for-the-badge&logo=vercel&logoColor=white)](https://luxe-furniture-ecommerce.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15.3-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=0B1F33)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#license)

<br />

<img src="./public/home/banner2.png" alt="Luxe Furniture premium interior" width="100%">

</div>

Luxe Furniture is a modern, responsive eCommerce storefront for discovering and shopping premium furniture. The interface combines elegant editorial presentation with practical shopping features, from product discovery and filtering to cart, wishlist, checkout, account, and order flows.

---

## Visual Experience

### Featured Collections

<div align="center">
  <table>
    <tr>
      <td width="33%" align="center">
        <img src="./public/carousel/slider1.jpeg" alt="Luxe Furniture collection preview one" width="100%">
        <br>
        <sub><strong>Modern Living</strong></sub>
      </td>
      <td width="33%" align="center">
        <img src="./public/carousel/slider2.jpeg" alt="Luxe Furniture collection preview two" width="100%">
        <br>
        <sub><strong>Timeless Comfort</strong></sub>
      </td>
      <td width="33%" align="center">
        <img src="./public/carousel/slider3.jpeg" alt="Luxe Furniture collection preview three" width="100%">
        <br>
        <sub><strong>Premium Interiors</strong></sub>
      </td>
    </tr>
  </table>
</div>

<img src="./public/home/banner2.png" alt="Luxe Furniture premium interior" width="100%">

---

## Highlights

- Curated furniture collections for living, dining, office, and bedroom spaces
- Product search, category filtering, sorting, and detailed product pages
- Shopping cart with quantity management
- Wishlist for saving preferred products
- Address management and checkout experience
- User registration, login, account, and order views
- Responsive navigation and layouts across mobile, tablet, and desktop
- Progressive Web App manifest with installable app shortcuts
- Framer Motion transitions and Next.js image optimization
- SEO metadata, sitemap, robots configuration, and social sharing images

---

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 15 App Router |
| UI | React 18, Tailwind CSS, shadcn/ui, Radix UI |
| State | Redux Toolkit |
| Data | TanStack Query, Axios |
| Internationalization | i18next, react-i18next |
| Motion | Framer Motion |
| Icons | Lucide React, React Icons |
| Forms & UX | Radix UI, React Toastify |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm, yarn, or pnpm

### Installation

```bash
git clone https://github.com/vikash0p/luxe-furniture-ecommerce.git
cd luxe-furniture-ecommerce
npm install
```

### Environment Variables

Create a `.env.local` file in the project root when configuring services or API endpoints. Follow the variable names used in:

- `src/services/proudctApi.ts`
- `src/utils/axiosInstance.ts`

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Turbopack development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run the configured Next.js lint task |

---

## Project Structure

```text
.
├── app/                    # App Router pages, layouts, metadata, PWA and SEO files
├── public/
│   ├── carousel/           # Large furniture carousel artwork
│   ├── home/               # Homepage banners and feature graphics
│   └── favicon/            # App icons and PWA assets
├── src/
│   ├── context/            # Shared application context
│   ├── data/               # Collections and static content
│   ├── hooks/              # Reusable React hooks
│   ├── meta/               # Page and social metadata
│   ├── services/           # API requests
│   ├── types/              # TypeScript interfaces and types
│   └── utils/              # Shared utilities
├── components/             # Reusable UI and page components
├── reducer/                # Redux state and reducers
└── next.config.ts          # Next.js image and build configuration
```

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage and featured collections |
| `/products` | Product catalog with filtering and sorting |
| `/products/[id]` | Individual product details |
| `/cart` | Shopping cart |
| `/wishlist` | Saved products |
| `/checkout` | Checkout flow |
| `/login` | Account login |
| `/register` | Account registration |
| `/user` | Customer account |
| `/address` | Saved addresses |
| `/orders` | Order history |
| `/about` | Brand information |
| `/blog` | Furniture and design articles |
| `/contact` | Contact information |

---

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a focused branch:
   ```bash
   git checkout -b feature/your-feature
   ```
3. Make your changes and run the project checks.
4. Commit with a clear message:
   ```bash
   git commit -m "Add: your feature"
   ```
5. Push the branch and open a Pull Request.

Please keep UI changes responsive and preserve existing design patterns.

---

## Roadmap

- [ ] Payment gateway integration
- [ ] Admin dashboard and inventory management
- [ ] Product reviews and customer ratings
- [ ] Expanded authentication flows
- [ ] Multi-language storefront support
- [ ] Automated tests for commerce flows

---

## License

This project is released under the MIT License.
