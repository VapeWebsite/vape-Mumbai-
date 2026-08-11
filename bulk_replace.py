import os
import re

# Files to update
files = [
    "src/app/layout.js",
    "src/app/page.js",
    "src/app/shop/page.js",
    "src/app/product/[slug]/page.js",
    "src/data/products.js",
]

# Replacements to make
replacements = [
    # WhatsApp number
    ("8529360618", "919394309383"),
    ("wa.me/8529360618", "wa.me/919394309383"),
    
    # City - case sensitive
    ("Chennai", "Mumbai"),
    ("chennai", "mumbai"),
    
    # SEO title
    ("Vape Shop Mumbai | Premium Disposable Vapes", "Vape Shop Mumbai | Buy Premium Disposable Vapes Online"),
    
    # Footer copyright
    ("Vape Shop Mumbai", "Vape Shop Mumbai"),
]

for filepath in files:
    if not os.path.exists(filepath):
        print(f"SKIP (not found): {filepath}")
        continue
    
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
    
    original = content
    
    for old, new in replacements:
        content = content.replace(old, new)
    
    if content != original:
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)
        changes = sum(1 for old, new in replacements if old in original)
        print(f"UPDATED: {filepath}")
    else:
        print(f"NO CHANGES: {filepath}")

print("\nDone!")
