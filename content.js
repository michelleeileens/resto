class BeliRatingExtension {
  constructor() {
    this.currentRestaurantName = null;
    this.beliElement = null;
    this.init();
  }

  init() {
    this.observeMapChanges();
    this.setupClickListeners();
  }

  observeMapChanges() {
    const observer = new MutationObserver((mutations) => {
      this.handleMapChanges(mutations);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-value']
    });
  }

  handleMapChanges(mutations) {
    for (const mutation of mutations) {
      if (mutation.type === 'childList') {
        const addedNodes = Array.from(mutation.addedNodes);
        
        for (const node of addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            this.checkForRestaurantInfo(node);
          }
        }
      }
    }
  }

  setupClickListeners() {
    document.addEventListener('click', (event) => {
      setTimeout(() => {
        this.checkForRestaurantPanel();
      }, 500);
    });
  }

  checkForRestaurantPanel() {
    // Enhanced selectors for current Google Maps structure
    const restaurantNameSelectors = [
      'h1[data-attrid="title"]',
      '[data-attrid="title"] h1',
      'h1[class*="fontHeadline"]',
      'h1.fontHeadlineLarge',
      'h1.fontHeadlineSmall', 
      '.x3AX1-LfntMc-header-title-title',
      '[role="main"] h1',
      'h1[jsaction]',
      '[data-value="title"] h1',
      '.section-hero-header-title h1'
    ];

    let restaurantName = null;
    let foundElement = null;
    
    for (const selector of restaurantNameSelectors) {
      const element = document.querySelector(selector);
      if (element && element.textContent.trim()) {
        restaurantName = element.textContent.trim();
        foundElement = element;
        console.log(`Beli Rating: Found restaurant name "${restaurantName}" using selector: ${selector}`);
        break;
      }
    }

    if (restaurantName && this.isLikelyRestaurant(restaurantName)) {
      console.log(`Beli Rating: Detected restaurant: ${restaurantName}`);
      this.handleRestaurantFound(restaurantName);
    } else {
      console.log('Beli Rating: No restaurant detected or not a restaurant venue');
    }
  }

  checkForRestaurantInfo(node) {
    const restaurantSelectors = [
      'h1[data-attrid="title"]',
      '[data-attrid="title"] h1',
      '.x3AX1-LfntMc-header-title-title'
    ];

    for (const selector of restaurantSelectors) {
      const element = node.querySelector ? node.querySelector(selector) : null;
      if (element && element.textContent.trim()) {
        const restaurantName = element.textContent.trim();
        if (this.isLikelyRestaurant(restaurantName)) {
          this.handleRestaurantFound(restaurantName);
        }
        return;
      }
    }
  }

  isLikelyRestaurant(name) {
    const restaurantKeywords = [
      'restaurant', 'cafe', 'bar', 'grill', 'bistro', 'kitchen', 'diner',
      'eatery', 'food', 'pizza', 'burger', 'sushi', 'thai', 'chinese',
      'italian', 'mexican', 'indian', 'japanese', 'steakhouse', 'bakery',
      'coffee', 'brewery', 'tavern', 'pub', 'lounge', 'noodle', 'barbecue',
      'bbq', 'seafood', 'wings', 'chicken', 'sandwiches', 'fast food'
    ];

    // Check category elements with broader selectors
    const categorySelectors = [
      '[data-value="Category"]',
      '[jsaction*="category"]',
      '.DkEaL', // Common Google Maps category class
      '[data-attrid="kc:/location/location:category"]',
      '.section-info-text'
    ];

    for (const selector of categorySelectors) {
      const categoryElements = document.querySelectorAll(selector);
      for (const element of categoryElements) {
        const categoryText = element.textContent.toLowerCase();
        console.log(`Beli Rating: Found category text: "${categoryText}"`);
        if (categoryText.includes('restaurant') || 
            categoryText.includes('food') || 
            categoryText.includes('dining') ||
            categoryText.includes('cafe') ||
            categoryText.includes('bar') ||
            categoryText.includes('fast food')) {
          console.log(`Beli Rating: Restaurant detected via category: ${categoryText}`);
          return true;
        }
      }
    }

    const lowerName = name.toLowerCase();
    const keywordMatch = restaurantKeywords.some(keyword => lowerName.includes(keyword));
    if (keywordMatch) {
      console.log(`Beli Rating: Restaurant detected via name keywords in: ${name}`);
      return true;
    }

    const hasContext = this.hasRestaurantContext();
    if (hasContext) {
      console.log(`Beli Rating: Restaurant detected via context`);
    }

    return hasContext;
  }

  hasRestaurantContext() {
    const contextSelectors = [
      '[data-value="Category"]',
      '[data-attrid="kc:/location/location:business_hours"]',
      '[data-attrid="kc:/location/location:phone"]',
      '.fontBodyMedium'
    ];

    for (const selector of contextSelectors) {
      const elements = document.querySelectorAll(selector);
      for (const element of elements) {
        const text = element.textContent.toLowerCase();
        if (text.includes('restaurant') || 
            text.includes('food') || 
            text.includes('dining') ||
            text.includes('cuisine') ||
            text.includes('menu')) {
          return true;
        }
      }
    }
    return false;
  }

  async handleRestaurantFound(restaurantName) {
    if (this.currentRestaurantName === restaurantName) {
      return;
    }

    this.currentRestaurantName = restaurantName;
    this.removeExistingBeliRating();
    
    this.displayLoading();
    
    try {
      const restaurantRating = await this.fetchBeliRating(restaurantName);
      this.removeExistingBeliRating();
      this.displayBeliRating(restaurantRating, restaurantName);
    } catch (error) {
      console.error('Error fetching Beli rating:', error);
      this.removeExistingBeliRating();
      this.displayError(error.message);
    }
  }

  async fetchFromBeliAPI(restaurantName) {
    // Placeholder for actual Beli API integration
    // TODO: Implement actual Beli API call when available
    // For now, return null to fallback to mock data
    return null;
  }

  async fetchBeliRating(restaurantName) {
    try {
      // Try to fetch actual Beli rating
      const response = await this.fetchFromBeliAPI(restaurantName);
      if (response) {
        return response;
      }
      
      // Fast fallback to mock data (no delay)
      const mockRatings = [
        { rating: 8.4, reviewCount: 127 },
        { rating: 7.6, reviewCount: 89 },
        { rating: 9.0, reviewCount: 203 },
        { rating: 7.8, reviewCount: 156 },
        { rating: 8.2, reviewCount: 92 }
      ];
      
      const randomRating = mockRatings[Math.floor(Math.random() * mockRatings.length)];
      return randomRating;
    } catch (error) {
      throw new Error('Failed to fetch Beli rating');
    }
  }

  displayBeliRating(rating, restaurantName) {
    const targetElement = this.findRatingInsertionPoint();
    
    if (!targetElement) {
      console.warn('Could not find suitable location to display Beli rating');
      return;
    }

    this.beliElement = this.createBeliElement(rating);
    
    // Try to insert directly after the restaurant title in the header area
    const parentContainer = targetElement.parentElement;
    if (parentContainer) {
      // Look for a suitable spot in the header area (after title but before other content)
      const nextSibling = targetElement.nextElementSibling;
      if (nextSibling) {
        parentContainer.insertBefore(this.beliElement, nextSibling);
      } else {
        targetElement.insertAdjacentElement('afterend', this.beliElement);
      }
    } else {
      targetElement.insertAdjacentElement('afterend', this.beliElement);
    }
  }

  findRatingInsertionPoint() {
    // Target the specific div section with TIHn2 and tAiQdd classes
    const possibleLocations = [
      'div.TIHn2 div.tAiQdd',
      '.TIHn2 .tAiQdd',
      'div.TIHn2',
      '.TIHn2',
      // Fallback to original selectors if specific target not found
      'h1[data-attrid="title"]',
      '[data-attrid="title"] h1',
      'h1[class*="fontHeadline"]',
      'h1.fontHeadlineLarge',
      'h1.fontHeadlineSmall',
      '.x3AX1-LfntMc-header-title-title',
      '[role="main"] h1',
      'h1[jsaction]',
      '[data-value="title"] h1',
      '.section-hero-header-title h1'
    ];

    for (const selector of possibleLocations) {
      const element = document.querySelector(selector);
      if (element) {
        console.log(`Beli Rating: Found insertion point using selector: ${selector}`);
        return element;
      }
    }

    console.log('Beli Rating: No suitable insertion point found');
    return null;
  }

  createBeliElement(rating) {
    const container = document.createElement('div');
    container.className = 'beli-rating-container';
    container.innerHTML = `
      <div class="beli-rating-header">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ff6b35'%3E%3Cpath d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'/%3E%3C/svg%3E" alt="Beli" class="beli-icon">
        <span class="beli-brand">Beli</span>
      </div>
      <div class="beli-rating-content">
        <span class="beli-score">${rating.rating}/10</span>
        <div class="beli-stars">
          ${this.generateStars(rating.rating, 10)}
        </div>
        <span class="beli-reviews">(${rating.reviewCount} reviews)</span>
      </div>
    `;

    return container;
  }

  generateStars(rating, maxRating = 10) {
    // Convert rating to 5-star scale for display
    const scaledRating = (rating / maxRating) * 5;
    const fullStars = Math.floor(scaledRating);
    const hasHalfStar = scaledRating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let starsHtml = '';
    
    for (let i = 0; i < fullStars; i++) {
      starsHtml += '<span class="star full">★</span>';
    }
    
    if (hasHalfStar) {
      starsHtml += '<span class="star half">★</span>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
      starsHtml += '<span class="star empty">☆</span>';
    }

    return starsHtml;
  }

  displayLoading() {
    const targetElement = this.findRatingInsertionPoint();
    
    if (!targetElement) return;

    this.beliElement = document.createElement('div');
    this.beliElement.className = 'beli-rating-container';
    this.beliElement.innerHTML = `
      <div class="beli-rating-header">
        <div class="beli-spinner"></div>
        <span class="beli-brand">Beli</span>
      </div>
      <div class="beli-loading">Loading Beli rating...</div>
    `;

    // Use the same improved positioning logic
    const parentContainer = targetElement.parentElement;
    if (parentContainer) {
      const nextSibling = targetElement.nextElementSibling;
      if (nextSibling) {
        parentContainer.insertBefore(this.beliElement, nextSibling);
      } else {
        targetElement.insertAdjacentElement('afterend', this.beliElement);
      }
    } else {
      targetElement.insertAdjacentElement('afterend', this.beliElement);
    }
  }

  displayError(errorMessage = 'Unable to load rating') {
    const targetElement = this.findRatingInsertionPoint();
    
    if (!targetElement) return;

    this.beliElement = document.createElement('div');
    this.beliElement.className = 'beli-rating-container error';
    this.beliElement.innerHTML = `
      <div class="beli-rating-header">
        <span class="beli-brand">Beli</span>
      </div>
      <div class="beli-error">${errorMessage}</div>
      <div style="margin-top: 4px;">
        <button class="beli-retry-btn" onclick="window.beliRatingExtension.retryRating()">
          Retry
        </button>
      </div>
    `;

    // Use the same improved positioning logic
    const parentContainer = targetElement.parentElement;
    if (parentContainer) {
      const nextSibling = targetElement.nextElementSibling;
      if (nextSibling) {
        parentContainer.insertBefore(this.beliElement, nextSibling);
      } else {
        targetElement.insertAdjacentElement('afterend', this.beliElement);
      }
    } else {
      targetElement.insertAdjacentElement('afterend', this.beliElement);
    }
  }

  async retryRating() {
    if (this.currentRestaurantName) {
      await this.handleRestaurantFound(this.currentRestaurantName);
    }
  }

  removeExistingBeliRating() {
    if (this.beliElement) {
      this.beliElement.remove();
      this.beliElement = null;
    }

    const existingElements = document.querySelectorAll('.beli-rating-container');
    existingElements.forEach(element => element.remove());
  }
}

if (typeof window !== 'undefined') {
  window.beliRatingExtension = new BeliRatingExtension();
}