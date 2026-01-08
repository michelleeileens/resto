# Resto - Restaurant Rating Chrome Extension

A Chrome extension that displays Beli restaurant ratings when you click on restaurants in Google Maps.

## Features

- 🍽️ Automatic restaurant detection on Google Maps
- ⭐ Beautiful Beli rating display with stars and review counts
- 🎨 Elegant UI with smooth animations
- 🔄 Loading states and error handling with retry functionality
- 📱 Responsive design for all screen sizes

## Installation

1. **Download the Extension**
   - Download or clone this repository to your computer

2. **Load in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" in the top-right corner
   - Click "Load unpacked" and select the extension folder
   - The Beli Rating extension should now appear in your extensions

3. **Permissions**
   - The extension will request permission to access Google Maps
   - Click "Allow" to enable the extension functionality

## Usage

1. **Navigate to Google Maps**
   - Go to [Google Maps](https://maps.google.com)
   - Or [www.google.com/maps](https://www.google.com/maps)

2. **Search for Restaurants**
   - Search for restaurants in your area
   - Or browse the map to find restaurants

3. **Click on a Restaurant**
   - Click on any restaurant marker or listing
   - The Beli rating will automatically appear below the restaurant name
   - Ratings include star ratings, numerical scores, and review counts

## How It Works

The extension uses advanced detection algorithms to:
- Monitor Google Maps for restaurant interactions
- Identify restaurant names and contexts
- Fetch corresponding Beli ratings (currently uses mock data)
- Display ratings with beautiful, animated UI components

## File Structure

```
beli-rating-extension/
├── manifest.json          # Extension configuration
├── content.js            # Main content script
├── styles.css           # Styling for the rating display
├── popup.html           # Extension popup interface
└── README.md           # This file
```

## Development

### Current Implementation
- Uses mock Beli rating data for demonstration
- Detects restaurants through multiple Google Maps selectors
- Responsive design with loading and error states
- Retry functionality for failed requests

### Future Enhancements
- Real Beli API integration
- User preferences and settings
- Rating history and favorites
- Multi-language support
- Additional restaurant information

## Testing

1. **Load the Extension**
   - Follow installation instructions above

2. **Test on Google Maps**
   - Go to Google Maps
   - Search for "restaurants near me"
   - Click on different restaurant listings
   - Verify Beli ratings appear with proper styling

3. **Test Edge Cases**
   - Test with non-restaurant businesses (ratings shouldn't appear)
   - Test error handling (simulated ~10% failure rate)
   - Test retry functionality when errors occur
   - Test on mobile-responsive layouts

## Troubleshooting

- **Ratings not appearing**: Make sure you've allowed the extension permissions and are clicking on actual restaurants
- **Extension not loading**: Check that Developer mode is enabled in Chrome extensions
- **Styling issues**: Try refreshing the Google Maps page after loading the extension

## License

This project is for demonstration purposes. Beli is a trademark of its respective owners.