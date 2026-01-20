


class UserController {
    async user(req, res) {
        try {
            const user = [
    {
        "id": 1,
        "name": "shreya",
        "username": "Sh",
        "email": "kayalshreya1999@gmail.com",
        "address": {
            "street": "Diamond Harbour",
            "place": "Sarisha",
            "zipcode": 743368,
        },
        "phone": 1234567890,
        "company": "XYZ"
    },

    {
        "id": 2,
        "name": "amit",
        "username": "Am",
        "email": "amitroy02@gmail.com",
        "address": {
            "street": "Diamond Harbour",
            "place": "Amtala",
            "zipcode": 743369,
        },
        "phone": 7418529630,
        "company": "Wipro"
    },
    {
        "id": 3,
        "name": "anil",
        "username": "An",
        "email": "anilroy123@gmail.com",
        "address": {
            "street": "Salt Lake",
            "place": "Sector V",
            "zipcode": 742569,
        },
        "phone": 3698521471,
        "company": "TCS"
    },

    {
        "id": 4,
        "name": "rashmi",
        "username": "Ra",
        "email": "rashmibanerjee25@gmail.com",
        "address": {
            "street": "Kolkata",
            "place": "Behala",
            "zipcode": 100251,
        },
        "phone": 7891230045,
        "company": "Google"
    },

    {
        "id": 5,
        "name": "sangita",
        "username": "Sa",
        "email": "sangitachatterjee45@gmail.com",
        "address": {
            "street": "Kolkata",
            "place": "Dum Dum",
            "zipcode": 256314,
        },
        "phone": 1592634871,
        "company": "Tech Mahindra"
    },

    {
        "id": 6,
        "name": "kinshuk",
        "username": "Ki",
        "email": "kinshukkumar45@gmail.com",
        "address": {
            "street": "Kolkata",
            "place": "Damdampark",
            "zipcode": 147000,
        },
        "phone": 7908955530,
        "company": "Infosys"
    },

    {
        "id": 7,
        "name": "lalita",
        "username": "La",
        "email": "lalitakapoor12@gmail.com",
        "address": {
            "street": "Haldia",
            "place": "Manjushree",
            "zipcode": 100211,
        },
        "phone": 9874561237,
        "company": "Accenture"
    },

    {
        "id": 8,
        "name": "aishwarya Ganguly",
        "username": "Ai",
        "email": "amitroy02@gmail.com",
        "address": {
            "street": "Diamond Harbour",
            "place": "Amtala",
            "zipcode": 743369,
        },
        "phone": 2583691470,
        "company": "Zomato"
    },
    {
        "id": 9,
        "name": "Subho",
        "username": "Su",
        "email": "subhoroy123@gmail.com",
        "address": {
            "street": "Salt Lake",
            "place": "Sector IV",
            "zipcode": 111222,
        },
        "phone": 9632154879,
        "company": "Blinkit"
    },

    {
        "id": 10,
        "name": "Kriti",
        "username": "Kr",
        "email": "rkritisanon125@gmail.com",
        "address": {
            "street": "Kolkata",
            "place": "Behala",
            "zipcode": 100200,
        },
        "phone": 3210654987,
        "company": "Amazon"
    },

    {
        "id": 11,
        "name": "Harsh",
        "username": "Ha",
        "email": "harshlamachia456@gmail.com",
        "address": {
            "street": "Kolkata",
            "place": "Taratala",
            "zipcode": 133233,
        },
        "phone": 1023045689,
        "company": "Flipkart"
    },

    {
        "id": 12,
        "name": "Ajay",
        "username": "KK",
        "email": "ajaypanda245@gmail.com",
        "address": {
            "street": "Kolkata",
            "place": "Joka",
            "zipcode": 200166,
        },
        "phone": 9475222066,
        "company": "Myntra"
    },

]
            res.render("userview", {
                title: "User Page",
                user: user
            })
        }
        catch(error){
            console.log(error)
        }
        
    }
}

module.exports = new UserController();

