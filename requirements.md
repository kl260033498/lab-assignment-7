# Requirements

- Build a Vite + React application using JavaScript/JSX.
- Display university student records containing name, register number, department, CGPA, and academic status.
- Provide reusable `Header`, `StudentList`, `StudentCard`, and `StudentDetails` components, passing student data through props.
- Allow faculty to select an individual student to view the corresponding details in an interactive modal.
- Manage selected student and modal visibility with React `useState()`.
- Provide a reusable Dialog/Modal with open and close functionality.
- Close the dialog with Escape and outside/backdrop click.
- Include accessibility attributes and keyboard interaction.
- Use a custom dialog implementation rather than Radix UI or Headless UI to keep this small client-only app dependency-light and to make the required interactions and accessibility behavior explicit.
