# Muhammad Iqbal Nugraha - Vanilla Portfolio

A fully responsive, vanilla HTML, CSS, and JavaScript portfolio website. No frameworks, no build tools needed—just pure web technologies.

## 📁 Project Structure

```
vanilla-portfolio/
├── index.html              # Main portfolio page
├── projects.html           # All projects page
├── styles.css              # Main stylesheet
├── responsive.css          # Responsive design rules
├── data.js                 # Portfolio data (projects, skills, contacts)
├── script.js               # Main JavaScript (home page logic)
├── projects-page.js        # Projects page specific logic
└── README.md               # This file
```

## 🚀 Quick Start

1. **No installation required!** Just open `index.html` in your browser.
   
2. Or serve it locally using Python:
   ```bash
   python3 -m http.server 8000
   # Then visit http://localhost:8000
   ```

3. Or use Node.js with `http-server`:
   ```bash
   npx http-server
   # Then visit http://localhost:8080
   ```

## ✨ Features

- ✅ **Fully Responsive** - Works on mobile, tablet, and desktop
- ✅ **No Dependencies** - Pure HTML, CSS, JavaScript
- ✅ **Smooth Scrolling** - Animated navigation
- ✅ **Mobile Menu** - Hamburger menu for small screens
- ✅ **Project Showcase** - Interactive project cards with modals
- ✅ **Tech Stack Display** - Skills visualization
- ✅ **Social Links** - LinkedIn and GitHub integration
- ✅ **Accessibility** - Semantic HTML, keyboard navigation
- ✅ **Dark Theme** - Beautiful dark mode design
- ✅ **Print Friendly** - Optimized for printing

## 📄 Pages

### Home (`index.html`)
- Welcome section with introduction
- About section with skills and technologies
- Featured projects (2 most recent)
- Contact section with social links
- Desktop sidebar navigation
- Mobile hamburger menu

### Projects (`projects.html`)
- All projects displayed in a grid
- Click on any project to see details in a modal
- Back button to return to home

## 🎨 Design Features

### Styling Classes
- `.general-style` - Base container style with shadow and border
- `.frutiger`, `.frutiger-2`, `.frutiger-3` - Gradient overlay effects
- `.section` - Main content sections
- `.tech-list` - Responsive grid for technologies
- `.projects-list` - Grid layout for projects
- `.contact-links` - Contact button styling

### Responsive Breakpoints
- **Desktop** (1024px+) - Sidebar navigation visible
- **Tablet** (769px - 1023px) - Adjusted layout
- **Mobile** (≤ 768px) - Mobile navbar, single column layout
- **Small Mobile** (≤ 480px) - Optimized typography and spacing

## 📝 Data Structure

Edit `data.js` to customize:

```javascript
const PROJECT_LIST = [
  {
    name: 'Project Name',
    description: 'Project description',
    slug: 'project-slug',
    imageData: 'https://image-url.com/image.png',
    live: 'https://project-link.com' // optional
  }
];

const TECH_LIST = [
  { name: 'Technology', logo: 'https://logo-url.com/logo.svg' }
];

const CONTACT_LIST = [
  { name: 'Platform', logo: 'https://logo-url.com/logo.svg', link: 'https://profile-link.com' }
];
```

## 🎯 How It Works

### Main Functionality (`script.js`)

1. **Navbar Management**
   - Detects screen size and shows appropriate navbar
   - Updates active links based on scroll position

2. **Project Rendering**
   - Displays 2 featured projects on home page
   - Shows all projects on projects page
   - Clicking a project opens a modal with details

3. **Smooth Scrolling**
   - All hash links smoothly scroll to their sections
   - Active nav link highlights current section

4. **Mobile Menu**
   - Toggle menu visibility with hamburger button
   - Auto-close when a link is clicked

### Projects Page (`projects-page.js`)
- Similar functionality to main script
- Shows all projects in the grid
- Same modal interaction

## 🔧 Customization

### Change Colors
Edit CSS variables in `styles.css`:
```css
body {
  color: rgba(255, 255, 255, 0.75);
}

.general-style {
  background-color: rgba(255, 255, 255, 0.05);
  border: solid 1px rgba(255, 255, 255, 0.1);
}
```

### Add New Projects
Add to `PROJECT_LIST` in `data.js`:
```javascript
{
  name: 'My New Project',
  description: 'Description here',
  slug: 'my-project',
  imageData: 'https://image-url.com/project.png',
  live: 'https://project-url.com'
}
```

### Add New Skills
Add to `TECH_LIST` in `data.js`:
```javascript
{
  name: 'Your Technology',
  logo: 'https://logo-url.com/tech.svg'
}
```

### Add New Contact Links
Add to `CONTACT_LIST` in `data.js`:
```javascript
{
  name: 'Platform Name',
  logo: 'https://logo-url.com/platform.svg',
  link: 'https://your-profile-link.com'
}
```

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Focus visible styles
- ARIA-friendly interactive elements
- Prefers-reduced-motion support
- High contrast text

## 📦 Deployment

### GitHub Pages
1. Push to GitHub repository
2. Go to Settings → Pages
3. Select branch and save
4. Your site is live at `https://username.github.io/repo-name`

### Netlify
1. Drag and drop the folder to Netlify
2. Or connect your GitHub repository
3. Site is live instantly

### Vercel
1. Connect GitHub repository to Vercel
2. Vercel auto-deploys on push
3. Get a production URL

### Traditional Hosting
Upload all files to your web server via FTP/SFTP.

## 🚀 Performance

- No external frameworks = fast loading
- Minimal CSS (no Tailwind compilation)
- Optimized images (external CDN)
- No build process needed
- Small total file size

## 📊 File Sizes

- `index.html` - ~4 KB
- `projects.html` - ~2.5 KB
- `styles.css` - ~12 KB
- `responsive.css` - ~5 KB
- `data.js` - ~2 KB
- `script.js` - ~8 KB
- `projects-page.js` - ~5 KB

**Total: ~38 KB** (uncompressed)

## 🎓 Learning Resources

This portfolio is a great learning resource for:
- HTML semantic structure
- CSS Flexbox and Grid
- CSS custom properties (variables)
- Vanilla JavaScript DOM manipulation
- Responsive design patterns
- Modal implementation
- Smooth scrolling
- Mobile menu patterns

## 📄 License

Free to use for personal portfolios. Modify and customize as needed.

## 🤝 Credits

- Original design inspired by modern portfolio websites
- Data structure from Next.js portfolio version
- Icons and images from Cloudinary CDN

## 📧 Support

For questions or issues, check the source code comments or refer to the HTML structure.

---

**Happy Coding! 🎉**

Made with ❤️ in vanilla JavaScript
