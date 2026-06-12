# Employee Management System

A full-stack Employee Management System developed to manage employee details efficiently. This project provides CRUD (Create, Read, Update, Delete) operations for managing employee records with a RESTful backend API.

## 🚀 Features

* Add new employees
* View all employees
* View employee details by ID
* Update employee information
* Delete employee records
* REST API based backend
* Database integration using JPA/Hibernate

## 🛠️ Technologies Used

### Backend

* Java
* Spring Boot
* Spring Data JPA
* Hibernate
* REST API

### Database

* MySQL

### Tools

* Maven
* Postman
* Git & GitHub
* IntelliJ IDEA / Eclipse

## 📂 Project Structure

```
employee-management-system
│
├── src/main/java
│   ├── controller
│   ├── service
│   ├── repository
│   └── entity
│
├── src/main/resources
│   └── application.properties
│
└── pom.xml
```

## ⚙️ Setup and Installation

### Clone the repository

```bash
git clone https://github.com/akilan-12/employee-management-system.git
```

### Navigate to project folder

```bash
cd employee-management-system
```

### Configure Database

Update `application.properties`:

```
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Run the application

Using Maven:

```bash
mvn spring-boot:run
```

The application will start at:

```
http://localhost:8080
```

## 🔗 API Endpoints

| Method | Endpoint        | Description        |
| ------ | --------------- | ------------------ |
| GET    | /employees      | Get all employees  |
| GET    | /employees/{id} | Get employee by ID |
| POST   | /employees      | Add new employee   |
| PUT    | /employees/{id} | Update employee    |
| DELETE | /employees/{id} | Delete employee    |

## 📌 Future Enhancements

* Add authentication and authorization
* Add React frontend
* Deploy application to cloud
* Add pagination and sorting

## 👨‍💻 Author

**Akilan**

BCA Graduate | Java Full Stack Developer

Skills:
Java | Spring Boot | REST API | MySQL | React | JavaScript
