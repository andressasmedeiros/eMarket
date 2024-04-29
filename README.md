# Installation and configuration

## Database

1. Create the database and schema in PostgreSQL:

```sql
create database emarket;
create schema base;
```

2. Insert admin user:

```sql
insert into base."user" (id_user, active, email, name, password)
values (nextval('emarket.base.user_id_seq'), true, 'admin@admin.com', 'Admin',
        '$2a$10$IvUrxRUllA/nMSzqne74F.Pi88gJdCVY.7zVKJx8dy7Icjc6TtPGC');
```

## Backend

1. Go to File > Project Structure > Project Settings > Project;
2. Download and set Java 21 as the SDK and hit OK;
3. If IntelliJ didn't detect Spring framework, go to the top right corner and click on "Edit configurations";
4. Click on the "+" sign and select "Spring Boot";
5. In the "Main class" field, select "emarket.api.EmarketApplication" and hit OK;
6. Run the application in debug mode.

## Frontend

1. Right-click the [web/package.json](web/package.json) file and select "Run 'npm install'";
2. Go to the top right corner and click on "Add Configuration";
3. Click on the "+" sign and select "npm";
4. In the "package.json" field, select "web/package.json";
5. In the "Command" field, select "start" and hit OK;
6. Run the application in run mode;
7. Login with the credentials 'admin@admin.com' and any password.
