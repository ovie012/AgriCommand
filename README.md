# Agri Command

<div align="center">
  <img width="250" height="250" alt="Logo for my Agri Command" src="./public/rounded-logo.png" />
</div>

Agri Command is a modern agricultural intelligence platform designed to simulate the operational command center of a smart farm. The project focuses on real world farm management workflows, environmental monitoring, agricultural intelligence systems, and business analytics within a single unified dashboard.

The goal of Agri Command is to demonstrate how modern frontend architecture can power complex operational platforms used in agriculture. It combines data visualization, map-based interaction, operational tracking, and simulated intelligence systems to provide a comprehensive view of farm activity.

The application is built as a professional dashboard platform with a focus on scalability, clean architecture, responsive design, and real interactive functionality.

This project was designed as a production level portfolio system that reflects how modern agriculture technology platforms operate.


## Live Application

Live URL
https://agri-command.vercel.app/

![Design preview for My Agri Command](./public/AgriCommand-Landing-Page.webp)

## Project Overview

Agri Command serves as a centralized management system where farmers, agricultural managers, and operators can monitor farm activities, track resources, manage production, and analyze operational performance.

The platform organizes agricultural operations into logical domains. Each section focuses on a specific part of farm management and provides tools that simulate real operational systems used in agriculture technology platforms.

The system is structured around five major areas:

Dashboard  
Operations  
Environment  
Intelligence  
Business  
Settings


## Core Dashboard

The dashboard acts as the command center of the entire platform. It aggregates important operational data and presents a high level overview of farm activity.

Key information displayed on the dashboard includes farm performance metrics, environmental insights, operational alerts, and activity summaries.

The dashboard layout is optimized for both desktop and mobile screens. A dedicated mobile responsive version ensures the system remains usable on smaller devices without sacrificing readability or usability.

The dashboard design focuses on quick scanning of information and clear data visualization through charts, cards, and summarized metrics.


## Operations

The operations section focuses on the day to day management of the farm.

### Farm

The farm page provides an overview of the farm profile. It stores general farm information, operational activity logs, and high level statistics related to farm size, production, and operational status.

### Fields

The fields page allows farm land to be mapped and organized into individual field units. Each field represents a specific section of the farm where crops are grown.

Interactive mapping is used to define field boundaries. Fields can store information such as assigned crops, soil characteristics, irrigation status, and area size.

### Crops

The crops page manages crop lifecycle data. Crops can be assigned to specific fields and tracked throughout their growth stages.

The system allows tracking of planting schedules, growth phases, expected harvest windows, and production projections.

### Livestock

The livestock page manages animals within the farm ecosystem. Each animal can be registered with identification information and operational records.

The system tracks health records, feeding schedules, breeding activity, and production output where applicable.


## Environment

The environment section focuses on monitoring natural conditions that influence farm productivity.

### Weather

The weather page integrates live weather data to provide real time insights into farm environmental conditions.

Weather data includes temperature, humidity, rainfall probability, and forecast trends. Charts and visual summaries help farmers anticipate weather patterns and make informed decisions.

### Irrigation

The irrigation page tracks water usage and irrigation schedules across fields. It allows monitoring of irrigation activity and helps ensure efficient water distribution.

Water consumption trends can be analyzed to optimize irrigation planning.

### Pest Monitoring

The pest monitoring page records pest and disease incidents that affect crops.

Farm operators can document affected fields, track treatment history, and monitor recurring patterns to reduce long term crop damage.


## Intelligence

The intelligence section introduces simulated advanced agricultural systems designed to represent modern agri technology capabilities.

### Digital Twin

The digital twin page provides a simulated digital model of the farm environment. It visualizes how different factors influence farm performance.

Features include soil moisture heatmaps, crop growth visualization across fields, and weather impact simulations. This page demonstrates how digital farm modeling can assist with predictive planning and environmental monitoring.

### Drone Monitor

The drone monitoring dashboard simulates aerial monitoring systems used in precision agriculture.

Drone flight paths can be scheduled and visualized. Aerial imagery is used to inspect fields and identify potential issues. NDVI vegetation index visualization is used to represent crop health variations across farm areas.


## Business

The business section focuses on the economic side of farm operations.

### Inventory

The inventory page tracks supplies and equipment used in farm production. This includes seeds, fertilizers, machinery, and other operational materials.

Low inventory alerts and stock tracking help ensure that essential resources remain available.

### Marketplace

The marketplace page simulates a farm product listing system where agricultural goods can be published and managed.

Products can be listed with details such as quantity, category, and availability.

### Finance

The finance page tracks operational expenses and revenue generated by the farm.

Financial records can include production costs, equipment purchases, crop sales, and other economic transactions. Export functionality allows financial records to be downloaded as CSV files for reporting and analysis.

### Analytics

The analytics page aggregates operational data across the platform and presents deeper insights into farm performance.

Charts and visualizations help identify trends in production, revenue, environmental conditions, and operational efficiency.


## Settings

The settings page manages system level configuration and platform preferences. It acts as the administrative control panel for adjusting application behavior and user settings.


## Key Features

Real time weather data integration  
Interactive field mapping and boundary visualization  
Crop lifecycle management  
Livestock tracking system  
Irrigation monitoring and water usage analysis  
Pest and disease monitoring records  
Digital farm twin simulation  
Drone monitoring and NDVI vegetation visualization  
Inventory and supply management  
Farm marketplace product listing  
Financial tracking with CSV export capability  
Operational analytics and reporting  
Responsive dashboard with mobile optimized layout


## Technology Stack

Frontend  
React  
TypeScript  

State Management  
Zustand  

Data Fetching  
TanStack Query  

Styling  
Tailwind CSS  
Styled Components  

Maps  
Leaflet  

Charts and Data Visualization  
Chart.js or Recharts  

Icons  
Lucide React  


## Design Principles

The project follows several important architectural principles.

Clear component separation  
Feature based folder structure  
Reusable UI components  
Predictable state management  
Responsive design across screen sizes  
Readable and maintainable code structure

The platform avoids unnecessary complexity while still reflecting real world application architecture.


## Project Purpose

Agri Command was built to demonstrate how modern frontend technologies can support complex operational systems used in agriculture technology platforms.

The project highlights architectural thinking, UI scalability, interactive data visualization, and the integration of multiple operational domains within a single dashboard application.

It represents a practical example of how software can support smarter farm management and agricultural decision making.


## Author

Ovie Emonefe