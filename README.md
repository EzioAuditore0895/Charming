# Charming

Landing responsive de Charming, hecha con Angular standalone y TypeScript. Las secciones están en `src/app/components`, los modelos y ejemplos en `src/app/models` y `src/app/data`, y los servicios en `src/app/services`.

## Desarrollo

```bash
npm install
npm start
```

La aplicación queda disponible en `http://localhost:4200`. Para validar producción y ejecutar pruebas:

```bash
npm run build
npm test -- --watch=false
```

## Personalización

- Cambiá las imágenes de referencia en `src/app/data/products.ts` y `src/app/data/portfolio.ts` por las fotografías de los productos reales.
- El patrón nocturno compartido se usa en las secciones oscuras y está en `public/images/charming-night-pattern.png`.
- Configurá el número internacional de WhatsApp y la cuenta oficial de Instagram en `src/app/services/contact.service.ts`. El número está vacío por defecto: WhatsApp permite elegir el destinatario antes de enviar el mensaje.
- Reemplazá el logotipo tipográfico temporal de la navegación y el pie por el archivo original cuando esté disponible; no se incluye ni modifica ningún logo en esta versión.
- El formulario valida los campos y prepara el mensaje en WhatsApp. No envía ni almacena datos en un servidor.
