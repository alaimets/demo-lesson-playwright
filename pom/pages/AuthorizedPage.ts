import { Button } from '../atoms/Button'
import { expect, Locator, Page } from '@playwright/test'
import { BasePage } from './BasePage'

export abstract class AuthorizedPage extends BasePage {
  readonly header: Locator
  readonly statusButton: Button
  readonly logoutButton: Button

  constructor(page: Page) {
    super(page)
    this.header = page.locator('.header__buttons.header__buttons_shown')
    this.statusButton = new Button(this.header, 'openStatusPopup-button')
    this.logoutButton = new Button(this.header, 'logout-button')
  }

  async checkHeader(): Promise<void> {
    await expect(this.header).toBeVisible()
  }
}
