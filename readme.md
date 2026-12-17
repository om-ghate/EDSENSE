# ED-SENSE 🎓

**ED-SENSE** is a full-stack educational assessment and analytics web application built with the MERN stack (MongoDB, Express.js, React, Node.js). It enables students to authenticate securely, complete multi-stage assessments, visualize their performance through interactive charts, and download personalized PDF result reports.

---

## ✨ Features

* **Secure User Authentication:** Full Signup and Login workflows powered by Express, Mongoose, and backend auth routes.
* **Interactive Multi-Stage Testing:** Dynamic assessment engine driven by structured JSON datasets (`data.json` & `data10.json`) with stage overlays and modal prompts.
* **Visual Performance Analytics:** Automatic generation of graphical score breakdowns using:
  * Area Graphs (`AreaGraph.jsx`)
  * Bar Charts (`BarGraph.js`)
  * Pie Charts (`PieChart.js`)
* **Downloadable PDF Reports:** Client-side PDF report generator that compiles student details, percentage scores, overall results, and visual graphs into a clean, exportable report.
* **Persistent Data Storage:** Saves user profiles and assessment results directly to MongoDB via dedicated REST API endpoints.

---

## 🛠️ Tech Stack

* **Frontend:** React, CSS Modules, Responsive Media Queries
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (via Mongoose)
* **Data & Visualization:** JSON Question Banks, Custom Chart Components (Bar, Pie, Area), PDF Export Module

---

## 📂 Project Structure

```text
EDSENSE/
├── client/                         # React Frontend
│   ├── public/                     # Static assets & manifest
│   └── src/
│       ├── App.js                  # Root application routing
│       └── components/
│           ├── Login/              # User login UI & styles
│           ├── Main/               # Main dashboard view
│           ├── Singup/             # User registration UI & styles
│           └── Test/               # Assessment engine & analytics
│               ├── data.json       # Primary assessment question bank
│               ├── data10.json     # Secondary assessment question bank
│               ├── Graphs/         # Area, Bar, and Pie chart components
│               ├── Overlays/       # Stage transition overlays
│               └── PDF Download/   # PDF report builder & export UI
└── server/                         # Node.js / Express Backend
    ├── db.js                       # MongoDB connection setup
    ├── index.js                    # Express server entry point
    ├── .env                        # Environment variables
    ├── models/
    │   ├── user.js                 # User schema
    │   └── userResult.js           # Test results schema
    └── routes/
        ├── auth.js                 # Authentication endpoints
        ├── users.js                # User management endpoints
        └── usersResult.js          # Result submission & retrieval endpoints
