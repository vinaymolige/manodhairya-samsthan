# Backend (Spring Boot) — module notes

This module is part of the Maven parent build in the repository root.

## Build and run

From the repository root:

```powershell
mvn clean package
java -jar backend/target/samsthanam-backend-1.0.0.jar
```

Or run just the backend during development:

```powershell
mvn -f backend/pom.xml spring-boot:run
```

## Runtime behavior

- The backend listens on port 8080 by default.
- The bot starts automatically as a Spring bean inside the same application context.
- The built UI is copied to `src/main/resources/static/` during the Maven build and served by Spring Boot.

## API base path

- `/api/v1`

## Useful checks

```powershell
curl http://localhost:8080/api/v1/health
```

