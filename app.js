// Get createApp function from Vue
const { createApp } = Vue;

// Store the URL of the hosted backend server
const BASE_URL = "https://m01001826-backend.onrender.com";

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

            // Controls whether an order is currently being submitted
            isSubmitting: false,

            // Store the selected attribute for sorting lessons
            sortBy: "topic",

            // Store the selected sorting order
            sortOrder: "ascending",

            // Store the customer's order information
            order: {
                name: "",
                phone: ""
            },

            // Array to store lessons retrieved from the backend
            lessons: []
        };
    },

    // Retrieve lessons when the Vue application is created
    created() {
        this.fetchData();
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
            return validName && validPhone && this.cart.length > 0 &&
                !this.isSubmitting;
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

        // Retrieve the lesson image from the hosted backend
getImage(lesson) {
    return BASE_URL + "/images/" + encodeURIComponent(lesson.image);
},
        // Retrieve all lessons from the backend server
        async fetchData() {

            try {

                // Create the URL for the GET request
                const url = BASE_URL + "/lessons";

                // Fetch lesson data from the backend
                let response = await fetch(url);

                // Check that the request was successful
                if (!response.ok) {
                    throw new Error("Unable to retrieve lessons!");
                }

                // Store the returned lesson data in the lessons array
                this.lessons = await response.json();

            } catch (err) {

                // Display an error if the lessons cannot be retrieved
                console.log("Error retrieving lessons: " + err.message);
                alert("Unable to load lessons. Please refresh the page.");

            }
        },
        addToCart(lesson) {
            if (lesson.space > 0 && !this.isSubmitting) {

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
            // Prevent cart changes while submitting an order
            if (this.isSubmitting) {
                return;
            }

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

        // Update the available spaces of a lesson in MongoDB
        async updateLesson(lesson) {

            // Create an object containing the updated available spaces
            let updateBody = {
                space: lesson.space
            };

            // Create the URL using the lesson's MongoDB ID
            const url = BASE_URL + "/lessons/" + lesson._id;

            // Specify the PUT request options
            const options = {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updateBody)
            };

            // Send the updated lesson information to the backend
            let response = await fetch(url, options);

            // Check that the lesson was updated successfully
            if (!response.ok) {
                throw new Error("Unable to update lesson spaces!");
            }
        },

        // Submit the customer's order
        async submitOrder() {

            // Check that the order information is valid
            if (this.canCheckout) {

                // Prevent multiple order submissions
                this.isSubmitting = true;

                // Track whether the order has been saved
                let orderSaved = false;

                try {

                    // Create an object containing the order information
                    let orderBody = {
                        name: this.order.name,
                        phone: this.order.phone,
                        lessonIDs: this.cart.slice(),
                        numberOfSpaces: this.cart.length
                    };

                    // Create the URL for the POST request
                    const url = BASE_URL + "/orders";

                    // Specify the POST request options
                    const options = {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(orderBody)
                    };

                    // Send the order to the backend server
                    let response = await fetch(url, options);

                    // Check that the order was saved successfully
                    if (!response.ok) {
                        throw new Error("Unable to save order!");
                    }

                    // Record that the order has been saved
                    orderSaved = true;

                    // Update the available spaces for each purchased lesson
                    for (let i = 0; i < this.lessons.length; i++) {

                        // Check whether the lesson was included in the order
                        if (this.cartCount(this.lessons[i]) > 0) {

                            // Save the updated spaces in MongoDB
                            await this.updateLesson(this.lessons[i]);
                        }
                    }
                    
                    // Display an order confirmation message
                    alert("Your order has been submitted successfully!");

                    // Empty the shopping cart
                    this.cart = [];

                    // Clear the customer's information
                    this.order.name = "";
                    this.order.phone = "";

                    // Return to the lessons page
                    this.displayCart = false;

                } catch (err) {

                    // Display an error if the checkout cannot be completed
                    console.log("Error submitting order: " + err.message);

                    if (orderSaved) {

                        // Prevent the saved order from being submitted again
                        this.cart = [];
                        this.order.name = "";
                        this.order.phone = "";
                        this.displayCart = false;

                        alert("Order saved, but lesson spaces could not be fully updated.");

                        // Retrieve the current lesson information
                        await this.fetchData();

                    } else {

                        alert("Unable to submit order. Please try again.");

                    }

                } finally {

                    // Allow another order to be submitted
                    this.isSubmitting = false;

                }
            }
        }
    }
});


// Mount the Vue application to the app div in index.html
app.mount("#app");
