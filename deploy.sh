#!/data/data/com.termux/files/usr/bin/bash
set -e

PROJECT_DIR="/storage/emulated/0/Download/fundacion-galgos-v2"
PATCH_FOLDER="${1:-}"
COMMIT_MSG="${2:-Update OMEGA build}"

cd "$PROJECT_DIR"
BRANCH="$(git rev-parse --abbrev-ref HEAD)"
echo "==> Rama activa: $BRANCH"

if [ -n "$PATCH_FOLDER" ]; then
  echo "==> 1. Descargando parche '$PATCH_FOLDER' desde Google Drive..."
  rclone copy "gdrive:fundacion-galgos/$PATCH_FOLDER" "$PROJECT_DIR" --progress
fi

echo "==> 2. Compilando dist/index.html y corriendo QA Gate..."
python build_portable.py

echo "==> 3. Subiendo cambios a GitHub ($BRANCH)..."
git add .
if git diff --cached --quiet; then
  echo "Sin cambios nuevos para subir."
else
  git commit -m "$COMMIT_MSG"
  git push -u origin "$BRANCH"
  if [ "$BRANCH" = "main" ]; then
    echo "✓ Publicado en https://solopez-pedro.github.io/fundacion-galgos/"
  else
    echo "✓ Subido a la rama '$BRANCH' (producción 'main' sigue intacta)."
  fi
fi
