# Dental AI Lab

Prototype local de gestion dentaire destiné à expérimenter l'intégration de modèles open-weight via Ollama. Toutes les données d'exemple sont fictives. Ce projet n'est pas un dispositif médical et ne doit pas être utilisé pour des soins réels.

## Prérequis
- Node.js 20.9 ou supérieur
- npm
- Ollama sera requis pour les fonctions IA (ajouté dans une phase ultérieure)

## Démarrage
```bash
npm install
cp .env.example .env.local
npm run db:init
npm run dev
```
Ouvrir http://localhost:3000. Le fichier SQLite local est créé dans `data/dental-ai-lab.sqlite` et exclu de Git.

## Phase actuelle
Le socle Next.js, le schéma SQLite (patients, consultations, brouillons IA, suivis), les données synthétiques, le dépôt patient et le tableau de bord initial sont en place. Les API et écrans des consultations et de l'IA sont en cours de construction.

## Configuration IA prévue
```env
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=qwen3.5:4b
AI_REQUEST_TIMEOUT_MS=120000
```
Installation Ollama : https://ollama.com/download, puis `ollama pull qwen3.5:4b`. Ollama doit rester accessible uniquement localement.
