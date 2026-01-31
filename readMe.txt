inventory-pro-api/
├── src/
│   ├── app.js                 # Express config & middleware mounting
│   ├── server.js              # Entry point & DB connection start
│   ├── config/
│   │   └── db.js              # MongoDB connection logic
│   ├── controllers/
│   │   ├── auth.controller.js # req/res for login/register
│   │   └── item.controller.js # req/res for inventory logic
│   ├── services/
│   │   ├── auth.service.js    # DB logic for users
│   │   └── item.service.js    # DB logic for inventory
│   ├── middleware/
│   │   ├── auth.middleware.js # JWT & Role checks
│   │   ├── error.middleware.js# Global error handling
│   │   └── async.middleware.js# The try/catch wrapper
│   ├── models/
│   │   ├── User.js            # User Schema
│   │   ├── Item.js            # Inventory Schema
│   │   └── AuditLog.js        # History/Tracking Schema
│   ├── routes/
│   │   ├── auth.routes.js     # Auth endpoint definitions
│   │   └── item.routes.js     # Item endpoint definitions
│   ├── utils/
│   │   ├── jwt.js             # Token generation helper
│   │   ├── email.js           # Password reset email logic
│   │   └── fileUpload.js      # Image processing helper
│   └── public/
│       └── uploads/           # Storage for item images
├── .env                       # Environment variables
├── .gitignore                 # Files to ignore
└── package.json               # Dependencies list