# bakur.dev

Личный сайт Юрия Бакурова: рабочий стол в аква-палитре, окна, папка проектов, просмотр и скачивание резюме. React, TypeScript, Vite и styled-components. Бэкенд и база данных не нужны.

## Локальный запуск

Node.js 22.12 или новее:

```sh
npm ci
npm run dev
```

Открыть http://127.0.0.1:3001. `npm run build` проверяет TypeScript и создаёт `dist/`.

## Автодеплой

Workflow `.github/workflows/deploy.yml` запускается при каждом пуше в `main`. Его также можно запустить вручную в Actions. Сначала выполняются чистая установка зависимостей и сборка. Затем архив передаётся по SSH на сервер `89.167.56.190`. Параллельные выкладки сериализованы.

Секрет репозитория `BAKUR_DEPLOY_SSH_KEY` содержит отдельный приватный Ed25519-ключ CI. Ключ хранится только в GitHub Actions Secrets, вне исходников. Закреплённый публичный ключ сервера находится в `deployment/known_hosts`; проверка хоста обязательна.

Пользователь `bakur-deploy` не имеет sudo. Его SSH-ключ разрешает только приём релиза и проверку текущего пути. Root-ключ в CI не используется. Одноразовая настройка сервера выполняется root-пользователем через `deployment/bootstrap-ci.sh /path/to/ci-public-key.pub`.

Каждая сборка размещается в `/srv/bakur.dev/releases/<run>-<attempt>-<commit>`. После проверки архива ссылка `/srv/bakur.dev/current` переключается атомарно. Сервер проверяет опубликованный commit через HTTPS и при ошибке возвращает предыдущий релиз. GitHub Actions дополнительно проверяет главную, PDF и превью. Путь предыдущей успешной версии сохраняется в `/srv/bakur.dev/previous`.

Nginx раздаёт статические файлы из `/srv/bakur.dev/current`. Node.js на сервере не требуется. HTTPS-сертификат обслуживает Certbot с автоматическим продлением; `www.bakur.dev` перенаправляется на `bakur.dev`.

## Контент

- `src/desktop-os.tsx` — окна, папки, меню, панель задач.
- `src/desktop-os-style.ts` — оформление рабочего стола.
- `src/desktop-copy.ts` — RU/EN и основные настройки.
- `public/yuri-bakurov-resume.pdf` — скачиваемое резюме.
- `public/resume-preview/page-1.jpg` — превью первой страницы резюме.

После замены PDF обновите превью с помощью Poppler:

```sh
pdftoppm -scale-to 1400 -jpeg -jpegopt quality=85 public/yuri-bakurov-resume.pdf public/resume-preview/page
```

Предыдущие варианты оформления сохранены для сравнения по `/aqua-1`, `/aqua-2`, `/concept-1`–`/concept-3`, `/version-2`–`/version-5` и `/original`.
