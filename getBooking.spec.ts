import {test, expect, request} from '@playwright/test'

const base_URL = "https://restful-booker.herokuapp.com/booking"

// test("get booking with booking id", async ({request})=>{
//     const bookingId = 1
//     const pushData = await await request.get(`${base_URL}/${bookingId}`)
//     const response = await pushData.json()
//     console.log(await response)

//    // expect(await response.status()).toBe(200)
//     expect(response).toHaveProperty("firstname")
// })



// test("get booking with parameter", async ({request})=>{
    
//     const pushData = await request.get(base_URL,{params:{
//         firstname:'shyam09',
//         lastname:'powalekar'}})
    
//     const response = await pushData.json()
//     console.log(response)
    
// })


test("get all bookings ids", async ({request})=>{  
    const bookingId = 1
    const pushData = await await request.get(`${base_URL}`)
    const response = await pushData.json()
    console.log(await response)

   // expect(await response.status()).toBe(200)
    //expect(response).toHaveProperty("firstname")
})