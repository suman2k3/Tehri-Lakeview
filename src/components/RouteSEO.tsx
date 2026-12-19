import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteMeta {
  title: string;
  description: string;
  keywords: string;
}

const ROUTE_SEO: Record<string, RouteMeta> = {
  '/': {
    title: 'Tehri Lakeview Sunrise Cottages | Luxury A-Frame Resort in New Tehri',
    description:
      'Book your stay at Tehri Lakeview Sunrise Cottages along Bhagirathi Zakhli Road in New Tehri, Uttarakhand. Experience luxury A-frame cottages, AC rooms with EV charging, lakeside dining, and panoramic Tehri Lake views.',
    keywords:
      'Tehri Lakeview Sunrise Cottages, Tehri Lake cottages, luxury resort in New Tehri, A-frame cottages Tehri Lake, best hotels in New Tehri Uttarakhand, lake view cottages Tehri, resorts near Tehri Dam, Dobra Chanti Bridge stay, Tehri Lake water sports'
  },
  '/about': {
    title: 'About Us | Tehri Lakeview Sunrise Cottages, New Tehri',
    description:
      'Discover the story, vision, and hospitality philosophy behind Tehri Lakeview Sunrise Cottages in New Tehri, Uttarakhand — blending luxury A-frame design with Garhwal Himalayan serenity.',
    keywords:
      'about Tehri Lakeview Sunrise Cottages, New Tehri hospitality, boutique resort Uttarakhand, Tehri Lake luxury stay, Garhwal Himalayas cottages, Kutta Zakh Road Tehri'
  },
  '/rooms': {
    title: 'Luxury Rooms & Cottages | Tehri Lakeview Sunrise Cottages, New Tehri',
    description:
      'Explore our Premium Rooms and interconnected Family Rooms in New Tehri featuring air conditioning, EV charging, free Wi-Fi, free parking, and private mountain and Tehri Lake views.',
    keywords:
      'Tehri Lakeview rooms, luxury cottages in New Tehri, family room Tehri Lake, premium room New Tehri, AC cottages Tehri Lake, EV charging hotel Tehri, couple friendly stay New Tehri, A-frame cottage booking'
  },
  '/dining': {
    title: 'Himalayan Dining & Restaurant | Tehri Lakeview Sunrise Cottages',
    description:
      'Taste authentic Garhwali flavors, North Indian favorites, and Chinese cuisine overlooking Tehri Lake at Tehri Lakeview Sunrise Cottages in New Tehri, Uttarakhand.',
    keywords:
      'Tehri Lakeview dining, Garhwali food New Tehri, lakeside restaurant Tehri Lake, North Indian Chinese food New Tehri, best dining near Tehri Dam, Himalayan restaurant Uttarakhand'
  },
  '/gallery': {
    title: 'Photo & Video Gallery | Tehri Lakeview Sunrise Cottages, New Tehri',
    description:
      'View photos and video reels of Tehri Lakeview Sunrise Cottages, luxury A-frame interiors, sunrise lake views, dining spaces, and guest experiences in New Tehri.',
    keywords:
      'Tehri Lakeview gallery, Tehri Lake sunset sunrise photos, A-frame cottage interior photos, New Tehri resort images, Tehri Lake view resort videos'
  },
  '/contact': {
    title: 'Contact & Booking Inquiry | Tehri Lakeview Sunrise Cottages, New Tehri',
    description:
      'Contact Tehri Lakeview Sunrise Cottages on Kutta Zakh Road, New Tehri, Uttarakhand for room bookings, group stays, and travel inquiries. Call +91 78400 50489 or +91 98999 50373.',
    keywords:
      'contact Tehri Lakeview Sunrise Cottages, book cottages in New Tehri, Tehri Lakeview phone number, Kutta Zakh Road Tehri hotel, New Tehri resort booking'
  },
  '/terms': {
    title: 'Terms & Conditions | Tehri Lakeview Sunrise Cottages',
    description:
      'Review booking policies, check-in/check-out guidelines, and house rules for Tehri Lakeview Sunrise Cottages in New Tehri, Uttarakhand.',
    keywords:
      'Tehri Lakeview terms and conditions, New Tehri cottage booking rules, hotel check-in policy Tehri Lake'
  },
  '/cancellation': {
    title: 'Cancellation & Refund Policy | Tehri Lakeview Sunrise Cottages',
    description:
      'Read the reservation modification, cancellation, and refund policy for Tehri Lakeview Sunrise Cottages in New Tehri, Uttarakhand.',
    keywords:
      'Tehri Lakeview cancellation policy, resort refund policy New Tehri, cottage booking modification Tehri'
  },
  '/privacy': {
    title: 'Privacy Policy | Tehri Lakeview Sunrise Cottages',
    description:
      'Learn how Tehri Lakeview Sunrise Cottages protects guest data, privacy, and booking records in New Tehri, Uttarakhand.',
    keywords:
      'Tehri Lakeview privacy policy, guest data protection New Tehri resort'
  }
};

function setMetaTag(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Updates document title, canonical URL, meta keywords/description, and social tags per route.
 */
export const RouteSEO: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
    const origin = window.location.origin;
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `${origin}${normalizedPath}`;

    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', meta.keywords);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return null;
};
