import { expect, APIRequestContext } from "@playwright/test"
import { NameModel } from "../fixtures/task.model.js"

export async function deleteByHelper(request: APIRequestContext, nameDelet: string) {

    await request.delete('http://localhost:3333/helper/tasks/' + nameDelet)
}

export async function postTask(request: APIRequestContext, nameTask: NameModel) {

    const newName = await request.post('http://localhost:3333/tasks', {data: nameTask} )
    expect(newName.ok()).toBeTruthy()
}