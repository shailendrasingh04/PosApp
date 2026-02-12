# Customer Management System

A full-stack customer management application built with .NET Core 6 (Web API) and Angular.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete customers
- **Extended Customer Fields**: Comprehensive customer information including:
  - Personal Information (First Name, Last Name, Email, Phone)
  - Address (Street, City, State, Zip Code, Country)
  - Business Information (Company, Notes)
- **Search & Filter**: Search customers by name, email, company, or phone
- **Pagination**: Efficient data display with configurable page sizes
- **CSV Export**: Export all customers to CSV format
- **Responsive Design**: Clean, modern UI that works on all devices

## Technology Stack

### Backend
- .NET Core 6 Web API
- Entity Framework Core 6
- SQLite Database
- CsvHelper for CSV export
- Swagger/OpenAPI documentation

### Frontend
- Angular 21
- TypeScript
- Standalone Components
- Reactive Forms
- HttpClient for API communication

## Prerequisites

Before running the application, ensure you have the following installed:

- [.NET Core 6 SDK](https://dotnet.microsoft.com/download/dotnet/6.0)
- [Node.js](https://nodejs.org/) (v18 or later)
- [Angular CLI](https://angular.io/cli) (v21 or later)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd V2
```

### 2. Backend Setup

#### Install .NET Core 6 SDK

If you haven't installed .NET Core 6 SDK yet:

**Windows:**
```bash
# Download from: https://dotnet.microsoft.com/download/dotnet/6.0
```

**macOS/Linux:**
```bash
# Follow instructions at: https://dotnet.microsoft.com/download/dotnet/6.0
```

#### Restore Packages and Run

```bash
cd Backend/CustomerAPI

# Restore NuGet packages
dotnet restore

# Build the project
dotnet build

# Run the API (starts on http://localhost:5000)
dotnet run
```

The API will be available at:
- HTTP: `http://localhost:5000`
- HTTPS: `https://localhost:5001`
- Swagger UI: `http://localhost:5000/swagger`

### 3. Frontend Setup

```bash
cd Frontend

# Install npm packages
npm install

# Run the development server (starts on http://localhost:4200)
ng serve
```

The application will be available at `http://localhost:4200`

## Usage

### Running the Application

1. **Start the Backend API**:
   ```bash
   cd Backend/CustomerAPI
   dotnet run
   ```

2. **Start the Frontend** (in a new terminal):
   ```bash
   cd Frontend
   ng serve
   ```

3. **Open your browser** and navigate to `http://localhost:4200`

### Using the Application

1. **View Customers**: The main page displays a paginated list of all customers
2. **Search**: Use the search bar to filter customers by name, email, company, or phone
3. **Add Customer**: Click "Add New Customer" to create a new customer record
4. **View Details**: Click "View" to see full customer details
5. **Edit Customer**: Click "Edit" to modify customer information
6. **Delete Customer**: Click "Delete" to remove a customer (with confirmation)
7. **Export to CSV**: Click "Export to CSV" to download all customers as a CSV file

## API Endpoints

### Customers

- `GET /api/customers` - Get paginated list of customers
  - Query params: `pageNumber`, `pageSize`, `search`
- `GET /api/customers/{id}` - Get a specific customer
- `POST /api/customers` - Create a new customer
- `PUT /api/customers/{id}` - Update a customer
- `DELETE /api/customers/{id}` - Delete a customer
- `GET /api/customers/export` - Export customers to CSV

## Project Structure

```
V2/
├── Backend/
│   └── CustomerAPI/
│       ├── Controllers/         # API Controllers
│       ├── Models/             # Data models
│       ├── Data/               # Database context
│       ├── DTOs/               # Data transfer objects
│       ├── Services/           # Business logic
│       ├── Program.cs          # Application entry point
│       ├── appsettings.json    # Configuration
│       └── CustomerAPI.csproj  # Project file
│
└── Frontend/
    └── src/
        └── app/
            ├── components/     # Angular components
            │   ├── customer-list/
            │   └── customer-form/
            ├── models/         # TypeScript interfaces
            ├── services/       # API services
            └── app.routes.ts   # Routing configuration
```

## Database

The application uses SQLite with a file-based database (`customers.db`). The database is automatically created when you first run the API.

### Sample Data

The database is seeded with 2 sample customers on first run:
- John Doe (Acme Corporation)
- Jane Smith (Tech Solutions Inc)

## Configuration

### Backend (appsettings.json)

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=customers.db"
  }
}
```

### Frontend (customer.service.ts)

```typescript
private apiUrl = 'http://localhost:5000/api/customers';
```

Change the `apiUrl` if your backend is running on a different port.

## Building for Production

### Backend

```bash
cd Backend/CustomerAPI
dotnet publish -c Release -o ./publish
```

### Frontend

```bash
cd Frontend
ng build --configuration production
```

The built files will be in `Frontend/dist/frontend`.

## Troubleshooting

### CORS Issues

If you encounter CORS errors, ensure the backend is configured to allow requests from `http://localhost:4200`:

```csharp
// Program.cs
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
```

### Port Already in Use

If port 5000 or 4200 is already in use:

**Backend**: Edit `Backend/CustomerAPI/Properties/launchSettings.json` to use different ports

**Frontend**: Run with a custom port:
```bash
ng serve --port 4201
```

## License

This project is licensed under the MIT License.

## Support

For issues or questions, please create an issue in the repository.
