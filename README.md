# Backend Journey of Purushottam Kumar

My hands-on MERN learning journey: from basic Node.js scripts to REST APIs, databases, React and Redux.

## Tech Stack

- **Backend:** Node.js, Express.js, EJS
- **Databases:** MongoDB (Mongoose), MySQL
- **Frontend:** React, Redux Toolkit, Material UI, Tailwind CSS, Vite

## Learning Path

| # | Folder | What I learned |
|---|--------|----------------|
| 1 | [`nodejs`](./nodejs) | Modules, `require`, `module.exports` |
| 2 | [`Expressdir`](./Expressdir) | Express server and basic routing |
| 3 | [`Miscellaneous`](./Miscellaneous) | GET vs POST, form handling |
| 4 | [`EJSDir`](./EJSDir) | EJS templates, path params, static files |
| 5 | [`REST`](./REST) | RESTful CRUD for posts |
| 6 | [`SqlClass`](./SqlClass) | MySQL with Express, fake data with Faker |
| 7 | [`MongoDB`](./MongoDB) | Mongoose basics |
| 8 | [`MongoDB2`](./MongoDB2) | Chat CRUD app with error handling |
| 9 | [`relationship`](./relationship) | Schema relationships, `populate`, delete middleware |
| 10 | [`Express_Routes`](./Express_Routes) | Express Router, cookies, sessions, flash messages |
| 11 | [`React`](./React) | Components, props, state, forms |
| 12 | [`Material_UI`](./Material_UI) | Weather app using MUI and OpenWeather API |
| 13 | [`Redux`](./Redux) | Todo app with Redux Toolkit |
| 14 | [`Tailwind_CSS`](./Tailwind_CSS) | Utility-first styling |

## Getting Started

**Requirements:** Node.js, npm, and MongoDB or MySQL for the database folders.

```bash
git clone https://github.com/purushottamk583/Backend_Journey_of_Purushottam_kumar.git
cd Backend_Journey_of_Purushottam_kumar
```

**Express apps** (example: `REST`):

```bash
cd REST
npm install
node index.js
```

Then open `http://localhost:8080/posts`.

**React apps** (example: Redux todo):

```bash
cd Redux/Redux-class
npm install
npm run dev
```

**Notes**

- MongoDB folders expect a local server at `mongodb://127.0.0.1:27017`.
- For `MongoDB2`, run `node init.js` once to add sample chats.
- `SqlClass` needs a `Delta_app` database (see `schema.sql`) and `npm install @faker-js/faker`.
- `Express_Routes` has no `package.json`. Install first: `npm install express ejs cookie-parser express-session connect-flash`, then run `node server.js`.

## Author

**Purushottam Kumar**, B.Tech CSE student
GitHub: [@purushottamk583](https://github.com/purushottamk583)
