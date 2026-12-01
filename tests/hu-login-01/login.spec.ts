// Copyright (c) 2024-2026 Testsmith. All rights reserved.
// See LICENSE for details.

import { test, expect } from '../fixtures';

test.describe('Login Feature', () => {

    test('Login_withValidUserCredentials_dasboardIsDisplayed', async ({ homePage, loginPage }) => {
        await homePage.openSignIn();
        await loginPage.signIn({
            email: 'customer@practicesoftwaretesting.com',
            password: 'welcome01',
        });

        await expect(loginPage.pageTitle).toContainText('My account');
    });

});