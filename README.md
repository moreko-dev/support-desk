# Support Desk

A modern, responsive support ticket management dashboard built with React, TypeScript, Tailwind CSS, and Supabase.

Support Desk is an admin-focused application designed to simplify customer support workflows by providing a centralized environment for managing support tickets, customers, categories, conversations, and ticket activity history.

The project focuses on clean architecture, reusable components, type safety, efficient server-state management, and a practical user experience.

## Screenshots

### Dashboard

<!-- Replace with your dashboard screenshot -->

![Dashboard](./screenshots/dashboard.png)

### Ticket Management

<!-- Replace with your tickets page screenshot -->

![Ticket Management](./screenshots/tickets.png)
![Ticket Form](./screenshots/add-tickets.png)

### Ticket Details & Conversations

<!-- Replace with your ticket details screenshot -->

![Ticket Details](./screenshots/ticket-details.png)

### Customer Management

<!-- Replace with your customers page screenshot -->

![Customer Management](./screenshots/customers.png)

### Category Management

<!-- Replace with your categories page screenshot -->

![Category Management](./screenshots/categories.png)

### Responsive Design

<!-- Replace with your mobile screenshots -->

![Responsive Design](./screenshots/responsive.png)

## Features

### Authentication & Access Control

- Secure user authentication powered by Supabase Auth.
- Protected application routes.
- Admin-only access to the dashboard.
- Database-level access control using Supabase Row Level Security (RLS).

### Ticket Management

- Create, view, update, and delete support tickets.
- Assign customers and categories to tickets.
- Manage ticket priorities.
- Track and update ticket statuses.
- View detailed information for individual tickets.

### Ticket Filtering & Pagination

- Filter tickets based on available ticket attributes.
- Navigate through ticket lists using pagination.
- Combine filtering and pagination for easier ticket discovery.
- Efficiently manage large ticket lists without displaying every record at once.

### Customer Management

- Create new customers.
- View the customer list.
- Edit existing customer information.
- Delete customers.
- Associate customers with support tickets.

### Category Management

- Create and manage ticket categories.
- Edit category information.
- Delete categories.
- Organize support tickets using categories.

### Conversations

- View the conversation history associated with each ticket.
- Create new comments and messages.
- Display the initial ticket description as the first conversation entry.
- Keep ticket-related communication in one centralized location.

### Activity Logs

- Track important changes made to tickets.
- Record status changes.
- Track ticket reopening events.
- Record priority changes.
- Maintain a chronological history of ticket activities.

### User Interface

- Fully responsive layout for desktop, tablet, and mobile devices.
- Reusable UI components.
- Consistent interface across application pages.
- Form validation and user-friendly error handling.
- Loading and mutation states for asynchronous operations.

## Tech Stack

| Technology      | Purpose                                         |
| --------------- | ----------------------------------------------- |
| React           | UI development                                  |
| TypeScript      | Static typing and type safety                   |
| Tailwind CSS    | Styling and responsive design                   |
| Supabase        | Backend infrastructure and database             |
| Supabase Auth   | Authentication                                  |
| PostgreSQL      | Relational database                             |
| React Hook Form | Form management                                 |
| TanStack Query  | Server-state management, caching, and mutations |
| React Router    | Client-side routing                             |

## Architecture & Project Structure

The application follows a modular structure with a separation of responsibilities between UI components, hooks, and API operations.

The main architectural goals are:

- Keep API communication separate from UI components.
- Encapsulate reusable application logic in custom hooks.
- Use TypeScript to maintain predictable data structures.
- Separate form validation from presentation logic.
- Keep components focused on their individual responsibilities.
- Use TanStack Query to manage server state and asynchronous operations.

A simplified overview of the application layers:

```text
Pages & Components
        |
        v
   Custom Hooks
        |
        v
     API Layer
        |
        v
     Supabase
        |
        v
    PostgreSQL
```

## Database Overview

The application uses a relational PostgreSQL database managed through Supabase.

The main entities include:

- **Tickets:** Stores ticket information, status, priority, and related references.
- **Customers:** Stores customer information.
- **Categories:** Organizes tickets into different categories.
- **Comments:** Stores conversations associated with tickets.
- **Activity Logs:** Stores important ticket-related events.

Relationships between entities are managed through relational identifiers and database constraints.

Row Level Security (RLS) policies are used to enforce database access restrictions.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm, yarn, or pnpm
- A Supabase project

### Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
```

Navigate to the project directory:

```bash
cd support-desk
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root and configure your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_or_anon_key
```

Make sure your environment variables match the configuration expected by your Supabase client.

### Run the Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## Security

- Authentication is handled by Supabase Auth.
- Protected routes prevent unauthenticated access to the application.
- Row Level Security policies enforce database access restrictions.
- Sensitive credentials must be stored in environment variables.
- Service role keys must never be exposed in client-side code.

## Deployment

The application can be deployed using [Vercel](https://vercel.com/).

Configure the required environment variables in your Vercel project settings before deploying.

## Project Goals

This project was developed as a practical portfolio project to demonstrate frontend development skills and the ability to build a complete, data-driven web application.

Key learning objectives included:

- Building a real-world React application with TypeScript.
- Designing a modular and maintainable application architecture.
- Working with relational databases and backend services.
- Implementing authentication and database access control.
- Managing asynchronous server state with TanStack Query.
- Building reusable forms with React Hook Form and Zod.
- Implementing CRUD operations and data filtering.
- Developing responsive and user-friendly interfaces.

## License

This project is available for educational and portfolio purposes.
