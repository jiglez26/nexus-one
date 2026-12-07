# NEXUS ONE — MVP 0.1.0

Panel web inicial, adaptable a computadora, tablet y móvil.

## Requisitos
- Node.js 20 o superior
- npm

## Ejecutar localmente
```bash
npm install
npm run dev
```
Abre la dirección local que Vite muestre en la terminal.

## Compilar
```bash
npm run build
```

## Estado de esta entrega
- Interfaz responsive y navegación entre secciones.
- Panel de módulos, búsqueda y avisos locales.
- Datos y estados de demostración; no se conecta a cámaras, sensores ni servicios externos.
- No incluye autenticación ni control remoto. Esas funciones requieren backend, permisos y configuración segura.

## Arquitectura objetivo
- Cliente web: React + TypeScript (esta entrega).
- API: Node.js + TypeScript, autenticación OIDC/OAuth2 y autorización por roles.
- Datos: PostgreSQL + PostGIS para activos geográficos.
- Tiempo real: WebSockets para eventos; MQTT con TLS para dispositivos IoT propios.
- Archivos y vídeo: almacenamiento privado y streaming autorizado; nunca exponer cámaras directamente al navegador.
- IA: servicio aislado para analizar únicamente contenido permitido, con trazabilidad y revisión humana.
- Seguridad: MFA, mínimo privilegio, cifrado en tránsito y reposo, auditoría, límites de tasa y consentimiento explícito.

## Siguientes hitos
1. Repositorio y despliegue de esta interfaz.
2. API segura, usuarios, organizaciones y roles.
3. Mapa con fuentes públicas y activos propios/autorizados.
4. Integración de un sensor IoT de prueba mediante MQTT.
5. Integración de cámaras propias con acceso autenticado.
6. Alertas y analítica de IA con controles de privacidad.
