# Backend API Documentation

This backend provides:
- A root health check
- An API health endpoint
- CRUD operations for `People`


## Root Endpoint

### GET `/`

**Description**  
Checks whether the backend server is running.

**Response**
- **200 OK**

```text
Backend is running
```



## API Root Endpoint
### GET `/api`

**Description**
Verifies that the API layer is running.

**Response**
- **200 OK**
```json
{
  "message": "API is running",
  "version": "1.0"
}
```


## Create a Person
### POST `/api/people`
### Request Body
```json
{
  "name": "John Doe",
  "age": 30,
  "email": "john@example.com"
}
```
### Response
- **201 Created**
- **Location Header: `/api/people/{id}`**
```json
{
  "id": 1,
  "name": "John Doe",
  "age": 30,
  "email": "john@example.com"
}
```
### Errors
- **500 Internal Server Error**

## Get All People
### GET `/api/people`
### Response
- **200 OK**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "age": 30,
    "email": "john@example.com"
  }
]
```
### Errors
- **500 Internal Server Error**


## Get Person by ID
### GET `/api/people/{id}`
### Response
- **200 OK**
```json
{
  "id": 1,
  "name": "John Doe",
  "age": 30,
  "email": "john@example.com"
}
```
### Errors
- **404 Not Found**
- **500 Internal Server Error**


## Update a Person
### PUT `/api/people/{id}`
### Request Body
```json
{
  "id": 1,
  "name": "John Updated",
  "age": 31,
  "email": "john.updated@example.com"
}
```
### Response
- **204 No Content**
### Errors
- **400 Bad Request (ID mismatch)**
- **404 Not Found**
- **500 Internal Server Error**

## Delete a Person
### DELETE `/api/people/{id}`
### Response
- **204 No Content**
### Errors
- **404 Not Found**
- **500 Internal Server Error**

<br/>

## CORS
Backend: http://localhost:3000 <br/>
Frontend: http://localhost:5173