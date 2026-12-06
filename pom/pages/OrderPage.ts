import { Locator, Page } from '@playwright/test'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'
import { AuthorizedPage } from './AuthorizedPage'

export class OrderPage extends AuthorizedPage {
  readonly page: Page
  readonly usernameField: Input
  readonly phoneField: Input
  readonly commentField: Input
  readonly createOrderButton: Button
  readonly successCreatedOrderPopup: Locator
  readonly successCreatedOrderButton: Button
  readonly incorrectPhone: Locator
  readonly shortName: Locator
  readonly searchOrderInput: Input
  readonly searchOrderButton: Button

  constructor(page: Page) {
    super(page)
    this.page = page
    this.usernameField = new Input(page, 'username-input')
    this.phoneField = new Input(page, 'phone-input')
    this.commentField = new Input(page, 'comment-input')
    this.createOrderButton = new Button(page, 'createOrder-button')
    this.successCreatedOrderPopup = page.getByTestId('orderSuccessfullyCreated-popup')
    this.successCreatedOrderButton = new Button(page, 'orderSuccessfullyCreated-popup-ok-button')
    this.incorrectPhone = page.getByTestId('phone-input-error')
    this.shortName = page.getByTestId('username-input-error')
    this.searchOrderInput = new Input(page, 'searchOrder-input')
    this.searchOrderButton = new Button(page, 'searchOrder-submitButton')
  }
}
