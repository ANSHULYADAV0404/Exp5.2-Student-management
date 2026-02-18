# 🚀 Quick Start Guide

## Student Management System - MVC Architecture

---

## 📋 Prerequisites

- **Node.js** v18+ ([Download](https://nodejs.org/))
- **MongoDB** (Local or [MongoDB Atlas Cloud](https://www.mongodb.com/cloud/atlas))
- **npm** (comes with Node.js)

---

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure MongoDB
Create `.env` file in root directory:

**Option A: Local MongoDB**
```env
MONGODB_URI=mongodb://localhost:27017/student_management
PORT=3000
NODE_ENV=development
```

**Option B: MongoDB Atlas (Cloud)**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student_management
PORT=3000
NODE_ENV=development
```

### Step 3: Start MongoDB (if using local)
```bash
mongod
```

### Step 4: Run Application
```bash
npm run dev
```

The application will start at **http://localhost:3000**

---

## 📁 Project Structure

```
student_management/
├── config/           # Database configuration
├── controllers/      # Business logic (CRUD operations)
├── models/          # MongoDB schemas
├── routes/          # API endpoints
├── middleware/      # Validation & error handling
├── views/           # EJS templates (HTML)
├── public/          # Static files (CSS, JS, uploads)
├── index.js         # Main entry point
├── package.json     # Dependencies
├── .env             # Environment variables
└── README.md        # Documentation
```

---

## 🎯 Core Concepts

### MVC Pattern
- **Model**: Database layer (MongoDB)
- **View**: User interface (EJS templates)
- **Controller**: Business logic

### RESTful Routes
```
GET    /students          → List all students
POST   /students          → Create student
GET    /students/:id      → View student details
PUT    /students/:id      → Update student
DELETE /students/:id      → Delete student
GET    /students/search   → Search students
```

---

## 🧪 Testing

### Create a Student
1. Click "Add Student" button
2. Fill in form with:
   - Name, Email, Roll Number
   - Course, Marks, Phone
   - Address, City, State
3. Click "Add Student"

### View Students
- Open dashboard at `/students`
- See all students in table

### Edit Student
- Click "Edit" button on any student row
- Modify fields
- Click "Update Student"

### Delete Student
- Click "Delete" button
- Confirm deletion

### Search Students
- Use search bar
- Search by name, email, or roll number

---

## 📚 Documentation

- **[README.md](README.md)** - Complete project documentation
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - MVC architecture explanation
- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - REST API documentation
- **[VIVA_ANSWERS.md](VIVA_ANSWERS.md)** - Interview questions & answers

---

## ⚙️ Environment Variables

| Variable | Description | Example |
|---|---|---|
| MONGODB_URI | Database connection string | mongodb://localhost:27017/student_management |
| PORT | Server port | 3000 |
| NODE_ENV | Environment type | development / production |

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# On Windows
# Start MongoDB from Services or
# Run: net start MongoDB

# On macOS
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

### Port 3000 Already in Use
```bash
# Change port in .env file
PORT=3001

# Or kill process on port 3000
lsof -i :3000
kill -9 <PID>
```

### Module Not Found
```bash
# Reinstall dependencies
npm install
```

### EJS Template Errors
- Ensure all `.ejs` files are in `views/` directory
- Check variable names match between controller and view
- Verify tags: `<%= %>` for output, `<% %>` for logic

---

## 🔄 Development Workflow

1. Make changes to code
2. Nodemon auto-restarts server
3. Refresh browser to see changes
4. Check console for errors

---

## 📝 Key Files to Know

| File | Purpose |
|---|---|
| `index.js` | Application entry point |
| `config/db.js` | MongoDB connection |
| `models/Student.js` | Data schema |
| `controllers/studentController.js` | CRUD logic |
| `routes/studentRoutes.js` | API endpoints |
| `views/index.ejs` | Student list template |
| `.env` | Configuration variables |

---

## 🎓 Learning Resources

### Understand MVC
1. Request enters through routes
2. Route calls appropriate controller method
3. Controller processes request
4. Controller calls model for database operations
5. Controller passes data to view
6. View renders and returns HTML

### RESTful Design
- Use HTTP methods correctly (GET, POST, PUT, DELETE)
- Use resource names (nouns) in URLs
- Status codes indicate result (200, 404, 500, etc.)

### Validation
- Client-side: HTML5 form validation
- Server-side: express-validator middleware

---

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **express-validator**: Input validation
- **ejs**: Template engine
- **dotenv**: Environment variables
- **nodemon**: Dev auto-reload

---

## 🚀 Production Deployment

Before deploying:

1. Set `NODE_ENV=production` in `.env`
2. Use MongoDB Atlas for database
3. Install security packages:
   ```bash
   npm install helmet express-rate-limit
   ```
4. Deploy to: Heroku, Railway, Render, AWS, etc.

---

## 💡 Tips

✓ Always validate input on server side  
✓ Use meaningful error messages  
✓ Keep code DRY (Don't Repeat Yourself)  
✓ Comment complex logic  
✓ Test features before committing  
✓ Use .env for sensitive data  

---

## 📞 Help & Support

For issues:
1. Check error messages in console
2. Read documentation files
3. Check VIVA_ANSWERS.md for concepts
4. Verify .env configuration

---

**Happy Coding! 🎉**
