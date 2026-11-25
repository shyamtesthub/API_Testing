import {test, request,expect} from'@playwright/test'
import fs from 'fs'
import { json } from 'stream/consumers'

function readJSON(filepath:string){
    return JSON.parse(fs.readFileSync(filepath,'utf-8'))
}


const base_URL = "https://restful-booker.herokuapp.com"

test("full API operations", async ({request})=>{

    //1. create booking
    const createBooking = readJSON("C:\\playwright\\tests\\API_Testing\\Data\\postRequest.json")
    const postBookingData = await request.post(`${base_URL}/booking`,{data:createBooking})

    const postResponse = await postBookingData.json()

    expect(postBookingData.status()).toBe(200)
    const boookingID = postResponse.bookingid
    console.log(postResponse)
    console.log(boookingID)

    //2. token generation
    const createToken = readJSON("C:\\playwright\\tests\\API_Testing\\Data\\token.json")
    const pushToken = await request.post(`${base_URL}/auth`,{data:createToken})

    const tokenResponse = await pushToken.json()
    console.log(tokenResponse)
    const token = tokenResponse.token

    //3. update [PUT]
    const updateData = readJSON("C:\\playwright\\tests\\API_Testing\\Data\\updateBooking.json")
    const pushUpdate = await request.put(`${base_URL}/booking/${boookingID}`,{headers:{
        "Content-Type" : "application/json",
        "Accept" : "application/json",
        "Cookie" : `token=${token}`
    },data:updateData})

    const updateResponce = await pushUpdate.json()
    console.log(await updateResponce)

    //4. partial update [PATCH]

    const putData = readJSON("C:\\playwright\\tests\\API_Testing\\Data\\partialUpdate.json")
    const putRequest = await request.patch(`${base_URL}/booking/${boookingID}`,{headers:{
        "Content-Type" : "application/json",
        "Accept" : "application/json",
        "Cookie" : `token=${token}`
    },
    data:putData})

    const putResponse = await putRequest.json()
    console.log(putResponse)


    //5. delete
    const deleteReq = await request.delete(`${base_URL}/booking/${boookingID}`,{headers:{
        "Content-Type" : "application/json",
        "Cookie" : `token=${token}`}
    })

    //6. again get to check

    const getResponce = await request.get(`${base_URL}/booking/${boookingID}`)
    expect(getResponce.status()).toBe(404)

    console.log("deleted")



})