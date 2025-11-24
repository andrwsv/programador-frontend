# Guía de Configuración de GitHub

Sigue estos pasos para subir tu proyecto a GitHub:

## 1. Crear el Repositorio en GitHub
1. Ve a [github.com/new](https://github.com/new).
2. Inicia sesión si es necesario.
3. En **Repository name**, escribe: `programador-net` (o el nombre que prefieras).
4. Asegúrate de que esté seleccionado **Public** o **Private** según tu preferencia.
5. **NO** marques "Initialize this repository with a README", .gitignore o license (ya tenemos el código local).
6. Haz clic en **Create repository**.

## 2. Conectar tu Proyecto Local
Copia los comandos que aparecen en la sección **"…or push an existing repository from the command line"**. Deberían verse así (reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub):

```bash
git remote add origin https://github.com/TU_USUARIO/programador-net.git
git branch -M main
git push -u origin main
```

## 3. Ejecutar los Comandos
Abre una terminal en la carpeta de tu proyecto (`c:\Users\mpgcovillegasa\Desktop\app-servicios`) y pega los comandos que copiaste.

Si es la primera vez que usas git en esta máquina, es posible que te pida tus credenciales.
