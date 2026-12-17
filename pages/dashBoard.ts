import {Page, Locator} from "@playwright/test";

export class DashBoard{

    readonly page: Page;
    readonly dashboardText: Locator;
    readonly userDropDown: Locator;
    readonly logOutBtn: Locator;
    readonly addUserBtn: Locator;
    readonly totalRecords: Locator;
    readonly userRole: Locator;

    constructor(page: Page){
        
        this.page = page;
        this.dashboardText = page.locator("//span[normalize-space()='Admin']");
        this.userDropDown = page.locator(".oxd-userdropdown-tab");
        this.logOutBtn = page.getByText("Logout");
        this.addUserBtn = page.getByText("Add");
        this.totalRecords = page.locator("//span[contains(.,'Records Found')]");
        this.userRole = page.locator(".oxd-input-group").filter({ hasText: "User Role" }).locator(".oxd-select-text-input");
    }

    async isDashboardVisible(): Promise<string>{
        return await this.dashboardText.innerText();
    }

    async onClickLogOut(){
        await this.userDropDown.click();
        await this.logOutBtn.click();
    }

    async onClickAdminSection(){
        await this.dashboardText.click();
    }

    async getTotalRecords(): Promise<number>{
        const records = (await this.totalRecords.innerText()).split(" ")[0].replace("(", "").replace(")", "");
        return Number(records);
    }

    async onClickAddUser(){
        await this.addUserBtn.click();
    }




}