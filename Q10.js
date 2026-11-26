fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch user details");
        }
        return response.json();
    })
    .then(data => {
        console.log("User Name:", data.name);
    })
    .catch(error => {
        console.log("Error occurred:", error.message);
    });