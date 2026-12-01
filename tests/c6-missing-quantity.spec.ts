
import { test, expect } from '@playwright/test';

const baseURL = 'https://api.practicesoftwaretesting.com';

test('C6 - Adding a product without quantity returns 422', async ({ request }) => {
    let cartId: string | undefined;

    try {
        const productsResponse = await request.get(
            `${baseURL}/products?page=1`
        );

        expect(productsResponse.status()).toBe(200);

        const productsBody = await productsResponse.json();
        const productId = productsBody.data[0].id;

        expect(productId).toBeTruthy();

        const createCartResponse = await request.post(
            `${baseURL}/carts`
        );

        expect(createCartResponse.status()).toBe(201);

        const cartBody = await createCartResponse.json();
        cartId = cartBody.id;

        expect(cartId).toBeTruthy();

        const cartCheck = await request.get(
            `${baseURL}/carts/${cartId}`
        );

        expect(cartCheck.status()).toBe(200);

        const response = await request.post(
            `${baseURL}/carts/${cartId}`,
            {
                headers: {
                    Accept: 'application/json'
                },
                data: {
                    product_id: productId
                }
            }
        );

        expect(response.status()).toBe(422);

        const errorBody = await response.json();

        expect(errorBody.errors).toHaveProperty('quantity');
        expect(errorBody.errors.quantity).toContain(
            'The quantity field is required.'
        );

    } finally {
        if (cartId) {
            const deleteResponse = await request.delete(
                `${baseURL}/carts/${cartId}`
            );

            expect(deleteResponse.status()).toBe(204);
        }
    }
});
