import './style.css'
import { createNavigation, updateActiveNav } from './src/components/Navigation.js'
import { createHomePage, createSearchPage, createNotificationsPage, createProfilePage } from './src/pages/Pages.js'

// Page factory
const pages = {
  home: createHomePage,
  search: createSearchPage,
  notifications: createNotificationsPage,
  profile: createProfilePage,
}

// Current page state
let currentPage = 'home'

// Initialize app
function initApp() {
  const app = document.querySelector('#app')
  
  // Create page container
  const pageContainer = document.createElement('div')
  pageContainer.id = 'page-container'
  pageContainer.className = 'transition-opacity duration-300'
  app.appendChild(pageContainer)
  
  // Create navigation
  const nav = createNavigation(currentPage)
  app.appendChild(nav)
  
  // Render initial page
  renderPage(currentPage)
  
  // Listen for navigation events
  nav.addEventListener('navigate', (e) => {
    const newPage = e.detail.page
    if (newPage !== currentPage) {
      currentPage = newPage
      updateActiveNav(nav, currentPage)
      renderPage(currentPage)
    }
  })
}

// Render page with animation
function renderPage(pageName) {
  const container = document.querySelector('#page-container')
  
  // Fade out
  container.style.opacity = '0'
  
  setTimeout(() => {
    // Clear and render new page
    container.innerHTML = ''
    const pageCreator = pages[pageName]
    if (pageCreator) {
      container.appendChild(pageCreator())
    }
    
    // Fade in
    container.style.opacity = '1'
  }, 150)
}

// Start the app
initApp()
