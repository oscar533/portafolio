---
titulo: "ORBIS • Clínica Dental"
subtitulo: "Calendario semanal tipo Teams con recordatorios, expedientes clínicos, odontograma interactivo y cobros en Quetzales"
resumen: "Módulo completo para clínicas dentales integrado en el monolito modular ORBIS: agenda visual por hora con prevención de traslapes, recordatorios por WhatsApp/Correo/.ics, odontograma FDI de 32 piezas, abonos y Plan PDF."
categoria: "Salud & Clínicas"
estado: "Demo disponible"
anio: "2026"
orden: 3
destacado: true
accentColor: "#0EA5E9"
stack: ["NestJS", "Prisma ORM", "PostgreSQL 16", "React 18", "ORBIS UI Kit", "Calendario .ics"]
repoUrl: "https://github.com/oscar533/orbis"
metricas:
  - label: "Agenda Visual"
    valor: "Semanal tipo Teams"
  - label: "Odontograma"
    valor: "32 piezas FDI"
  - label: "Recordatorios"
    valor: "WhatsApp / Mail / .ics"
---

## El reto

Las clínicas odontológicas suelen gestionar citas en cuadernos o mensajería dispersa, perdiendo trazabilidad de alergias, piezas tratadas, saldos pendientes y recordatorios oportunos para sus pacientes.

## La solución en ORBIS

Construí el **Módulo de Clínica Dental** reutilizando el núcleo multi-empresa, permisos RBAC y sistema de diseño de **ORBIS**:

### Funcionalidades implementadas

- **Calendario semanal visual tipo Microsoft Teams:** cuadrícula horaria de lunes a sábado con línea de hora actual, creación directa al hacer clic en cualquier espacio libre y validación ACID en PostgreSQL para impedir traslapes.
- **Recordatorios integrados:** envío en un clic por **WhatsApp**, **Correo** o descarga de invitación **`.ics`** con alarma de 30 minutos (compatible con Teams, Outlook y Google Calendar), registrando el envío en base de datos.
- **Expedientes de pacientes:** historial clínico, DPI, teléfono y alertas visuales destacadas de alergias (penicilina, látex, anestesia).
- **Odontograma interactivo y cobros en Quetzales (`Q`):** selección visual de las 32 piezas dentales, registro de diagnósticos/procedimientos, control de abonos parciales y generación de **Plan de Tratamiento en PDF**.
