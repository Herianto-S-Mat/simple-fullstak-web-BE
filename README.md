# Simple Fullstack Web BE

This is the backend for a simple fullstack web application. It uses a feature-sliced architecture and provides a RESTful API for managing users and posts, with authentication handled by JWT.

## Getting Started

### Prerequisites

*   Node.js (v20.11.17 or later)
*   A running PostgreSQL database instance.

### Installation and Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd simple-fullstack-web-BE
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root of the project and add the following, replacing the placeholders with your actual values:

    ```
    DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
    JWT_SECRET="your-super-secret-and-long-jwt-key"
    ```

4.  **Generate and apply migrations:**
    ```bash
    npx prisma migrate dev --name init
    ```
    This command will create the necessary tables in your database based on the `schema.prisma` file.

### Development

To run the application in development mode with hot-reloading:

```bash
npm run dev
```

The application will be available at `http://localhost:3200`. The API documentation is available at `http://localhost:3200/swagger-ui`.

### Production

To build and run the application in production mode:

1.  **Build the project:**
    ```bash
    npm run build
    ```

2.  **Start the server:**
    ```bash
    npm run start
    ```

## Authentication

This API uses JSON Web Tokens (JWT) for authentication. To access protected endpoints, you must first obtain a token by sending a `POST` request to `/api/v1/auth/login` with valid credentials.

Once you have the token, you must include it in the `Authorization` header for all subsequent requests to protected routes:

`Authorization: Bearer <your_jwt_token>`

## API Endpoints

All endpoints are prefixed with `/api/v1`.

### Auth

*   `POST /auth/register`: Register a new user.
    *   **Body**: `{ "email": "user@example.com", "password": "yourpassword" }`
*   `POST /auth/login`: Log in and receive a JWT.
    *   **Body**: `{ "email": "user@example.com", "password": "yourpassword" }`

### Posts

*   `GET /posts`: Get a paginated list of all posts.
*   `GET /posts/:id`: Get a single post by its ID.
*   `POST /posts`: Create a new post. **(Protected)**
    *   **Body**: `{ "title": "My New Post", "content": "This is the content." }`
*   `PUT /posts/:id`: Update an existing post. **(Protected)**
    *   **Body**: `{ "title": "Updated Title", "content": "Updated content." }`
*   `DELETE /posts/:id`: Delete a post. **(Protected)**

## Project Structure

```
.
├── .env                # Environment variables
├── .gitignore          # Git ignore file
├── package.json        # Project dependencies and scripts
├── prisma.config.ts    # Prisma configuration
├── README.md           # Project documentation
├── tsconfig.json       # TypeScript configuration
├── dist/               # Compiled JavaScript files
└── src/                # Source code
    ├── index.ts        # Main entry point of the application
    ├── db/
    │   └── prisma/
    │       └── schema.prisma # Prisma schema
    ├── features/
    │   ├── auth/       # Authentication feature
    │   ├── post/       # Post feature
    │   └── swagger/    # Swagger documentation
    ├── lib/
    │   └── prisma.ts   # Prisma client instance
    ├── middlewares/
    │   └── middlewareOfAuthorization.ts # JWT Authorization middleware
    ├── types/
    │   └── hono.d.ts   # Hono custom type definitions
    ├── utils/
    │   ├── jwt.ts      # JWT generation and middleware
    │   ├── openapi-content.ts
    │   └── openapi-responses.ts
    └── validators/     # Zod validators
```

## Architectural Style

This project uses a **feature-based (or feature-sliced) architecture**. In this style, the code is organized by features, such as `auth` and `post`. Each feature module contains all the necessary components for that feature, including routes, services, validation logic, and API descriptions.

**Advantages of this architecture:**

*   **Modularity and Scalability:** Each feature is a self-contained module, making it easy to add, remove, or modify features without affecting other parts of the application. This improves scalability and makes the codebase easier to maintain as it grows.
*   **Improved Developer Experience:** When working on a specific feature, developers can focus on a single directory, which contains all the relevant files. This reduces the need to navigate through a complex directory structure and improves productivity.
*   **Code Cohesion:** All related code for a feature is kept together, which increases cohesion and makes the codebase easier to understand and reason about.
*   **Team Collaboration:** Different teams or developers can work on different features simultaneously with minimal conflicts, as the code for each feature is isolated.
