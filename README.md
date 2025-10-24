# Simple Fullstack Web BE

This is the backend for a simple fullstack web application.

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

    Create a `.env` file in the root of the project and add the following, replacing the placeholder with your actual database connection string:

    ```
    DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
    ```

4.  **Generate initial migration:**

    Since the migration files are not stored in the repository, you'll need to generate the initial migration.

    ```bash
    npx prisma migrate dev --name init
    ```

    This will create the initial migration based on the schema and apply it to your database.

### Development

To run the application in development mode with hot-reloading:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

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

### Project Structure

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
    ├── db/             # Database related files
    │   └── prisma/
    │       └── schema.prisma # Prisma schema
    ├── features/       # Feature-based modules
    │   ├── auth/       # Authentication feature
    │   ├── post/       # Post feature
    │   └── swagger/    # Swagger documentation
    ├── lib/            # Reusable libraries
    │   └── prisma.ts   # Prisma client instance
    ├── middlewares/    # Express middlewares
    ├── types/          # Type definitions
    ├── utils/          # Utility functions
    └── validators/     # Zod validators
```

**Explanation:**

*   **`src`**: This directory contains all the source code of the application.
*   **`src/index.ts`**: The main entry point of the application.
*   **`src/db`**: This directory contains all database related files, including the Prisma schema.
*   **`src/features`**: This directory is organized by features. Each feature has its own folder containing routes, services, and validators.
*   **`src/lib`**: This directory contains reusable code, such as the Prisma client instance.
*   **`src/middlewares`**: This directory contains custom middlewares for Hono.
*   **`src/types`**: This directory contains custom type definitions.
*   **`src/utils`**: This directory contains utility functions.
*   **`src/validators`**: This directory contains Zod schemas for request validation.
*   **`dist`**: This directory contains the compiled JavaScript code.

### Architectural Style

This project uses a **feature-based (or feature-sliced) architecture**. In this style, the code is organized by features, such as `auth` and `post`. Each feature module contains all the necessary components for that feature, including routes, services, validation logic, and API descriptions.

**Advantages of this architecture:**

*   **Modularity and Scalability:** Each feature is a self-contained module, making it easy to add, remove, or modify features without affecting other parts of the application. This improves scalability and makes the codebase easier to maintain as it grows.
*   **Improved Developer Experience:** When working on a specific feature, developers can focus on a single directory, which contains all the relevant files. This reduces the need to navigate through a complex directory structure and improves productivity.
*   **Code Cohesion:** All related code for a feature is kept together, which increases cohesion and makes the codebase easier to understand and reason about.
*   **Team Collaboration:** Different teams or developers can work on different features simultaneously with minimal conflicts, as the code for each feature is isolated.