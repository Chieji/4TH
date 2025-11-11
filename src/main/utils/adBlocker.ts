import { Session } from 'electron';

// Simple ad-blocking using filter lists
const adDomains = [
  'doubleclick.net',
  'googleadservices.com',
  'googlesyndication.com',
  'adservice.google.com',
  'facebook.com/tr',
  'facebook.net/tr',
  'connect.facebook.net',
  'analytics.google.com',
  'google-analytics.com',
  'googletagmanager.com',
  'scorecardresearch.com',
  'criteo.com',
  'outbrain.com',
  'taboola.com',
];

const trackerDomains = [
  'tracking.com',
  'tracker.com',
  'pixel.com',
  'stats.com',
];

export function setupAdBlocker(session: Session): void {
  // Block ads and trackers
  session.webRequest.onBeforeRequest({ urls: ['<all_urls>'] }, (details, callback) => {
    const url = new URL(details.url);

    // Check if URL matches any ad or tracker domains
    const shouldBlock = [...adDomains, ...trackerDomains].some(domain =>
      url.hostname.includes(domain)
    );

    if (shouldBlock) {
      console.log(`Blocked: ${url.hostname}`);
      callback({ cancel: true });
    } else {
      callback({ cancel: false });
    }
  });

  // Set DNT header
  session.webRequest.onBeforeSendHeaders((details, callback) => {
    details.requestHeaders['DNT'] = '1';
    callback({ requestHeaders: details.requestHeaders });
  });

  console.log('Ad blocker initialized');
}
