import sys
import subprocess

def run_linux():
    import os
    fe_next = os.path.join(os.getcwd(), "frontend", ".next")
    # Remove .next if exists (to avoid permission errors)
    if os.path.exists(fe_next):
        try:
            subprocess.run(["rm", "-rf", fe_next], check=True)
            print("[INFO] Removed old .next directory to avoid permission errors.")
        except Exception as e:
            print(f"[WARNING] Could not remove .next: {e}")
    # Ensure permission for frontend folder
    try:
        subprocess.run(["sudo", "chown", "-R", os.getlogin() + ":" + os.getlogin(), os.path.join(os.getcwd(), "frontend")], check=True)
        print("[INFO] Fixed permissions for frontend folder.")
    except Exception as e:
        print(f"[WARNING] Could not chown frontend: {e}")
    subprocess.Popen([
        "gnome-terminal", "--tab", "--", "bash", "-c", "cd backend && npm run dev; exec bash"
    ])
    subprocess.Popen([
        "gnome-terminal", "--tab", "--", "bash", "-c", "cd backend && npx prisma studio; exec bash"
    ])
    subprocess.Popen([
        "gnome-terminal", "--tab", "--", "bash", "-c", "cd frontend && npm run dev; exec bash"
    ])
    print("[INFO] Nếu FE vẫn lỗi quyền, hãy chạy: sudo chown -R $USER:$USER frontend")
    print("[INFO] Nếu cần xóa .next: rm -rf frontend/.next")
    print("[INFO] If backend shows '[nodemon] clean exit - waiting for changes before restart', check for errors above or missing dependencies.")

def run_windows():
    subprocess.Popen(["start", "cmd", "/k", "cd backend && npm run dev"], shell=True)
    subprocess.Popen(["start", "cmd", "/k", "cd backend && npx prisma studio"], shell=True)
    subprocess.Popen(["start", "cmd", "/k", "cd frontend && npm run dev"], shell=True)
    import os
    fe_next = os.path.join(os.getcwd(), "frontend", ".next")
    if os.path.exists(fe_next):
        if not os.access(fe_next, os.W_OK):
            print("[WARNING] FE .next directory is not writable. Run: takeown /F frontend\.next /R")
    print("[INFO] If backend shows '[nodemon] clean exit - waiting for changes before restart', check for errors above or missing dependencies.")

def run_macos():
    subprocess.Popen(["osascript", "-e", 'tell app "Terminal" to do script "cd backend && npm run dev"'])
    subprocess.Popen(["osascript", "-e", 'tell app "Terminal" to do script "cd backend && npx prisma studio"'])
    subprocess.Popen(["osascript", "-e", 'tell app "Terminal" to do script "cd frontend && npm run dev"'])
    import os
    fe_next = os.path.join(os.getcwd(), "frontend", ".next")
    if os.path.exists(fe_next):
        if not os.access(fe_next, os.W_OK):
            print("[WARNING] FE .next directory is not writable. Run: sudo chown -R $(whoami) frontend/.next")
    print("[INFO] If backend shows '[nodemon] clean exit - waiting for changes before restart', check for errors above or missing dependencies.")

def main():
    if len(sys.argv) < 2:
        print("Usage: local.py --l (linux), --d (windows), --m (macos)")
        sys.exit(1)
    arg = sys.argv[1]
    if arg == "--l":
        run_linux()
    elif arg == "--d":
        run_windows()
    elif arg == "--m":
        run_macos()
    else:
        print("Unsupported option. Use: --l (linux), --d (windows), --m (macos)")

if __name__ == "__main__":
    main()
