# Registro del equipo (asfra-web)

| Fecha | Quién | Qué | Archivos | Resultado |
|---|---|---|---|---|
| 2026-12-17 | Claude | Textos legales finales sin abogado (privacidad y términos ES/EN), opción "No vender ni compartir" + GPC, permiso uno a uno en cotización, casilla de agencias, aviso de renovación de Piloto, contrato de páginas web; 2 vueltas de agy aplicadas | `src/content/legal.ts`, `src/lib/privacyChoice.ts`, `src/components/legal/*`, `src/components/analytics/MetaPixel.tsx`, `src/lib/analytics.ts`, formularios, `equipo/legal/INVESTIGACION.md`, `venta-paginas-web/CONTRATO_BORRADOR.md` | tsc y 15/15 pruebas OK; sin push; noindex hasta el sí de Julián |
- 2026-12-17 · Claude (legal) · Comisión en una frase corta y general (privacidad y A7), sin A8 ni datos del agente; garantía de arranque y frase de Gemini confirmadas por Julián; riesgos en INVESTIGACION.md · src/content/legal.ts, equipo/legal/INVESTIGACION.md · tsc, eslint, build y 15/15 pruebas OK
