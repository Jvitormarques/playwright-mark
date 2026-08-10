import { test, expect, APIRequestContext } from '@playwright/test'
import { faker } from '@faker-js/faker'
import { NameModel } from './fixtures/task.model.js'
import { deleteByHelper, postTask } from './support/helpers.js'

test('Cadastrar uma nova tarefa', async ({ page , request }) => {

    const nameTask: NameModel = {
        name: 'Teste 12345',
        is_done: false
    }

    await deleteByHelper(request, nameTask.name)
    
    await page.goto('http://localhost:8080');
    await expect(page).toHaveTitle('Gerencie suas tarefas com Mark L');
    
    const inputTask = page.locator('#newTask');
    await inputTask.fill(nameTask.name);
    
    await page.click('css=button >> text=Create')

    const target = page.locator(`css=.task-item p >> text=${nameTask.name}`)
    await expect(target).toBeVisible()
})

test('Não deve permitir duplicação de tarefa', async({page, request}) => {
    
    const nameTask: NameModel = {
        name: 'Teste 123',
        is_done: false
    }
    await deleteByHelper(request, nameTask.name)
    
    await postTask(request, nameTask)
    
    await page.goto('http://localhost:8080');

    const inputTask = page.locator('#newTask');
    await inputTask.fill(nameTask.name);
    
    await page.click('css=button >> text=Create')

    const target = page.locator('.swal2-html-container')
    await expect(target).toHaveText('Task already exists!')
})  

