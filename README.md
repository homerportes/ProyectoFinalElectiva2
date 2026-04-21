# Practica Final DevOps CI/CD con GitHub

Aplicacion web "Hola Mundo" creada para practicar Git, pruebas unitarias, Docker y GitHub Actions.

## Ejecutar localmente

```bash
npm install
npm start
```

Abrir:

```text
http://localhost:3000
```

## Ejecutar pruebas

```bash
npm test
```

## Ejecutar con Docker

```bash
docker build -t practica-final-devops .
docker run -p 3000:3000 practica-final-devops
```

## CI/CD

El workflow `.github/workflows/ci-cd.yml` se ejecuta al hacer `push` a la rama `main` y realiza:

1. Instala dependencias con `npm ci`.
2. Ejecuta pruebas unitarias con `npm test`.
3. Construye y publica la imagen en Docker Hub.
4. Lanza un deploy en Render usando un Deploy Hook.

## Secretos requeridos en GitHub

Configurar estos secretos en `Settings > Secrets and variables > Actions`:

- `DOCKERHUB_USERNAME`: usuario de Docker Hub.
- `DOCKERHUB_TOKEN`: access token de Docker Hub.
- `RENDER_DEPLOY_HOOK_URL`: Deploy Hook URL del servicio en Render.

## Imagen Docker

La imagen se publica como:

```text
docker.io/<DOCKERHUB_USERNAME>/practica-final-devops:latest
```

## Enlaces de entrega

- Repositorio publico: pegar aqui el enlace del repositorio de GitHub.
- Aplicacion en produccion: pegar aqui la URL publicada en Render.
