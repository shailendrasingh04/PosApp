# Quick Start Guide

Get the Customer Management System up and running in minutes!

## Prerequisites Check

Before starting, verify you have the required tools:

```bash
# Check Node.js (should be v18+)
node --version

# Check npm
npm --version

# Check .NET SDK (should be 6.0+)
dotnet --version

# Check Angular CLI (should be v21+)
ng version
```

If any are missing, install them:
- **.NET Core 6 SDK**: https://dotnet.microsoft.com/download/dotnet/6.0
- **Node.js**: https://nodejs.org/
- **Angular CLI**: `npm install -g @angular/cli`

## Quick Setup (3 Steps)

### Step 1: Install Backend Dependencies

```bash
cd Backend/CustomerAPI
dotnet restore
```

### Step 2: Install Frontend Dependencies

```bash
cd Frontend
npm install
```

### Step 3: Run Both Applications

**Terminal 1 - Backend:**
```bash
cd Backend/CustomerAPI
dotnet run
```

Wait for the message: "Now listening on: http://localhost:5000"

**Terminal 2 - Frontend:**
```bash
cd Frontend
ng serve
```

Wait for the message: "Compiled successfully"

## Access the Application

Open your browser and go to: **http://localhost:4200**

You should see the Customer Management System with 2 sample customers already loaded!

## What's Next?

- Click **"Add New Customer"** to create a new customer
- Use the **search bar** to filter customers
- Click **"Export to CSV"** to download customer data
- Click **"View"** to see full customer details
- Click **"Edit"** to modify customer information

## API Documentation

Once the backend is running, access Swagger documentation at:
**http://localhost:5000/swagger**

## Troubleshooting

**Backend won't start?**
- Make sure .NET Core 6 SDK is installed: `dotnet --version`
- Check if port 5000 is already in use

**Frontend won't start?**
- Make sure Node.js is installed: `node --version`
- Make sure npm packages are installed: `npm install`
- Check if port 4200 is already in use

**Can't connect to API?**
- Ensure the backend is running on http://localhost:5000
- Check browser console for CORS errors
- Verify the API URL in [customer.service.ts](Frontend/src/app/services/customer.ts)

## Default Data

The application comes with 2 sample customers:

1. **John Doe**
   - Email: john.doe@example.com
   - Company: Acme Corporation
   - Location: New York, NY

2. **Jane Smith**
   - Email: jane.smith@example.com
   - Company: Tech Solutions Inc
   - Location: Los Angeles, CA

Feel free to add, edit, or delete these records!
