import {test, request,expect} from '@playwright/test'
import fs from 'fs'


const base_URL = "https://restful-booker.herokuapp.com/booking"

test("create booking with static data", async ({request})=>{
    const payload = {
    "firstname" : "shyam",
    "lastname" : "powalekar",
    "totalprice" : 999,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-11-16",
        "checkout" : "2026-11-18"
    },
    "additionalneeds" : "Breakfast"
}

const pushedData = await request.post(base_URL,{data:payload})
const responseBody = await pushedData.json()
console.log(responseBody)

expect(pushedData.status()).toBe(200)
expect(pushedData.statusText()).toBe('OK')

expect(responseBody.bookingid).toEqual(expect.any(Number))

const booking = responseBody.booking
expect(booking).toMatchObject({"firstname" : "shyam",
    "lastname" : "powalekar",
    "totalprice" : 999,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-11-16",
        "checkout" : "2026-11-18"
    },
    "additionalneeds" : "Breakfast"})

})


// test("create booking with data from json file", async ({request})=>{
//     const JSONfile = "C:\\playwright\\tests\\API_Testing\\postRequest.json"
//     const payload = JSON.parse(fs.readFileSync(JSONfile,'utf-8'))              // converted strinf to JSON 
    
//     const pushData = (await request.post(base_URL,{data:payload}))
//     const responseBody = await pushData.json()
//     console.log(await responseBody)
    
//     expect(pushData.status())
//     expect(pushData.statusText()).toBe('OK')

//     expect(responseBody.bookingid).toEqual(expect.any(Number))

//     const booking1 = responseBody.booking
//     expect(booking1).toMatchObject({"firstname" : "shyam09",
//     "lastname" : "powalekar",
//     "totalprice" : 1500,
//     "depositpaid" : true,
//     "bookingdates" : {
//         "checkin" : "2026-11-16",
//         "checkout" : "2026-11-18"
//     },
//     "additionalneeds" : "Breakfast"})

// })