<div align="center">
<img width="100" height="100" alt="Logo" src="https://github.com/user-attachments/assets/8a9e79c3-4272-47a9-aec0-9e7f82a28464" />
  <h1>Welcome to my Holidaze Project!</h1>
</div>

A modern and responsive accomodation booking platform built with React, TypeScript, and Bootstrap.

## Project Overview

The application provides a customer facing experience where users can discover accomodation, explore venues, and making bookings, alongside a management interface where venue managers can create and manage their venues and view associated bookings.

The application is integrated using the Noroff Holidaze API to handle authentication, user profiles, venues and bookings.

The project focuses on responsive design, usability, accessibilty, reusable components, and maintanable code.

## Features

### All Users

- Browse and search available venues
- Discover featured accomodation
- View venue details, images, ameneties, and pricing
- View venue availability through an interactive calendar
- Register as a customer or venue manager
- Login to an existing account

#### Customers

- Access a personalised customer dashboard
- Select booking dates and number of guests
- Complete a 3 step booking process
- Review booking details and total accomodation costs
- Receive booking confirmation
- View upcoming and completed bookings
- Cancel eligible upcoming bookings
- Update profile avatar and biography

#### Venue Managers

- Access a dedicated venue manager dashboard
- Create, edit, and delete own venues
- Manage venue information, images, pricing, and ameneties
- View bookings associated with owned venues
- Update profile avatar and biography

#### Additional Functionality

- Role based authentication and protected routes
- Persistent authentication using local storage
- Form validation and user feedback
- Loading, error, success, and empty states
- Booking availability and guest capacity validation
- Responsive layouts across desktop, tables, and mobile.

## Technologies Used

| Technology      | Purpose                                               |
| --------------- | ----------------------------------------------------- |
| React           | User interface                                        |
| TypeScript      | Type safety & maintainability                         |
| React Router    | Client side routing                                   |
| Bootstrap 5     | Responsive layouts and UI utilities                   |
| Bootstrap Icon  | Applicaiton icons                                     |
| CSS             | Custom styling and design system                      |
| Noroff API v2   | Authentication, venues, profiles, and bookings        |
| Figma           | WireFrame, UI/UX design, Desktop and Mobile Prototype |
| GitHub Projects | Project Planning, Roadmap                             |
| Vercel          | Application Deployment                                |

## Design and Styling

The key visual elements of Holidaze was designed to feel warm, inviting, and approachable. To achieve this, I opted for an earthy, neutral colour palette with warm brown tones and teal accents. The combination of soft visual elements and a strong accent colour creates a welcoming atmosphere while conveying a sense of trust and reliability.

**Momo Trust Display** is used for headings, while **Momo Trust Sans** is used for body text and supporting contents, creating a consistent typographic hierachy throughout the application.

The application follows a Bootstrap styling approach, using itæs responsive grid system, utility classes, and components. Custom CSS and css variables are used to maintain a consistent visual identity throughout the application while reducing unnecessary styling and improving maintainability

### Figma Design

The interface was design in Figma before development to establish a consistent visual display and user experience.

The design process includes:

- Wireframes for the main application pages
- A style guide covering colour palette, typography, and reusable components
- Interactive desktop and mobile prototypes
- User flows for visitors, customers, and venue managers

#### Figma Links

[Figma Desktop Design](https://www.figma.com/design/2GZkA2lC9ZpJcwhBqWAK7d/Holidaze?node-id=121-677&p=f")

[Figma Mobile Design](https://www.figma.com/design/2GZkA2lC9ZpJcwhBqWAK7d/Holidaze?node-id=181-953&p=f)

[Figma Style Guide](https://www.figma.com/design/2GZkA2lC9ZpJcwhBqWAK7d/Holidaze?node-id=13-49&p=f)

[Figma Wireframe](https://www.figma.com/design/2GZkA2lC9ZpJcwhBqWAK7d/Holidaze?node-id=10-2&p=f)

## Holidaze preview

### Homepage

<img width="600" height="600" alt="image" src="https://github.com/user-attachments/assets/df925628-2425-4e6a-80b4-dd0bafe2227c" />

### Venue Detail Page

<img width="600" height="600" alt="image" src="https://github.com/user-attachments/assets/6683309e-b08d-4483-92f1-74195a6dedb9" />

### Booking Page

<img width="600" height="600" alt="image" src="https://github.com/user-attachments/assets/1f65a882-b29a-4578-bd24-9997c720562b" />

## Getting Started

### Installation

1. Clone the repository

```bash
git clone https://github.com/meluhrose/Holidaze-PE2.git
```

2. Navigate to the project directory

```bash
cd holidaze
```

3. Install dependencies

```bash
nmp install
```

4. Configure enviornment variables

Create a .env file in the root directory and add your Noroff API key:

```bash
VITE_NOROFF_API_KEY = your_api_key_here
```

A valid API key can be generated by following the [Noroff API documentation](https://docs.noroff.dev/docs/v2/auth/api-key).

Do not commit your .env file to version control. Vite enviornment variables prefixed with VITE_ are exposed to client side application and must not contain private side secrets.

5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, as such:

```bash
http://localhost:5173
```

## Deployment

The application is deployed using Vercel. The required envoirnment variables must be configured in the Vercel project settings.

[Holidaze Live Site](https://holidaze-pe-2-eight.vercel.app/)

## Author

**Created By:** Mila Cacho 🤍

[Git Hub Project](https://github.com/users/meluhrose/projects/11)

## Acknowledgments

- Noroff API v2
- Google fonts for typography
- Figma for UI/UX design
- VSCode for code editor
- GitHub for hosting and project management
- Vercel for deployment
- Bootstrap icons for icons
