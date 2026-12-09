/* ==========================================================================
   Configuración de Tailwind CSS compartida por todas las páginas.
   Debe cargarse justo DESPUÉS del script del CDN de Tailwind, porque
   necesita que el objeto global "tailwind" ya exista.
   ========================================================================== */

tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            // Paleta de colores del sitio
            "colors": {
                "tertiary-container": "#6f6e69",
                "on-primary-container": "#cbfed4",
                "surface": "#fbf9f8",
                "on-secondary-fixed-variant": "#6f3810",
                "surface-bright": "#fbf9f8",
                "secondary-fixed-dim": "#ffb68b",
                "on-surface": "#1b1c1c",
                "error-container": "#ffdad6",
                "on-background": "#1b1c1c",
                "surface-container-high": "#eae8e7",
                "primary-fixed": "#bcefc5",
                "secondary-container": "#ffaf7d",
                "on-tertiary-fixed-variant": "#474742",
                "outline-variant": "#c1c9bf",
                "on-tertiary-container": "#f4f1ea",
                "on-surface-variant": "#414941",
                "on-secondary": "#ffffff",
                "primary": "#325f3f",
                "secondary-fixed": "#ffdbc8",
                "background": "#fbf9f8",
                "on-primary-fixed": "#00210d",
                "surface-container-lowest": "#ffffff",
                "surface-container": "#f0eded",
                "on-tertiary": "#ffffff",
                "inverse-primary": "#a1d2aa",
                "on-error-container": "#93000a",
                "inverse-surface": "#303030",
                "error": "#ba1a1a",
                "surface-variant": "#e4e2e1",
                "primary-container": "#4a7856",
                "on-primary-fixed-variant": "#225031",
                "tertiary": "#565651",
                "on-tertiary-fixed": "#1c1c18",
                "on-primary": "#ffffff",
                "on-error": "#ffffff",
                "surface-container-highest": "#e4e2e1",
                "inverse-on-surface": "#f2f0f0",
                "secondary": "#8c4f25",
                "on-secondary-fixed": "#321300",
                "surface-dim": "#dcd9d9",
                "tertiary-fixed": "#e5e2db",
                "primary-fixed-dim": "#a1d2aa",
                "outline": "#717971",
                "on-secondary-container": "#794017",
                "surface-container-low": "#f5f3f3",
                "surface-tint": "#3a6847",
                "tertiary-fixed-dim": "#c9c6c0"
            },
            // Redondeo de esquinas
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            // Márgenes y espaciados propios
            "spacing": {
                "margin-mobile": "16px",
                "gutter": "24px",
                "margin-desktop": "40px",
                "container-max": "1200px",
                "base": "8px"
            },
            // Familias tipográficas
            "fontFamily": {
                "label-sm": ["Plus Jakarta Sans"],
                "display-lg": ["Plus Jakarta Sans"],
                "body-md": ["Plus Jakarta Sans"],
                "headline-md": ["Plus Jakarta Sans"],
                "body-lg": ["Plus Jakarta Sans"],
                "display-lg-mobile": ["Plus Jakarta Sans"]
            },
            // Tamaños de texto (tamaño, interlineado, espaciado y grosor)
            "fontSize": {
                "label-sm": ["14px", { "lineHeight": "20px", "letterSpacing": "0.01em", "fontWeight": "600" }],
                "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                "display-lg-mobile": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700" }]
            }
        }
    }
};
