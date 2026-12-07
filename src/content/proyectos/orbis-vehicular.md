---
titulo: "ORBIS • Gestión Vehicular"
subtitulo: "Control de flotas multi-empresa, reservas sin traslapes y mantenimiento preventivo"
resumen: "Módulo empresarial construido dentro del monolito modular ORBIS para administrar vehículos, conductores, solicitudes con control de concurrencia en PostgreSQL, entregas con odómetro y alertas automáticas."
categoria: "SaaS Empresarial"
estado: "Demo disponible"
anio: "2026"
orden: 1
destacado: true
accentColor: "#5030E5"
stack: ["NestJS", "Prisma ORM", "PostgreSQL 16", "React 18", "Tailwind CSS", "Docker"]
repoUrl: "https://github.com/oscar533/orbis"
metricas:
  - label: "Arquitectura"
    valor: "Multi-Tenant RBAC"
  - label: "Moneda"
    valor: "Quetzales (GTQ)"
  - label: "Concurrencia"
    valor: "Transacciones ACID"
---

## El reto

Muchas empresas gestionan sus flotillas en hojas de cálculo dispersas, lo que provoca traslapes de reservas, mantenimientos atrasados y falta de trazabilidad sobre quién utilizó cada vehículo.

## La solución en ORBIS

Diseñé el **Módulo de Gestión Vehicular** como parte de la plataforma modular **ORBIS**, garantizando aislamiento total por organización (`x-organizacion-id`) y permisos granulares por rol.

### Funcionalidades principales

- **Dashboard operativo en tiempo real:** indicadores de disponibilidad, unidades asignadas y alertas preventivas por kilometraje o fecha límite.
- **Solicitudes y reservas sin traslapes:** validación transaccional en PostgreSQL que impide aprobar dos reservas simultáneas para el mismo vehículo.
- **Control de entregas y devoluciones:** registro de odómetro inicial/final y cálculo automático de kilómetros recorridos.
- **Directorio de conductores y mantenimientos:** alertas automáticas por licencias próximas a vencer y control de costos preventivos/correctivos en Quetzales (`Q`).
- **Reportes ejecutivos en PDF:** vista previa e impresión directa con diseño corporativo.
