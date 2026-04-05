**COMPANY**: CODTECH IT SOLUTIONS PVT.LTD

**NAME**: Tanushree K A

**INTERN ID**: CTIS6658

**DOMAIN**: FULL STACK WEB DEVELOPMENT

**DURATION**: 4 WEEKS

**MENTOR**: NEELA SANTHOSH

 # Chrome Extension for Time Tracking and Productivity Analytics Overview

The Chrome Extension for Time Tracking and Productivity Analytics is a browser-based productivity tool designed to help users monitor how much time they spend on different websites. The extension automatically tracks the time spent on each website visited in the browser and categorizes the websites into productive and unproductive groups. The collected data is stored in a backend database and visualized through an analytics dashboard.

This project aims to provide users with insights into their browsing habits and help them improve their productivity. By identifying how much time is spent on productive websites such as coding platforms and educational resources, and how much time is spent on distracting platforms like social media, users can better manage their online activity.

The system is composed of three main components: a Chrome Extension for tracking website usage, a backend server for storing user data, and a dashboard interface for displaying analytics and productivity reports.

# Features

The main features of this project include:

**Automatic Website Time Tracking**
The Chrome extension monitors the active browser tab and records how long the user spends on each website.

**Website Classification**
Websites are categorized as either productive or unproductive. For example, platforms like GitHub, Stack Overflow, and coding websites are considered productive, while social media websites such as Instagram or YouTube are categorized as unproductive.

**Backend Data Storage**
All tracked browsing data is sent to a backend server built using Node.js and Express. The data is stored in a MongoDB database, ensuring that the information is safely recorded for analysis.

**Analytics Dashboard**
A web-based dashboard displays productivity analytics in the form of charts and graphs. The dashboard helps users understand how their browsing time is distributed across different websites.

**Weekly Productivity Report**
The system calculates the total productive and unproductive time and presents a productivity summary using visual charts. This helps users evaluate their weekly browsing patterns and improve their time management.
Technologies Used

# The following technologies were used to develop the project:

Chrome Extension API – for tracking active browser tabs and monitoring website activity
JavaScript – for implementing extension logic and dashboard functionality
Node.js – for backend server development
Express.js – for building REST APIs
MongoDB – for storing website usage data
Chart.js – for generating analytics charts in the dashboard
HTML & CSS – for designing the user interface
Project Structure

# The project is organized into three main components:

**Extension Folder**
Contains the Chrome extension files such as manifest.json, background.js, and popup interface files.

**Backend Folder**
Includes the Node.js server responsible for receiving tracking data and storing it in the database.

**Dashboard Folder**
Contains the analytics interface that visualizes browsing data using charts.

# How the System Works
The Chrome extension monitors the currently active browser tab.
When the user switches tabs or navigates to a new website, the extension records the time spent on the previous website.
The recorded data is sent to the backend server through an API request.
The backend stores the information in a MongoDB database along with the website category and timestamp.
The dashboard retrieves this data from the backend and displays it using interactive charts and productivity reports.

# Conclusion

This project demonstrates how browser extensions can be used to monitor online behavior and provide meaningful insights into productivity. By combining browser tracking, backend data storage, and visual analytics, the system offers a simple yet effective solution for improving digital time management.

The extension helps users become more aware of their browsing habits and encourages them to focus on productive activities. With further improvements such as daily reports, notifications, and personalized recommendations, the system can evolve into a powerful productivity monitoring tool.

# Output 

<img width="1866" height="910" alt="Image" src="https://github.com/user-attachments/assets/fb5f67aa-444b-4536-b592-1a273f1de825" />

<img width="1876" height="868" alt="Image" src="https://github.com/user-attachments/assets/95e46f4b-337f-425c-8167-07d4dbcdfa5b" />

