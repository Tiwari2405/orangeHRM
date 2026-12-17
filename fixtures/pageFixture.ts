import {test as base} from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { DashBoard } from "../pages/dashBoard";

import dotenv from 'dotenv';
dotenv.config();

const URL = process.env.BASE_URL!;

type pageFixture = {
    loginPage: LoginPage;
    dashBoard: DashBoard;
};

export const test = base.extend<pageFixture>({
    loginPage: async({page}, use)=>{
        await page.goto(URL);
        use(new LoginPage(page));
    },

    dashBoard: async({page}, use)=>{
        use(new DashBoard(page));
    }
});

export {expect} from "@playwright/test";