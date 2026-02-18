# 🏀 Sneaker Store - Premium Kicks Landing Page

A modern, high-converting landing page for a premium sneaker store built with React and Tailwind CSS.

![React](https://img.shields.io/badge/React-19.2.0-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-7.3.1-646CFF?style=for-the-badge&logo=vite)

## ✨ Features

- 🎨 **Sleek Dark Theme** - Premium dark color scheme with accent colors
- 📱 **Fully Responsive** - Optimized for all screen sizes (mobile, tablet, desktop)
- 🚀 **Modern Design** - Smooth animations, hover effects, and transitions
- 🏪 **Hero Section** - Eye-catching hero with sleek typography and CTA buttons
- 👟 **Featured Products** - Grid layout with hover effects and product tags
- ⭐ **Customer Testimonials** - Social proof with star ratings
- 📧 **Newsletter Subscription** - Email capture with validation
- 🎯 **High-Converting** - Optimized CTAs and user flows

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.3.1** - Build tool and dev server
- **Tailwind CSS 3.4.0** - Utility-first CSS framework (via CDN)
- **Vanilla JavaScript** - Interactivity and animations

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Tawannananas/sneaker-store.git
   cd sneaker-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🚀 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
sneaker-store/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation bar
│   │   ├── Hero.jsx            # Hero section with stats
│   │   ├── FeaturedProducts.jsx # Product grid with hover effects
│   │   ├── Testimonials.jsx    # Customer reviews
│   │   └── Newsletter.jsx      # Newsletter subscription & footer
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── public/
├── index.html                  # HTML template
├── package.json
└── README.md
```

## 🎨 Customization

### Colors
The theme uses custom Tailwind colors defined in `index.html`:

```javascript
colors: {
  'sneaker-black': '#0a0a0a',
  'sneaker-gray': '#1a1a1a',
  'sneaker-accent': '#ff3b30',
}
```

### Products
Update the `products` array in `src/components/FeaturedProducts.jsx` to add or modify products.

### Testimonials
Update the `testimonials` array in `src/components/Testimonials.jsx` to change customer reviews.

## 🌐 Browser Support

Works in all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## 🎯 Key Sections

1. **Header** - Fixed navigation with mobile hamburger menu
2. **Hero** - Full-screen hero with stats and dual CTAs
3. **Featured Products** - 6-product grid with hover effects and tags
4. **Testimonials** - 3-column testimonial cards with ratings
5. **Newsletter** - Email subscription form with footer links and social icons

## 🚦 Usage Tips

- Images are loaded from Unsplash - replace with your own product images
- Tailwind CSS is loaded via CDN for simplicity - for production, consider installing locally
- All animations use CSS transitions for smooth performance
- Contact forms include basic validation

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

Made with ❤️ using React and Tailwind CSS
