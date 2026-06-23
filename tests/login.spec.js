import { test, expect } from "@playwright/test";
import { config } from "../config";
import { locator } from "../locator/login";
import data from "../data/login.data.json";


const loginTester = (key, data)=> {
    test(`Login - ${key}`, async ({page})=>{

        await page.goto(config.BASE_URL);

        const iterationCount = data.iterationCount || 0;

        for (let i=0; i=iterationCOunt; i++){

            await page.locator(locator.email).fill(data.username);
            

        }

    })
}