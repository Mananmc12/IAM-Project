# IAM System Setup & Usage Guide

## 🚀 Quick Start

1.  **Stop everything** (clean slate):
    ```bash
    stop-all.bat
    ```

2.  **Start the system**:
    ```bash
    start-all.bat
    ```
    *Wait for about 1-2 minutes for Keycloak to fully initialize and the setup script to complete.*

3.  **Access the Application**:
    *   Frontend: [http://localhost:3000](http://localhost:3000)
    *   Keycloak Admin: [http://localhost:8080](http://localhost:8080)

## 👤 User Credentials

| Role | Username | Password | Access |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | Full access: Admin Panel, Faculty Area, Student Area |
| **Faculty** | `faculty1` | `faculty123` | Faculty Area (Create courses, assignments), Student Area |
| **Student** | `student1` | `student123` | Student Area (View courses, submit assignments) |

## ✨ Features Overview

### 1. Single Sign-On (SSO)
*   Centralized login via Keycloak.
*   Secure authentication with PKCE.
*   Seamless session management.

### 2. Automated Provisioning (JIT)
*   Users are automatically created in the local database upon first login.
*   Roles are synced from Keycloak to the application.

### 3. Admin Panel (`/admin`)
*   **User Management**: View, search, and filter all users.
*   **Provisioning**: Manually provision new users directly from the UI.
*   **Deprovisioning**: Revoke user access and mark them as inactive.
*   **Audit Logs**: View detailed logs of all system activities.

### 4. Faculty Area (`/faculty`)
*   **Course Management**: Create new courses with codes and descriptions.
*   **Assignment Management**: Create assignments for specific courses with due dates.
*   **Student Tracking**: View student progress (coming soon).

### 5. Student Area (`/student`)
*   **My Courses**: View all enrolled courses.
*   **Assignments**: See pending assignments and submit work.

## 🛠️ Troubleshooting

*   **Login Loop / 404**: Ensure Keycloak is running (`docker ps`) and the realm `myrealm` is created. Run `stop-all.bat` and then `start-all.bat` again.
*   **CORS Errors**: The setup script automatically configures Web Origins. If issues persist, check the browser console and ensure `http://localhost:5173` is in Web Origins in Keycloak.
*   **Database Errors**: The backend automatically syncs the schema. Check backend logs for connection issues.
