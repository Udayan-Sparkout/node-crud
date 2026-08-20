
const socket = io("http://localhost:3001", { autoConnect: false });

socket.on("connect", () => {

    console.log("Connected to backend");

    console.log("My socket ID:", socket.id);

});


  
document.getElementById("registerBtn").addEventListener("click", async () => {
    const name =document.getElementById("name").value;
    console.log(name)
    const password =document.getElementById("password").value;
    try {
        const response = await axios.post("http://localhost:3001/new/create", {
            name: name,
            password: password
        });
        console.log("User created:", response.data);
        document.getElementById("response").textContent = response.data.message;
    } catch (error) {
        const result = error.response?.data;
        console.error("Registration failed:", result || error);
        document.getElementById("response").textContent =
            result?.errors || result?.message || "Could not reach backend";
    }
});



document.getElementById("loginBtn").addEventListener("click", async () => {
    const name = document.getElementById("name").value;
    const password = document.getElementById("password").value;
   try{
    const response= await axios.post("http://localhost:3001/new/login",{
        name:name,
        password:password
    })
    console.log("Login successful:", response.data,response.data.token)
    const token = response.data.token;
    localStorage.setItem("token", token);
    socket.auth = { token: token };
    socket.connect()
    document.getElementById("response").textContent = response.data.message;    
    }catch(error){
        const result = error.response?.data;
        console.error("Login failed:", result || error);
        document.getElementById("response").textContent =
            result?.errors || result?.message || "Could not reach backend"; 
    }})
   
















document
    .getElementById("submitBtn")
    .addEventListener("click", () => {

        const inputValue =
            document.getElementById("inputField").value;


        console.log("Sending:", inputValue);


        socket.emit(
            "inputted",
            inputValue
        );

    });



socket.on("replys", (data) => {

    console.log("Received:", data);


    document.getElementById("response").textContent = data;

});