# Frontend Developer Portfolio

A modern, high-end personal portfolio website showcasing frontend development skills with a premium glassmorphism design and smooth animations.

## Features

- **Dark Theme** with premium glassmorphism and subtle gradients
- **Responsive Design** - Mobile-first approach
- **Smooth Animations** using Framer Motion
- **Interactive Elements** - Custom cursor, hover effects, scroll-triggered animations
- **Modern Tech Stack** - Next.js 14, TypeScript, Tailwind CSS
- **SEO Optimized** with proper meta tags
- **Performance Optimized** with lazy loading and efficient animations

## Sections

1. **Hero Section** - Full-screen layout with animated entrance and profile image
2. **About Me** - Skills showcase with animated progress bars
3. **Projects** - Grid layout with hover effects and live demo links
4. **Experience** - Professional timeline and technical skills
5. **Contact** - Interactive form with social links

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image component

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and CSS variables
│   ├── layout.tsx       # Root layout component
│   └── page.tsx         # Main page component
├── components/
│   ├── Hero.tsx         # Hero section with animations
│   ├── About.tsx        # About section with skills
│   ├── Projects.tsx     # Projects showcase
│   ├── Experience.tsx   # Experience timeline
│   ├── Contact.tsx      # Contact form and info
│   ├── Navbar.tsx       # Navigation component
│   ├── CustomCursor.tsx # Custom cursor effect
│   └── Loading.tsx      # Loading animation
```

## Customization

### Profile Information
- Update your name, tagline, and description in `Hero.tsx`
- Replace the profile image in the `public` folder
- Update contact information in `Contact.tsx`

### Projects
- Modify the projects array in `Projects.tsx` with your own projects
- Update project images, descriptions, and links
- Add or remove projects as needed

### Skills & Experience
- Update skills in `About.tsx` and `Experience.tsx`
- Modify experience timeline with your professional background
- Adjust skill levels and categories

### Styling
- Customize colors in `globals.css` CSS variables
- Modify glassmorphism effects and gradients
- Adjust animations in component files

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Upload the `out` folder to Netlify
3. Configure your custom domain

### Other Platforms
The project can be deployed to any platform that supports Next.js applications.

## Performance

- Lighthouse score: 95+ (Performance, Accessibility, Best Practices, SEO)
- Core Web Vitals optimized
- Lazy loading for images
- Efficient animations with GPU acceleration
- Minimal bundle size with tree shaking

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Android Chrome)

## Contributing

Feel free to fork this project and customize it for your own portfolio. If you find any issues or have suggestions, please open an issue or submit a pull request.

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using Next.js and Tailwind CSS**
