import { test, expect } from '@playwright/test'

test('teste 1 - app deve estar online', async ({ page }) => {
    
    await page.goto('http://localhost:8080');
    
})






