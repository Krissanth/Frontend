
// Get createApp function from Vue
const { createApp } = Vue;

// Create the Vue application
const app = createApp({

    // Store the application data
    data() {
        return {

            // Website Name
            siteName: "After School Activities",

            // Array containing 10 after-school lessons
            // Each lesson has a unique ID and 5 available spaces
            lessons: [
                {
                    id: 1001,
                    topic: "Mathematics",
                    location: "Hendon",
                    price: 50,
                    space: 5,
                    icon: "fa-solid fa-calculator"
                },
                {
                    id: 1002,
                    topic: "English",
                    location: "Wembley",
                    price: 45,
                    space: 5,
                    icon: "fa-solid fa-book"
                },
                {
                    id: 1003,
                    topic: "Computer Science",
                    location: "Colindale",
                    price: 70,
                    space: 5,
                    icon: "fa-solid fa-laptop-code"
                },
                {
                    id: 1004,
                    topic: "Physics",
                    location: "Finchley",
                    price: 60,
                    space: 5,
                    icon: "fa-solid fa-atom"
                },
                {
                    id: 1005,
                    topic: "Chemistry",
                    location: "Barnet",
                    price: 55,
                    space: 5,
                    icon: "fa-solid fa-flask"
                },
                {
                    id: 1006,
                    topic: "Biology",
                    location: "Edgware",
                    price: 40,
                    space: 5,
                    icon: "fa-solid fa-dna"
                },
                {
                    id: 1007,
                    topic: "Football",
                    location: "Hendon",
                    price: 35,
                    space: 5,
                    icon: "fa-solid fa-futbol"
                },
                {
                    id: 1008,
                    topic: "Music",
                    location: "Camden",
                    price: 65,
                    space: 5,
                    icon: "fa-solid fa-music"
                },
                {
                    id: 1009,
                    topic: "Art",
                    location: "Brent Cross",
                    price: 30,
                    space: 5,
                    icon: "fa-solid fa-palette"
                },
                {
                    id: 1010,
                    topic: "Geography",
                    location: "Golders Green",
                    price: 45,
                    space: 5,
                    icon: "fa-solid fa-earth-europe"
                }
            ]
        };
    }
});

// Mount the Vue application to the app div in index.html
app.mount("#app");
