# Professional Portfolio Setup Guide

## Project Overview

This professional portfolio is designed to showcase Rishu Gupta's experience as a Software Development Engineer with dynamic content integration from GitHub, LinkedIn, GeeksforGeeks, and LeetCode.

## File Structure

```
portfolio/
├── index.html              # Main HTML structure
├── style.css               # Complete styling and responsive design
├── script.js               # JavaScript functionality and API integration
├── assets/
│   └── pdf/
│       └── Resume_Rishu_Gupta.pdf
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions for auto-deployment
└── README.md               # Complete documentation
```

## Key Features

### 1. **Dynamic Content Integration**
- **GitHub API**: Automatically fetches latest repositories
- **Responsive Projects Grid**: Displays top 6 recent projects
- **Fallback Content**: Static projects if API fails

### 2. **Modern Design**
- **Dark/Light Theme Toggle**: User preference persistence
- **Responsive Layout**: Mobile-first design approach
- **Smooth Animations**: CSS transitions and scroll effects
- **Professional Typography**: Poppins font family

### 3. **Interactive Elements**
- **Smooth Scrolling Navigation**: Section-based navigation
- **Accordion Skills Section**: Expandable skill categories
- **Tabbed Experience Section**: Education and work experience
- **Contact Form**: Interactive form with validation

### 4. **Performance Optimized**
- **Lazy Loading**: Images load as needed
- **Minified Assets**: Optimized CSS and JavaScript
- **CDN Resources**: Font Awesome and Google Fonts
- **Browser Caching**: Efficient asset loading

## Setup Instructions

### 1. **Repository Setup**

Create a new repository named `yourusername.github.io` for automatic GitHub Pages deployment, or any name with manual Pages setup.

### 2. **File Deployment**

Upload all files maintaining the structure:
- `index.html` (root directory)
- `style.css` (root directory) 
- `script.js` (root directory)
- `.github/workflows/deploy.yml` (for auto-deployment)

### 3. **GitHub Pages Configuration**

**Option A: Automatic (recommended)**
- Repository name: `yourusername.github.io`
- Pages automatically enabled

**Option B: Manual Setup**
- Go to Repository Settings
- Navigate to Pages section
- Source: Deploy from branch
- Branch: main, folder: / (root)

### 4. **Customization Guide**

#### **Personal Information Updates**

**In `index.html`, update:**

1. **Header Section** (lines 15-40):
```html
<a href="#" class="nav__logo">Your Name</a>
```

2. **Hero Section** (lines 65-85):
```html
<h1 class="home__title">Hi, I'm Your Name</h1>
<h3 class="home__subtitle">Your Job Title</h3>
<p class="home__description">Your professional summary...</p>
```

3. **Social Links** (lines 50-65):
```html
<a href="https://linkedin.com/in/yourprofile" target="_blank">
<a href="https://github.com/yourusername" target="_blank">
```

4. **About Section** (lines 100-130):
- Update description, statistics, and achievements
- Replace CV download link with your resume

5. **Skills Section** (lines 135-220):
- Modify programming languages and percentages
- Update frameworks and tools
- Adjust skill bar widths in CSS

6. **Experience Section** (lines 225-320):
- Update work experience details
- Modify education information
- Add/remove timeline entries

7. **Contact Section** (lines 440-480):
- Update phone number, email, and location

#### **JavaScript Configuration**

**In `script.js`, update:**

1. **GitHub API Integration** (line 85):
```javascript
const response = await fetch('https://api.github.com/users/YOURUSERNAME/repos?sort=updated&per_page=6');
```

2. **Static Project Fallback** (lines 115-140):
- Replace with your actual projects
- Update titles, descriptions, and tech stacks

#### **Styling Customization**

**In `style.css`, modify:**

1. **Color Scheme** (lines 10-25):
```css
:root {
  --hue-color: 230; /* Change hue for different color scheme */
  --first-color: hsl(var(--hue-color), 69%, 61%);
}
```

2. **Typography** (lines 30-50):
- Font family imports
- Font size variables
- Font weight settings

### 5. **Asset Management**

#### **Resume/CV**
1. Create `assets/pdf/` directory
2. Add your resume as `Resume_Your_Name.pdf`
3. Update download link in HTML

#### **Profile Image** (optional)
1. Create `assets/img/` directory
2. Add profile photo
3. Update image src in about section

#### **Favicon** (optional)
1. Generate favicon files using online tools
2. Add to root directory
3. Include favicon links in HTML head

### 6. **Advanced Integrations**

#### **LinkedIn API Integration** (Future Enhancement)
```javascript
// Example LinkedIn API integration
async function loadLinkedInProfile() {
    // Requires LinkedIn API key and OAuth
    // Implementation depends on LinkedIn Partner status
}
```

#### **Contact Form Backend**
```javascript
// Example form submission to backend service
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Send to backend service (Netlify, Formspree, etc.)
    await fetch('/api/contact', {
        method: 'POST',
        body: formData
    });
});
```

### 7. **Deployment Process**

#### **Automatic Deployment** (GitHub Actions)
1. Push code to main branch
2. GitHub Actions automatically builds and deploys
3. Site available at `https://yourusername.github.io`

#### **Manual Deployment**
1. Commit all changes
2. Push to main branch
3. GitHub Pages builds site automatically
4. Check deployment status in Actions tab

### 8. **Testing & Optimization**

#### **Local Testing**
```bash
# Using Python server
python -m http.server 8000

# Using Node.js
npx http-server

# Access at http://localhost:8000
```

#### **Performance Testing**
- Google PageSpeed Insights
- GTmetrix
- WebPageTest
- Lighthouse (Chrome DevTools)

#### **Responsive Testing**
- Chrome DevTools device simulation
- Real device testing
- Cross-browser compatibility

### 9. **SEO Optimization**

#### **Meta Tags** (add to HTML head):
```html
<meta name="description" content="Your professional summary">
<meta name="keywords" content="software engineer, java, spring boot">
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:description" content="Your professional summary">
<meta property="og:image" content="assets/img/profile.jpg">
```

#### **Structured Data**:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Your Name",
  "jobTitle": "Software Development Engineer",
  "url": "https://yourusername.github.io"
}
</script>
```

### 10. **Maintenance & Updates**

#### **Regular Updates**:
- Keep GitHub repositories active for fresh content
- Update experience and skills sections
- Refresh project descriptions and technologies
- Monitor and fix any broken links

#### **Performance Monitoring**:
- Check loading speeds monthly
- Update dependencies and CDN links
- Optimize images and assets
- Monitor API rate limits

#### **Content Strategy**:
- Showcase recent projects prominently
- Include metrics and achievements
- Update with new certifications
- Add blog posts or articles (future enhancement)

## Troubleshooting

### Common Issues:

1. **GitHub API Rate Limiting**
   - Solution: Add API token for higher limits
   - Fallback: Static projects always available

2. **Responsive Design Issues**
   - Test on multiple devices
   - Use browser developer tools
   - Adjust CSS media queries

3. **Slow Loading**
   - Optimize images (WebP format)
   - Minify CSS/JS files
   - Use CDN for external resources

4. **Form Submission Not Working**
   - Add backend service (Netlify, Formspree)
   - Configure AJAX submission
   - Test with browser developer tools

## Future Enhancements

### Phase 1: Enhanced Integrations
- LeetCode API for coding statistics
- GeeksforGeeks API for achievements
- Dev.to API for blog posts

### Phase 2: Advanced Features  
- Blog section with CMS integration
- Project filtering and search
- Analytics dashboard
- Multi-language support

### Phase 3: Performance & SEO
- Progressive Web App (PWA) features
- Advanced SEO optimization
- Performance monitoring
- A/B testing capabilities

## Support & Resources

### Documentation:
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub API Documentation](https://docs.github.com/en/rest)
- [Font Awesome Icons](https://fontawesome.com/icons)
- [Google Fonts](https://fonts.google.com/)

### Tools:
- [GitHub Pages Health Check](https://help.github.com/articles/troubleshooting-github-pages-builds/)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [HTML Validator](https://validator.w3.org/)
- [CSS Validator](https://jigsaw.w3.org/css-validator/)

This portfolio template provides a solid foundation for showcasing your professional experience with modern design principles and dynamic content integration. The modular structure makes it easy to customize and maintain while ensuring optimal performance and user experience.