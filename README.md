# LibFriend

LibFriend is a simple librarian management app (Node.js + Express + MongoDB) with a small frontend. Librarians can add/read/update/delete books. Students can only view/search books.

## Structure

backend/
- package.json
- server.js
- .env.example
- models/
  - User.js
  - Book.js
- routes/
  - auth.js
  - books.js
- middleware/
  - auth.js
- public/
  - index.html
  - register.html
  - login.html
  - librarian.html
  - student.html
  - css/
  - js/

## Setup (Windows / PowerShell)

1. Install Node.js (v16+ recommended).
2. Open PowerShell in `d:\libfriend\backend`.
3. Copy `.env.example` to `.env` and fill values (MongoDB connection string and JWT secret).

Example `.env`:

```
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.example.mongodb.net/libfriend?retryWrites=true&w=majority
JWT_SECRET=supersecretreplace
PORT=5000
```

4. Install dependencies:

```powershell
npm install
```

5. Start server:

```powershell
npm run dev
```

6. Open browser: `http://localhost:5000`

## Notes
- Use `register` to create a librarian (choose role Librarian) or student.
- Librarian dashboard is at `/librarian.html` after login.
- This project is intentionally minimal to demonstrate full CRUD with role-based access.
