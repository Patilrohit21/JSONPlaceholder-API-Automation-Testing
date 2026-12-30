
import { test, expect } from "@playwright/test";

test("Test Get API", async function ({ request }) {

    // Send GET API request
    const resp = await request.get(
        "https://jsonplaceholder.typicode.com/posts/1"
    );

    // Print status code
    console.log("Status Code:", resp.status());

    // Convert response into JSON
    const body = await resp.json();

    // Print response body
    console.log("Response Body:", body);

    // Verify status code
    expect(resp.status()).toBe(200);

    // Verify response title
    expect(body.title).toBeTruthy();

    // Verify response ID
    expect(body.id).toBe(1);

});
