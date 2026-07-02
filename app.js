const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Static files
app.use(express.static(path.join(__dirname, "public")));

// EJS Setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Mock dashboard data
const dashboardData = {
  hotelName: "Alder Hotel",
  userName: "Alif",
  stats: [
    {
      label: "Total Revenue",
      value: "$48,920",
      change: "+12.4%",
      icon: "",
    },
    {
      label: "Occupancy Rate",
      value: "84%",
      change: "+6.2%",
      icon: "",
    },
    {
      label: "New Bookings",
      value: "326",
      change: "+18.1%",
      icon: "",
    },
    {
      label: "Guest Rating",
      value: "4.8",
      change: "+0.3",
      icon: "",
    },
  ],
  bookings: [
    {
      guest: "Kardel Sharpeye",
      room: "Deluxe King",
      checkIn: "Jul 04",
      status: "Confirmed",
      amount: "$240",
    },
    {
      guest: "Donte Panlin",
      room: "Suite Room",
      checkIn: "Jul 05",
      status: "Pending",
      amount: "$420",
    },
    {
      guest: "Razzil Darkbrew",
      room: "Superior Twin",
      checkIn: "Jul 06",
      status: "Confirmed",
      amount: "$180",
    },
  ],
};

// Routes
app.get("/", (req, res) => {
  res.render("index", { dashboardData });
});

app.get("/api/metrics", (req, res) => {
  res.json(dashboardData);
});

app.listen(PORT, () => {
  console.log(`Dashboard running at http://localhost:${PORT}`);
});
