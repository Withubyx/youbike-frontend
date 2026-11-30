# YouBike

## Table of contents
* Introduction
* Requirements
* Project structure
* Installation
* Test 
* GitHub links

## Introduction
This frontend serves as a platform for Bike Companies and Cyclists to connect with each other.<br>
Bike Companies and Cyclists can create an account and organize Bike Rides.
Cyclists can also add their Bikes to the platform and post Comments on each others Bikes.<br>
A YouBike-API is available to serve as the backend.

## Requirements
* Node.js
* npm
* YouBike-API
* Web browser

## Project structure
* YouBike
  * src
    * components
      * bikeCard
      * bikeCommentCard
      * bikeDetail
      * bikeRideDetail
      * button
      * footer
      * formPage
      * hamburgerMenu
      * header
      * input
      * messagePage
      * navigation
      * navigationBar
    * config
      * configuration.js 
    * constants
      * bikeType.js
      * inputProps.js
      * navigationUrls.js
    * context 
      * AuthContext.jsx
      * AuthContextProvider.jsx
    * helpers
      * checkTokenExpired.js 
      * sorting.js
      * transformToScreenFormat.js
    * pages
      * bike
      * bikeRide
      * bikeRides
      * bikes
      * createBike
      * createBikeRide
      * createFreeAccount
      * home
      * myAccount
      * notFound
      * signIn
      * updateBike
      * updateBikeRide
      * userContentPage
    * App.css 
    * App.jsx
    * index.css
    * main.jsx

## Installation
* Adjust (if needed) the base url of the YouBike API (backend) in src/config/configuration.js
* Execute in the terminal:
  * npm install 
  * npm run dev
* In a browser go to http://localhost:5173 

## Test users
![test users info table](data_sql_info.png)

## GitHub links
frontend:<br>
[YouBike Frontend repository](https://github.com/Withubyx/youbike-frontend)<br>
backend:<br>
[YouBike Backend repository](https://github.com/Withubyx/youbike-backend)