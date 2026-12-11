# Users Cards

A small Next.js app that loads users from a public API and shows them as cards. Each card can be deleted, and the total number of cards is always up to date.

Built as a homework project (lesson 26) to practice React hooks, fetching data, and a component-based approach with styles.

## Features

- `/users` page that loads users from a network request when it opens
- User cards with name, email, phone and address (city, street, suite)
- A **Delete** button on every card that removes the card
- A counter at the top that shows the current number of cards
- Responsive grid layout
- Component-based structure with SCSS modules

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- TypeScript
- SCSS modules (Sass)

## Data source

Users are fetched from the free fake API [JSONPlaceholder](https://jsonplaceholder.typicode.com/):

```
GET https://jsonplaceholder.typicode.com/users
```

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (html, body, global styles)
│   ├── global.scss         # Global styles and page background
│   └── users/
│       └── page.tsx        # The /users route
├── components/
│   ├── users/              # Loads data, owns the state, delete logic, counter
│   ├── userList/           # Renders the list of cards (map)
│   └── user/               # A single user card
└── types/
    └── user.ts             # Shared TypeScript types (IUser, IAddress)
```

## How it works

```
Users          → fetches data, keeps `users` in state, has deleteUser()
  └─ UserList  → receives `users`, renders them with map()
       └─ User → renders one card, calls onDelete(user.id) on click
```

1. **Loading.** `Users` is a client component. After the first render, `useEffect` (with an empty dependency array) runs once and calls `fetch`.
2. **Two promises.** `fetch` returns a promise that resolves to a `Response` object (status, headers, body). `response.json()` returns a second promise that resolves to the actual data. That is why there are two `await`s.
3. **State.** The result is saved with `setUsers`, and React re-renders the component with the data.
4. **Passing data down.** `users` goes down through props: `Users` → `UserList` → `User`.
5. **Deleting.** `Users` has a `deleteUser(id)` function that uses `filter` to keep every user except the one with that `id`. The function is passed down as the `onDelete` prop. When the button in a card is clicked, the event goes back up through this function and the state changes.
6. **Counter.** The number of cards is simply `users.length`, so it is always up to date after every delete.

The state lives in `Users` because two places need it: the list of cards and the counter. The common parent owns the data, and the children get it through props.

## Styling

- Each component has its own `*.module.scss` file, so class names do not clash.
- Layout of the cards: CSS Grid with `repeat(auto-fill, minmax(280px, 1fr))` and `gap: 20px`. The number of columns adapts to the screen width.
- Teal page background with soft brown glows made with `radial-gradient`.
- Cards with a thin golden border and a hover effect.
- Gold gradient **Delete** buttons.

## Getting started

Requirements: Node.js and npm.

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Then open [http://localhost:3000/users](http://localhost:3000/users).

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # run ESLint
```

## What I practiced

- `useState` and `useEffect`
- `fetch`, promises and `async/await`
- Typing props and data with TypeScript interfaces
- Splitting a page into components and passing data and callbacks through props
- Rendering lists with `map` and the `key` prop
- Updating state immutably with `filter`
- CSS Grid and SCSS modules
- Git: commit, add a remote, push to GitHub
