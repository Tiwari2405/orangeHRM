import {Page, Locator} from "@playwright/test";

export class LoginPage{
    
    readonly page: Page;
    readonly companyBrand: Locator;
    readonly userName: Locator;
    readonly passWord: Locator;
    readonly loginBtn: Locator;
    readonly forgotPassLink: Locator;
    readonly emptyFieldMsg: Locator;
    readonly invalidCredentialMsg: Locator;
    readonly loginHeading: Locator;
    
    constructor(page: Page){

        this.page = page;
        this.companyBrand = page.getByAltText("company-branding");
        this.userName = page.getByPlaceholder("Username");
        this.passWord = page.getByPlaceholder("Password");
        this.loginBtn = page.locator("button[type='submit']");
        this.forgotPassLink = page.getByText("Forgot your password?");
        this.emptyFieldMsg = page.getByText("Required");
        this.invalidCredentialMsg = page.getByText("Invalid credentials");
        this.loginHeading = page.locator("//h5[normalize-space()='Login']");
    }

    async isCompanyLogoVisible(): Promise<boolean>{
        return await this.companyBrand.isVisible();
    }

    async getUserName(userName: string): Promise<void>{
        return await this.userName.fill(userName);
    }

    async getPasword(pass: string): Promise<void>{
        return await this.passWord.fill(pass);
    }

    async onClickLoginBtn(){
        await this.loginBtn.click();
    }

    async getInvalidCredErrorMsg(): Promise<string>{
        return (await this.invalidCredentialMsg.innerText()).trim();
    }

    async getEmptyFiledValidationMsg(){
        return (await this.emptyFieldMsg.nth(0).innerText()).trim();
    }

    async isLoginHeadingPresent(){
        return (await this.loginHeading.innerText()).trim();
    }
}