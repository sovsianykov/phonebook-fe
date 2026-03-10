# Contact List PWA - Frontend Specification

## Overview

This project is the frontend for a Progressive Web Application (PWA) built with Next.js, named "Contact List". The application is designed to be fast, responsive, and maintainable, following best practices in modern React development. Authentication and backend logic are handled via NestJS.

The goal of this project is to provide users with a seamless experience to manage and interact with their contacts, including voice and video functionality, while maintaining a clean and reusable frontend architecture.

## Core Features

- **User Authentication:** Secure login and access control via NestJS.
- **Call Contacts:** Users can initiate phone calls directly by tapping a contact's phone number.
- **Camera Integration:** Users can use their device camera to capture or update a contact's avatar.
- **Voice Call Support:** The application can use the device microphone for voice calls to contacts.
- **Form Handling:** All forms are implemented using React Hook Form for optimized form state management and validation.
- **Global State Management:** Zustand is used for global state management, ensuring lightweight, reactive, and scalable state handling.
- **Create profile page
- ** use .env for baseUrl http://localhost:8080/api/v1/
- ** uri "/contacts", "auth/register", "auth/login", "logout", "me"
- ** token stored in browser httpOnly cookies
- ** example of guard from backend import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  } from '@nestjs/common';
  import { JwtService } from '@nestjs/jwt';
  import type { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
constructor(private readonly jwtService: JwtService) {}

async canActivate(context: ExecutionContext): Promise<boolean> {
const request = context.switchToHttp().getRequest<Request>();
const token = (request.cookies as Record<string, string> | undefined)?.[
'token'
];

    if (!token) {
      throw new UnauthorizedException('Not authenticated');
    }

    try {
      const payload: { sub: number; email: string } =
        await this.jwtService.verifyAsync(token);
      (request as unknown as Record<string, unknown>)['user'] = payload;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }

    return true;
}
}

## Architecture & Best Practices

- **Reusable Components:** All UI components must be designed to be reusable, composable, and maintainable. Components should follow atomic design principles where applicable.
- **Lib/API Library:** Create a dedicated `lib` folder containing an API library with an optimized request structure. Ensure proper error handling, request caching, and separation of concerns.
- **Type Safety:** Use TypeScript for all components and API interactions to improve reliability and reduce runtime errors.
- **State Management Best Practices:** Keep local component state separate from global state. Avoid overusing global stores.
- **Folder Structure:** Maintain a clear project structure separating components, hooks, utils, API calls, and pages.
- **Use react-hook-form and zod for api request

## UI & Styling

- **Mobile-First Design:** All layouts should prioritize mobile devices first, with responsive breakpoints for tablets and desktops.
- **Navigation:**
  - **Sidebar Navigation:** For main sections of the application.
  - **Bottom Navigation Bar:** For quick actions and commonly used features.
- **Consistent Styling:** Use a design system or shared style tokens to ensure consistency across components.
- **Accessibility:** Ensure components are accessible (ARIA attributes, keyboard navigation, semantic HTML).

## Technical Guidelines

- **Forms:** Implement forms using React Hook Form, leveraging validation and error handling.
- **API Calls:** Use the `lib/api` library for all backend interactions. Include proper loading, success, and error handling states.
- **Performance:**
  - Optimize images and assets.
  - Use Next.js Image component for responsive images.
  - Implement lazy loading where appropriate.
- **Testing:** Components should be unit tested using Jest and React Testing Library.
- **Code Quality:** Follow linting, formatting (Prettier), and commit standards. Use meaningful commit messages and maintain a clean git history.

## Notes for Development

- Follow best practices for reusable component design.
- Keep API requests structured and centralized in the `lib/api` library.
- Use state management patterns appropriately, separating local and global state.
- Prioritize mobile-first, responsive UI with accessible components.
- Implement sidebar and bottom navigation for a smooth and intuitive user experience.
- Ensure the application is scalable, maintainable, and testable.
