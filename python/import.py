try:
    import httpx
except ImportError:
    print("httpx is NOT installed in this env.")
    raise SystemExit(1)

print("httpx IS installed and working!")

