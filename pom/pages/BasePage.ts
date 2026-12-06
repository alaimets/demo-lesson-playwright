import { Button } from '../atoms/Button'
import { Link } from '../atoms/Link'
import { expect, Locator, Page } from '@playwright/test'

export abstract class BasePage {
  readonly footer: Locator
  readonly langEnButton: Button
  readonly langRuButton: Button
  readonly langETButton: Button
  readonly politicsLink: Link
  readonly cookieLink: Link
  readonly conditionsLink: Link

  constructor(page: Page) {
    this.footer = page.locator('.Footer')
    this.langEnButton = new Button(this.footer, 'language-en')
    this.langRuButton = new Button(this.footer, 'language-ru')
    this.langETButton = new Button(this.footer, 'language-et')
    this.politicsLink = new Link(this.footer, 'privacy-policy')
    this.cookieLink = new Link(this.footer, 'cookie-policy')
    this.conditionsLink = new Link(this.footer, 'terms-of-service')
  }

  async checkFooter(): Promise<void> {
    await expect(this.footer).toBeVisible()
  }
}