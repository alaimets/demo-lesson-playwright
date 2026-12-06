import { Locator, Page } from '@playwright/test'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'

export class OrderPage {
  readonly page: Page
  readonly statusButton: Button
  readonly usernameField: Input
  readonly phoneField: Input
  readonly commentField: Input
  readonly logoutButton: Button
  readonly createOrderButton: Button
  readonly successCreatedOrderPopup: Locator
  readonly successCreatedOrderButton: Button
  readonly incorrectPhone: Locator
  readonly shortName: Locator

  constructor(page: Page) {
    this.page = page
    this.statusButton = new Button(page, 'openStatusPopup-button')
    this.usernameField = new Input(page, 'username-input')
    this.phoneField = new Input(page, 'phone-input')
    this.commentField = new Input(page, 'comment-input')
    this.logoutButton = new Button(page, 'logout-button')
    this.createOrderButton = new Button(page, 'createOrder-button')
    this.successCreatedOrderPopup = page.getByTestId('orderSuccessfullyCreated-popup')
    this.successCreatedOrderButton = new Button(page, 'orderSuccessfullyCreated-popup-ok-button')
    this.incorrectPhone = page.getByTestId('phone-input-error')
    this.shortName = page.getByTestId('username-input-error')
  }
}
