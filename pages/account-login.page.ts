import {expect,type Page} from '@playwright/test';
export class AccountLoginPage{
 constructor(readonly page:Page){}
 async open(){await this.page.goto('https://www.cloudberrystore.services/index.php?route=account/login&language=en-gb');}
 async login(email:string,password:string){await expect(this.page.getByRole('heading',{name:'Returning Customer'})).toBeVisible();await this.page.getByRole('textbox',{name:'E-Mail Address'}).fill(email);await this.page.getByRole('textbox',{name:'Password'}).fill(password);await this.page.getByRole('button',{name:'Login',exact:true}).click();}
 async expectLoginRejected(){await expect(this.page.getByText(/Warning: No match for E-Mail Address and\/or Password/i)).toBeVisible();await expect(this.page).toHaveURL(/route=account\/login/);}
}