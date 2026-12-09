# Resume source

HTML sources for the downloadable CVs. This folder is not inside `public/`, so the HTML is not served. The site links to the generated PDFs in `public/`.

From the repo root, regenerate a PDF with headless Chromium:

```
chromium --headless --no-pdf-header-footer --print-to-pdf=public/<name>.pdf resume-source/<name>.html
```

Replace `<name>` with `Beatriz_Knabben_Resume` or `Beatriz_Knabben_Curriculo_PT`. Keep those PDF filenames so existing links keep working.
