# Verdant Landscapes - Portfolio Website

A modern, responsive landscaping business website built with React and Vite. This project showcases professional UI/UX design with smooth animations, interactive components, and a cohesive earth-toned aesthetic.

## Features

- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Page transitions and scroll-triggered animations using Framer Motion
- **Interactive Gallery** - Portfolio with filter tabs and lightbox functionality
- **Testimonial Carousel** - Auto-playing slider with touch/swipe support
- **Contact Form** - Real-time validation with success states
- **Mobile Navigation** - Slide-out drawer menu with backdrop blur
- **Scroll Effects** - Parallax hero, navbar transitions, scroll-to-top button

## Tech Stack

- **React 18** - Modern component-based UI
- **Vite** - Fast development server and build tool
- **Framer Motion** - Animation library
- **Lucide React** - Modern icon set
- **CSS Variables** - Consistent theming system

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar/      # Fixed navigation with mobile menu
│   ├── Hero/        # Full-screen hero with parallax
│   ├── About/       # Company info with stats
│   ├── Services/    # Service cards grid
│   ├── Portfolio/   # Gallery with lightbox
│   ├── Testimonials/# Carousel slider
│   ├── Contact/     # Form with validation
│   ├── Footer/      # Links and social icons
│   └── ui/          # Reusable components (Button, SectionHeader)
├── data/            # Static content (services, testimonials, portfolio)
├── styles/          # Global CSS and variables
├── App.jsx          # Main app component
└── main.jsx         # Entry point
```

## Design System

### Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Sage | `#7C8C6E` | Primary accent |
| Moss | `#4A5D3E` | Dark accent |
| Sand | `#D4C5A9` | Warm neutral |
| Cream | `#F5F2EA` | Background |
| Bark | `#3D2E1F` | Text/contrast |
| Gold | `#C9A959` | Highlights |

### Typography

- **Headings**: Cormorant Garamond (serif)
- **Body**: DM Sans (sans-serif)

## Customization

### Updating Content

Edit the data files in `src/data/`:
- `services.js` - Service offerings
- `testimonials.js` - Customer reviews
- `portfolio.js` - Project gallery items

### Changing Colors

Modify CSS variables in `src/styles/variables.css`

### Adding Sections

1. Create component folder in `src/components/`
2. Add JSX and CSS files
3. Import and add to `App.jsx`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a portfolio demonstration project. Feel free to use as a template for your own projects.

---

Built with ❤️ for portfolio demonstration purposes.
