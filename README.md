# 🎮 Questlog

Questlog is a game tracking application built with **React, TypeScript and Vite**.

The application allows users to manage their personal game collection, track their progress and organize games based on their current playing status.

This project was developed as part of my Frontend Developer education at Medieinstitutet.

---

## 📸 Demo / Screenshots

**Live Demo:** https://gamelist-crested.vercel.app/

**GitHub Repository:** https://github.com/Crestedgaming/gamelist

### Header/nav
![Questlog Game Collection](./my-app/src/assets/questlog-home.png)
### Game Collection
![Questlog Game Collection](./my-app/src/assets/Screenshot%202026-11-15%20173954.png)
### Add New Game
![Questlog Game Collection](./my-app/src/assets/Screenshot%202026-11-15%20174201.png)
### Game Details
![Questlog Game Collection](./my-app/src/assets/Screenshot%202026-11-15%20174342.png)

---

## 🚀 Features

- **Game List:** Display all games retrieved from the Questlog API.
- **Status Filtering:** Filter games by Want to Play, Playing, Completed or Dropped.
- **Game Details:** View individual games with information about platform, rating, status and notes.
- **Add Games:** Add new games through a form.
- **Update Games:** Change a game's playing status.
- **Delete Games:** Remove games from the collection.
- **Navigation:** Navigate between pages using React Router.
- **Error Handling:** Display loading indicators and error messages.
- **404 Page:** Display a custom page for unknown routes.

---

## 🛠️ Tech Stack

- **React** – Component-based user interface
- **TypeScript** – Static typing
- **Vite** – Development server and build tool
- **React Router** – Client-side routing
- **CSS** – Styling and responsive layout
- **Fetch API** – Communication with the external REST API

### API

The application uses the Questlog API:

`https://questlog-api.vercel.app/api/crested`

Supported operations:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/games` | Retrieve all games |
| GET | `/games?status=playing` | Filter games by status |
| GET | `/games/:id` | Retrieve a specific game |
| POST | `/games` | Create a new game |
| PATCH | `/games/:id` | Update a game |
| DELETE | `/games/:id` | Delete a game |

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── GameCard.tsx
│   ├── GameFilter.tsx
│   └── Header.tsx
├── layouts/
│   └── MainLayout.tsx
├── pages/
│   ├── AddGamePage.tsx
│   ├── GameDetailsPage.tsx
│   ├── GamesPage.tsx
│   └── NotFoundPage.tsx
├── api.ts
├── types.ts
├── App.tsx
└── main.tsx
```

### Components

- `GameCard` – Displays information about an individual game.
- `GameFilter` – Allows users to filter games by status.
- `Header` – Provides navigation between pages.
- `MainLayout` – Shared layout for application pages.

### Pages

- `GamesPage` – Displays the game collection and status filters.
- `GameDetailsPage` – Displays details and allows updating or deleting a game.
- `AddGamePage` – Contains the form for creating new games.
- `NotFoundPage` – Handles unknown routes.

---

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the application directory:

   ```bash
   cd my-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local address displayed in the terminal.

### Production Build

```bash
npm run build
```

---

## 🧠 Key Decisions

### Component-Based Architecture

The application is divided into reusable components and separate pages to keep the code organized and maintainable.

### State Management

React's `useState` is used to manage game data, selected filters, form inputs, loading states and errors.

### API Communication

The application uses `fetch()` and `useEffect()` to retrieve game information.

POST, PATCH and DELETE requests allow users to modify their game collection.

### Routing

React Router is used for navigation, including dynamic routes for individual game details.

---

## ♿ Accessibility

- Semantic HTML elements
- Labels for form inputs
- Descriptive alternative text for game cover images
- Navigation using React Router links
- Native buttons and form controls

---

## 🧪 Testing

Unit and integration tests are written with **Vitest** and **React Testing Library**. E2E tests are written with **Cypress**.

### How to run the tests

Run all commands from `my-app`, after `npm install`.

**All unit and integration tests:**

```bash
npx vitest run --project unit
```

**Only the unit tests:**

```bash
npx vitest run --project unit formToGame getGamesUrl
```

**Only the integration tests:**

```bash
npx vitest run --project unit GamesPage AddGamePage
```

**E2E tests** (start the app first, then run Cypress in a second terminal):

```bash
npm run dev
```

```bash
npx cypress run --e2e
```

Use `npm run cy:open` to watch the E2E tests in the browser instead.

### Test table

| Test file | Type | What is tested | What is mocked |
|---|---|---|---|
| `getGamesUrl.test.js` | Unit | The URL has no status query when the filter is "all" | Nothing |
| `formToGame.test.js` | Unit | Rating becomes a number, empty fields become `null`, invalid ratings throw an error | Nothing |
| `GamesPage.test.jsx` | Integration | The list shows games from the API | `fetch` |
| `GamesPage.test.jsx` | Integration | An error message is shown when the API fails | `fetch` |
| `AddGamePage.test.jsx` | Integration | The form sends the new game with POST and returns to the list | `fetch` and `useNavigate` |
| `questlog.cy.js` | E2E | Game list, status filter, adding a game, required fields and the 404 page | API requests via `cy.intercept` |
| `questlog.cy.js` | E2E | Error messages on server error 500, when loading and saving games | API requests via `cy.intercept` |

### Bug found with unit tests

**Failing tests** (in `my-app/__tests__/formToGame.test.js`):

- `throws if rating is not a number`
- `throws if rating is above 5`

Both failed with `AssertionError: expected [Function] to throw an error`.

![Two failing formToGame tests](./docs/testing/failing-test-formToGame-test.png)

**Cause:** `formToGame` accepted invalid ratings. The rating `"abc"` became `NaN`, and `"10"` was allowed even though the highest rating is 5.

**Fix:** `formToGame` now throws `Invalid rating` if the rating is not a number between 0 and 5. An empty rating is still allowed and becomes `null`. In `AddGamePage`, the call to `formToGame` was moved inside the `try` block, so the user sees an error message if it throws.

**Result:** All `formToGame` tests pass after the fix.

![All formToGame tests passing after the fix](./docs/testing/all-test-pass.png)

### Passing test suites

**Unit tests:** `getGamesUrl` (the `formToGame` tests are shown above)

![getGamesUrl unit test passing](./docs/testing/getGameUrl-test.png)

**Integration tests:**

<!-- TODO: replace with a new screenshot showing all 3 integration tests -->
![GamesPage integration test passing](./docs/testing/integration.png)

### Reflection

Mocking is useful when a test would otherwise depend on something I don't control such as the network or the data in the API. By mocking `fetch` my test are faster and more consistent and also does not add in any unnecessary test games into my actual project. It also let me test situations that are hard to trigger on purpose, such as the API failing. Mocking is not suitable for simple functions like `formToGame`, because then I would be testing the mock instead of my own code. Too much mocking is also a risk because if the real API changes, my mocked tests can still pass even though the app is broken. I used Claude as an AI assistant to suggest what to test, explain errors and find gaps in my code. AI made some of the work faster and helped with suggestions for what to write tests on.

---

## 📚 What I Learned

During this project, I practiced:

- Building a multi-page experience using React Router
- Working with dynamic URL parameters using `useParams()`
- Fetching and displaying data from a REST API
- Implementing CRUD operations
- Managing state with React hooks
- Creating controlled forms
- Handling asynchronous operations, loading states and errors
- Using TypeScript to define and manage data types

---

## 🔮 Future Improvements

Potential improvements include:

- More advanced game filtering and sorting
- Editing additional game information
- Improved visual design and animations
- Additional game statistics
- Search functionality

---

## 👤 Author

Created as part of the Frontend Developer program at Medieinstitutet.

**GitHub:** https://github.com/Crestedgaming
