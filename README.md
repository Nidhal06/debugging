# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## Debugging Report (React DevTools)

- Purpose: Validate component tree, props, and state behavior using React Developer Tools and fix issues found.

### Setup
- Install: React Developer Tools for your browser (Chrome/Edge/Firefox) from your extension store.
- Run the app:

```
npm install
npm start
```

Open http://localhost:3000 and the browser DevTools → React tab.

### What I Inspected
- Components: `App`, `Counter`, `TodoList`, `TodoItem`.
- Props/state: Verified `Counter` receives `initial`/`step` and uses functional updates; `TodoList` receives `todos` and passes correct props to children; `App` holds `todos` state and toggles completion.

### Issues Identified & Fixed
- Missing list key: Lists without a `key` prop cause reconciliation warnings and make DevTools tree harder to follow.
	- Fix: Add stable keys in `TodoList` map.
	- File: `src/components/TodoList.jsx`
	- Code: `{todos.map((t) => (<TodoItem key={t.id} ... />))}`

- Misaligned props between parent/child: Child expecting `text`/`completed`, parent passing mismatched names leads to `undefined` values in DevTools and UI.
	- Fix: Align prop names and pass `id`, `text`, `completed`, `onToggle` from `TodoList` to `TodoItem`.
	- Files: `src/components/TodoList.jsx`, `src/components/TodoItem.jsx`

- State updates derived from previous value: Using `setCount(count + step)` can drop updates under rapid clicks.
	- Fix: Use functional updates `setCount(c => c + step)` / `setCount(c => c - step)` for correctness.
	- File: `src/components/Counter.jsx`

### How I Verified
- React DevTools → Components: Confirmed props/state reflect the expected values when interacting (toggling todos, clicking counter buttons).
- Console: No key warnings; no prop `undefined` usage; no excessive re-renders.
- Tests: Default CRA test still passes ("Learn React" link present in `App`).

### Files Touched
- `src/App.js`: Added `Counter` and `TodoList`, introduced `todos` state and toggle handler.
- `src/components/Counter.jsx`: Counter with functional state updates.
- `src/components/TodoList.jsx`: Renders list with proper `key` and prop passing.
- `src/components/TodoItem.jsx`: Presentational item with checkbox + label.

### Tips When Using React DevTools
- Components tab: Inspect live state/props; edit props/state for quick hypotheses.
- Highlight updates: Toggle to visualize re-renders when interacting.
- Profiler tab: Record interactions to spot expensive or unnecessary re-renders.

### Next Steps (Optional)
- Add prop-types or TS to catch prop mismatches earlier.
- Add tests around todos toggle and counter behavior.
