// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add click handlers to navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// File download functionality
const downloadFiles = {
    'ezee-executable': {
        name: 'eZee-Setup.exe',
        url: 'downloads/eZee-Setup.exe',
        description: 'Main eZee software installation file'
    },
    '2017-upgrade': {
        name: 'eZee-2017-Upgrade.exe',
        url: 'downloads/eZee-2017-Upgrade.exe',
        description: 'Latest software upgrade package'
    },
    'tax-table': {
        name: 'TaxTable-Latest.dat',
        url: 'downloads/TaxTable-Latest.dat',
        description: 'Updated tax calculation tables'
    },
    'teamviewer': {
        name: 'TeamViewer.exe',
        url: 'downloads/TeamViewer.exe',
        description: 'Remote support software'
    },
    'ultraviewer': {
        name: 'UltraViewer.exe',
        url: 'downloads/UltraViewer.exe',
        description: 'Alternative remote support tool'
    }
};

function downloadFile(fileId) {
    const file = downloadFiles[fileId];
    if (!file) {
        alert('File not found!');
        return;
    }

    // Create a temporary link element
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    link.style.display = 'none';
    
    // Add to DOM, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show download notification
    showNotification(`Downloading ${file.name}...`, 'success');
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#2563eb'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 3000);
}

// Admin functionality
let adminMode = false;

function toggleAdmin() {
    const adminSection = document.getElementById('admin-section');
    const toggleButton = document.getElementById('admin-toggle');
    
    if (!adminMode) {
        const password = prompt('Enter admin password:');
        if (password === 'ezee2024') { // Simple password protection
            adminMode = true;
            adminSection.style.display = 'block';
            toggleButton.textContent = 'Hide Admin';
            showNotification('Admin mode activated', 'success');
        } else {
            showNotification('Invalid password', 'error');
        }
    } else {
        adminMode = false;
        adminSection.style.display = 'none';
        toggleButton.textContent = 'Admin Access';
        showNotification('Admin mode deactivated', 'info');
    }
}

// File upload functionality
function uploadFiles() {
    const fileInput = document.getElementById('file-upload');
    const uploadStatus = document.getElementById('upload-status');
    const files = fileInput.files;

    if (files.length === 0) {
        showNotification('Please select files to upload', 'error');
        return;
    }

    uploadStatus.style.display = 'block';
    uploadStatus.className = 'upload-status';
    uploadStatus.innerHTML = '<div class="loading"></div> Uploading files...';

    // Simulate file upload (replace with actual upload logic)
    setTimeout(() => {
        uploadStatus.className = 'upload-status success';
        uploadStatus.innerHTML = `
            <i class="fas fa-check-circle"></i>
            Successfully uploaded ${files.length} file(s):
            <ul style="margin-top: 0.5rem; padding-left: 1rem;">
                ${Array.from(files).map(file => `<li>${file.name}</li>`).join('')}
            </ul>
        `;
        
        // Clear file input
        fileInput.value = '';
        
        showNotification('Files uploaded successfully!', 'success');
    }, 2000);
}

// Contact form handling
document.getElementById('demo-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (!data.name || !data.email) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.innerHTML = '<div class="loading"></div> Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        showNotification('Demo request sent successfully! We will contact you soon.', 'success');
        this.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .pricing-card, .download-card, .contact-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Create downloads directory structure (for demonstration)
function initializeDownloads() {
    // This would typically be handled server-side
    console.log('Downloads directory initialized');
    console.log('Available downloads:', Object.keys(downloadFiles));
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeDownloads();
    
    // Add loading states to download buttons
    document.querySelectorAll('.btn-download').forEach(button => {
        button.addEventListener('click', function() {
            const originalContent = this.innerHTML;
            this.innerHTML = '<div class="loading"></div> Downloading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalContent;
                this.disabled = false;
            }, 1500);
        });
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Close admin section
        if (adminMode) {
            toggleAdmin();
        }
    }
});

// Print functionality (bonus feature)
function printPage() {
    window.print();
}

// Export contact information (bonus feature)
function exportContacts() {
    const contacts = [
        { name: 'Audrey', email: 'audrey@ezee.co.za', phone: '082 820 2683' },
        { name: 'Des', email: 'des@ezee.co.za', phone: '084 443 9333' }
    ];
    
    const dataStr = JSON.stringify(contacts, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'ezee-contacts.json';
    link.click();
    
    showNotification('Contact information exported', 'success');
}
