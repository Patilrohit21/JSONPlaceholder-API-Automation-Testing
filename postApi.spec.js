
import { test, expect } from "@playwright/test";

test("Test Post API", async function ({ request }) {

    // Send POST API request
    const resp = await request.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
            data: {
                title: "Playwright API",
                body: "Testing POST request",
                userId: 1
            }
        }
    );

    // Convert response into JSON
    const body = await resp.json();

    // Print response body
    console.log(body);

    // Verify status code
    expect(resp.status()).toBe(201);

    // Verify response title
    expect(body.title).toBe("Playwright API");

    // Verify response ID exists
    expect(body.id).toBeTruthy();

});