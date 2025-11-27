# Test User Credentials

## Overview
This document contains credentials for test users in the IAM SSO system. These users are automatically created during the Keycloak setup process.

## Test Users

### Admin User
- **Username**: `admin`
- **Password**: `admin123`
- **Email**: admin@example.com
- **Role**: Admin
- **Access Level**: Full system access
  - User provisioning and deprovisioning
  - Audit log viewing
  - All administrative functions
  - Access to all pages (Dashboard, Admin Panel, Faculty, Student)

### Faculty User
- **Username**: `faculty1`
- **Password**: `faculty123`
- **Email**: faculty@example.com
- **Role**: Faculty
- **Access Level**: Faculty and student features
  - Course management
  - Student tracking
  - Assignment management
  - Grade management
  - Access to Dashboard, Faculty, and Student pages
  - Cannot access Admin Panel

### Student User
- **Username**: `student1`
- **Password**: `student123`
- **Email**: student@example.com
- **Role**: Student
- **Access Level**: Student features only
  - View enrolled courses
  - Submit assignments
  - View grades
  - Access course materials
  - Access to Dashboard and Student pages only
  - Cannot access Admin Panel or Faculty pages

## Role Hierarchy

```
Admin (Highest)
  ├─ Full system control
  ├─ User management
  └─ Access to all features

Faculty (Medium)
  ├─ Course and student management
  ├─ Limited administrative functions
  └─ Access to faculty and student features

Student (Basic)
  ├─ View-only for most content
  ├─ Can submit assignments
  └─ Access to student features only
```

## Login Instructions

1. Navigate to http://localhost:5173
2. Click "Sign in with SSO"
3. You will be redirected to Keycloak login page
4. Enter one of the usernames and passwords above
5. You will be redirected back to the application dashboard

## Security Notes

- These are **test credentials** for development only
- Do NOT use these credentials in production
- Change all passwords before deploying to production
- All passwords are set to non-temporary (users won't be forced to change on first login)

## Keycloak Admin Access

To access Keycloak admin console:
- **URL**: http://localhost:8080
- **Username**: `admin`
- **Password**: `admin`
- **Realm**: MyRealm (for application users)
- **Master Realm**: For Keycloak administration
