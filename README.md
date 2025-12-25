# SafLeave — Leave Management System

A fully functional MVP Leave Management System built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Zustand for state management. Features a Safaricom-themed UI with role-based access control and comprehensive leave management functionality.

![Login Page](screenshots/login-page.png)

## 🚀 Live Demo

Visit the live application: [Add your deployed URL here]

## 📸 Screenshots

### Login & Authentication
![Login Page](screenshots/login-page.png)
*Demo login page with user selection*

### Employee Dashboard
![Employee Dashboard](screenshots/employee-dashboard.png)
*Employee dashboard showing leave balances and upcoming leaves*

### Apply for Leave
![Apply Leave](screenshots/apply-leave.png)
*Leave application form with date picker and reason*

### My Leaves
![My Leaves](screenshots/my-leaves.png)
*Employee leave history with status tracking*

### Manager - Pending Approvals
![Manager Approvals](screenshots/manager-approvals.png)
*Manager interface for reviewing and approving leave requests*

### Manager - Team Calendar
![Team Calendar](screenshots/team-calendar.png)
*Team calendar view showing all approved leaves*

### Admin - User Management
![Admin Users](screenshots/admin-users.png)
*Admin interface for managing users*

### Admin - Leave Types
![Admin Leave Types](screenshots/admin-leave-types.png)
*Admin interface for managing leave types*

### Admin - System Overview
![Admin Overview](screenshots/admin-overview.png)
*Admin dashboard with system statistics*

## 🚀 Features

### Employee Features
- **Dashboard**: View leave balances (Annual, Sick, Maternity, Paternity) and upcoming leaves
- **Apply Leave**: Submit leave requests with date range and reason
- **My Leaves**: View all leave requests with status tracking
- **Real-time Balance Updates**: Leave balances update automatically when requests are approved

### Manager Features
- **Pending Approvals**: Review and approve/reject leave requests with comments
- **Team Calendar**: View all approved leaves and team schedule
- **Team Overview**: Monitor team leave patterns and availability

### Admin Features
- **Manage Leave Types**: CRUD operations for leave types with custom configurations
- **Manage Users**: Add, edit, and delete users with role assignments
- **System Overview**: View system statistics, recent activity, and analytics
- **Role Management**: Assign and modify user roles (Employee, Manager, Admin)

## 🎨 Design & UI

- **Safaricom Theme**: Professional green (#1BAE61), white, and light grey color scheme
- **Modern UI**: Clean, minimal design with rounded cards, shadows, and smooth transitions
- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile
- **Intuitive Navigation**: Role-based sidebar navigation with clear visual hierarchy
- **Accessibility**: WCAG compliant with proper contrast ratios and keyboard navigation

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS 3.4 with custom Safaricom theme
- **State Management**: Zustand for lightweight, performant state management
- **Development**: ESLint for code quality, PostCSS for CSS processing
- **Deployment Ready**: Optimized for Vercel, Netlify, or any Node.js hosting platform

## 📦 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/safleave-management-system.git
cd safleave-management-system

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🎯 Usage Guide

### Getting Started
1. **Login**: Select a user from the demo login page (no real authentication required)
2. **Role Switching**: Use the role switcher in the top-right corner to experience different user roles
3. **Navigation**: Use the sidebar to navigate between pages based on your current role
4. **Demo Data**: The app comes pre-populated with realistic demo data for testing

### User Roles
- **Employee**: Can apply for leave, view balances, and track request status
- **Manager**: Can approve/reject requests and view team calendar
- **Admin**: Full system access including user and leave type management

## 📁 Project Structure

```
safleave-management-system/
├── app/                          # Next.js App Router pages
│   ├── components/              # Shared UI components
│   │   ├── Navbar.tsx          # Top navigation bar
│   │   ├── Sidebar.tsx         # Role-based sidebar navigation
│   │   ├── RoleSwitcher.tsx    # User role switching component
│   │   └── Toast.tsx           # Notification system
│   ├── dashboard/              # Employee dashboard
│   ├── apply-leave/            # Leave application form
│   ├── my-leaves/              # Employee leave history
│   ├── manager/                # Manager-specific pages
│   │   ├── pending-approvals/  # Leave approval interface
│   │   └── team-calendar/      # Team leave calendar
│   ├── admin/                  # Admin-specific pages
│   │   ├── leave-types/        # Leave type management
│   │   ├── users/              # User management
│   │   └── overview/           # System overview & analytics
│   ├── globals.css             # Global styles and Tailwind config
│   ├── layout.tsx              # Root layout component
│   └── page.tsx                # Login/landing page
├── lib/                        # Utility libraries
│   ├── data/                   # Mock data and types
│   │   ├── users.ts           # User data and types
│   │   ├── leaveTypes.ts      # Leave type definitions
│   │   ├── leaveRequests.ts   # Leave request data
│   │   └── balances.ts        # Leave balance data
│   ├── store/                  # Zustand state management
│   └── utils.ts               # Utility functions
├── public/                     # Static assets
├── screenshots/                # Application screenshots (add these)
└── README.md                   # This file
```

## 🎭 Demo Data & Features

### Pre-populated Data
- **5 Demo Users**: Employees, managers, and admins with realistic profiles
- **5 Leave Types**: Annual, Sick, Maternity, Paternity, and Emergency leave
- **Sample Requests**: Various leave requests with different statuses and dates
- **Leave Balances**: Realistic leave balances for each user and leave type

### Key Functionality
- **Role-based Access Control**: Different interfaces and permissions per role
- **Real-time State Management**: Instant UI updates with Zustand
- **Automatic Calculations**: Leave days calculated from date ranges
- **Balance Tracking**: Leave balances update when requests are approved
- **Form Validation**: Client-side validation for all forms
- **Toast Notifications**: User feedback for all actions
- **Responsive Design**: Works on all device sizes

## 🔧 Configuration & Customization

### Environment Variables
Create a `.env.local` file for any future backend integration:
```bash
# Future backend API URL
NEXT_PUBLIC_API_URL=http://localhost:3001

# Future database connection
DATABASE_URL=your_database_url_here
```

### Customizing the Theme
The Safaricom theme can be customized in `app/globals.css`:
```css
:root {
  --primary-green: #1BAE61;    /* Safaricom Green */
  --light-gray: #F2F2F2;       /* Background */
  --white: #FFFFFF;            /* Cards & Text */
}
```

### Adding New Leave Types
Leave types can be managed through the admin interface or by modifying `lib/data/leaveTypes.ts`.

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 Development Notes

- **Demo Application**: This is a frontend-only demo with no backend or database
- **Data Persistence**: All data is stored in-memory and resets on page refresh
- **Authentication**: Simulated authentication - select a user to "login"
- **Role Switching**: For demonstration purposes only in a real app
- **Production Ready**: Code structure is ready for backend integration

## 🎨 Design System

### Color Palette
- **Primary Green**: `#1BAE61` (Safaricom Brand Green)
- **Light Gray**: `#F2F2F2` (Background)
- **White**: `#FFFFFF` (Cards & Content)
- **Text Gray**: `#374151` (Primary Text)
- **Secondary Text**: `#6B7280` (Secondary Text)

### Typography
- **Font Family**: Geist Sans (Primary), Geist Mono (Code)
- **Headings**: Bold, hierarchical sizing
- **Body Text**: Regular weight, optimized line height

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Safaricom** for the design inspiration
- **Next.js Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Zustand** for lightweight state management

---

**Built with ❤️ for modern leave management**
