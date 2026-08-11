import { Locator, Page, expect } from "@playwright/test";
import { NameModel } from "../../../fixtures/task.model.js";

export class TasksPage {
    readonly page: Page
    readonly inputNameTask: Locator

    constructor(page: Page){
        this.page = page
        this.inputNameTask = page.locator('#newTask')
    }

    async go(){

        await this.page.goto('/');
        await expect(this.page).toHaveTitle('Gerencie suas tarefas com Mark L');
    }

    async create(nameTask: NameModel) {
        
        await this.inputNameTask.fill(nameTask.name);

        await this.page.click('css=button >> text=Create')
    }

    async toggle(nameTask: string){
        const target = this.page.locator(`//p[text()="${nameTask}"]/../button[contains(@class, "listItemToggle")]`)
        await target.click()
    }

    async TextRegister (nameTask: string){

        const target = this.page.locator(`css=.task-item p >> text=${nameTask}`)
        await expect(target).toBeVisible()
    }

    async haveTextDuplicate(text: string){
        
        const target = this.page.locator('.swal2-html-container')
        await expect(target).toHaveText(text)
    }

    async shouldBeDone(nameTask: string){

        const target = this.page.getByText(nameTask)
        await expect(target).toHaveCSS('text-decoration-line', 'line-through')
    }

    async removeTask(nameTask: string){

        const target = this.page.locator(`//p[text()="${nameTask}"]/../button[contains(@class, "listItemDeleteButton")]`)
        await target.click()
    }

    async shouldBeRemoved(nameTask: string){

        const target = this.page.getByText(nameTask);
        await expect(target).not.toBeVisible;
    }
}
