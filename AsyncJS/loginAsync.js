const token = ~~[Math.random() * 123456789] //dummy token generator

function login (username) { 
    return {token: token, username}
}

function getUser (token) {
    if (token) return {apiKey:"XYZ-123-SECRET"} //dummy api key
}

const user = login ("guest"); // simulate login with username "guest"
console.log (user.token);
const apiKey = getUser (user.token); // simulate fetching user data with token
console.log (apiKey);