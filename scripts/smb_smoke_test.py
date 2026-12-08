import os

from playwright.sync_api import sync_playwright

BASE = os.environ.get("SMB_BASE", "http://127.0.0.1:3000")
ROUTES = [
    "/",
    "/products",
    "/catalogue",
    "/products/corrugation-gum-powder",
    "/products/pasting-gum-powder",
    "/products/dextrin-gum-powder",
    "/products/auto-plant-gum-powder",
    "/products/dextgin",
    "/applications",
    "/about",
    "/why-choose-us",
    "/contact",
    "/request-a-quote",
]
VIEWPORTS = [360, 390, 768, 1024, 1440]


def assert_no_overflow(page, width):
    overflow = page.evaluate(
        "({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth })"
    )
    assert overflow["scroll"] <= overflow["width"] + 1, f"horizontal overflow at {width}px: {overflow}"


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(viewport={"width": 390, "height": 844})
    context.grant_permissions(["clipboard-read", "clipboard-write"], origin=BASE)
    page = context.new_page()
    page.on("console", lambda message: print(f"BROWSER CONSOLE {message.type}: {message.text}"))
    page.on("pageerror", lambda error: print(f"BROWSER ERROR: {error}"))

    for width in VIEWPORTS:
        page.set_viewport_size({"width": width, "height": 900})
        for route in ROUTES:
            response = page.goto(BASE + route, wait_until="domcontentloaded")
            page.wait_for_timeout(150)
            assert response and response.ok, f"failed route {route} at {width}px"
            assert page.locator("main#main").count() == 1, f"missing main on {route}"
            assert page.locator('meta[name="robots"]').get_attribute("content").find("noindex") >= 0
            assert_no_overflow(page, width)

    brochure = page.request.get(BASE + "/catalogue/smb-enterprise-brochure.pdf")
    assert brochure.ok, f"brochure failed: {brochure.status}"
    assert "application/pdf" in brochure.headers.get("content-type", ""), brochure.headers
    assert len(brochure.body()) > 2_000_000, "brochure asset is unexpectedly small"

    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(BASE + "/", wait_until="domcontentloaded")
    page.get_by_role("button", name="Open navigation").click()
    assert page.locator("#primary-navigation.is-open").is_visible()
    products_link = page.locator("#primary-navigation a[href='/products']")
    assert products_link.count() == 1
    products_link.click()
    page.wait_for_timeout(500)
    assert page.url.rstrip("/").endswith("/products"), page.url

    page.goto(BASE + "/products/corrugation-gum-powder", wait_until="domcontentloaded")
    page.wait_for_url("**/products/corrugation-gum-powder")
    page.get_by_role("link", name="Enquire about Corrugation gum").click()
    page.wait_for_url("**/request-a-quote?product=corrugation-gum-powder")
    assert page.url.endswith("/request-a-quote?product=corrugation-gum-powder")
    assert page.locator('select[name="product"]').input_value() == "Corrugation Gum Powder"

    page.locator('input[name="name"]').fill("Asha Patel")
    page.locator('input[name="company"]').fill("Patel Packaging")
    page.locator('input[name="phone"]').fill("123")
    page.locator('input[name="city"]').fill("Ahmedabad")
    page.locator('input[name="quantity"]').fill("500 kg per month")
    page.get_by_role("button", name="Preview enquiry").click()
    assert page.locator(".quote-result").count() == 0, "invalid phone was accepted"

    page.locator('input[name="phone"]').fill("+91 98765 43210")
    page.get_by_role("button", name="Preview enquiry").click()
    assert page.locator(".quote-result").is_visible()
    mailto = page.get_by_role("link", name="Open email draft").get_attribute("href")
    assert mailto and mailto.startswith("mailto:infosmbenterprise@gmail.com")
    page.get_by_role("button", name="Copy enquiry").click()
    assert "Patel Packaging" in page.evaluate("navigator.clipboard.readText()")

    print("PASS: routes, responsive widths, mobile menu, preselection, validation, mailto, copy, noindex, and overflow")
    browser.close()
