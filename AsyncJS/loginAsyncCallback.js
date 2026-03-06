// variable penampung
const token = ~~[Math.random() * 123456789] //dummy token generator
const pictures = ["pic1.jpg", "pic2.jpg", "pic3.jpg"] //dummy picture list

//function
function login (username, callback) { 
    console.log("validating user...");
    setTimeout(() => {
        callback({token, username})
    }, 500);
}

function getUser (token, callback) {
    console.log("fetching user data...");
    if (token)
    setTimeout(() => {
        callback ({apiKey:"XYZ-123-SECRET"}) //dummy api key
    }, 500);
}

function getPictures (apiKey, callback) {
    console.log("fetching user pictures...");
    if (apiKey)
    setTimeout(() => {
        callback ({pic:pictures}) //dummy picture list
    }, 500);
}

// login process with nested callback
login ("guest", function (response){; // simulate login with username "guest"
const { token } = response
getUser (token, function (response){
    const { apiKey } = response
    getPictures (apiKey, function (response){
        const { pic } = response
        console.log (pic);
        })
    })
});