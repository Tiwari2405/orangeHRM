import {Page, Locator} from "@playwright/test";

export class DashBoard{

    readonly page: Page;
    readonly dashboardText: Locator;

    constructor(page: Page){
        
        this.page = page;
        this.dashboardText = page.locator("//span[normalize-space()='Admin']");
    }

    async isDashboardVisible(): Promise<string>{
        return await this.dashboardText.innerText();
    }
}