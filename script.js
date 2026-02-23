/**
 * Dr. Charles Omondi - Premium Website
 * Minimal JavaScript for WhatsApp integration and form handling
 */

;(function () {
  'use strict'

  // Configuration
  const CONFIG = {
    whatsappNumber: '+254736371192',
    googleFormUrl: 'https://docs.google.com/forms/d/e/your-form-id/viewform', // Replace with actual Google Form URL
    calendlyUrl: 'https://calendly.com/your-calendly-link', // Replace with actual Calendly URL
    autoReplyMessage:
      "Thanks for your interest in Dr. Charles Omondi's practice. To ensure we provide the best care, please fill this short form to access our strategy and booking calendar: ",
  }

  /**
   * Initialize WhatsApp button tracking
   */
  function initWhatsAppTracking() {
    const whatsappButtons = document.querySelectorAll('[id^="whatsapp-"]')

    whatsappButtons.forEach(function (button) {
      button.addEventListener('click', function (e) {
        // Track click for analytics (if needed)
        console.log('WhatsApp CTA clicked')

        // Optional: Add a delay to show the auto-reply message
        // The actual auto-reply is configured in WhatsApp Business
      })
    })
  }

  /**
   * Handle smooth scrolling for anchor links
   */
  function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]')

    anchorLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href')

        if (targetId === '#') return

        const targetElement = document.querySelector(targetId)

        if (targetElement) {
          e.preventDefault()

          const navHeight = document.querySelector('.nav').offsetHeight
          const targetPosition =
            targetElement.getBoundingClientRect().top +
            window.pageYOffset -
            navHeight

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth',
          })
        }
      })
    })
  }

  /**
   * Initialize navigation scroll effect
   */
  function initNavScroll() {
    const nav = document.querySelector('.nav')

    if (nav) {
      let lastScroll = 0

      window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset

        if (currentScroll > 100) {
          nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)'
        } else {
          nav.style.boxShadow = 'none'
        }

        lastScroll = currentScroll
      })
    }
  }

  /**
   * Initialize intersection observer for animations
   */
  function initScrollAnimations() {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    const animatedElements = document.querySelectorAll(
      '.pas-card, .service-card, .testimonial-card'
    )

    animatedElements.forEach(function (el) {
      el.style.opacity = '0'
      el.style.transform = 'translateY(20px)'
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
      observer.observe(el)
    })
  }

  /**
   * Add animation class styles
   */
  function addAnimationStyles() {
    const style = document.createElement('style')
    style.textContent = `
            .animate-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `
    document.head.appendChild(style)
  }

  /**
   * Initialize form redirect logic (if using embedded forms)
   */
  function initFormRedirect() {
    // This function can be used if you embed Google Forms or Calendly directly
    // For the current implementation, we use WhatsApp which handles the flow

    // Example: Redirect to Google Form after WhatsApp click
    const redirectToForm = function () {
      // Uncomment if you want automatic redirect after clicking WhatsApp
      // window.location.href = CONFIG.googleFormUrl;
    }

    // Example: Redirect to Calendly after form submission
    const redirectToCalendly = function () {
      // This would be triggered by Google Form's onSubmit redirect
      // window.location.href = CONFIG.calendlyUrl;
    }
  }

  /**
   * Accessibility improvements
   */
  function initAccessibility() {
    // Add focus visible styles
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation')
      }
    })

    document.addEventListener('mousedown', function () {
      document.body.classList.remove('keyboard-navigation')
    })

    // Add focus styles
    const style = document.createElement('style')
    style.textContent = `
            body.keyboard-navigation .btn:focus,
            body.keyboard-navigation a:focus {
                outline: 3px solid var(--color-primary);
                outline-offset: 2px;
            }
            
            .btn:focus-visible,
            a:focus-visible {
                outline: 3px solid var(--color-primary);
                outline-offset: 2px;
            }
        `
    document.head.appendChild(style)
  }

  /**
   * Preload critical resources
   */
  function initPreloading() {
    // Preload fonts
    if (document.fonts && document.fonts.load) {
      document.fonts.load('10px Inter')
      document.fonts.load('10px Cormorant Garamond')
    }
  }

  /**
   * Initialize everything on DOM ready
   */
  function init() {
    initWhatsAppTracking()
    initSmoothScroll()
    initNavScroll()
    initFormRedirect()
    initAccessibility()
    addAnimationStyles()

    // Wait for DOM to be fully loaded before observing animations
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initScrollAnimations)
    } else {
      initScrollAnimations()
    }

    initPreloading()
  }

  // Run initialization
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
