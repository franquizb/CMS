# Cómo subir tu proyecto a GitHub

Parece que **Git no está instalado** o no está disponible en tu terminal actual.

## 1. Instalar Git
1. Descarga e instala Git desde: [https://git-scm.com/download/win](https://git-scm.com/download/win)
2. Durante la instalación, asegúrate de marcar la opción para agregar Git al PATH.
3. Reinicia tu terminal (o tu editor de código) después de instalar.

## 2. Inicializar y Subir
Una vez instalado, abre una terminal en la carpeta de tu proyecto (`c:\Users\brianfb\Documents\proyecto1`) y ejecuta los siguientes comandos:

```bash
# 1. Inicializar repositorio
git init

# 2. Agregar todos los archivos
git add .

# 3. Guardar cambios (commit)
git commit -m "Initial commit: CMS Portable completado"

# 4. Conectar con GitHub
# (Reemplaza URL_DE_TU_REPO con la url de tu repositorio vacío en GitHub)
git branch -M main
git remote add origin URL_DE_TU_REPO
git push -u origin main
```

## Nota
Ya he creado el archivo `.gitignore` adecuado para evitar subir archivos innecesarios como `node_modules` o la base de datos local.
