# How to Start the Backend Server

## Quick Start

### Option 1: Using Maven (Recommended)
```bash
cd backend
mvn spring-boot:run
```

### Option 2: Using the Batch File
Double-click `start-backend.bat` in the project root

### Option 3: Using IDE
1. Open the `backend` folder in IntelliJ IDEA or Eclipse
2. Find `SweetShopApplication.java`
3. Right-click and select "Run" or "Debug"

## Prerequisites

1. **Java 17** must be installed
   - Check: `java -version`

2. **Maven** must be installed (if using Maven command)
   - Check: `mvn -version`

3. **MySQL** must be running on localhost:3306
   - Check MySQL is running
   - Database will be auto-created: `sweetshop_db`
   - Default credentials: username=`root`, password=`root`
   - Update in `application.properties` if different

## Expected Output

When the backend starts successfully, you should see:
```
Started SweetShopApplication in X.XXX seconds
```

The server will be running on: **http://localhost:8080**

## Troubleshooting

### Port 8080 already in use
- Change port in `application.properties`: `server.port=8081`
- Or stop the process using port 8080

### MySQL connection error
- Ensure MySQL service is running
- Check credentials in `application.properties`
- Verify MySQL is accessible on localhost:3306

### Compilation errors
- Run: `mvn clean compile`
- Check for Java syntax errors



