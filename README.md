# Танилцуулга Вэб Сайт

Энэ нь энгийн static танилцуулга вэб сайт жишээ.

Файлууд:
- index.html
- styles.css
- script.js

Хэрхэн GitHub руу шидэх (оролт: таны GitHub репозиторийн URL):

```bash
# 1. Тушаалын мөрөнд фолдерруу ороод
git init
git add .
git commit -m "Initial site"

# 2. GitHub дээр шинэ репозитор үүсгээд remote нэмэх
# Example: git remote add origin https://github.com/your-username/your-repo.git
git remote add origin <YOUR_GITHUB_REPO_URL>

# 3. Нэвтрүүлж түлхэх
git branch -M main
git push -u origin main
```

GitHub Pages дээр байрлуулах (сонголт):
- GitHub репозиторийн `Settings` → `Pages` хэсгээс `main` branch-ыг root болгон сонгох.

Хэрэв та миний оролтоор шууд таны GitHub руу шидүүлэхийг хүсвэл таны репозиторийн URL болон (хэрэв шаардлагатай бол) түргэн туслахын тулд `gh` CLI эсвэл хувийн токенийн зөвшөөрлийг өгнө үү.
