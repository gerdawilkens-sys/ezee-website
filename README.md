# eZee Business Management Software Website

A modern, responsive website for eZee Business Management Software - the no-nonsense software for small & medium enterprises.

## Features

### 🎨 Modern Design
- Clean, professional layout with gradient backgrounds
- Responsive design that works on all devices
- Smooth animations and hover effects
- Mobile-friendly navigation with hamburger menu

### 📱 Responsive Layout
- Desktop, tablet, and mobile optimized
- Flexible grid system
- Touch-friendly interface elements

### 💼 Business Sections
- **Hero Section**: Eye-catching introduction with call-to-action buttons
- **Features**: Detailed overview of eZee modules (Invoicing, Quotes, Statements, Payroll)
- **Pricing**: Clear pricing structure with featured annual license
- **Downloads**: Secure file download section for software updates
- **Contact**: Contact information and demo request form

### 📥 Download Management
- Dedicated downloads section for:
  - eZee executable file (.exe)
  - 2017 Upgrade package
  - Latest tax tables
  - TeamViewer remote support
  - UltraViewer remote support
- Admin upload functionality with password protection
- Download notifications and progress indicators

### 🔐 Admin Features
- Password-protected admin section (password: `ezee2024`)
- File upload functionality for updating downloadable files
- Upload status indicators
- Secure file management

## File Structure

```
eZee/
├── index.html          # Main website file
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
├── downloads/          # Directory for downloadable files
│   └── .gitkeep       # Ensures directory is tracked
├── README.md          # This documentation
└── assets/            # Place logo and screenshots here
    ├── logo.png       # eZee logo
    └── software-screenshot.png  # Software screenshot
```

## Setup Instructions

### 1. Add Your Assets
Place the following files in the project directory:
- `logo.png` - Your eZee logo
- `software-screenshot.png` - Screenshot of the eZee software

### 2. Add Download Files
Place your downloadable files in the `downloads/` directory:
- `eZee-Setup.exe` - Main software installation
- `eZee-2017-Upgrade.exe` - Software upgrade
- `TaxTable-Latest.dat` - Tax calculation tables
- `TeamViewer.exe` - Remote support software
- `UltraViewer.exe` - Alternative remote support

### 3. Customize Content
Edit `index.html` to update:
- Company contact information
- Pricing details
- Feature descriptions
- Any specific business requirements

### 4. Deploy
Upload all files to your web server or hosting provider.

## Admin Access

To access the admin upload functionality:
1. Scroll to the Downloads section
2. Click "Admin Access" button
3. Enter password: `ezee2024`
4. Upload new files as needed

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome**: Icons and visual elements
- **Google Fonts**: Inter font family for typography

## Key Features Implemented

### ✅ Navigation
- Fixed header with smooth scrolling
- Mobile hamburger menu
- Active section highlighting

### ✅ Interactive Elements
- Smooth scroll to sections
- Form validation and submission
- File download functionality
- Notification system
- Loading states and animations

### ✅ Download System
- Secure file downloads
- Admin upload interface
- File management system
- Progress indicators

### ✅ Contact Features
- Contact information display
- Demo request form
- Form validation
- Success notifications

## Customization Options

### Colors
The website uses a professional blue and purple gradient theme. To change colors, update the CSS custom properties in `styles.css`:

```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #667eea;
  --accent-color: #10b981;
}
```

### Content
All content can be easily modified in `index.html`. Key sections to customize:
- Hero title and description
- Feature descriptions
- Pricing information
- Contact details

### Functionality
JavaScript functionality is modular and can be extended in `script.js`:
- Add new download files to the `downloadFiles` object
- Customize form handling
- Add new interactive features

## Security Notes

- Admin password should be changed from default `ezee2024`
- Consider implementing server-side file upload validation
- Use HTTPS for production deployment
- Regularly update downloadable files

## Support

For technical support or customization requests, contact the development team or refer to the eZee Business Management Software documentation.

## License

This website template is created for eZee Business Management Software. All rights reserved.
