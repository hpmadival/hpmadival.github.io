"""
Keep awake robot for Streamlit Community Cloud apps.

It opens every app listed in apps.txt in a hidden browser, the way a real
visitor would. If an app is asleep, it clicks the "wake up" button and waits
for the app to start. GitHub Actions runs this file every few hours.
"""
import re
import sys
from playwright.sync_api import sync_playwright

WAKE_BUTTON = re.compile(r"get this app back up", re.IGNORECASE)


def read_app_links(path="apps.txt"):
    links = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#"):
                links.append(line)
    return links


def main():
    links = read_app_links()
    if not links:
        print("No app links in apps.txt yet. Nothing to do.")
        return 0

    problems = 0
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for link in links:
            page = browser.new_page()
            try:
                page.goto(link, timeout=90_000, wait_until="domcontentloaded")
                page.wait_for_timeout(10_000)  # give the page time to show its state
                button = page.get_by_role("button", name=WAKE_BUTTON)
                if button.count() > 0:
                    button.first.click()
                    print(f"Was asleep, woke it up: {link}")
                    page.wait_for_timeout(90_000)  # let the app finish starting
                else:
                    print(f"Already awake: {link}")
            except Exception as error:
                problems += 1
                print(f"Problem opening {link}: {error}")
            finally:
                page.close()
        browser.close()

    # A failed run makes GitHub email you, so you know an app is broken.
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
