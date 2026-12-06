import { expect, Locator, Page } from '@playwright/test'
import { AuthorizedPage } from './AuthorizedPage'

export class NotFoundPage extends AuthorizedPage {
  readonly page: Page
  readonly notFoundTitle: Locator

  constructor(page: Page) {
    super(page)
    this.page = page
    this.notFoundTitle = page.getByTestId('orderNotFound-title')
  }

  async checkNotFoundPageVisible(visible = true): Promise<void> {
    await expect(this.notFoundTitle).toBeVisible({ visible })
  }
}
