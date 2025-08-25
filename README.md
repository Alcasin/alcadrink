# AlcaDrink 🍹

AlcaDrink is a mini web application built with **Node.js and Express** that fetches random cocktail recipes from the **TheCocktailDB Public API**.  
Users can view **alcoholic** or **non-alcoholic** drinks with their image, preparation instructions, and ingredient list.

---

## 📸 Screenshots

Alcoholic example:  
![Alcoholic Drink](public/screenshots/alcoholic.jpg)

Non-Alcoholic example:  
![Non-Alcoholic Drink](public/screenshots/non-alcoholic.jpg)

---

## 🚀 Features
- Fetches random cocktail recipes (alcoholic & non-alcoholic)  
- Displays **drink name, image, instructions, and ingredients**  
- Buttons to switch between alcoholic / non-alcoholic  
- Responsive, clean UI (Flexbox)  
- Server-side rendering with **EJS**

---

## 📚 Technologies Used
- **Node.js** (runtime)  
- **Express.js** (web framework)  
- **Axios** (HTTP client)  
- **EJS** (templating)  
- **CSS / Flexbox** (styling)

---

## 📂 Project Structure
```
alcadrink/
├── views/ # EJS templates
│   └── index.ejs
├── public/ # CSS + assets
│   ├── style.css
│   └── screenshots/
│       ├── alcoholic.jpg
│       └── non-alcoholic.jpg
├── index.js # Express server
├── package.json
└── README.md
```
---

## ⚙️ Installation & Usage
```bash
npm install
npm start
```

Then open in your browser:  
👉 http://localhost:3000

