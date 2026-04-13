# BitClap Web

A home services booking platform that connects customers with service experts for construction, renovation, and maintenance work.

## Overview

BitClap is a full-stack web application built as a Maven WAR project with a React SPA frontend. Customers can browse services, submit enquiries, track orders, and leave reviews. Admins manage orders, assign expert surveyors, update booking status, and handle enquiries through a dedicated panel.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 16, Redux, React Router v4 |
| State Management | Redux + redux-thunk + redux-promise-middleware |
| Styling | Bootstrap 4, MDB (Material Design Bootstrap), SCSS, Font Awesome, Line Awesome |
| HTTP Client | Axios |
| Build Tool | Webpack (via Create React App scripts) |
| Backend Packaging | Maven WAR (Java 1.7) |
| Frontend Build Integration | frontend-maven-plugin (Node v10.13.0, npm 6.5.0) |
| Deployment Artifact | `target/bitclap.war` |

## Project Structure

```
BitClap_web/
├── pom.xml                          # Maven build config — builds frontend + packages WAR
├── server.sh                        # Dev shortcut: runs `npm start` for the React app
├── src/
│   └── main/
│       ├── app/                     # React SPA root
│       │   ├── src/
│       │   │   ├── app/             # Redux store, actions, reducer, services, utilities
│       │   │   └── components/
│       │   │       ├── home/        # Landing page: header, service portfolios, projects, reviews
│       │   │       ├── service/     # Service detail page: FAQ, projects, reviews
│       │   │       ├── order/       # Customer order list + order detail + feedback
│       │   │       ├── cart/        # Cart / enquiry basket
│       │   │       ├── login/       # Customer login + signup
│       │   │       ├── admin/       # Admin panel: login, order management, enquiry management
│       │   │       │   ├── details/ # Order detail: info, workflow, expert assignment, work dates
│       │   │       │   ├── enquiry/ # Admin enquiry list
│       │   │       │   └── orders/  # Admin order list
│       │   │       ├── contactUs/   # Contact form + map
│       │   │       ├── help/        # Help page
│       │   │       ├── termsAndCondition/ # T&C page
│       │   │       └── view/        # Shared UI: nav, footer, dropdown, datepicker, OTP, 404
│       │   ├── config/              # Webpack and Jest config
│       │   └── package.json
│       └── webapp/                  # Maven copies React build output here before WAR packaging
└── target/
    └── bitclap.war                  # Deployable artifact
```

## Services Offered

The platform supports bookings for:

- Carpentry
- CCTV Installation
- Construction
- Electrical
- Modular Kitchen
- Painting
- Plan and Design
- Truss Work
- Plumbing
- Flooring
- Civil Work

## Application Routes

| Route | Component | Description |
|---|---|---|
| `/` | Home | Landing page with services, portfolio, reviews |
| `/service?id=<id>` | Service | Service detail, FAQ, past projects |
| `/order?id=<id>` | Order | Customer order list / order detail |
| `/cart` | Cart | Enquiry cart |
| `/login` | AdminLogin | Admin login page |
| `/admin` | Admin | Admin panel (orders + enquiry management) |
| `/admin-cart` | AdminCart | Admin enquiry list |
| `/help` | Help | Help/support page |
| `/contact` | ContactUs | Contact form |
| `/conditions` | TermsCondition | Terms & conditions |
| `*` | PageNotFound | 404 fallback |

## Key API Endpoints

All API calls target `/bitclapapi/v1` (in production, relative to `window.location.origin`; in development, `http://34.93.2.142:8080/bitclapapi/v1`).

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/services` | Fetch all services |
| GET | `/service/id/:id` | Fetch service by ID |
| GET | `/reviews` | Fetch all reviews |
| GET | `/projects` | Fetch portfolio projects |
| GET | `/orders` | Customer: fetch own orders |
| GET | `/orders/admin` | Admin: fetch all orders |
| GET | `/order/admin/id/:id` | Admin: fetch order detail |
| GET | `/enquiry` | Customer enquiries |
| GET | `/enquiry/admin` | Admin enquiry list |
| POST | `/enquiry` | Place new enquiry |
| POST | `/booking` | Confirm order (customer) |
| POST | `/booking/admin` | Confirm enquiry (admin) |
| PUT | `/booking` | Update booking |
| PUT | `/bookingstatus` | Admin: update order status |
| PUT | `/surveyortoenquiry` | Admin: assign expert to enquiry |
| DELETE | `/enquiry` | Customer: cancel enquiry |
| DELETE | `/booking` | Admin: cancel booking |
| POST | `/auth/login` | Customer login |
| POST | `/auth/admin/login` | Admin login |
| POST | `/userprofile` | Customer signup |
| GET | `/otp/mobile/:number` | Generate OTP for phone |
| GET | `/surveyor` | Fetch expert surveyors |
| POST | `/reviews` | Submit order feedback/review |

## Order Status Flow

```
placed → accepted → processing → completed
                              ↘ cancelled
```

## Authentication

- **Customer**: Login via phone + password. Auth token stored in `sessionStorage` (base64-encoded under key `q`). Username and phone number also stored in `sessionStorage`.
- **Admin**: Separate login endpoint (`/auth/admin/login`). Admin session tracked via `sessionStorage.adminLogin`.
- OTP verification is used for phone-based login flows.

## Building & Running

### Development (frontend only)

```bash
# From project root
sh server.sh
# or
npm start --prefix src/main/app
```

The React dev server proxies to the backend API at `http://34.93.2.142:8080`.

### Full Build (produces WAR)

```bash
mvn clean package
```

Maven will:
1. Install Node v10.13.0 and npm 6.5.0 into `temp/`
2. Run `npm install` inside `src/main/app`
3. Run `npm run build` to produce `src/main/app/build/`
4. Copy the build output into `src/main/webapp/`
5. Package everything as `target/bitclap.war`

### Deploy

Deploy `target/bitclap.war` to any Java Servlet container (e.g., Tomcat). The WAR context path is `bitclap`.

## Redux State Shape

```js
{
  app: {
    username: String | null,    // from sessionStorage
    showLogin: Boolean,
    reviews: [],
    projects: [],
    enquiry: []
  },
  currentService: {},
  services: [],
  admin: {
    logged: String | null       // admin session name
  },
  userProfile: null | Object
}
```

## Notes

- The frontend build is a Progressive Web App (PWA) with a service worker for offline caching.
- Vendor assets (Bootstrap, MDB, Font Awesome, Line Awesome, jQuery) are bundled into `build/vendor/` and served statically.
- The `src/pom.xml` and `src/server.sh` are duplicates of the root-level files — the root-level files are the authoritative ones used by Maven.
- Auth interceptor logic in `services.js` has a commented-out auto-logout on 401/403 — not currently active.
