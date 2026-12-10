import {expect,type Page} from '@playwright/test';
export interface GuestDetails{firstName:string;lastName:string;email:string;address:string;city:string;postcode:string;country:string;region:string}
export class CheckoutPage{
 constructor(readonly page:Page){}
 async selectGuestCheckout(){await expect(this.page.getByRole('heading',{name:'Checkout'})).toBeVisible();const guest=this.page.getByRole('radio',{name:'Guest Checkout'});await guest.check();await expect(guest).toBeChecked();}
 async submitGuestDetails(d:GuestDetails){for(const [name,value] of [['* First Name',d.firstName],['* Last Name',d.lastName],['* E-Mail',d.email],['* Address',d.address],['* City',d.city],['* Post Code',d.postcode]]) await this.page.getByRole('textbox',{name}).fill(value);await this.page.getByLabel('Country').selectOption({label:d.country});await this.page.getByLabel('Region / State').selectOption({label:d.region});}
 async continue(){await this.page.getByRole('button',{name:'Continue',exact:true}).click();}
 async expectRequiredFieldErrors(){await expect(this.page.getByText(/First Name must be between/i)).toBeVisible();await expect(this.page.getByText(/Last Name must be between/i)).toBeVisible();await this.expectInvalidEmailError();}
 async expectInvalidEmailError(){await expect(this.page.getByText(/E-Mail address does not appear to be valid/i)).toBeVisible();}
 async expectGuestDetailsSaved(){await expect(this.page.getByText('Success: Your guest account information has been saved!')).toBeVisible();}
 async expectConfirmDisabled(){await expect(this.page.getByRole('button',{name:'Confirm Order'})).toBeDisabled();}
 async openPaymentOptions(){await this.page.locator('#button-payment-methods').click();}
 async expectNoPaymentOptions(){await expect(this.page.getByText(/No Payment options are available/i)).toBeVisible();}
}