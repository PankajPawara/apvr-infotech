import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('APVR Infotech Website QA', () => {
  test('homepage renders all core sections, carousels, brand icons, workflow, and zero console errors', async ({ page }) => {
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

    // Verify all 6 Services in priority order inside the Core Capabilities gallery
    const serviceHeadings = await page.locator('#services h3').allTextContents();
    expect(serviceHeadings).toEqual([
      'Data Engineering',
      'Data Analytics & BI',
      'Generative AI',
      'AI & Machine Learning',
      'Website & Mobile Development',
      'Custom Software & SaaS',
    ]);

    // Verify Left/Right slideshow controls on Core Capabilities, Selected Work, and Insights
    for (const label of ['Core Capabilities', 'Selected Work', 'Insights']) {
      await expect(page.getByRole('button', { name: `Previous ${label} slide` })).toBeVisible();
      const nextBtn = page.getByRole('button', { name: `Next ${label} slide` });
      await expect(nextBtn).toBeVisible();
      await nextBtn.click();
    }

    // Verify How We Work workflow stages
    await expect(page.getByText('End-to-End Delivery Workflow')).toBeVisible();
    await expect(page.getByText('Stage 01')).toBeVisible();
    await expect(page.getByText('Stage 04')).toBeVisible();

    // Verify removed Practical Technologies section is gone & LogoLoop renders full stack icons
    await expect(page.locator('#technologies')).toHaveCount(0);
    const techLoop = page.getByRole('region', { name: 'Core engineering technology ecosystem' });
    await techLoop.scrollIntoViewIfNeeded();
    await expect(techLoop.locator('.logoloop__list:not([aria-hidden="true"]) .logoloop__item')).toHaveCount(39);
    await expect(techLoop.locator('.logoloop__list:not([aria-hidden="true"]) svg').first()).toBeVisible();

    // Verify FAQ Accordion interaction
    await expect(page.locator('#faq [data-hydrated="true"]')).toBeVisible();
    const secondFaqButton = page.getByRole('button', { name: /Can APVR build analytics dashboards\?/i });
    await expect(secondFaqButton).toHaveAttribute('aria-expanded', 'false');
    await secondFaqButton.click();
    await expect(secondFaqButton).toHaveAttribute('aria-expanded', 'true');

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('desktop active menu tracks routes and homepage scroll sections', async ({ page, isMobile }) => {
    if (!isMobile) {
      await page.goto('/');
      const nav = page.getByRole('navigation', { name: 'Primary navigation' });
      await expect(page.locator('nav[aria-label="Primary navigation"][data-hydrated="true"]')).toBeVisible();
      await expect(nav.getByRole('link', { name: 'Home', exact: true })).toHaveAttribute('aria-current', 'page');

      // Click Our Work hash link and verify active indicator moves from Home to Our Work
      await nav.getByRole('link', { name: 'Our Work', exact: true }).click();
      await expect(nav.getByRole('link', { name: 'Our Work', exact: true })).toHaveAttribute('aria-current', 'page');

      // Navigate to /services and verify Services button is active
      await page.goto('/services');
      const servicesNav = page.getByRole('navigation', { name: 'Primary navigation' });
      await expect(page.locator('nav[aria-label="Primary navigation"][data-hydrated="true"]')).toBeVisible();
      await expect(servicesNav.getByRole('button', { name: 'Services', exact: true })).toHaveAttribute('aria-current', 'page');

      // Navigate to /contact and verify Contact link is active
      await page.goto('/contact');
      const contactNav = page.getByRole('navigation', { name: 'Primary navigation' });
      await expect(page.locator('nav[aria-label="Primary navigation"][data-hydrated="true"]')).toBeVisible();
      await expect(contactNav.getByRole('link', { name: 'Contact', exact: true })).toHaveAttribute('aria-current', 'page');
    }
  });

  test('desktop Services dropdown and mobile drawer operate accessibly', async ({ page, isMobile }) => {
    await page.goto('/');

    if (!isMobile) {
      await expect(page.locator('nav[aria-label="Primary navigation"][data-hydrated="true"]')).toBeVisible();
      const servicesBtn = page.getByRole('button', { name: 'Services', exact: true });
      await servicesBtn.click();
      await expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
      await expect(page.getByRole('region', { name: 'Services submenu' })).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(servicesBtn).toHaveAttribute('aria-expanded', 'false');
    } else {
      const menuBtn = page.getByRole('button', { name: /navigation menu/i });
      await expect(menuBtn).toHaveAttribute('data-hydrated', 'true');
      await menuBtn.click();
      await expect(page.getByRole('dialog', { name: 'Mobile navigation' })).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog', { name: 'Mobile navigation' })).toBeHidden();
    }
  });

  test('no horizontal overflow across desktop, tablet, and mobile widths', async ({ page }) => {
    const widths = [360, 430, 768, 1024, 1280, 1440, 1920];
    await page.goto('/');

    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(overflow, `Horizontal overflow detected at ${width}px`).toBe(false);
    }
  });

  test('scroll reveals, client-side transitions, network integrity, and reduced motion work cleanly', async ({ page }) => {
    const failedRequests: string[] = [];
    const consoleErrors: string[] = [];
    page.on('requestfailed', (req) => {
      const errText = req.failure()?.errorText ?? '';
      if (/ERR_ABORTED|NS_BINDING_ABORTED|cancelled/i.test(errText)) return;
      failedRequests.push(`${req.method()} ${req.url()} (${errText})`);
    });
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().includes('favicon')) {
        failedRequests.push(`${res.status()} ${res.url()}`);
      }
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');
    await expect(page.getByText('Core engineering stack across data, AI, and web platforms')).toBeVisible();

    // Scroll to footer instantaneously so every ScrollTrigger AnimatedContent entry fires and settles
    await expect(page.locator('[data-reveal]')).toHaveCount(0);
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 450) {
        window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
        await new Promise((r) => setTimeout(r, 90));
      }
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' as ScrollBehavior });
      await new Promise((r) => setTimeout(r, 1100));
    });
    await expect
      .poll(
        () =>
          page.evaluate(() => {
            return Array.from(document.querySelectorAll('main h2, footer > div > astro-island div')).filter(
              (el) => Number(getComputedStyle(el).opacity) < 0.95
            ).length;
          }),
        { timeout: 3500 }
      )
      .toBe(0);

    // Client-side navigation to /services keeps window state persistent without full document reload
    await page.evaluate(() => {
      (window as unknown as { __apvrSpaMarker?: boolean }).__apvrSpaMarker = true;
    });
    await page.locator('footer a[href="/services#data-engineering"]').first().click();
    await expect(page).toHaveURL(/\/services/, { timeout: 15000 });
    await expect(page.locator('#data-engineering')).toBeVisible();
    const markerPreserved = await page.evaluate(
      () => (window as unknown as { __apvrSpaMarker?: boolean }).__apvrSpaMarker === true
    );
    expect(markerPreserved).toBe(true);

    // Reduced-motion mode immediately shows content readable at opacity: 1
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const hiddenUnderReducedMotion = await page.evaluate(() => {
      const els = Array.from(document.querySelectorAll('main section h2, footer h3'));
      return els.filter((el) => Number(getComputedStyle(el).opacity) < 0.95).length;
    });
    expect(hiddenUnderReducedMotion).toBe(0);

    expect(failedRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('homepage, contact, and services pass axe-core WCAG 2.0/2.1 AA checks', async ({ page }) => {
    test.setTimeout(60000);
    for (const path of ['/', '/services', '/contact']) {
      await page.goto(path);
      // Scroll through page instantaneously and wait for finite reveal transitions to settle before axe contrast check
      await page.evaluate(async () => {
        for (let y = 0; y <= document.body.scrollHeight; y += 500) {
          window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' as ScrollBehavior });
        await new Promise((r) => setTimeout(r, 1300));
        const finite = document
          .getAnimations({ subtree: true })
          .filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity);
        await Promise.all(finite.map((a) => a.finished.catch(() => {})));
      });
      if (path === '/') {
        await expect(page.locator('#faq [data-hydrated="true"]')).toBeVisible({ timeout: 10000 });
        await page
          .getByRole('region', { name: 'Core engineering technology ecosystem' })
          .scrollIntoViewIfNeeded();
        await expect
          .poll(
            () =>
              page.evaluate(() => {
                const hiddenText = Array.from(document.querySelectorAll('main article, main h2')).filter(
                  (el) => Number(getComputedStyle(el).opacity) < 0.98
                ).length;
                const hiddenLoop = Array.from(
                  document.querySelectorAll('.logoloop__list:not([aria-hidden="true"]) .logoloop__item')
                ).filter((el) => Number(getComputedStyle(el).opacity) < 0.98).length;
                return hiddenText + hiddenLoop;
              }),
            { timeout: 5000 }
          )
          .toBe(0);
      }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }));
      await page.waitForTimeout(200);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      expect(results.violations, `Axe violations on ${path}`).toEqual([]);
    }
  });

  test('contact form validates inputs and handles valid submission', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('form[data-hydrated="true"]')).toBeVisible();

    await page.getByRole('button', { name: /Submit Project Enquiry/i }).click();
    await expect(page.getByRole('alert')).toBeVisible();

    await page.getByLabel(/Full Name/i).fill('Rakesh Tati');
    await page.getByLabel(/Business Email/i).fill('rakesh@apvrinfotech.com');
    await page.getByLabel(/Company/i).fill('APVR Infotech');
    await page.getByLabel(/Brief Description/i).fill(
      'Looking to build an automated ETL pipeline and executive BI dashboard for our operations team.'
    );
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: /Submit Project Enquiry/i }).click();

    await expect(page.getByRole('status')).toBeVisible({ timeout: 5000 });
  });

  test('services and legal routes resolve cleanly', async ({ page }) => {
    for (const path of ['/services', '/privacy-policy', '/terms']) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
    }
  });

  test('transparent-to-glass header, vertical section progress, and Gooey Nav stay synchronized', async ({ page, isMobile }) => {
    await page.goto('/');
    await expect(page.locator('.scroll-progress-track')).toHaveCount(0);

    const header = page.locator('#site-header');
    // At top of page header must be transparent with no scrolled attribute
    await expect(header).not.toHaveAttribute('data-scrolled', 'true');
    const topBg = await header.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(topBg).toBe('rgba(0, 0, 0, 0)');

    // Scroll down past threshold and verify glassmorphism state
    await page.evaluate(() => window.scrollTo({ top: 180, behavior: 'instant' as ScrollBehavior }));
    await expect(header).toHaveAttribute('data-scrolled', 'true');
    await expect
      .poll(() => header.evaluate((el) => getComputedStyle(el).backgroundColor))
      .toBe('rgba(255, 255, 255, 0.72)');

    // Scroll back to top and verify transparency returns
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }));
    await expect(header).not.toHaveAttribute('data-scrolled', 'true');
    await expect
      .poll(() => header.evaluate((el) => getComputedStyle(el).backgroundColor))
      .toBe('rgba(0, 0, 0, 0)');

    if (isMobile) return;

    const progressNav = page.getByRole('navigation', { name: 'Page section progress' });
    const primaryNav = page.getByRole('navigation', { name: 'Primary navigation' });
    await expect(progressNav).toBeVisible();
    await expect(progressNav).toHaveAttribute('data-hydrated', 'true');
    await expect(primaryNav).toHaveAttribute('data-hydrated', 'true');

    // All 10 landing-page sections mapped to checkpoints
    const checkpoints = progressNav.locator('a');
    await expect(checkpoints).toHaveCount(10);
    await expect(progressNav.getByRole('link', { name: 'Jump to Home' })).toHaveAttribute('aria-current', 'location');
    await expect(primaryNav.getByRole('link', { name: 'Home', exact: true })).toHaveAttribute('aria-current', 'page');

    // Clicking a checkpoint updates completed/active/upcoming states AND syncs Gooey Nav
    await progressNav.getByRole('link', { name: 'Jump to Our Work' }).click();
    await expect(progressNav.getByRole('link', { name: 'Jump to Our Work' })).toHaveAttribute('aria-current', 'location');
    await expect(progressNav.getByRole('link', { name: 'Jump to Home' })).toHaveAttribute('data-state', 'completed');
    await expect(progressNav.getByRole('link', { name: 'Jump to FAQ' })).toHaveAttribute('data-state', 'upcoming');
    await expect(primaryNav.getByRole('link', { name: 'Our Work', exact: true })).toHaveAttribute('aria-current', 'page');

    // Scroll to bottom -> FAQ active and Insights active in navbar
    await page.evaluate(() => {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' as ScrollBehavior });
    });
    await page.waitForTimeout(950);
    await expect(progressNav.getByRole('link', { name: 'Jump to FAQ' })).toHaveAttribute('aria-current', 'location');
    await expect(primaryNav.getByRole('link', { name: 'Insights', exact: true })).toHaveAttribute('aria-current', 'page');

    // Scroll back up to top -> reverses cleanly to Home
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }));
    await expect(progressNav.getByRole('link', { name: 'Jump to Home' })).toHaveAttribute('aria-current', 'location');
    await expect(primaryNav.getByRole('link', { name: 'Home', exact: true })).toHaveAttribute('aria-current', 'page');

    // Direct hash navigation updates both indicator and navbar
    await page.goto('/#work');
    await expect(progressNav.getByRole('link', { name: 'Jump to Our Work' })).toHaveAttribute('aria-current', 'location');
    await expect(primaryNav.getByRole('link', { name: 'Our Work', exact: true })).toHaveAttribute('aria-current', 'page');
  });

  test('hero renders Particle Rays, Crystalized Ball, Specular CTA, Magnet wrappers, and dark-to-light header tone', async ({ page, isMobile }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');
    const hero = page.locator('#home');
    await expect(hero).toBeVisible();

    // Old HeroArchitectureDiagram must be completely removed
    await expect(page.getByText('Connected engineering flow')).toHaveCount(0);

    // Crystalized Ball container, centered neon AI core (15% smaller than orb), shockwave trigger, and both hero CTAs preserved
    const orbContainer = hero.getByRole('img', { name: /crystalline blue sphere/i });
    await expect(orbContainer).toBeVisible();
    const aiCoreButton = hero.getByRole('button', { name: /AI core/i });
    await expect(aiCoreButton).toBeVisible();
    const alignment = await page.evaluate(() => {
      const orb = document.querySelector('#home [role="img"]')?.getBoundingClientRect();
      const btn = document.querySelector('#home button[aria-label^="AI core"]')?.getBoundingClientRect();
      if (!orb || !btn) return null;
      return {
        dx: Math.abs(btn.left + btn.width / 2 - (orb.left + orb.width / 2)),
        dy: Math.abs(btn.top + btn.height / 2 - (orb.top + orb.height / 2)),
        ratio: btn.width / (Math.min(orb.width, orb.height) * 0.84),
      };
    });
    expect(alignment).not.toBeNull();
    expect(alignment!.dx).toBeLessThan(1);
    expect(alignment!.dy).toBeLessThan(1);
    expect(alignment!.ratio).toBeCloseTo(0.85, 2);
    await aiCoreButton.click();
    await expect(hero.locator('.ai-shockwave-ring')).toHaveCount(1);
    const discussLink = hero.getByRole('link', { name: 'Discuss Your Project' });
    await expect(discussLink).toBeVisible();
    await expect(discussLink).toHaveAttribute('href', '/contact');
    const capabilitiesLink = hero.getByRole('link', { name: 'Explore Our Capabilities' });
    await expect(capabilitiesLink).toBeVisible();
    await expect(capabilitiesLink).toHaveAttribute('href', '#services');

    // Header uses dark tone at top of homepage, switching to light tone on /services via SPA navigation
    const header = page.locator('#site-header');
    await expect(header).toHaveAttribute('data-header-tone', 'dark');
    if (!isMobile) {
      await expect(hero.locator('canvas').first()).toBeVisible();
      await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('button', { name: 'Services', exact: true }).click();
      await page.getByRole('region', { name: 'Services submenu' }).getByRole('link', { name: 'View All' }).click();
      await page.waitForURL('**/services');
      await expect(header).toHaveAttribute('data-header-tone', 'light');
    }

    expect(consoleErrors).toEqual([]);
  });

  test('CountUp metrics, LogoLoop stack, and AnimatedContent project reveal render cleanly', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');

    // 1. Analytics (ProofStrip) and LogoLoop appear directly after Our Process (#process)
    const orderValid = await page.evaluate(() => {
      const processEl = document.getElementById('process');
      const proofEl = document.querySelector('section[aria-label="Company overview and proof points"]');
      const logoEl = document.querySelector('section[aria-label="Core engineering technology ecosystem"]');
      if (!processEl || !proofEl || !logoEl) return false;
      const afterProcess =
        Boolean(processEl.compareDocumentPosition(proofEl) & Node.DOCUMENT_POSITION_FOLLOWING);
      const afterProof =
        Boolean(proofEl.compareDocumentPosition(logoEl) & Node.DOCUMENT_POSITION_FOLLOWING);
      return afterProcess && afterProof;
    });
    expect(orderValid).toBe(true);

    // 2. CountUp proof strip preserves all 4 exact metrics & replays from 0 on hover
    const proof = page.getByRole('region', { name: 'Company overview and proof points' });
    await proof.scrollIntoViewIfNeeded();
    await expect(proof).toBeVisible();
    for (const metric of ['300+', '7+', '10+', '150+']) {
      await expect(
        proof.locator('span.col-start-1.row-start-1:not([aria-hidden="true"])').filter({ hasText: metric }).first()
      ).toBeVisible();
    }
    const firstCounter = proof.locator('span.tabular-nums').first();
    const firstCounterLive = firstCounter.locator('span.col-start-1.row-start-1:not([aria-hidden="true"])');
    // Allow initial scroll-in count (1.8s + hydration) to finish, then hover to verify replay from 0
    await page.waitForTimeout(2100);
    await expect(firstCounterLive).toHaveText('300+', { timeout: 4000 });
    await page.mouse.move(0, 0);
    await firstCounter.hover();
    await expect
      .poll(
        async () => {
          const txt = (await firstCounterLive.textContent())?.trim() ?? '';
          return Number(txt.replace(/[^\d]/g, ''));
        },
        { timeout: 2000 }
      )
      .toBeLessThan(300);
    await expect(firstCounterLive).toHaveText('300+', { timeout: 4000 });

    // 3. LogoLoop replaces old marquee & includes all 39 technologies from every layer
    await expect(page.locator('#technologies')).toHaveCount(0);
    const techLoopSection = page.getByRole('region', { name: 'Core engineering technology ecosystem' });
    await techLoopSection.scrollIntoViewIfNeeded();
    await expect(techLoopSection.getByText('Core engineering stack across data, AI, and web platforms')).toBeVisible();
    await expect(techLoopSection.locator('.logoloop .logoloop__track')).toBeVisible();
    await expect(page.locator('.marquee-track')).toHaveCount(0);
    const primaryTechItems = techLoopSection.locator('.logoloop__list:not([aria-hidden="true"]) .logoloop__label');
    await expect(primaryTechItems).toHaveCount(39);
    for (const label of [
      'SQL',
      'dbt',
      'Parquet / Iceberg',
      'SQL Modelling',
      'GA4 Telemetry',
      'KPI Governance',
      'RAG Architectures',
      'Vector Search',
      'Structured Outputs',
      'Prompt Evals',
      'Scikit-Learn',
      'GitHub Actions',
      'Playwright QA',
      'REST APIs',
      'Webhooks',
      'Zod Validation',
      'Resend / SMTP',
      'Shopify / WooCommerce',
      'Stripe / Razorpay',
    ]) {
      await expect(primaryTechItems.filter({ hasText: new RegExp(`^${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) })).toHaveCount(1);
    }

    // 3. Selected Work uses AnimatedContent (zero leftover data-reveal inside #work)
    const workSection = page.locator('#work');
    await expect(workSection.locator('[data-reveal]')).toHaveCount(0);
    await workSection.scrollIntoViewIfNeeded();
    await expect(workSection.getByRole('heading', { level: 2 })).toBeVisible();
    await page.waitForTimeout(1050);
    const workHeadingOpacity = await workSection.getByRole('heading', { level: 2 }).evaluate((el) => {
      const parent = el.closest('div[style]') ?? el;
      return Number(getComputedStyle(parent).opacity);
    });
    expect(workHeadingOpacity).toBeGreaterThan(0.95);

    expect(consoleErrors).toEqual([]);
  });
});
