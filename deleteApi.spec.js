import { test, expect } from "@playwright/test";

test("Test Put API", async function({ request }) {

    const resp = await request.put("https://jsonplaceholder.typicode.com/posts/1")

    console.log(resp.status());

    expect(resp.status()).toBe(200);

})