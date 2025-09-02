# 🎓 School CRUD App

Simple CRUD application with **Node.js + Express + MySQL**.

Manage **Students** and **Courses** with full CRUD functionality.

---

## 🚀 Features
- Manage Students (Create, Read, Update, Delete)
- Manage Courses (Create, Read, Update, Delete)
- Optional: Enroll students into courses (Many-to-Many relationship)

---

## 🛠️ Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/your-username/school-crud-app.git
cd school-crud-app
````

2. **Install dependencies**

```bash
npm install
```

3. **Set up the database**

* Open `schoolDB.sql` in MySQL Workbench and run it
* Or via terminal:

```bash
mysql -u root -p < schoolDB.sql
```

4. **Update database credentials** (if needed) in `server.js`:

```js
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',       // replace with your MySQL password
  database: 'schoolDB'
});
```

5. **Start the server**

```bash
npm start
```

Server will run at: `http://localhost:3000`

---

## 📌 API Endpoints

### Students

| Method | Endpoint       | Body (JSON)                                                       | Description         |
| ------ | -------------- | ----------------------------------------------------------------- | ------------------- |
| POST   | /students      | `{ "name": "Asha Hassan", "email": "asha@example.com" }`          | Add new student     |
| GET    | /students      | None                                                              | List all students   |
| PUT    | /students/\:id | `{ "name": "Asha Updated", "email": "asha_updated@example.com" }` | Update student info |
| DELETE | /students/\:id | None                                                              | Delete a student    |

### Courses

| Method | Endpoint      | Body (JSON)                                                      | Description        |
| ------ | ------------- | ---------------------------------------------------------------- | ------------------ |
| POST   | /courses      | `{ "title": "Mathematics", "description": "Basic math course" }` | Add new course     |
| GET    | /courses      | None                                                             | List all courses   |
| PUT    | /courses/\:id | `{ "title": "Math Advanced", "description": "Updated course" }`  | Update course info |
| DELETE | /courses/\:id | None                                                             | Delete a course    |

### Optional: Enrollments (Many-to-Many)

| Method | Endpoint     | Body (JSON)                           | Description                    |
| ------ | ------------ | ------------------------------------- | ------------------------------ |
| POST   | /enrollments | `{ "student_id": 1, "course_id": 2 }` | Enroll a student into a course |

---

## 💡 Notes

* Ensure **MySQL server is running** before starting Node.js server.
* Use **Postman** or any API testing tool to interact with endpoints.
* JSON requests require header:

```
Content-Type: application/json
```

---

## 🎯 Author

Paulo Kiwalile
GitHub: [https://github.com/paulsangu7](https://github.com/paulsangu7)

