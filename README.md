# Sticky Notes (React)

## Stories

1. Create a new note of the specified size at the specified position.
2. Change note size by dragging.
3. Move a note by dragging.
4. Remove a note by dragging it over a predefined "trash" zone

## Present Solution

Users can create new notes, move them around and delete them by dragging them to the bin icon (stories 1, 3 & 4).

It is a React app with the React Testing Library, Jest and Playwright libraries installed for unit, implementation and end-to-end (e2e) testing. NB: I ran out of time to write the e2e tests. The `use-immer` hook is in use to assist with updating state.
