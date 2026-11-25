import {test, request, expect} from "@playwright/test"
import { url } from "node:inspector"

const URL = "https://api.qaautomationlabs.com/v1/auth"

test("api practise", async ({request})=>{
    
    // //1. login
    // const post1 = await request.post(`${URL}/login`,{data:{
    //     "email": "qa@demo.io",
    //     "password": "Password123"}})

    // const post1Response = await post1.json()
    // console.log(post1Response)
    // const reqID = post1Response.requestId
    // console.log("-------------------------------------------------------------------------------------------------------------------------")
    
    
    // //2. register new user
    // const register = await request.post(`${URL}/register`,{data:{
    //     "name": "shyam",
    //     "email": "shyam@gmail.com",
    //     "password": "password"}})
    
    // const registerResponcse = await register.json()
    // await expect(register.status()).toBe(201)
    // console.log(registerResponcse)
    // const id = await registerResponcse.data.id
    // console.log(id)
    // const accessToken = registerResponcse.data.accessToken
    // console.log(accessToken)



    // //3. refresh token

    // const token = await request.post(`${URL}/refresh`,{data:{"refreshToken": `${accessToken}`}})
    // const tokenResponse = await token.json()
    // console.log(tokenResponse)
    
    //4. get current user

    const postLogin = await request.post(`${URL}/login`,{data:{
        "email": "qa@demo.io",
        "password": "Password123"}})
    
        const postLoginResponse = await postLogin.json()
        console.log(postLoginResponse)
        const accessToken = await postLoginResponse.data.accessToken
        console.log(accessToken)
        
        const validate_Get = await request.get(`${URL}/me`,{headers:{Authorization : `Bearer ${accessToken}`}}) 
        const validate_GetResponse = await validate_Get.json()
        console.log(validate_GetResponse)

    
})