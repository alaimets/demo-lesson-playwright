import { test, expect } from '@playwright/test'
import { LoginPage } from '../../pom/pages/LoginPage'
import { faker } from '@faker-js/faker/locale/en'
import { PASSWORD, USERNAME } from '../../config/env-data'

let loginPage: LoginPage

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page)
  await loginPage.open()
})

test('TL-17-01 signIn button disabled when incorrect data inserted', async ({}) => {
  await loginPage.usernameField.fill(faker.lorem.word(2))
  await loginPage.passwordField.fill(faker.lorem.word(7))
  await loginPage.signInButton.checkEnabled(false)
})

test('TL-17-02 error message displayed when incorrect credentials used', async ({}) => {
  await loginPage.signInWithIncorrectCredentials(faker.lorem.words(2), faker.lorem.words(2))
})

test('TL-17-03 login with correct credentials and verify order creation page', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.statusButton.checkVisible()
  await orderCreationPage.usernameField.checkVisible()
  await orderCreationPage.phoneField.checkVisible()
  await orderCreationPage.commentField.checkVisible()
  await orderCreationPage.createOrderButton.checkVisible()
  await orderCreationPage.logoutButton.checkVisible()
})

test('TL-17-04 login and create order', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.createOrderButton.checkVisible()
  await orderCreationPage.usernameField.fill(faker.person.fullName())
  await orderCreationPage.phoneField.fill(faker.phone.number())
  await orderCreationPage.commentField.fill(faker.lorem.word())
  await orderCreationPage.createOrderButton.click()
  await expect(orderCreationPage.successCreatedOrderPopup).toBeVisible()
})

test('TL-17-05 login and create order with phone number less then 6 symbols', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.createOrderButton.checkVisible()
  await orderCreationPage.usernameField.fill(faker.person.fullName())
  await orderCreationPage.phoneField.fill('12345')
  await orderCreationPage.commentField.fill(faker.lorem.word())
  await expect(orderCreationPage.incorrectPhone).toBeVisible()
  await orderCreationPage.createOrderButton.checkEnabled(false)
})

test('TL-17-06 login and create order without phone number', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.createOrderButton.checkVisible()
  await orderCreationPage.usernameField.fill(faker.person.fullName())
  await orderCreationPage.phoneField.fill(faker.phone.number())
  await orderCreationPage.commentField.fill(faker.lorem.word())
  await orderCreationPage.phoneField.clear()
  await expect(orderCreationPage.incorrectPhone).toBeVisible()
  await orderCreationPage.createOrderButton.checkEnabled(false)
})

test('TL-17-07 login and create order without name', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.createOrderButton.checkVisible()
  await orderCreationPage.usernameField.fill(faker.person.fullName())
  await orderCreationPage.phoneField.fill(faker.phone.number())
  await orderCreationPage.commentField.fill(faker.lorem.word())
  await orderCreationPage.usernameField.clear()
  await expect(orderCreationPage.shortName).toBeVisible()
  await orderCreationPage.createOrderButton.checkEnabled(false)
})

test('TL-17-08 login and create order with name less then 2 symbols', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.createOrderButton.checkVisible()
  await orderCreationPage.usernameField.fill('A')
  await orderCreationPage.phoneField.fill(faker.phone.number())
  await orderCreationPage.commentField.fill(faker.lorem.word())
  await expect(orderCreationPage.shortName).toBeVisible()
  await orderCreationPage.createOrderButton.checkEnabled(false)
})

test('TL-17-08 login and logout on create order page', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.createOrderButton.checkVisible()
  await orderCreationPage.logoutButton.checkVisible()
  await orderCreationPage.logoutButton.click()
  await loginPage.signInButton.checkVisible()
})
