# Role-Based Company Management System

This system supports three distinct user roles: **Owner**, **Employee**, and **Super Admin**. Each role has access to specific features and dashboards for managing companies, people, permissions, documents, and requests.

---

## 🧑‍💼 Owner Features

### Company Management
- Update own profile
- Update owned company details
- Add new company
- Leave company (if part of multiple)
- Invite another owner to a company
- Manage owner invitations (view, accept, reject)

### Employee Management
- Approve/reject **employee join requests**
- Approve/reject **employee leave requests**
- Manage **employee promotion requests** (view, approve, reject)
- Manage **employee permissions** within the company

### Dashboards
- **Leave Request Dashboard** (view and act on employee resignation requests)
- **Join Request Dashboard** (view and act on employee onboarding requests)
- **Promotion Request Dashboard** (table and charts)

---

## 👨‍💻 Employee Features

- Manage personal profile
- View company profile (read-only)
- Submit promotion request
- Submit leave request
- Track promotion request status (pending, accepted, rejected)

### Pages
- **Promotion & Leave Requests Dashboard** (table and charts to track request history)

---

## 🛠️ Super Admin Features

### Company Management
- View all companies in a **Company Management Dashboard** (with charts & tables)
- Edit company profiles
- Soft or hard delete companies
- Track company compliance status
- Manage **company-specific permissions**

### Owner Management
- View all owners in an **Owner Management Dashboard** (by company)
- Add or remove owners
- Convert owner to employee
- Edit owner roles

### Employee Management
- View all employees in an **Employee Management Dashboard** (select company)
- Add or remove employees (soft or hard delete)
- Update employee details
- Approve/reject promotion requests
- Convert employee to owner

### Document Management
#### ESG Management
- ESG Documents Management Dashboard (by company and by document type)

#### Verification Management
- Verification Documents Management Dashboard (by company and by document type)

---

## 🔐 Permissions & Controls

- Owner and Super Admin can manage **company-specific permissions**
- Employees **cannot self-promote** – must request via promotion flow

---

## 🧭 Navigation

All dashboards provide filtering, search, and chart visualizations for efficient management and decision-making.

---

