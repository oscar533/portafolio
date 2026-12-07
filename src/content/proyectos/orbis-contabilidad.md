---
titulo: "ORBIS • Lector de Facturas OCR a Excel"
subtitulo: "Escaneo inteligente de facturas (Azure Document Intelligence + XML FEL) con exportación directa a .xlsx"
resumen: "Submódulo ágil para despachos y empresas en Guatemala: permite subir fotos, PDFs o XML FEL, visualizar la factura lado a lado junto a sus datos extraídos editables y generar un archivo Excel con fórmulas automáticas."
categoria: "Automatización & IA"
estado: "Demo disponible"
anio: "2026"
orden: 2
destacado: true
accentColor: "#10B981"
stack: ["Azure Document Intelligence", "XML FEL SAT", "ExcelJS", "NestJS", "React 18", "TypeScript"]
repoUrl: "https://github.com/oscar533/orbis"
metricas:
  - label: "Formatos"
    valor: "JPG, PNG, PDF, XML"
  - label: "Precisión XML FEL"
    valor: "100% nativo"
  - label: "Salida"
    valor: "Excel .xlsx con SUM"
---

## El reto

Digitar manualmente decenas o cientos de facturas físicas y electrónicas en Excel consume horas de trabajo contable y genera errores humanos en NIT, montos e IVA.

## La solución en ORBIS

Construí el submódulo **Leer Archivo** dentro del ecosistema ORBIS con un flujo directo de 3 pasos sin fricción:

### Flujo de trabajo

- **1. Carga universal:** soporta arrastrar y soltar imágenes (`JPG`/`PNG`), documentos `PDF`, toma de foto desde celular y archivos `XML FEL` de Guatemala.
- **2. Visor lado a lado:** muestra el documento original (imagen, visor PDF embebido o código XML) junto a los campos editables extraídos (Proveedor, NIT, No. Factura, Fecha, Subtotal, IVA 12% y Total en Quetzales).
- **3. Exportación real a Excel (`.xlsx`):** acumula múltiples facturas verificadas y genera en el backend un libro Excel profesional con `ExcelJS`, formato de moneda `"Q "#,##0.00` y fórmulas `=SUM(...)` automáticas.
