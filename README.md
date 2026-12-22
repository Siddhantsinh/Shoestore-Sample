[README.md](https://github.com/user-attachments/files/36699703/README.md)
# SHOOZ — Footwear E-Commerce Storefront

A responsive static e-commerce storefront for **SHOOZ**, built with HTML5, CSS3, and Vanilla JavaScript.

## Features

- **Announcement & Utility Bars**: Scrolling promotional marquee banner and a secondary top bar with delivery info, login/register triggers, and social links.
- **Sticky Navigation Header**: Includes the brand logo, navigation menu, and utility icons with live wishlist and cart item counters.
- **Hero Slider**: 3-slide hero carousel with automatic 5-second transitions, dot indicators, and pause-on-hover behavior.
- **Product & Category Showcases**:
  - Men's, Women's, and Kids' collection cards
  - Product grid and discounted items sections with Add to Cart, Wishlist, Quick View, and Compare actions
  - Category grid, featured banner grid, popular styles, and brand highlights
- **Interactive Cart Drawer**: Slide-out shopping cart (`#cartDrawer`) supporting adding/removing items and live subtotal calculation.
- **Modals & Notifications**:
  - Timed newsletter subscription popup (`#newsletterPopup`)
  - Login modal (`#loginPopup`) triggered from the header or top bar
  - Toast notifications for cart, wishlist, compare, and quick-view actions
  - Periodic recent-purchase social proof popup (`#purchaseNotification`)
- **Animations & Responsiveness**:
  - Scroll-reveal animations powered by `IntersectionObserver`
  - Circular rotating text badge (`#rotatingText`)
  - Responsive CSS media queries (`1200px`, `1024px`, `768px`, and `480px`)

## Project Structure

```text
QX/
├── index.html      # Main storefront markup and modals/drawers
├── style.css       # Layout, component styling, animations, and media queries
├── script.js       # Slider, cart drawer, modals, notifications, and scroll reveals
└── assets/         # Product, category, banner, blog, and logo images
```

## External Dependencies

Loaded via CDN in `index.html`:
- [Google Fonts — Jost](https://fonts.google.com/specimen/Jost)
- [Font Awesome 6.4.0](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css)

## Getting Started

No build step is required. To view the storefront locally:

1. Open `index.html` directly in your web browser, **or**
2. Serve the `QX` folder with a local static server, for example:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000` in your browser.
