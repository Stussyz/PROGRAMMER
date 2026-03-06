// variable penampung
const token = ~~[Math.random() * 123456789] //dummy token generator
const pictures = ["pic1.jpg", "pic2.jpg", "pic3.jpg"] //dummy picture list

//function
function login (username) { 
    console.log("validating user...");
    return new Promise ((success, failed) => {
        setTimeout(() => {
            if (username != "watashi") failed("sorry wrong data")
            success({ token })
        }, 500);
    });
}

function getUser (token) {
    console.log("fetching user data...");
    return new Promise ((success, failed) => {
        if (!token) failed ("invalid token")
            setTimeout(() => {
                success ({ apiKey: "XYZ-123-SECRET" }) //dummy api key
            }, 500);
    });
}

function getPictures (apiKey) {
    console.log("fetching user pictures...");
    if (apiKey)
    setTimeout(() => {
        return ({pic:pictures}) //dummy picture list
    }, 500);
}

// login process
const user = login ("watashi") // simulate login with username "guest"
user.then (function (response) {
    const { token } = response
    getUser(token).then(function (response) {
        // console.log ({ response });
        const { apiKey } = response
        console.log (apiKey);
    }).catch(err => console.log(err));
}).catch(err => console.log(err));