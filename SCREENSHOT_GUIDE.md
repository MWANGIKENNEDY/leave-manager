# Screenshot Guide for SafLeave Management System

This guide will help you take comprehensive screenshots of all the application pages for the README.

## 🚀 Setup

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open http://localhost:3000 in your browser

3. Use browser developer tools to set consistent viewport size:
   - Press F12 to open DevTools
   - Click the device toolbar icon (📱)
   - Set to "Responsive" and choose 1920x1080 for desktop screenshots

## 📸 Screenshots to Take

### 1. Login Page (`screenshots/login-page.png`)
- URL: http://localhost:3000
- Shows the demo user selection interface
- Capture the full page with all user options

### 2. Employee Dashboard (`screenshots/employee-dashboard.png`)
- Login as: John Doe (Employee)
- URL: http://localhost:3000/dashboard
- Shows leave balances, stats, and upcoming leaves

### 3. Apply Leave (`screenshots/apply-leave.png`)
- Stay logged in as Employee
- URL: http://localhost:3000/apply-leave
- Fill out the form partially to show the interface
- Show date picker if possible

### 4. My Leaves (`screenshots/my-leaves.png`)
- Stay logged in as Employee
- URL: http://localhost:3000/my-leaves
- Shows the employee's leave history with different statuses

### 5. Manager - Pending Approvals (`screenshots/manager-approvals.png`)
- Switch role to Manager using the role switcher (top-right)
- URL: http://localhost:3000/manager/pending-approvals
- Shows pending leave requests for approval

### 6. Manager - Team Calendar (`screenshots/team-calendar.png`)
- Stay as Manager
- URL: http://localhost:3000/manager/team-calendar
- Shows team leave calendar view

### 7. Admin - User Management (`screenshots/admin-users.png`)
- Switch role to Admin
- URL: http://localhost:3000/admin/users
- Shows user management interface

### 8. Admin - Leave Types (`screenshots/admin-leave-types.png`)
- Stay as Admin
- URL: http://localhost:3000/admin/leave-types
- Shows leave type management

### 9. Admin - System Overview (`screenshots/admin-overview.png`)
- Stay as Admin
- URL: http://localhost:3000/admin/overview
- Shows system statistics and overview

## 📋 Screenshot Tips

### Quality Guidelines
- Use 1920x1080 resolution for consistency
- Ensure good lighting/contrast
- Capture full page content
- Show realistic data interactions
- Include navigation elements (sidebar, navbar)

### Browser Setup
- Use Chrome or Firefox for best results
- Disable browser extensions that might interfere
- Clear any browser notifications
- Use incognito/private mode for clean screenshots

### File Naming
- Use exact filenames as specified above
- Save as PNG format for best quality
- Optimize file sizes (aim for under 500KB each)

### Content Guidelines
- Show the interface in a "used" state (not empty)
- Include sample data interactions
- Demonstrate key features visually
- Ensure all text is readable

## 🔄 Role Switching

To switch between roles:
1. Look for the role switcher in the top-right corner of the navbar
2. Click on the current role (e.g., "Employee")
3. Select the desired role from the dropdown
4. The interface will update to show role-specific features

## 📱 Mobile Screenshots (Optional)

For mobile screenshots, set viewport to 375x812 (iPhone X) and capture:
- Login page (mobile view)
- Dashboard (mobile view)
- Navigation menu (mobile sidebar)

## ✅ Checklist

- [ ] Login page screenshot
- [ ] Employee dashboard screenshot
- [ ] Apply leave form screenshot
- [ ] My leaves page screenshot
- [ ] Manager approvals screenshot
- [ ] Team calendar screenshot
- [ ] Admin users screenshot
- [ ] Admin leave types screenshot
- [ ] Admin overview screenshot
- [ ] All screenshots are 1920x1080
- [ ] All files are properly named
- [ ] All screenshots show realistic usage
- [ ] File sizes are optimized

## 🎯 Final Steps

1. Place all screenshots in the `screenshots/` directory
2. Verify all filenames match the README references
3. Test that images display correctly in the README
4. Commit and push the screenshots with your code

The screenshots will make your GitHub repository much more professional and help users understand the application's capabilities at a glance!