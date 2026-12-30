# Architecture & Design

## Product architecture

A client-only Vite + React application written in JavaScript/JSX. The UI is divided into `Header`, `StudentList`, `StudentCard`, and `StudentDetails`; the selected-student and dialog-open state live in `App`. Student records are local sample data. A reusable custom `Dialog` is rendered through a React portal and manages focus, Escape, and backdrop interactions. No server, database, or external UI library is needed.

## Design direction

A contemporary university registrar workspace: calm editorial typography and warm paper tones balanced with deep ink blue, clear data hierarchy, restrained mint accents, and a bright coral highlight. The visual language is deliberately more human than a default admin template while preserving scannability and strong contrast.

- **Core principles:** Quick to scan; academic context first; clear status at a glance; humane, low-friction interaction.
- **Color philosophy:** Warm off-white canvases feel approachable; ink navy anchors institutional trust; mint signals positive progress; amber and coral convey attention without alarm.
- **Layout paradigm:** A narrow persistent navigation rail beside a flexible record workspace, with an overview band and adaptable student-card grid.
- **Signature elements:** Rounded initials portraits, compact CGPA progress tracks, and small colored status markers.
- **Interaction philosophy:** Every record is an obvious keyboard-accessible action; filtering is immediate; opening details keeps the selected student visible in a focused dialog.
- **Animation:** Short, subtle fades and slight vertical movement on cards/dialog entry; reduced-motion preference is respected.
- **Typography:** System sans-serif with a bold, compact display hierarchy and tabular numerals for academic data.
- **Brand essence:** A focused workspace for faculty to understand student progress at a glance; thoughtful, clear, dependable.
- **Brand voice:** Direct, supportive microcopy. Examples: “A closer look at this term.” “Review the details behind the progress.”
- **Wordmark & logo:** A simple academic seal-inspired tile with an abstract four-point compass mark, paired with “Northstar” and “University.”
- **Signature brand color:** Deep Atlantic ink blue.
