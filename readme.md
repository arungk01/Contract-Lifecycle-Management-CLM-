# Secure Contract Lifecycle Management (CLM) – Microservices Platform

## Project Overview
This project implements a **Secure Contract Lifecycle Management (CLM)** system using a **Spring Boot microservices architecture**.  
The system demonstrates authentication, contract management, BPMN-based workflow processing, audit logging, service discovery, centralized routing, logging, and Docker-based deployment.

All features are executed locally, and **successful execution is verified using screenshots captured from the local machine**, as shown below.

---

## Architecture Overview
The application follows a microservices-based architecture consisting of:

- Discovery Server (Eureka)
- API Gateway
- User Service
- Contract Service
- Workflow Service
- Audit Service
- MySQL Database (Dockerized)

Each service is an independent Spring Boot application and communicates using REST APIs.

---

## Login and Authentication (JWT)

The application provides a secure login mechanism using JWT-based authentication.

![Login Screen](screenshots/login.png)

After successful login, a JWT token is generated and stored in the browser.

![JWT Stored in Local Storage](screenshots/jwt.png)

---

## Dashboard

The dashboard displays high-level metrics of the system, including the total number of contracts.

![Dashboard](screenshots/dashboard.png)

---

## Contract Management

### Contract List
The contract list page displays all contracts stored in the system along with key details.

![Contract List](screenshots/contract_list.png)

### Create New Contract
Users can create a new contract by entering contract details through a modal form.

![Create Contract](screenshots/contract_save.png)

---

## Workflow Management (BPMN)

The workflow screen demonstrates a BPMN-based contract approval workflow with states such as Draft, Review, Approved, and Rejected.

![Workflow](screenshots/workflow.png)

---

## Audit Logging

All important system and business events are recorded and displayed in the audit logs page.

![Audit Logs](screenshots/audit_log.png)

---

## Logging Implementation

The backend uses SLF4J with Logback to log important business events such as contract creation.

![SLF4J Logs](screenshots/slf4j_impl.png)

---

## Dockerized Deployment

All microservices and the database are running inside Docker containers.

![Docker Containers](screenshots/dockerps.png)

---

## Service Discovery (Eureka)

The Eureka dashboard confirms that all microservices are registered and running successfully.

![Eureka Dashboard](screenshots/eureka.png)

---

## How to Run the Project

### Prerequisites
- Docker
- Docker Compose
- Python (for serving the UI)

### Start Backend Services

docker compose up --build

Start UI
python -m http.server 5500

### Access URLs

UI Application: http://localhost:5500/index.html

API Gateway: http://localhost:8080

Eureka Dashboard: http://localhost:8761

### Database Details


Database: MySQL (Dockerized)

Databases used:

userdb

contractdb

auditdb

Tables are automatically created using Hibernate and BPMN engine.

### Conclusion

This project demonstrates an end-to-end CLM system using secure microservices architecture, workflow processing, audit logging, and containerized deployment.
The screenshots above confirm successful local execution of all major features.

### Author
Arun G K