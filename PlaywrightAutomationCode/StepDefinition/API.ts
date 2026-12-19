import { Given, Then } from "@cucumber/cucumber";
import { expect, request } from "playwright/test";
import{TestData3} from "../Files/TestData.json"

let response: any

let apiKey = "reqres_123a63cda1f448c1883661b9a94ead0c"


Given('I send a delete request', async function () {

    const baseURL = "https://reqres.in/api/users/2"

    const apiRequestContent = await request.newContext({

        baseURL: baseURL
    })

    response = await apiRequestContent.delete(baseURL, {

        headers: {

            "x-api-key": "reqres_123a63cda1f448c1883661b9a94ead0c"
        }
    })
})

Then('The response status code of delete should be {int}', async function (expectedStatusCode) {

    await expect(response.status()).toBe(expectedStatusCode)
})

Given('I send a get request', async function () {

    const baseURL = "https://reqres.in/api/users?page=2"

    const apiRequestContent = await request.newContext({

        baseURL: baseURL
    })

    response = await apiRequestContent.get(baseURL, {

        headers: {

            "x-api-key": "reqres_123a63cda1f448c1883661b9a94ead0c"
        }
    })
})

Then('The response status code of get should be {int}', async function (expectedStatusCode) {

    await expect(response.status()).toBe(expectedStatusCode)

    let responseBody = await response.json()

    console.log("Response Body of Get Request : ", responseBody)

    console.log(responseBody.page) //2

    console.log(responseBody.total) //12

    console.log(responseBody.data[0].email) //michael.lawson@reqres.in

    console.log(responseBody.data[2].email) //tobias.funke@reqres.in

    console.log(responseBody.data[2].first_name) //Tobias
})

Given('I send a post request with body', async function (requestBody: string) {

    const baseURL = "https://reqres.in/api/users"

    const apiRequestContent = await request.newContext({

        baseURL: baseURL
    })

    response = await apiRequestContent.post(baseURL, {

        headers: {

            "x-api-key": "reqres_123a63cda1f448c1883661b9a94ead0c"
        },

        data: JSON.parse(requestBody)
    })
})

Then('The response status code of post should be {int}', async function (expectedStatusCode) {

    await expect(response.status()).toBe(expectedStatusCode)

    let responseBody = await response.json()

    console.log("Response Body of post Request : ", responseBody)

    await expect(responseBody.name).toBe("Sreevani")

    console.log(responseBody.name) //Sreevani

    console.log(responseBody.job) //Test Engineer

    console.log(responseBody.id) //101
})

Given('I send a put request with body', async function (requestBody: string) {

    const inputData = [
        {
            name: TestData3.Name, job: "Senior Test Engineer",
        },
        {
            name: "Sreevani", job: "Senior Test Engineer",
        },
        {
            name: "pritisa", job: "test manager",
        }
    ]

    const baseURL = "https://reqres.in/api/users/2"

    const apiRequestContent = await request.newContext({

        baseURL: baseURL
    })

    response = await apiRequestContent.put(baseURL, {

        headers: {

            "x-api-key": "reqres_123a63cda1f448c1883661b9a94ead0c"
        },

        data: {            
            name: inputData[1].name, job: inputData[1].job, course: "Playwright"    ,
            name1: inputData[0].name, job1: inputData[0].job, course1: "Playwright"    ,
            name2: inputData[2].name, job2: inputData[2].job, course2: "Playwright"    ,        
        }
    })
})

Then('The response status code of put should be {int}', async function (expectedStatusCode) {

    await expect(response.status()).toBe(expectedStatusCode)

    let responseBody = await response.json()

    console.log("Response Body of put Request : ", responseBody)

    await expect(responseBody.name).toBe("Sreevani")

    console.log(responseBody.name) //Sreevani

    console.log(responseBody.job) //Senior Test Engineer

    console.log(responseBody.id) //101

    console.log(responseBody.course) //Playwright
})

Given('I send a patch request with body', async function (requestBody: string) {

    const baseURL = "https://reqres.in/api/users/2"

    const apiRequestContent = await request.newContext({

        baseURL: baseURL
    })

    response = await apiRequestContent.patch(baseURL, {

        headers: {

            "x-api-key": apiKey
        },

        data: JSON.parse(requestBody)
    })
})

Then('The response status code of patch should be {int}', async function (expectedStatusCode) {

    await expect(response.status()).toBe(expectedStatusCode)

    let responseBody = await response.json()

    console.log("Response Body of patch Request : ", responseBody)

    await expect(responseBody.name).toBe("Sai")

    console.log(responseBody.name) //Sai

    console.log(responseBody.job) //Senior Test Lead

    console.log(responseBody.id) //5678

     console.log(responseBody.course)//Playwright with typescript
})