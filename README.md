# Rishu Gupta - Professional Portfolio

A modern, responsive portfolio website showcasing experience as a Software Development Engineer with dynamic content integration from GitHub, LinkedIn, GeeksforGeeks, and LeetCode.

## 🚀 Live Demo

Visit the live portfolio: [https://rishgupta4269.github.io](https://rishgupta4269.github.io)

## ✨ Features

- **Responsive Design**: Optimized for all devices (desktop, tablet, mobile)
- **Dynamic Content**: Automatically fetches latest projects from GitHub API
- **Dark/Light Theme**: Toggle between themes with preference persistence
- **Smooth Animations**: Modern CSS transitions and scroll effects
- **Contact Form**: Interactive contact form with validation
- **SEO Optimized**: Proper meta tags and structured content
- **Fast Loading**: Optimized assets and efficient code structure

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Custom CSS with CSS Grid and Flexbox
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Poppins)
- **APIs**: GitHub API for dynamic project loading
- **Deployment**: GitHub Pages with GitHub Actions
- **Version Control**: Git & GitHub

## 📂 Project Structure

```
portfolio/
├── index.html              # Main HTML file
├── style.css               # Stylesheet
├── script.js               # JavaScript functionality
├── assets/                 # Static assets
│   ├── pdf/               # Resume and documents
│   ├── img/               # Images and icons
│   └── favicon/           # Favicon files
├── .github/
│   └── workflows/
│       └── deploy.yml     # GitHub Actions workflow
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code, Sublime Text, etc.)
- Git (for version control)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/RishuGupta4269/portfolio.git
   cd portfolio
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using VS Code Live Server extension
   Right-click on index.html → Open with Live Server
   ```

3. **View locally**
   - Navigate to `http://localhost:8000` (or the port shown)

### Deployment to GitHub Pages

1. **Fork this repository**

2. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages section
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Save settings

3. **Automatic Deployment**
   - The included GitHub Actions workflow will automatically deploy your site
   - Any push to the main branch triggers a new deployment
   - Site will be available at `https://yourusername.github.io`

## 🔧 Customization

### Personal Information

Edit the following sections in `index.html`:

1. **Header/Navigation**: Update name and navigation items
2. **Hero Section**: Modify title, subtitle, and description
3. **About Section**: Update personal information and statistics
4. **Skills Section**: Add/remove skills and proficiency levels
5. **Experience Section**: Update work experience and education
6. **Contact Section**: Update contact information

### Styling

Modify `style.css` to customize:

- **Colors**: Update CSS variables in `:root` selector
- **Fonts**: Change font imports and family variables
- **Layout**: Adjust grid layouts and spacing
- **Animations**: Modify transition effects and hover states

### Dynamic Content

Update `script.js` to:

- **GitHub Integration**: Change username in API endpoint
- **Portfolio Projects**: Modify static fallback projects
- **Contact Form**: Add form submission handling
- **Analytics**: Add tracking code if needed

### Assets

Replace files in `assets/` folder:

- **Resume**: Replace `Resume_Rishu_Gupta.pdf` with your resume
- **Images**: Add your profile photo and project screenshots
- **Favicon**: Generate and replace favicon files

## 🌐 API Integration

### GitHub API

The portfolio automatically fetches your latest repositories:

```javascript
const response = await fetch('https://api.github.com/users/RishuGupta4269/repos?sort=updated&per_page=6');
```

### Future Enhancements

Consider adding integration with:

- **LinkedIn API**: For dynamic profile information
- **LeetCode API**: For coding statistics
- **GeeksforGeeks API**: For problem-solving achievements
- **Dev.to API**: For latest blog posts

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints for:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Key responsive features:
- Collapsible navigation menu for mobile
- Flexible grid layouts
- Scalable typography
- Touch-friendly interactions

## ⚡ Performance Optimization

- **Minified Assets**: CSS and JS are optimized for production
- **Image Optimization**: Compressed images for faster loading
- **Lazy Loading**: Images load as needed
- **Caching**: Browser caching for static assets
- **CDN**: Font Awesome and Google Fonts via CDN

## 🔍 SEO Features

- Semantic HTML structure
- Meta tags for social sharing
- Alt attributes for images
- Structured data markup
- Clean URLs and navigation

## 🎨 Design System

### Color Palette

```css
:root {
  --first-color: hsl(230, 69%, 61%);
  --title-color: hsl(230, 8%, 15%);
  --text-color: hsl(230, 8%, 45%);
  --body-color: hsl(230, 60%, 99%);
}
```

### Typography

- **Primary Font**: Poppins (Google Fonts)
- **Headings**: Semi-bold (600)
- **Body**: Regular (400) and Medium (500)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Email**: rishugupta.4269@gmail.com
- **LinkedIn**: [linkedin.com/in/gupta-rishu](https://www.linkedin.com/in/gupta-rishu/)
- **GitHub**: [github.com/RishuGupta4269](https://github.com/RishuGupta4269)
- **Portfolio**: [rishgupta4269.github.io](https://rishgupta4269.github.io)

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts for typography
- GitHub Pages for hosting
- Open source community for inspiration

---

⭐ **Star this repository if you found it helpful!**

Built with ❤️ by Rishu Gupta