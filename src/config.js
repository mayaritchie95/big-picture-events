// Site settings you can change without touching the page code.

// Google Analytics 4 measurement ID, for example 'G-ABC123XYZ'. Leave empty to turn analytics off.
// Form submissions are sent to Analytics as 'generate_lead' events.
export const GA_MEASUREMENT_ID = '';

export const FORMS = {
  // CheckCherry inquiry form links, one per location. When a link is set, the quote form on that
  // city's pages is replaced by the real CheckCherry form. Leave empty to show the stand-in form.
  checkcherry: {
    calgary: '',
    lasVegas: '',
  },
  // Additional services form (Calgary only). With no endpoint, the form opens the visitor's email app
  // addressed to info@bigpictureeventsrentals.com with their answers filled in. To send it straight
  // to the inbox instead, add a form service endpoint here (for example Formspree).
  servicesEndpoint: '',
};
