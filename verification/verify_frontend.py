import subprocess
import time
import os
from playwright.sync_api import sync_playwright

def run_verify():
    # Kill any existing processes on ports 8000 and 3000
    subprocess.run("kill $(lsof -t -i :8000) 2>/dev/null || true", shell=True)
    subprocess.run("kill $(lsof -t -i :3000) 2>/dev/null || true", shell=True)

    # Start Laravel API
    api_process = subprocess.Popen(
        ["php", "artisan", "serve", "--port=8000"],
        cwd="/app/car-rental-api",
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )

    # Start React Frontend
    frontend_process = subprocess.Popen(
        ["npm", "run", "dev", "--", "--port", "3000"],
        cwd="/app/car-rental-frontend",
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )

    print("Waiting for servers to start...")
    time.sleep(15)

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(record_video_dir="/app/verification/video")
            page = context.new_page()

            # 1. Home Page
            print("Capturing Home Page...")
            page.goto("http://localhost:3000")
            page.wait_for_timeout(2000)
            page.screenshot(path="/app/verification/home.png")

            # 2. Cars Listing
            print("Capturing Cars Listing...")
            page.click("text=Browse Cars")
            page.wait_for_timeout(2000)
            page.screenshot(path="/app/verification/listing.png")

            # 3. Login and Admin
            print("Logging in as Admin...")
            page.goto("http://localhost:3000/login")
            page.fill("input[name='email']", "admin@carrental.com")
            page.fill("input[name='password']", "password")
            page.click("button:has-text('Sign in')")
            page.wait_for_timeout(3000)

            print("Capturing Admin Dashboard...")
            page.screenshot(path="/app/verification/admin.png")

            context.close()
            browser.close()
            print("Verification complete.")
    except Exception as e:
        print(f"Error during verification: {e}")
    finally:
        api_process.terminate()
        frontend_process.terminate()

if __name__ == "__main__":
    run_verify()
