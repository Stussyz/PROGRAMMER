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
    return new Promise ((success, failed) => {
        if (!apiKey) failed ("invalid apiKey")
        setTimeout(() => {
            success ({ pic:pictures }) //dummy picture list
        }, 1500);
    });
}

// login process 1:
// async function userDisplay(){
//     const user = await login ("watashi") // simulate login with username "guest"
//     console.log (user)
// }

// login process 2: simplified
async function userDisplay(){
    try {
        const { token } = await login ("watashi") // simulate login with username "guest"
        const { apiKey } = await getUser (token)
        const { pic } = await getPictures (apiKey)
        
        console.log (`
            Token anda adalah: ${token}
            API Key anda adalah: ${apiKey}
            Picture anda adalah: ${pic}
        `);
        
    } catch (err) {
        console.log (err);
    }
}

userDisplay();