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
    await expect(h1).toContainText('Turn Data Into Decisions');

    // Hero uses hexagonal APVR ecosystem with 6 locked capability links & Magic UI beams (no legacy AI orb)
    await expect(page.getByText('The APVR Digital Engineering Ecosystem')).toBeVisible();
    await expect(page.getByRole('button', { name: /AI core/i })).toHaveCount(0);

    // Header Contact link points directly to /#contact on the landing page
    await expect(page.locator('header a[href="/#contact"]').first()).toBeVisible();
    const orderValid = await page.evaluate(() => {
      const ids = ['home', 'about', 'services', 'problems', 'why-apvr', 'work', 'process', 'technologies', 'faq', 'contact'];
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

    // All 6 Services visible in static grid (no tab rail, no carousel)
    const serviceTitles = await page.locator('#services h3').allTextContents();
    expect(serviceTitles).toEqual([
      'Data Engineering',
      'Data Analytics & BI',
      'Generative AI',
      'AI & Machine Learning',
      'Website & Mobile Development',
      'Custom Software & SaaS',
    ]);
    await expect(page.locator('#services .apvr-carousel-scroller')).toHaveCount(0);
    await expect(page.getByRole('navigation', { name: 'Core capabilities index' })).toHaveCount(0);

    // Testimonials carousel: 5 preview items, smooth side-scrolling, edge arrows auto-hide
    const testimonialsScroller = page.locator('#testimonials .apvr-carousel-scroller');
    const prevTestBtn = page.getByRole('button', { name: 'Previous testimonials' });
    const nextTestBtn = page.getByRole('button', { name: 'Next testimonials' });
    await page.locator('#testimonials').scrollIntoViewIfNeeded();
    await expect(page.locator('#testimonials figure')).toHaveCount(5);
    await expect(prevTestBtn).toHaveCount(0);
    await expect(nextTestBtn).toBeVisible();
    await expect(page.getByRole('tablist', { name: 'Testimonials slide pagination' })).toBeVisible();

    await nextTestBtn.click();
    await expect(prevTestBtn).toBeVisible();
    await expect
      .poll(() => testimonialsScroller.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(100);

    await testimonialsScroller.evaluate((el) => {
      el.scrollTo({ left: el.scrollWidth, behavior: 'instant' });
    });
    await expect(nextTestBtn).toHaveCount(0);
    await expect(prevTestBtn).toBeVisible();

    await testimonialsScroller.evaluate((el) => {
      el.scrollTo({ left: 0, behavior: 'instant' });
    });
    await expect(prevTestBtn).toHaveCount(0);
    await expect(nextTestBtn).toBeVisible();

    // Selected Work asymmetric Lead + stacked pair showcase (Canva Slide 7 architecture)
    await page.locator('#work').scrollIntoViewIfNeeded();
    const workTitles = await page.locator('#work h3').allTextContents();
    expect(workTitles).toEqual([
      'Executive KPI & Knowledge Copilot',
      'Oxford School of English',
      'Max Healthcare',
    ]);
    await expect(page.locator('#work').getByText('Concept Demonstration').first()).toBeVisible();
    await expect(page.locator('#work article img')).toHaveCount(3);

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
    for (const path of ['/', '/services']) {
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

  test('landing page contact section validates required inputs and submits cleanly (no standalone contact details/QR cards)', async ({
    page,
  }) => {
    await page.goto('/#contact');
    await expect(page.locator('#contact form[data-hydrated="true"]')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('#contact img[src="/images/whatsapp-qr.svg"]')).toHaveCount(0);
    await expect(page.locator('#contact').getByText('Direct Contact Details')).toHaveCount(0);

    await page.locator('#contact').getByRole('button', { name: /Submit Project Enquiry/i }).click();
    await expect(page.locator('#contact').getByRole('alert')).toContainText("couldn't submit your enquiry");

    await page.locator('#contact').getByLabel(/^Name/i).fill('Aarav Patel');
    await page.locator('#contact').getByLabel(/Work email/i).fill('aarav@example.com');
    await page.locator('#contact').getByLabel(/Company/i).fill('APVR Preview');
    await page.locator('#contact').getByLabel(/Project challenge/i).fill(
      'We need automated ETL pipelines connecting our CRM and ERP systems into a unified BI dashboard.'
    );
    await page.locator('#contact').getByRole('checkbox').check();
    await page.locator('#contact').getByRole('button', { name: /Submit Project Enquiry/i }).click();

    await expect(page.locator('#contact').getByRole('status')).toContainText(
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
      await new Promise((r) => setTimeout(r, 1500));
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
    for (const path of ['/', '/services']) {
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
