// DOM Elements
const originalUrlInput = document.getElementById('originalUrl');
const shortenBtn = document.getElementById('shortenBtn');
const resultSection = document.getElementById('result');
const shortUrlInput = document.getElementById('shortUrl');
const copyBtn = document.getElementById('copyBtn');
const analyticsBtn = document.getElementById('analyticsBtn');
const testBtn = document.getElementById('testBtn');
const analyticsIdInput = document.getElementById('analyticsId');
const getAnalyticsBtn = document.getElementById('getAnalyticsBtn');
const analyticsResult = document.getElementById('analyticsResult');
const totalClicksElement = document.getElementById('totalClicks');
const createdDateElement = document.getElementById('createdDate');
const clickListElement = document.getElementById('clickList');
const loadingOverlay = document.getElementById('loadingOverlay');
const toast = document.getElementById('toast');

// Navigation
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

// Global variables
let currentShortId = '';

// Navigation functionality
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        
        // Update active nav link
        navLinks.forEach(nav => nav.classList.remove('active'));
        link.classList.add('active');
        
        // Show target section
        sections.forEach(section => {
            section.style.display = 'none';
        });
        document.getElementById(targetId).style.display = 'block';
    });
});

// URL Shortening functionality
shortenBtn.addEventListener('click', async () => {
    const originalUrl = originalUrlInput.value.trim();
    
    if (!originalUrl) {
        showToast('Please enter a URL', 'error');
        return;
    }
    
    if (!isValidUrl(originalUrl)) {
        showToast('Please enter a valid URL', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        const response = await fetch('/url', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: originalUrl })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            currentShortId = data.id;
            const shortUrl = `${window.location.origin}/url/${data.id}`;
            shortUrlInput.value = shortUrl;
            resultSection.style.display = 'block';
            showToast('URL shortened successfully!', 'success');
        } else {
            showToast(data.error || 'Failed to shorten URL', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showToast('Network error. Please try again.', 'error');
    } finally {
        showLoading(false);
    }
});

// Copy to clipboard functionality
copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(shortUrlInput.value);
        showToast('URL copied to clipboard!', 'success');
        
        // Visual feedback
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(() => {
            copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
        }, 2000);
    } catch (error) {
        // Fallback for older browsers
        shortUrlInput.select();
        document.execCommand('copy');
        showToast('URL copied to clipboard!', 'success');
    }
});

// Analytics button functionality
analyticsBtn.addEventListener('click', () => {
    if (currentShortId) {
        analyticsIdInput.value = currentShortId;
        // Switch to analytics tab
        navLinks.forEach(nav => nav.classList.remove('active'));
        document.querySelector('a[href="#analytics"]').classList.add('active');
        sections.forEach(section => section.style.display = 'none');
        document.getElementById('analytics').style.display = 'block';
        
        // Automatically get analytics
        getAnalytics();
    }
});

// Test link functionality
testBtn.addEventListener('click', () => {
    if (shortUrlInput.value) {
        window.open(shortUrlInput.value, '_blank');
    }
});

// Get analytics functionality
getAnalyticsBtn.addEventListener('click', getAnalytics);

async function getAnalytics() {
    const shortId = analyticsIdInput.value.trim();
    
    if (!shortId) {
        showToast('Please enter a short URL ID', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        const response = await fetch(`/url/analytics/${shortId}`);
        const data = await response.json();
        
        if (response.ok) {
            displayAnalytics(data);
            analyticsResult.style.display = 'block';
            showToast('Analytics loaded successfully!', 'success');
        } else {
            showToast(data.error || 'Failed to get analytics', 'error');
            analyticsResult.style.display = 'none';
        }
    } catch (error) {
        console.error('Error:', error);
        showToast('Network error. Please try again.', 'error');
        analyticsResult.style.display = 'none';
    } finally {
        showLoading(false);
    }
}

// Display analytics data
function displayAnalytics(data) {
    totalClicksElement.textContent = data.totalClicks;
    
    // Display click history
    clickListElement.innerHTML = '';
    
    if (data.analytics && data.analytics.length > 0) {
        data.analytics.forEach((click, index) => {
            const clickItem = document.createElement('div');
            clickItem.className = 'click-item';
            
            const date = new Date(click.timestamp);
            const formattedDate = date.toLocaleString();
            
            clickItem.innerHTML = `
                <span>Click #${index + 1}</span>
                <span>${formattedDate}</span>
            `;
            
            clickListElement.appendChild(clickItem);
        });
        
        // Set created date (first click or current date)
        const firstClick = data.analytics[0];
        if (firstClick) {
            const createdDate = new Date(firstClick.timestamp);
            createdDateElement.textContent = createdDate.toLocaleDateString();
        }
    } else {
        clickListElement.innerHTML = '<div class="click-item"><span>No clicks yet</span></div>';
        createdDateElement.textContent = new Date().toLocaleDateString();
    }
}

// Utility functions
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

function showLoading(show) {
    loadingOverlay.style.display = show ? 'flex' : 'none';
}

function showToast(message, type = 'info') {
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.style.display = 'block';
    
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

// Enter key support for inputs
originalUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        shortenBtn.click();
    }
});

analyticsIdInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getAnalyticsBtn.click();
    }
});

// Auto-focus on page load
window.addEventListener('load', () => {
    originalUrlInput.focus();
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.result-card, .stat-card, .feature-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
    
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);