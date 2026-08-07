import { test, expect } from '@playwright/test'
import { faker } from '@faker-js/faker'

test('Cadastrar uma nova tarefa', async ({ page , request }) => {

    const Name = 'Teste 123'
    await request.delete('http://localhost:3333/helper/tasks/' + Name)

    await page.goto('http://localhost:8080');
    
    await expect(page).toHaveTitle('Gerencie suas tarefas com Mark L');
    
    const inputTask = page.locator('#newTask');
    await inputTask.fill(Name);
    
    await page.click('css=button >> text=Create');

})
