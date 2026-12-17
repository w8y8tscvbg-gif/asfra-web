**Veredicto: CAMBIOS**

Quedan pendientes estos ajustes puntuales:

1. **Precio tachado del hero** ([WebDesign.tsx](file:///C:/Users/info/Documents/asfra-web/src/components/home/WebDesign.tsx#L36)): falta `<span className="sr-only">{t.plans.regular} </span>` dentro de `<s>` (se añadió en los planes, pero no en el hero).
2. **Jerga restante** ([paginas-web.ts](file:///C:/Users/info/Documents/asfra-web/src/content/paginas-web.ts#L120-L411)): siguen sin reemplazarse *"el código"* / *"the code"* (líneas 120, 238, 290, 408), *"Página que capta"* (línea 155) y *"copy"* en el FAQ en inglés (línea 411).
3. **Idioma oculto en Plan 1** ([paginas-web.ts](file:///C:/Users/info/Documents/asfra-web/src/content/paginas-web.ts#L160-L162)): *"1 idioma"* sigue plegado dentro de `Ver qué incluye`; conviene mostrarlo en `meta` o `sub`.
4. **Limpieza menor**: `hero.terms` (contradice a `plans.sub`) y `plans.launchNote` no se renderizan en [paginas-web.ts](file:///C:/Users/info/Documents/asfra-web/src/content/paginas-web.ts#L102-L315), y `.costs` quedó sin uso en [home.css](file:///C:/Users/info/Documents/asfra-web/src/app/[lang]/home.css#L649-L655).
