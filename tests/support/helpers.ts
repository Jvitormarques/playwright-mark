import { expect, APIRequestContext } from "@playwright/test"
import { NameModel } from "../fixtures/task.model.js"

const API_BASE = process.env.API_BASE

if (!API_BASE) {
    throw new Error('API_BASE não foi definida no arquivo .env')
}

export async function deleteByHelper(request: APIRequestContext, nameDelet: string) {

    await request.delete(`${API_BASE}/helper/tasks/${nameDelet}`)
}

export async function postTask(request: APIRequestContext, nameTask: NameModel) {

    const newName = await request.post(`${API_BASE}/tasks`, {data: nameTask} )
    expect(newName.ok()).toBeTruthy()
}
