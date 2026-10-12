# 🚀 Post Manager — CRUD Web Application

A full-stack **Post Management Application** that allows users to create, view, edit, and delete posts with user authentication, profile picture management, and Like/Unlike functionality. The application provides a simple and interactive platform for managing personal posts securely.

## ✨ Features

- 🔐 **User Authentication** — Register and log in to your account securely.
- 🚪 **Login & Logout** — Manage your account sessions.
- 📝 **Create Posts** — Share your thoughts, ideas, and updates.
- 📖 **Read Posts** — View posts and their content.
- ✏️ **Update Posts** — Edit existing posts whenever needed.
- 🗑️ **Delete Posts** — Remove posts you no longer need.
- ❤️ **Like & Unlike Posts** — Interact with posts using the Like/Unlike feature.
- 🖼️ **Profile Picture Management** — Upload and manage your profile picture.
- 👤 **User Profile** — Access your profile and manage your personal information.
- 📱 **Responsive Interface** — Use the application across supported screen sizes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework and routing |
| MongoDB | Database for storing application data |
| Mongoose | MongoDB object modeling |
| EJS | Server-side page rendering |
| Tailwind CSS | User interface styling |
| Multer | File and image upload handling |
| JWT | Token-based authentication |

## 📂 Project Structure

```text
post-manager/
├── back-end/
│   ├── config/
│   ├── models/
│   ├── public/
│   ├── views/
│   ├── .env                         
│   ├── .gitignore            
│   ├── app.js
│   ├── package.json
├── screenshots/
└── README.md
```

*Note: The folder structure above is illustrative. Adjust it to match your actual project.*

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Vrindapal/post-manager.git
```

### 2. Navigate to the Project Directory

```bash
cd post-manager
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root and add the required configuration:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_KEY=your_secret_key
```

Replace the placeholder values with your actual MongoDB connection string and a strong secret key. Use the port configured in your application.

**Important:** Never commit your `.env` file or expose database credentials and secret keys on GitHub.

### 5. Start the Application

Run the command configured in your `package.json`:

```bash
npm start
```

If your project uses a different start script, use the corresponding command.

Open your browser at the local URL shown in the terminal.

## 🔄 CRUD Operations

The application supports the four fundamental CRUD operations:

- **Create:** Add a new post.
- **Read:** View existing posts.
- **Update:** Edit the content of a post.
- **Delete:** Remove an existing post.

These operations help users manage their content efficiently through the application interface.

## ❤️ Like & Unlike Functionality

Users can interact with posts through the Like/Unlike feature.

- Like a post to show appreciation.
- Unlike a previously liked post.
- Keep the displayed like status synchronized with the stored post data.

## 👤 Authentication & Profile Management

The authentication system allows users to create accounts, log in, and log out. Profile picture management lets users upload and update their profile images.

Authentication and authorization should be enforced on the server to protect user accounts and restrict post modifications to authorized users.

## 📸 Project Screenshots

Add screenshots of your actual application to a `screenshots/` folder and update the image paths below.

### Home Page / Posts

![Post Manager Home Page](screenshots/home.png)

### Create or Edit Post

![Create or Edit Post](screenshots/create-edit-post.png)

### Signup

![Authentication Pages](screenshots/signup.png)

### Login

![Authentication Pages](screenshots/login.png)

## 🎯 Project Objectives

- Understand CRUD operations in a full-stack web application.
- Implement user authentication and protected actions.
- Work with MongoDB to store and retrieve application data.
- Handle image uploads and profile picture management.
- Build interactive features such as Like/Unlike.
- Improve backend development and server-side rendering skills.

## 🔮 Future Enhancements

- 💬 Add comments on posts.
- 🔍 Implement post search and filtering.
- 🔔 Add notifications for post interactions.
- 📄 Add pagination for large collections of posts.
- 🛡️ Improve validation, security, and error handling.

## 👩‍💻 Author

**Vrinda Pal**

- GitHub: [@Vrindapal](https://github.com/Vrindapal)
- LinkedIn: [Vrinda Pal](https://www.linkedin.com/in/vrinda-pal-485b04342/)

---

⭐ **If you find this project useful, consider giving the repository a star!**