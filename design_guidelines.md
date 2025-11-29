# Design Guidelines - Recording Ternak (Livestock Recording)

## Overview
A professional livestock management application for tracking cattle (sapi), sheep (domba), and goats (kambing) with automatic ADG calculations and comprehensive data recording.

## Color Scheme
**Agricultural/Farming Theme with Professional Earth Tones**

### Light Mode
- **Primary**: Green (#16a34a / Forest Green) - represents agriculture and growth
- **Background**: Clean white (#ffffff)
- **Foreground**: Dark gray for text (#171717)
- **Accent**: Warm brown (#92400e) - earthy, professional
- **Muted**: Light gray for secondary elements (#f5f5f5)
- **Card**: Slightly elevated white (#ffffff)
- **Destructive**: Red for delete actions (#dc2626)

### Dark Mode
- **Primary**: Lighter green (#22c55e)
- **Background**: Very dark gray (#0a0a0a)
- **Foreground**: Light gray text (#fafafa)
- **Accent**: Lighter brown (#b45309)
- **Muted**: Dark gray (#262626)
- **Card**: Elevated dark (#171717)

## Typography
- **Font Family**: Inter (clean, modern, professional)
- **Headings**: Bold weights for hierarchy
- **Body**: Regular weight for readability
- **Data Tables**: Tabular numbers for alignment

## Layout & Spacing
- **Container Max Width**: 1400px for data tables
- **Spacing Scale**: 4px base unit (1rem = 16px)
- **Card Padding**: 1.5rem (24px)
- **Form Spacing**: 1rem between fields

## Components

### Data Table
- Clean borders with subtle gray
- Zebra striping for better readability
- Hover state on rows
- Sticky header for long lists
- Responsive with horizontal scroll on mobile

### Forms
- Clear labels above inputs
- Validation feedback inline
- Submit button prominent with primary color
- Cancel/reset with ghost variant

### Buttons
- Primary: Green for main actions (Add, Save)
- Destructive: Red for delete actions
- Ghost: For secondary actions
- Icon buttons: For compact actions

### Cards
- Subtle elevation with border
- Consistent padding
- Header with title and actions

## Language
- All UI text in Indonesian (Bahasa Indonesia)
- Date formats: DD/MM/YYYY
- Number formats: Indonesian locale (comma for decimals)

## Responsive Behavior
- Mobile: Stack form fields vertically
- Tablet: 2-column form layout
- Desktop: Full table view with all columns
- Horizontal scroll for tables on smaller screens
