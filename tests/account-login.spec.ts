// spec: spec/cloudberry-store-test.plan.md
// seed: tests/seed.spec.ts
import {test} from '@playwright/test';import {AccountLoginPage} from '../pages/account-login.page';
test('login-rejects-invalid-credentials',async({page})=>{const login=new AccountLoginPage(page);await login.open();await login.login('invalid-user@example.com','invalid-password');await login.expectLoginRejected();});