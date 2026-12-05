# GoodGround 🌱

**Make Local Change Happen.**

GoodGround is a community-driven platform designed to connect people through social events, volunteering opportunities, and meaningful community initiatives.

The platform encourages individuals to participate in local activities, organize events, and contribute to creating positive social change.

## 🌐 Live Demo

**Website:** https://good-ground-frontend.vercel.app/

## ✨ Key Features

- **Explore Events:** Discover upcoming community events and social activities.
- **Event Details:** View detailed information about events, including dates, locations, and participant information.
- **Create Events:** Authenticated users can organize and publish their own community events.
- **Join Events:** Participate in events and connect with other community members.
- **My Events:** Manage events you've created.
- **Joined Events:** Keep track of events you've registered to participate in.
- **User Authentication:** Secure authentication with Google and GitHub.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Dark Mode:** Switch between light and dark themes.

## 📸 Project Screenshots

### Home Page

<img width="1917" height="872" alt="image" src="https://github.com/user-attachments/assets/736ff15a-074f-4040-a29a-29a7bf2b1662" />


### Explore Events

<img width="1917" height="867" alt="image" src="https://github.com/user-attachments/assets/96ae19a1-1bd3-4a86-b854-00318ad705ca" />



### Event Details

<img width="1052" height="847" alt="image" src="https://github.com/user-attachments/assets/6ef3a29e-acc4-44e8-82af-50a178c3a89a" />




### Create Event That Others Can Join

<img width="1052" height="771" alt="image" src="https://github.com/user-attachments/assets/c9f0f734-3bde-4bb3-af6d-a1eecb60d61c" />
<img width="1050" height="817" alt="image" src="https://github.com/user-attachments/assets/8a74d2dd-fb9a-4ff6-bc91-36813a997303" />



## 🛠️ Technologies Used

- **Next.js** – React framework for building the application.
- **React** – Component-based user interface development.
- **TypeScript** – Type-safe application development.
- **Tailwind CSS** – Utility-first styling.
- **Better Auth** – Authentication and session management.
- **MongoDB** – Database integration through the backend.
- **Lucide React** – Icons.
- **Sonner** – Toast notifications.
- **Vercel** – Frontend deployment.

## 📦 Getting Started

Follow these instructions to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd good-ground-frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory.

Add the environment variables required by your application.

```env
BETTER_AUTH_URL=your_auth_url
MONGODB_URI=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

Add any additional API configuration required by your project.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build for Production

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## 🔐 Authentication

GoodGround uses Better Auth to provide secure user authentication.

Supported authentication providers:

- Google
- GitHub
- Email and password

Authenticated users can access protected features such as creating events and managing their participation.

## 🔗 Backend

The frontend communicates with a separate backend API for event management and other application functionality.

**Backend Repository:** YOUR_BACKEND_REPOSITORY_URL

## 🚀 Deployment

The frontend is deployed using Vercel.

---

**GoodGround — Together, we can make a difference. 🌱**
