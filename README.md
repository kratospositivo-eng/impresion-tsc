**Archivos para la impresion**

Éste repositorio almacena los archivos usados para configurar la impresión desde APEX.

**Pasos para la instalacion:**

- Clonar el repositorio
- Abrir un PoweShell y realizar como administrador en el directorio del proyecto clonado:
**npm install express download-pdf http fs-extra node-windows qckwinsvc child_process**
- Correr la ejecucion de **qckwinsvc** para la creacion del demonio, se adjunta un ejemplo:
	- prompt: Service name: Hello
	- prompt: Service description: Greets the world
	- prompt: Node script path: C:\my\folder\hello.js
	- prompt: Should the service get started immediately? (y/n): y
	- Service installed.
	- Service started.
- Descomprimir los archivos rar de **/GS y GH** y copiar las carpetas resultantes en **C:\Program Files (x86)**.
- Pasos instalacion de los modulos de Python (en la PowwerShell)
	- **python -m pip install --upgrade pip**
	- **python get-pip.py to install pip** (éste paso es necesario solo si no se tiene instalado pip)
	- **pip install pywin32**
- Modificar la rutas en el archivo  **printPython** (si es necesario).

**Nota**

- Siempre que se hace una nueva instalacion tener en cuenta la ruta de la carpeta para configurar qckwinsvc
- Se necesita tener instalado en la maquina destino lo siguiente:
	- Una impresora con sus correspondientes drivers, conectada y seleccionada
	 como predeterminada.
	- Git
	- NodeJS
	- Python
- Actualmente el proceso de borrado del pdf está a cargo del programa en Python. 
