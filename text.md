# Whizpoint Solutions - Asset Manifest

This document lists all missing or placeholder assets that need to be compiled and added to the project post-launch.

## Brand Assets

### Logo & Favicon
- **Location:** `/public/favicon.ico`, `/public/logo.png`
- **Description:** Company logo featuring the "W" emblem
- **Dimensions:** 32x32 (favicon), 200x60 (logo)
- **Notes:** Currently using placeholder text-based logo

## Government Portal Icons

The following official Kenyan government portal logos/icons are recommended for visual trust:

### KRA (Kenya Revenue Authority)
- **Location:** `/public/icons/kra.png`
- **Recommended Size:** 64x64px
- **Source:** https://www.kra.go.ke/

### eCitizen Portal
- **Location:** `/public/icons/ecitizen.png`
- **Recommended Size:** 64x64px
- **Source:** https://ecitizen.go.ke/

### NTSA (National Transport and Safety Authority)
- **Location:** `/public/icons/ntsa.png`
- **Recommended Size:** 64x64px
- **Source:** https://ntsa.go.ke/

### Ardhisasa (Land Portal)
- **Location:** `/public/icons/ardhisasa.png`
- **Recommended Size:** 64x64px
- **Source:** https://ardhisasa.land.go.ke/

### BRS (Business Registration Service)
- **Location:** `/public/icons/brs.png`
- **Recommended Size:** 64x64px
- **Source:** https://brs.go.ke/

### HELB (Higher Education Loans Board)
- **Location:** `/public/icons/helb.png`
- **Recommended Size:** 64x64px
- **Source:** https://helb.co.ke/

### KUCCPS (Kenya Universities and Colleges Central Placement Service)
- **Location:** `/public/icons/kuccps.png`
- **Recommended Size:** 64x64px
- **Source:** https://kuccps.ac.ke/

### KNEC (Kenya National Examinations Council)
- **Location:** `/public/icons/knec.png`
- **Recommended Size:** 64x64px
- **Source:** https://knec.ac.ke/

### TSC (Teachers Service Commission)
- **Location:** `/public/icons/tsc.png`
- **Recommended Size:** 64x64px
- **Source:** https://tsc.go.ke/

### NHIF/SHIF (National Hospital Insurance Fund)
- **Location:** `/public/icons/nhif.png`
- **Recommended Size:** 64x64px
- **Source:** https://nhif.or.ke/

### NSSF (National Social Security Fund)
- **Location:** `/public/icons/nssf.png`
- **Recommended Size:** 64x64px
- **Source:** https://nssf.or.ke/

### KPLC (Kenya Power)
- **Location:** `/public/icons/kplc.png`
- **Recommended Size:** 64x64px
- **Source:** https://kplc.co.ke/

### NEMA (National Environment Management Authority)
- **Location:** `/public/icons/nema.png`
- **Recommended Size:** 64x64px
- **Source:** https://nema.go.ke/

### KIPI (Kenya Industrial Property Institute)
- **Location:** `/public/icons/kipi.png`
- **Recommended Size:** 64x64px
- **Source:** https://kipi.or.ke/

## Platform Mockups

### Whiz POS System
- **Location:** `/public/mockups/whiz-pos-mockup.png`
- **Recommended Size:** 800x600px
- **Description:** Device mockup showing POS interface on tablet/mobile device
- **Notes:** Create SVG or PNG mockup showing sample POS interface with:
  - Product grid
  - Cart sidebar
  - M-Pesa payment button
  - Receipt view

### E-commerce Website
- **Location:** `/public/mockups/ecommerce-mockup.png`
- **Recommended Size:** 1200x800px
- **Description:** Browser mockup showing sample e-commerce site
- **Notes:** Create responsive mockup showing:
  - Product listings
  - Shopping cart
  - Checkout flow
  - Mobile responsive view

### Mobile App
- **Location:** `/public/mockups/mobile-app-mockup.png`
- **Recommended Size:** 600x900px
- **Description:** Mobile device mockup with app interface
- **Notes:** Create mockups for:
  - iOS device frame
  - Android device frame
  - Sample app screens

## Hero Images

### Homepage Hero
- **Location:** `/public/hero/hero-bg.jpg`
- **Recommended Size:** 1920x1080px
- **Description:** Modern, professional background for hero section
- **Notes:** Consider abstract digital/tech imagery or office setting

### Service Category Banners
- **Location:** `/public/banners/[category-slug].jpg`
- **Recommended Size:** 1200x400px each
- **Descriptions:**
  - tax-kra-services.jpg
  - ecitizen-ntsa-services.jpg
  - business-legal-compliance.jpg
  - software-web-development.jpg
  - academic-project-services.jpg
  - land-housing-immigration.jpg
  - education-financial-portals.jpg
  - utility-everyday-services.jpg

## Trust Badges

### Payment Security
- **Location:** `/public/badges/mpesa-verified.png`
- **Recommended Size:** 120x60px
- **Description:** M-Pesa verified/integration partner badge

### SSL Certificate
- **Location:** `/public/badges/ssl-secure.png`
- **Recommended Size:** 80x40px
- **Description:** SSL secure badge for footer

### Data Protection
- **Location:** `/public/badges/data-protection.png`
- **Recommended Size:** 80x40px
- **Description:** Data protection compliant badge

## Implementation Notes

1. All SVG icons should be optimized for web (compressed, no unnecessary metadata)
2. PNG images should be compressed and served via CDN
3. Consider using WebP format for better compression
4. All government logos must be sourced from official websites with proper attribution
5. Do not modify official government logos - use as provided
6. Create responsive versions for mobile devices

## File Structure

```
public/
├── favicon.ico
├── logo.png
├── icons/
│   ├── kra.png
│   ├── ecitizen.png
│   ├── ntsa.png
│   ├── ardhisasa.png
│   ├── brs.png
│   ├── helb.png
│   ├── kuccps.png
│   ├── knec.png
│   ├── tsc.png
│   ├── nhif.png
│   ├── nssf.png
│   ├── kplc.png
│   ├── nema.png
│   └── kipi.png
├── mockups/
│   ├── whiz-pos-mockup.png
│   ├── ecommerce-mockup.png
│   └── mobile-app-mockup.png
├── hero/
│   └── hero-bg.jpg
├── banners/
│   ├── tax-kra-services.jpg
│   ├── ecitizen-ntsa-services.jpg
│   ├── business-legal-compliance.jpg
│   ├── software-web-development.jpg
│   ├── academic-project-services.jpg
│   ├── land-housing-immigration.jpg
│   ├── education-financial-portals.jpg
│   └── utility-everyday-services.jpg
└── badges/
    ├── mpesa-verified.png
    ├── ssl-secure.png
    └── data-protection.png
```

---

Last Updated: January 2024
Contact: Owner to compile and add custom assets post-launch
