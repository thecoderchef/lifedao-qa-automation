import { test, expect } from '@playwright/test';

test.describe('The LifeDAO Sign Up Page', () => {

  test('should display all essential elements correctly', async ({ page }) => {
    // Navigate to the Sign-Up page
    await page.goto('https://uat.thelifedao.io/app/sign-up', { 
      waitUntil: 'networkidle', 
      timeout: 90000 
    });

    // Verify main headings
    await expect(page.getByText('Join The LifeDAO')).toBeVisible();
    await expect(page.getByText('Join with an invite to become part of our global community')).toBeVisible();

    // Verify links
    await expect(page.getByRole('link', { name: 'Log In' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Request Invite' })).toBeVisible();

    // Verify invite code field and placeholder
    const inviteInput = page.getByPlaceholder('Invite code/link');
    await expect(inviteInput).toBeVisible();

    // Verify Submit button
    const submitButton = page.getByRole('button', { name: 'Submit' });
    await expect(submitButton).toBeVisible();
  });

  test('should allow entering invite code and submitting', async ({ page }) => {
    await page.goto('https://uat.thelifedao.io/app/sign-up', { 
      waitUntil: 'networkidle', 
      timeout: 90000 
    });

    const inviteCode = 'TEST-INVITE-CODE-123';

    // Enter invite code
    await page.getByPlaceholder('Invite code/link').fill(inviteCode);

    // Click Submit
    await page.getByRole('button', { name: 'Submit' }).click();

    // Optionally verify expected navigation
    await expect(page).toHaveURL(/\/verify-invite|\/onboarding|\/error/i);
  });

});
