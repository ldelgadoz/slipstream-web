<p align="center">
  <img src="img/slipstream_logo.png" alt="Logo de Slipstream Webs" width="180">
</p>

<h1 align="center">Slipstream Webs</h1>

<p align="center">
  Mi landing para ofrecer webs a negocios locales de Alcalá de Henares y alrededores 
</p>

---

## ¿Qué es esto?

Soy Luis, estudiante de DAM, y estoy empezando a hacer páginas web para negocios de mi zona. Este repo es mi página comercial y también las **webs de demostración** que enseño a los clientes para que vean cómo podría quedar la suya.

La idea es que sean rápidas, que se vean bien en el móvil y que te acaben escribiendo o llamando.

## Qué tiene la landing

- **Rápida:** solo HTML5 y CSS3, sin frameworks ni cosas pesadas.
- **Responsive:** se adapta a móvil, tablet y ordenador, con un estilo oscuro con toques neón (el morado del logo).
- **Formulario de contacto que funciona:** usa la API de Web3Forms, así me llegan los mensajes al correo sin tener backend. Lleva un honeypot para que no se cuele el spam.
- **Pensada para vender:** servicios claros (web corporativa rápida, optimización local y hosting/mantenimiento), cómo trabajo en tres pasos y botones de contacto bien visibles.

## Webs de demostración

| Carpeta | Qué es |
|---|---|
| `demo-restaurante/` | Restaurante con varias páginas: inicio, carta, menú del día, reservas y contacto |
| `demo-clinica/` | Clínica dental: inicio, tratamientos, equipo, preguntas frecuentes y cita |
| `demo-taller/` | Taller mecánico en verde lima, con animaciones |
| `demo-taller-v2/` | Segunda versión del taller en rojo, con scroll horizontal y coche en SVG |
| `demo-neumaticos-manolo/` | Neumáticos Manolo (Alcalá de Henares): inicio, neumáticos, catálogo de llantas, renting y contacto, en negro, amarillo y naranja |

Los textos, opiniones, teléfonos y números de las demos son **de ejemplo**. Se cambian por los datos reales de cada cliente.

## Tecnologías

- **HTML5:** estructura semántica.
- **CSS3:** Flexbox, Grid, variables y transiciones.
- **JavaScript:** el justo (menús, animaciones al hacer scroll, filtros), sin librerías.
- **Web3Forms:** para el formulario de contacto.

## Estructura

```
├── index.html          # Landing principal
├── servicios/          # Índice de servicios + una página por servicio
├── style.css           # Estilos de la landing
├── img/                # Logo y símbolo de Slipstream
├── demo-restaurante/   # Demo de restaurante
├── demo-clinica/       # Demo de clínica dental
├── demo-taller/        # Demo de taller (verde lima)
├── demo-taller-v2/     # Demo de taller (rojo, animada)
├── demo-neumaticos-manolo/ # Demo de Neumáticos Manolo (multipágina)
├── contacto.html       # Formulario de contacto
├── proyectos.html      # Entradas con lo último que he creado
└── README.md
```

## Probarlo en local

1. Clona el repo:

   ```bash
   git clone https://github.com/ldelgadoz/slipstream-web.git
   ```

2. Entra en la carpeta:

   ```bash
   cd slipstream-web
   ```

3. Abre `index.html` en el navegador o usa la extensión **Live Server** de VS Code (se recarga sola cuando guardas).

## Contacto

- **Luis Delgado**
-  Alcalá de Henares y Madrid, España
-  luisdelgadozam@gmail.com
