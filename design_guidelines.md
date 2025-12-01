# Shop Management System - Design Guidelines

## Design Approach
**Material Design System** - Selected for its robust data handling patterns, clear form structures, and proven usability in productivity applications. This system excels at information-dense interfaces while maintaining clarity.

## Typography
- **Primary Font**: Inter (Google Fonts)
  - Headings: 600 weight, sizes: text-2xl (page titles), text-xl (section headers), text-lg (card headers)
  - Body: 400 weight, text-base for forms and content, text-sm for labels and secondary info
  - Data/Numbers: 500 weight, tabular-nums for consistent alignment in tables and reports

## Layout System
**Tailwind Spacing Units**: 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section spacing: gap-6 to gap-8
- Card margins: m-4
- Form field spacing: space-y-4

**Grid Structure**:
- Dashboard: 12-column grid for flexible widget placement
- Forms: Single column on mobile, 2-column (grid-cols-2) on desktop for efficiency
- Tables: Full-width with horizontal scroll on mobile
- Reports: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for metric cards

## Core Components

### Navigation
**Sidebar Navigation** (Desktop):
- Fixed left sidebar (w-64) with collapsible option
- Grouped menu items: Dashboard, Sales, Inventory, Customers, Suppliers, Reports, Settings
- Active state with left border accent and background fill
- Icons from Material Icons (CDN) for each menu item

**Bottom Tab Bar** (Mobile):
- Fixed bottom navigation with 5 primary actions
- Icons with labels for: Dashboard, Quick Sale, Inventory, Customers, More

### Dashboard Layout
**Metric Cards** (Top Row):
- 4 cards in grid: Today's Sales, Pending Payments, Low Stock Items, Credit Outstanding
- Each card: Large number (text-3xl), label (text-sm), icon, trend indicator

**Quick Actions Panel**:
- Prominent "New Sale" button (large, primary action)
- Grid of 6 quick action cards: Add Stock, Record Payment, View Reports, Customer Ledger, Supplier Bills, Reminders

**Recent Activity Feed**:
- Timeline-style list of recent transactions
- Each item: timestamp, transaction type icon, customer/product name, amount

### Point of Sale (POS) Interface
**Two-Column Layout** (Desktop):
- Left (60%): Product search/selection with search bar, category filters, scrollable product grid
- Right (40%): Cart summary, payment options, bill generation

**Product Cards**:
- Compact cards with: product image placeholder, name, stock quantity (with low-stock indicator), price
- Quick add-to-cart button overlay

**Cart Summary**:
- Line items with quantity selectors
- Subtotal, GST breakdown (CGST/SGST/IGST), total
- Payment method toggle: Cash/Credit
- Generate Bill button (large, full-width)

### Forms Design
**Input Fields**:
- Material Design outlined style
- Floating labels that shrink on focus
- Helper text below for format guidance
- Error states with red border and message
- Consistent height (h-12)

**Stock Entry Form**:
- Product selection dropdown with search
- Quantity, purchase price, supplier selection
- Date picker for entry date
- Save & Add Another workflow

### Tables & Data Display
**Transaction Tables**:
- Sticky header row
- Alternating row backgrounds for readability
- Right-aligned numeric columns
- Action column (right) with icon buttons: View, Edit, Delete
- Pagination at bottom (10/25/50/100 rows per page)

**Customer/Supplier Ledgers**:
- Summary card at top: Total credit/debit, last payment, balance
- Chronological transaction list below
- Color-coded amounts: Credit (red), Debit (green)

### Reports Interface
**Date Range Selector**:
- Preset buttons: Today, This Week, This Month, This Year, Custom
- Date picker for custom ranges
- Export to Excel button (prominent, top-right)

**Report Cards**:
- Sales summary metrics
- Top-selling products list
- Payment method breakdown (pie chart visualization using Chart.js)
- GST summary table

### Reminder System
**Notification Badge**:
- On navigation items showing count
- Red badge for overdue items

**Reminder Cards**:
- Grouped by: Overdue, Due Today, Upcoming
- Each reminder: Customer/Supplier name, amount, due date, days overdue
- Quick action: "Mark as Paid" or "Remind Again"

### User Role Management
**Admin Panel**:
- User list table with role badges
- Add User form with role dropdown: Admin, Manager, Cashier
- Permission matrix for role capabilities

## Mobile Optimization
- Stack all multi-column layouts to single column
- Larger touch targets (min-h-12)
- Bottom sheet modals for forms instead of full-page
- Swipeable cards for table rows with actions revealed on swipe
- Floating action button (FAB) for primary action on each screen

## Responsive Breakpoints
- Mobile: base (< 768px)
- Tablet: md (768px - 1024px)
- Desktop: lg (> 1024px)

## Icons
**Material Icons** (CDN) - consistent throughout:
- inventory_2, point_of_sale, people, description, payments, notifications, settings

## Data Sync Indicator
- Subtle badge showing "Synced" with checkmark or "Syncing..." with spinner
- Positioned in header/navigation
- Google Sheets icon indicator for cloud backup status

## Accessibility
- ARIA labels on all interactive elements
- Keyboard navigation support with visible focus states
- Minimum contrast ratio 4.5:1 for text
- Screen reader-friendly table markup