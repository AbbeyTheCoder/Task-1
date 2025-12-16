# ECX Task 1: Dynamic EJS Page Server

A simple server-side project that renders an **EJS template** with an external stylesheet.  
The rendered page displays dynamic content such as the author’s name, current date and time, random emojis, device type detection, and a background color that adapts to the time of day.

---

## Screenshots

<img width="1288" height="599" alt="Afternoon" src="https://github.com/user-attachments/assets/5151ff8a-ca29-4ae6-9797-f5480d57a481" />

<img width="318" height="546" alt="Evening" src="https://github.com/user-attachments/assets/f5c23b0e-6c14-46e6-849b-46a875e35f70" />

<img width="1363" height="638" alt="Morning" src="https://github.com/user-attachments/assets/f4db376f-1fce-41ba-be70-02abaa6214c6" />

---

## Features

- **EJS templating** for server-side rendering
- **External CSS stylesheet** for clean separation of styles
- Displays the **author’s name**
- Shows the **current date and time**, generated on each request
- Generates **random emojis** on every page load
- **Device detection** to determine whether the user is on:
  - Mobile
  - Desktop
- **Time-based background color**
  - Morning
  - Afternoon
  - Evening
  - Night

---

## Tech Stack

- Node.js
- EJS
- CSS

---

## Project Structure

```
Task 1/
│
├── Public/
│   └── style.css
│
├── Views/
│   └── index.ejs
│
├── server.js
├── package.json
└── README.md
```

---

## How It Works

1. The server handles incoming requests using NodeJS.
2. On each request:
   - The current date and time are generated.
   - A random set of emojis is selected.
   - The user’s device type is detected from the request headers.
   - The current time is evaluated to determine the background color.
3. All values are passed to the EJS template.
4. The page is rendered and styled using an external CSS file.

---

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate into the project directory:

   ```bash
   cd project-root
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node app.js
   ```

5. Open your browser and visit:
   ```
   http://localhost:7000
   ```

---

## Customization

- **Author Name**  
  Abbey

- **Emoji Pool**  
  ['😀', '😁', '😂', '🤣', '😃', '😄', '😅', '😆', '😉', '😊', '😋', '😎', '😍', '🥰', '🥳', '👻', '👽', '🤖', '🎃', '🎉', '🌟', '🌈', '🔥', '💖', '👍']

- **Background Colors**  
  Morning - rgb(125, 210, 212);
  Afternoon - rgb(230, 253, 17);
  Evening - rgb(250, 104, 6);

- **Styling**  
  Edit `Public/style.css` to change layout, fonts, or animations.

---

## License

This project is open-source and available under the MIT License.
