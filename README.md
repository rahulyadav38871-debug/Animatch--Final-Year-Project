# Anime Recommendation Site (AniMatch)

AniMatch is a full-stack Anime Recommendation web application developed as a Final Year Project.
The application helps users discover anime by searching titles, viewing detailed information, exploring trending shows, and browsing anime based on genres.

AniMatch integrates a MySQL database to store anime data and provides a clean, responsive interface built with modern web technologies.

⸻

# Features
	-	Search anime
	-	View anime details
	-	Genre filtering
	-	Trending anime
	-	Recommendations
	-	Lists page (Watchlist, Favorites, Completed)
	-	Database integration (MySQL)

⸻

# Tech Stack
	-	Next.js (App Router)
	-	TypeScript
	-	Tailwind CSS
	-	shadcn/ui
	-	MySQL database

⸻

# Database Setup

Import the provided database file:

animatch.sql

Create database:

CREATE DATABASE animatch;

Import SQL file:

mysql -u root -p animatch < animatch.sql

⸻

# How to Run locally

Install dependencies:

npm install

Create environment file:

.env.local

Add database connection:

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=animatch

Start development server:
npm run dev

Open in browser:
http://localhost:3000

# Author

Rahul Yadav
Final Year Project