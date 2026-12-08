# Ω&Mega Solar V3.1

Aplicación PWA mobile-first para gestión de operación y mantenimiento fotovoltaico.

## Funciones implementadas
- Inventario con unidad de medida por producto y cantidades decimales.
- Entradas, salidas, instalaciones, traspasos, recuperaciones y bajas.
- Instalación asociada a planta existente o creación de planta nueva desde el movimiento.
- Plantas con dirección, coordenadas del acceso, indicaciones y contactos telefónicos.
- Ficha de planta con navegación a Google Maps e historial de materiales.
- Activos clasificados en herramientas, equipos y accesorios; registro de serie, estado, ubicación, responsable y cantidad.
- Historial con búsqueda y filtros por tipo y fecha.
- Estadísticas con filtros temporales y por planta, consumo agrupado por producto y unidad.
- Exportación de inventario, movimientos, plantas, activos, estadísticas y respaldo JSON.
- Edición de registros y papelera con restauración o eliminación definitiva.
- PWA con caché de aplicación y base IndexedDB local.

## Ejecutar
Servir por HTTPS o con un servidor local:
```bash
python -m http.server 8080
```
Abrir `http://localhost:8080`.

## Importante: límites conocidos
- Esta entrega es local/offline. No incluye autenticación, sincronización multiusuario ni Firebase. No se deben usar varios dispositivos como si compartieran datos.
- El acceso GPS requiere HTTPS (o localhost) y permiso del usuario.
- Las coordenadas guardadas corresponden al punto de acceso que captures; comprueba que sea el portón correcto.
- Exportación CSV es compatible con Excel; no genera formato XLSX nativo ni PDF.
- No se ha probado todavía en una instalación Android real ni con datos de producción.
- Los datos se guardan en IndexedDB del navegador. Exporta respaldos JSON periódicamente.
- Papelera: al enviar un movimiento a la papelera se revierte su efecto en el stock; al restaurarlo se reaplica. Los registros eliminados definitivamente no pueden recuperarse.
