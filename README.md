Neer Sathi — Emergency Drinking Water Tanker Supply Booking System
Project objective
Develop a responsive, interactive frontend application that helps residents access and manage emergency drinking water tanker bookings without relying on backend services.
Technologies used
HTML5 — structure and forms
JavaScript — booking logic, calculations, validation, interactions and page styling (styles are injected from `script.js`)
Browser localStorage — demo data storage
The project contains only `.html` and `.js` files. No React, Node.js, TypeScript, separate CSS file or JavaScript framework is used.
Main features
Homepage and tanker catalogue.
Tanker capacities: 2,000 L, 3,000 L, 5,000 L and 10,000 L, each shown with a water-tanker truck icon on wheels that grows with capacity (longer, wider tank and more axles for bigger tankers).
Sample price per tanker.
Search tanker options.
Selected-tankers page with quantity changes and removal.
Customer details and delivery address form.
Preferred delivery date and time slot.
Normal delivery: ₹0 extra charge.
Fast delivery: ₹100 extra charge.
Emergency delivery: ₹500 extra charge.
Booking confirmation and unique booking ID.
Track bookings using the booking ID (required); email is optional and, if entered, must match the booking.
Cancel pending bookings.
Admin demo login, logout and dashboard.
Admin can update booking statuses and manage tanker capacity, price and stock.
Availability on tanker cards updates immediately as tankers are selected.
Stock is reserved when a booking is confirmed and returned when it is cancelled.
Sample tanker prices
2,000 L: ₹1,200
3,000 L: ₹1,800
5,000 L: ₹2,800
10,000 L: ₹5,000
These are illustrative project values, not real supplier quotations. They can be changed from the admin dashboard.
How to run on your computer
Download and extract the ZIP file.
Open the extracted `Neer Sathi` folder in Visual Studio Code.
Install the Live Server extension if it is not already installed.
Right-click `index.html`.
Select Open with Live Server.
The website will open in your browser.
You can also open `index.html` directly in a browser, but Live Server is recommended.
Admin demonstration
Open `admin.html`.
Demo password: `admin123`.
This is only a frontend demonstration password, not secure authentication.
GitHub Pages deployment
Sign in to GitHub and create a new public repository named `neersathi`.
Extract this ZIP.
Upload all files inside the `Neer Sathi` folder to the repository root (not the ZIP file itself).
Open repository Settings → Pages.
Under Build and deployment, choose Deploy from a branch.
Select branch `main` and folder `/ (root)`.
Save and wait for GitHub Pages to publish.
Your website URL will look like `https://YOUR-USERNAME.github.io/neersathi/`.
Important limitations
This is a frontend-only educational prototype.
localStorage saves data only in the same browser profile on the same device. It does not share bookings between different users or devices.
The admin demo password is not secure authentication.
There is no real tanker dispatch, live GPS tracking, online payment, supplier connection or real-time stock verification.
Delivery date and time are requested preferences, not guaranteed appointments.
All prices and sample booking data are for demonstration only.
Do not enter real sensitive customer information.