
// Get createApp function from Vue
const { createApp } = Vue;

// Create the Vue application
const app = createApp({

    // Store the application data
    data() {
        return {

            // Website Name
            siteName: "After School Activities",

            // Array to store the IDs of lessons added to the cart
            cart: [],
            // Controls whether the shopping cart page is displayed
            displayCart: false,
            // Store the selected attribute for sorting lessons
            sortBy: "topic",

            // Store the selected sorting order
            sortOrder: "ascending",
            // Store the customer's order information
            order: {
                name: "",
                phone: ""
            },
            // Array containing 10 after-school lessons and each lesson has a unique ID and 5 available spaces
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
    },
    // Computed properties used by the Vue application
    computed: {

        // Return the total number of items in the cart
        numberOfItems() {
            return this.cart.length;
        },
        // Check that the customer's name and phone number are valid
        canCheckout() {

            // Check that the name contains letters only
            let validName = /^[A-Za-z]+$/.test(this.order.name);

            // Check that the phone number contains numbers only
            let validPhone = /^[0-9]+$/.test(this.order.phone);

            // Only allow checkout when all requirements are met
            return validName && validPhone && this.cart.length > 0;
        },
        // Sort lessons using the selected attribute and order
        sortedLessons() {

            // Create a copy of the lessons array
            let lessons = this.lessons.slice();

            // Get the selected sorting options
            let sortBy = this.sortBy;
            let sortOrder = this.sortOrder;

            // Compare lessons and sort them into the selected order
            lessons.sort(function (a, b) {

                if (a[sortBy] < b[sortBy]) {
                    if (sortOrder === "ascending") {
                        return -1;
                    } else {
                        return 1;
                    }
                }

                if (a[sortBy] > b[sortBy]) {
                    if (sortOrder === "ascending") {
                        return 1;
                    } else {
                        return -1;
                    }
                }

                // Keep the same order if both values are equal
                return 0;
            });

            return lessons;
        }
    },


    // Methods used by the Vue application
    methods: {

        // Add a lesson to the shopping cart
        addToCart(lesson) {
            if (lesson.space > 0) {

                // Add the lesson ID to the cart
                this.cart.push(lesson.id);

                // Reduce available spaces by one
                lesson.space--;
            }
        },

        // Check if the lesson has available spaces
        canAddToCart(lesson) {
            return lesson.space > 0;
        },

        // Switch between the lessons page and shopping cart
        toggleCart() {
            this.displayCart = !this.displayCart;
        },

        // Count how many spaces of a lesson are in the cart
        cartCount(lesson) {
            let count = 0;

            for (let i = 0; i < this.cart.length; i++) {
                if (this.cart[i] === lesson.id) {
                    count++;
                }
            }

            return count;
        },

        // Remove one lesson from the shopping cart
        removeFromCart(lesson) {

            // Find the position of the lesson ID in the cart
            let index = this.cart.indexOf(lesson.id);

            // Check that the lesson exists in the cart
            if (index !== -1) {

                // Remove one copy of the lesson ID
                this.cart.splice(index, 1);

                // Restore one available space
                lesson.space++;

                // Return to the lessons page if the cart is empty
                if (this.cart.length === 0) {
                    this.displayCart = false;
                }
            }
        },

        // Submit the customer's order
        submitOrder() {

            // Check that the order information is valid
            if (this.canCheckout) {

                // Display an order confirmation message
                alert("Your order has been submitted successfully!");

                // Empty the shopping cart
                this.cart = [];

                // Clear the customer's information
                this.order.name = "";
                this.order.phone = "";

                // Return to the lessons page
                this.displayCart = false;
            }
        }
    }
});


// Mount the Vue application to the app div in index.html
app.mount("#app");
