# Barra de progreso dinámica

Proyecto web sencillo hecho con HTML, CSS y JavaScript.

## Descripción

Esta aplicación muestra una barra de progreso calculada a partir de dos valores numéricos:

- **Valor obtenido**.
- **Valor total**.

Además, muestra:

- El **porcentaje** que representa el valor obtenido sobre el total.
- La **diferencia numérica** entre el total y el valor obtenido.

## Estructura del proyecto

```text
/proyecto
├── index.html
├── style.css
└── script.js
```

## Funcionamiento

1. Introduce un valor en el campo **Valor obtenido**.
2. Introduce un valor en el campo **Valor total**.
3. La barra se actualizará automáticamente.
4. Se mostrará el porcentaje calculado y la diferencia entre ambos valores.

## Fórmula usada

```text
porcentaje = (valor_obtenido / valor_total) * 100
diferencia = valor_total - valor_obtenido
```

## Uso

Abre el archivo `index.html` en el navegador y completa los campos numéricos.

## Archivos

- `index.html`: estructura principal.
- `style.css`: estilos visuales.
- `script.js`: lógica de cálculo y actualización.