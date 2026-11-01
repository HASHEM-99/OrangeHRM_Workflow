// The parts of the app frame used by the tests: side panel, Admin top menu, user menu.
import { expect, type Page } from '@playwright/test';

export class Shell {
  constructor(readonly page: Page) {}

  // the side panel and top bar are OXD containers without landmark roles
  get sidePanelLinks() { return this.page.locator('.oxd-sidepanel-body').getByRole('link'); }
  get topNav() { return this.page.locator('.oxd-topbar-body-nav'); }

  async sidePanelItems(): Promise<string[]> {
    await expect(this.sidePanelLinks.first()).toBeVisible();
    return (await this.sidePanelLinks.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }

  async openSideItem(name: string) {
    await this.sidePanelLinks.filter({ hasText: new RegExp(`^${name}$`) }).click();
  }

  /** Opens a top-menu dropdown and returns its item texts, then closes it. */
  async topMenuItems(menu: string): Promise<string[]> {
    const tab = this.page.locator('.oxd-topbar-body-nav-tab').filter({ hasText: menu });
    await tab.click();
    // dropdown items are <li> entries of the OXD dropdown; their role differs between items (link/menuitem)
    const items = this.page.locator('.oxd-dropdown-menu li');
    await expect(items.first()).toBeVisible();
    const texts = (await items.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
    // a second tab click does not close the menu; an outside click does (EXP-025). CSS: the breadcrumb is an OXD
    // container without a usable role, like topNav above.
    await this.page.locator('.oxd-topbar-header-breadcrumb').click();
    await expect(this.page.locator('.oxd-dropdown-menu')).toHaveCount(0);
    return texts;
  }

  async logout() {
    await this.page.locator('.oxd-userdropdown-tab').click(); // user menu trigger has no accessible name
    await this.page.getByRole('menuitem', { name: 'Logout' }).click();
  }
}
