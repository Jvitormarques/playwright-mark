import { expect, test } from '@playwright/test'

import { NameModel } from './fixtures/task.model.js'
import { deleteByHelper, postTask } from './support/helpers.js'
import { TasksPage } from './support/pages/tasks/index.js'
import data from './fixtures/tasks.json' with { type: 'json' };

let tasksPage: TasksPage 

    test.beforeEach(({ page }) => {
        tasksPage = new TasksPage(page) 
})

test('Cadastrar uma nova tarefa', async ({ request }) => {

    const nameTask = data.success as NameModel

    await deleteByHelper(request, nameTask.name)

    await tasksPage.go()
    await tasksPage.create(nameTask)
    await tasksPage.TextRegister(nameTask.name)

})

test('Não deve permitir duplicação de tarefa', async ({ request }) => {

    const nameTask = data.duplicate as NameModel
        
    await deleteByHelper(request, nameTask.name)

    await postTask(request, nameTask)

    await tasksPage.go()
    await tasksPage.create(nameTask)
    await tasksPage.haveTextDuplicate('Task already exists!')

})

test('Validar obrigatoriedade do preenchimento da tarefa', async() =>{

    const nameTask = data.required as NameModel

    await tasksPage.go()
    await tasksPage.create(nameTask)
    
    const validateMessage = await tasksPage.inputNameTask.evaluate(e => (e as HTMLInputElement).validationMessage)
    expect(validateMessage).toEqual('This is a required field')

})

test('Concluir tarefa', async({request}) =>{

    const nameTask = data.update as NameModel

    await deleteByHelper(request, nameTask.name)
    await postTask(request, nameTask)

    await tasksPage.go()
    await tasksPage.toggle(nameTask.name)
    await tasksPage.shouldBeDone(nameTask.name)
})


test('excluir tarefa', async({ request}) =>{

    const nameTask = data.delete as NameModel

    await deleteByHelper(request, nameTask.name)
    await postTask(request, nameTask)
    
    await tasksPage.go()
    await tasksPage.removeTask(nameTask.name)
    await tasksPage.shouldBeRemoved(nameTask.name)
    
})