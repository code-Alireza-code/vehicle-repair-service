# Vehicle Repair Appointment Scheduling System

A full-stack web application for managing vehicle repair appointments.

Customers can register, manage their vehicles, explore available repair services, and schedule appointments. Administrators can manage appointments, customers, vehicle models, and repair services through a dedicated administration panel.

## Features

### Customer Panel

- User registration and authentication.
- Manage personal vehicles.
- Browse available repair services.
- Book repair appointments.
- View appointment history and status.
- Cancel appointments.

### Admin Panel

- Dashboard with appointment and customer statistics.
- Manage appointments and update their statuses.
- View customer information and appointment history.
- Create, update, and deactivate vehicle models.
- Create, update, and deactivate repair services.

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- TanStack Router
- TanStack Query
- Tailwind CSS
- shadcn/ui (Base UI)
- Axios
- React Hook Form
- Zod

### Backend

- C#
- .NET 11
- ASP.NET Core Minimal APIs
- Entity Framework Core 11
- ASP.NET Core Identity
- JWT Authentication

### Database and Tools

- Microsoft SQL Server
- pnpm
- Scalar (API documentation)

## Project Structure

```text
VehicleRepairService/
├── VehicleRepairService.Api/
│   ├── Common/
│   ├── Data/
│   ├── Entities/
│   ├── Extensions/
│   ├── Features/
│   ├── Infrastructure/
│   └── Properties/
│
└── VehicleRepairService.Web/
    └── src/
        ├── components/
        ├── features/
        ├── layouts/
        ├── providers/
        ├── routes/
        └── ...
```

The repository follows a monorepo structure, keeping the frontend and backend in a single repository.

## Architecture Overview

### Frontend

- Feature-based folder structure.
- TanStack Router for file-based routing.
- TanStack Query for server-state management.
- Axios for centralized API communication and token refresh handling.
- React Context for authentication state.
- React Hook Form and Zod for form handling and validation.

### Backend

- ASP.NET Core Minimal APIs organized into feature-based endpoint groups.
- Entity Framework Core using the Code-First approach.
- Separate entity configuration classes.
- Extension methods for service registration and application configuration.
- Centralized error handling using ProblemDetails and a Result pattern.

### Database

- Microsoft SQL Server.
- ASP.NET Core Identity for user and role management.
- EF Core migrations for database schema management.

## Authentication and Security

- ASP.NET Core Identity for user management.
- JWT Bearer authentication.
- Role-based authorization with Admin and Customer roles.
- Access tokens with a 30-minute expiration.
- Refresh tokens with a 7-day expiration.
- Refresh token rotation and hashed token storage.
- Access tokens are stored in frontend memory.
- Refresh tokens are stored in HttpOnly cookies.
- Origin validation for refresh and logout endpoints.
- Rate limiting on authentication endpoints.
- ASP.NET Core User Secrets for sensitive local development configuration.

## Prerequisites

Make sure the following are installed:

- [.NET 11 SDK](https://dotnet.microsoft.com/download/dotnet/11.0)
- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)
- [Microsoft SQL Server](https://www.microsoft.com/en-us/sql-server)
- [Git](https://git-scm.com/)

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/code-Alireza-code/vehicle-repair-service.git
cd vehicle-repair-service
```

### 2. Configure the Backend

Navigate to the backend project:

```bash
cd VehicleRepairService.Api
```

Initialize User Secrets if they haven't already been initialized:

```bash
dotnet user-secrets init
```

Configure the database connection string and JWT signing key:

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "YOUR_CONNECTION_STRING"
dotnet user-secrets set "Jwt:SecretKey" "YOUR_BASE64_ENCODED_SECRET_KEY"
dotnet user-secrets set "Admin:Username" "YOUR_Admin_Account_username"
dotnet user-secrets set "Admin:Password" "YOUR_Admin_Account_password"
```

The JWT signing key should be a randomly generated 256-bit (32-byte) key encoded in Base64.

You can generate one using:

```bash
openssl rand -base64 32
```

### 3. Apply Database Migrations

Make sure SQL Server is running and accessible through the configured connection string.

Apply the existing EF Core migrations:

```bash
dotnet ef database update
```

If the EF Core CLI is not installed:

```bash
dotnet tool install --global dotnet-ef
```

### 4. Start the Backend

```bash
dotnet run
```

The backend runs at:

```text
http://localhost:4000
```

### 5. Configure the Frontend

Open another terminal and navigate to the frontend project:

```bash
cd VehicleRepairService.Web
```

Create a `.env` file in the frontend root:

```env
VITE_API_URL=/api
VITE_BACKEND_URL=http://localhost:4000
```

### 6. Install Dependencies and Start the Frontend

```bash
pnpm install
pnpm dev
```

The frontend runs at:

```text
http://localhost:3000
```

## Configuration Reference

| Configuration                         | Description                                    |
| ------------------------------------- | ---------------------------------------------- |
| `ConnectionStrings:DefaultConnection` | SQL Server connection string                   |
| `Jwt:SecretKey`                       | Base64-encoded JWT signing key                 |
| `Jwt:Issuer`                          | JWT issuer                                     |
| `Jwt:Audience`                        | JWT audience                                   |
| `Jwt:AccessTokenExpirationMinutes`    | Access token lifetime                          |
| `Jwt:RefreshTokenExpirationDays`      | Refresh token lifetime                         |
| `Admin:Username`                      | Admin username                                 |
| `Admin:Password`                      | Admin password                                 |
| `Cors:AllowedOrigin`                  | Allowed frontend origin                        |
| `VITE_API_URL`                        | Frontend API base URL                          |
| `VITE_BACKEND_URL`                    | Backend URL used by the Vite development proxy |

Non-sensitive backend settings can be configured in `appsettings.json`. Sensitive values should be stored in User Secrets during local development.

## API Documentation

The backend uses Scalar for interactive API documentation.

When the backend is running, access the documentation at:

[http://localhost:4000/scalar](http://localhost:4000/scalar)
