

# Backend Setup

cd backend
npm install

Create `.env` file:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Start backend:

npm run dev

Backend runs at:
http://localhost:5000

# Frontend Setup

npm install
npm run dev

Frontend runs at:
http://localhost:5173


# API Endpoints

POST /api/leads       → Create lead  
GET  /api/leads       → Get all leads  
GET  /api/leads/:id   → Get lead by ID  

# Webhook

After lead creation, webhook sends:

{
  name,
  email,
  source,
  created_at
}

Test using:
https://webhook.site

# Notes

This project demonstrates:
✔ MERN Full Stack Development
✔ REST APIs
✔ Validation
✔ Webhooks
✔ Responsive UI
