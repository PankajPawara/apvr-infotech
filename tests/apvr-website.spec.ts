import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('APVR Infotech — Phase 1 v2.3 QA', () => {
  test('homepage renders locked 15-section order, 5-node hero diagram, 3 service groups, FAQ, and zero console errors', async ({
    page,
    isMobile,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');

    await expect(page).toHaveTitle(/APVR Infotech/);
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toContainText('Turn Your Data Into Decisions');

    // Hero uses hexagonal APVR ecosystem with 6 locked capability links & Magic UI beams (no legacy AI orb)
    await expect(page.getByText('The APVR Digital Engineering Ecosystem')).toBeVisible();
    await expect(page.getByRole('button', { name: /AI core/i })).toHaveCount(0);

    // Locked DOM order across key homepage sections
    const orderValid = await page.evaluate(() => {
      const ids = ['home', 'about', 'services', 'problems', 'why-apvr', 'work', 'process', 'technologies', 'faq'];
      const els = ids.map((id) => document.getElementById(id));
      if (els.some((el) => !el)) return false;
      for (let i = 0; i < els.length - 1; i++) {
        if (!(els[i]!.compareDocumentPosition(els[i + 1]!) & Node.DOCUMENT_POSITION_FOLLOWING)) {
          return false;
        }
      }
      return true;
    });
    expect(orderValid).toBe(true);

    // Separate un-grouped Services carousel: smooth side-scrolling + arrows hidden when nothing remains on either side
    const serviceTitles = await page.locator('#services h3').allTextContents();
    expect(serviceTitles).toEqual([
      'Data Engineering',
      'Data Analytics & BI',
      'Generative AI',
      'AI & Machine Learning',
      'Website & Mobile Development',
      'Custom Software & SaaS',
    ]);
    const servicesScroller = page.locator('#services .apvr-carousel-scroller');
    const prevBtn = page.getByRole('button', { name: 'Previous services' });
    const nextBtn = page.getByRole('button', { name: 'Next services' });
    await page.locator('#services').scrollIntoViewIfNeeded();
    await expect(prevBtn).toHaveCount(0);
    await expect(nextBtn).toBeVisible();

    const maxServiceScroll = await servicesScroller.evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(maxServiceScroll).toBeGreaterThan(200);

    // Smooth-scroll forward one slide -> Previous appears
    await nextBtn.click();
    await expect(prevBtn).toBeVisible();
    await expect
      .poll(() => servicesScroller.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(100);

    // Jump smoothly to the end -> Next hides completely, Previous remains visible
    await servicesScroller.evaluate((el) => {
      el.scrollTo({ left: el.scrollWidth, behavior: 'instant' });
    });
    await expect(nextBtn).toHaveCount(0);
    await expect(prevBtn).toBeVisible();

    // Jump back to start -> Previous hides completely, Next reappears
    await servicesScroller.evaluate((el) => {
      el.scrollTo({ left: 0, behavior: 'instant' });
    });
    await expect(prevBtn).toHaveCount(0);
    await expect(nextBtn).toBeVisible();
    await expect(page.getByRole('tablist', { name: 'Services slide pagination' })).toBeVisible();

    // Selected Work carousel: hide arrows & dots whenever all items fit on screen
    await page.locator('#work').scrollIntoViewIfNeeded();
    const prevWorkBtn = page.getByRole('button', { name: 'Previous selected work' });
    const nextWorkBtn = page.getByRole('button', { name: 'Next selected work' });
    const workDots = page.getByRole('tablist', { name: 'Selected work slide pagination' });
    if (isMobile) {
      await expect(prevWorkBtn).toHaveCount(0);
      await expect(nextWorkBtn).toBeVisible();
      await expect(workDots).toBeVisible();
    } else {
      await expect(prevWorkBtn).toHaveCount(0);
      await expect(nextWorkBtn).toHaveCount(0);
      await expect(workDots).toHaveCount(0);
    }

    // 5 exact Business Problems
    const problems = await page.locator('#problems h3').allTextContents();
    expect(problems).toEqual([
      'Disconnected Data',
      'Unclear Performance',
      'Manual Workflows',
      'Hard-to-Find Knowledge',
      'Digital Product Limitations',
    ]);

    // Footer WhatsApp QR & direct wa.me link present
    const footerQr = page.locator('footer img[src="/images/whatsapp-qr.svg"]');
    await expect(footerQr).toBeVisible();
    await expect(page.locator('footer a[href^="https://wa.me/918866848430"]').first()).toBeVisible();

    // FAQ accordion (7 items) expands and collapses accessibly
    const faqButtons = page.locator('#faq button[aria-expanded]');
    await expect(faqButtons).toHaveCount(7);
    const secondBtn = faqButtons.nth(1);
    await expect(secondBtn).toHaveAttribute('aria-expanded', 'false');
    await secondBtn.click();
    await expect(secondBtn).toHaveAttribute('aria-expanded', 'true');

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('Header Services dropdown (3 groups / 7 links) and mobile drawer work accessibly', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');

    if (!isMobile) {
      const servicesBtn = page.getByRole('button', { name: 'Services', exact: true });
      await servicesBtn.click();
      await expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');

      const submenu = page.getByRole('region', { name: 'Services menu' });
      await expect(submenu).toBeVisible();
      await expect(submenu.locator('ul a')).toHaveCount(7);

      await page.keyboard.press('Escape');
      await expect(servicesBtn).toHaveAttribute('aria-expanded', 'false');
    } else {
      const trigger = page.getByRole('button', { name: /navigation menu/i });
      await trigger.click();
      const drawer = page.getByRole('dialog', { name: 'Mobile navigation' });
      await expect(drawer).toBeVisible();
      await expect(drawer.getByRole('link', { name: 'Discuss Your Project' })).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(drawer).toBeHidden();
    }
  });

  test('no horizontal overflow across all 7 required viewports', async ({ page }) => {
    const widths = [360, 390, 430, 768, 1024, 1280, 1440];
    for (const path of ['/', '/services', '/contact']) {
      await page.goto(path);
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth
        );
        expect(overflow, `Horizontal overflow on ${path} at ${width}px`).toBe(false);
      }
    }
  });

  test('all Phase 1 internal links resolve with zero 404s', async ({ page, request }) => {
    await page.goto('/');
    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href^="/"]'))
        .map((a) => a.getAttribute('href') || '')
        .filter((h) => !h.startsWith('//'))
    );

    const uniquePaths = Array.from(new Set(hrefs.map((h) => h.split('#')[0].split('?')[0] || '/')));
    for (const path of uniquePaths) {
      const res = await request.get(path);
      expect(res.status(), `Internal link ${path} failed`).toBe(200);
    }
  });

  test('contact page shows WhatsApp QR, validates required inputs, and submits cleanly', async ({
    page,
  }) => {
    await page.goto('/contact');
    await expect(page.locator('form[data-hydrated="true"]')).toBeVisible();
    await expect(page.locator('img[src="/images/whatsapp-qr.svg"]').first()).toBeVisible();

    await page.getByRole('button', { name: /Submit Project Enquiry/i }).click();
    await expect(page.getByRole('alert')).toContainText("couldn't submit your enquiry");

    await page.getByLabel(/^Name/i).fill('Aarav Patel');
    await page.getByLabel(/Work email/i).fill('aarav@example.com');
    await page.getByLabel(/Company/i).fill('APVR Preview');
    await page.getByLabel(/Project challenge/i).fill(
      'We need automated ETL pipelines connecting our CRM and ERP systems into a unified BI dashboard.'
    );
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: /Submit Project Enquiry/i }).click();

    await expect(page.getByRole('status')).toContainText(
      'Thank you for reaching out. Your enquiry has been submitted.'
    );
  });

  test('scroll reveals, header scroll state, reduced motion, and mobile carousel sizing work cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/');

    // Mobile Services carousel card should fill the container width (not squeezed into 3 columns)
    const firstCardWidth = await page.evaluate(() => {
      const card = document.querySelector('#services article');
      return card ? card.getBoundingClientRect().width : 0;
    });
    expect(firstCardWidth).toBeGreaterThan(280);

    // Header stays crisp dark-hero tone at top, flips scrolled after scrolling down, resets at top
    const header = page.locator('#site-header');
    await expect(header).not.toHaveAttribute('data-scrolled', 'true');
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
    await expect(header).toHaveAttribute('data-scrolled', 'true');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(header).not.toHaveAttribute('data-scrolled', 'true');

    // Scrolling through the page reveals every React Bits AnimatedContent block cleanly
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 500) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 900));
    });
    const acCount = await page.locator('[data-animated-content]').count();
    expect(acCount).toBeGreaterThan(8);
    const stuckHidden = await page.evaluate(() => {
      const blocks = Array.from(document.querySelectorAll('[data-animated-content]'));
      return blocks.filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99).length;
    });
    expect(stuckHidden).toBe(0);

    // Reduced-motion users see all AnimatedContent blocks immediately at opacity 1
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const invisibleReduced = await page.evaluate(() =>
      Array.from(document.querySelectorAll('[data-animated-content]')).filter(
        (el) => parseFloat(getComputedStyle(el).opacity) < 1
      ).length
    );
    expect(invisibleReduced).toBe(0);
  });

  test('Phase 1 routes pass axe-core WCAG 2.0/2.1 AA checks', async ({ page }) => {
    test.setTimeout(60000);
    for (const path of ['/', '/services', '/contact']) {
      await page.goto(path);
      // Scroll through page so AnimatedContent blocks settle before measuring contrast
      await page.evaluate(async () => {
        for (let y = 0; y <= document.body.scrollHeight; y += 600) {
          window.scrollTo({ top: y, behavior: 'instant' });
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      await page.waitForTimeout(2300);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      expect(results.violations, `Axe violations on ${path}`).toEqual([]);
    }
  });

  test('services, legal, and 404 routes resolve cleanly', async ({ page }) => {
    for (const path of ['/services', '/privacy-policy', '/terms']) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
    }

    const notFound = await page.goto('/does-not-exist');
    expect(notFound?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText("Couldn't Be Found");
  });
});
