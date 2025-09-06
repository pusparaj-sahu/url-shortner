# LinkShort - Professional URL Shortener

A production-grade URL shortening service with a beautiful, responsive frontend and comprehensive analytics.

## Features

### 🚀 Core Functionality
- **URL Shortening**: Convert long URLs into short, manageable links
- **Instant Redirection**: Fast and reliable URL redirection
- **Click Tracking**: Comprehensive analytics for each shortened URL
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### 📊 Analytics & Monitoring
- **Click Counter**: Track total number of clicks
- **Click History**: Detailed timestamp logs for each click
- **Real-time Updates**: Live analytics data
- **Export Ready**: Easy to extend for data export features

### 🎨 User Experience
- **Beautiful UI**: Modern, gradient-based design with smooth animations
- **Interactive Elements**: Hover effects, ripple animations, and smooth transitions
- **Toast Notifications**: User-friendly feedback for all actions
- **Loading States**: Professional loading indicators
- **Copy to Clipboard**: One-click URL copying with visual feedback

### 🔧 Technical Features
- **MongoDB Integration**: Reliable data persistence
- **RESTful API**: Clean, well-structured API endpoints
- **Error Handling**: Comprehensive error handling and user feedback
- **Input Validation**: URL validation and sanitization
- **Responsive Backend**: Async/await pattern for optimal performance

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Installation Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd URL_Shortner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start MongoDB**
   - For local MongoDB: Ensure MongoDB service is running
   - For MongoDB Atlas: Update connection string in `index.js`

4. **Start the application**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Or production mode
   node index.js
   ```

5. **Access the application**
   - Open your browser and go to: `http://localhost:8000`

## API Endpoints

### POST /url
Create a new shortened URL
```json
{
  "url": "https://example.com/very/long/url"
}
```

**Response:**
```json
{
  "id": "shortId123"
}
```

### GET /url/:shortId
Redirect to the original URL and track the click

### GET /url/analytics/:shortId
Get analytics data for a shortened URL

**Response:**
```json
{
  "totalClicks": 42,
  "analytics": [
    {
      "timestamp": 1640995200000
    }
  ]
}
```

## Project Structure

```
URL_Shortner/
├── controllers/
│   └── url.js          # URL handling logic
├── models/
│   └── url.js          # MongoDB schema
├── routes/
│   └── url.js          # API routes
├── public/
│   ├── index.html      # Frontend HTML
│   ├── styles.css      # Styling
│   └── script.js       # Frontend JavaScript
├── connect.js          # Database connection
├── index.js            # Main server file
└── package.json        # Dependencies
```

## Usage Guide

### Creating Short URLs
1. Enter your long URL in the input field
2. Click "Shorten URL" button
3. Copy the generated short URL
4. Share or use the short URL anywhere

### Viewing Analytics
1. Click "View Analytics" after creating a URL, or
2. Go to the Analytics tab
3. Enter the short URL ID
4. View detailed click statistics and history

### Testing Links
- Use the "Test Link" button to verify your shortened URL works correctly
- The link will open in a new tab

## Customization

### Styling
- Modify `public/styles.css` to change the appearance
- The design uses CSS Grid and Flexbox for responsive layouts
- Color scheme can be easily modified by changing CSS custom properties

### Database
- Update the MongoDB connection string in `index.js`
- Modify the schema in `models/url.js` for additional fields

### Features
- Add user authentication by extending the user model
- Implement custom short URL aliases
- Add QR code generation
- Implement bulk URL shortening

## Production Deployment

### Environment Variables
Create a `.env` file for production:
```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=production
```

### Security Considerations
- Implement rate limiting
- Add CORS configuration
- Use HTTPS in production
- Implement input sanitization
- Add authentication for analytics

### Performance Optimization
- Enable MongoDB indexing on shortId field
- Implement caching for frequently accessed URLs
- Add CDN for static assets
- Use compression middleware

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string format
   - Verify network connectivity

2. **Port Already in Use**
   - Change PORT in `index.js`
   - Kill existing processes on port 8000

3. **URL Not Shortening**
   - Check browser console for errors
   - Verify API endpoints are accessible
   - Ensure proper URL format

### Debug Mode
Enable detailed logging by adding:
```javascript
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`, req.body);
    next();
});
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
- Check the troubleshooting section
- Review the code comments
- Create an issue in the repository

---

**Built with ❤️ for efficient link management**