# Pixel Coin Collector

Игра на Phaser 3 (Matter.js): персонаж ходит по уровню и собирает монетки. Счётчик отображает количество собранных монет.

## Требования

- Node.js 18+
- В папке `assets/` должны быть: `level.json`, `tileset.png`, `player-character.png`, `player-character_atlas.json`, `player-character_anim.json`

## Установка и запуск

```bash
npm install
npm run dev
```

Откройте в браузере адрес, который выведет Vite (обычно `http://localhost:5173`).

## Сборка

```bash
npm run build
```

Результат в папке `dist/`. Просмотр собранной версии: `npm run preview`.

## Управление

- **W / A / S / D** — движение.

## Структура проекта

- **`/src`** — исходный код:
  - `scripts/main.ts`, `config.ts` — точка входа и конфиг Phaser
  - `scenes/root.ts` — главная сцена (уровень, игрок, монетки, счётчик)
  - `Classes/Level.ts` — загрузка тайлмапа и слоёв
  - `Classes/Player.ts` — персонаж и управление
  - `Classes/Coins.ts` — монетки и коллизия с игроком
- **`assets/`** — ресурсы (карта, тайлы, спрайт персонажа)
- **`package.json`** — зависимости (phaser, phaser-matter-collision-plugin) и скрипты (dev, build, preview)
- **`.gitignore`** — игнорируются `node_modules/`, `dist/`, IDE, `.env`

## Git

Репозиторий можно инициализировать так:

```bash
git init
git add .
git commit -m "Initial commit"
```

Используется стандартный `.gitignore` (node_modules, dist, логи, IDE).
