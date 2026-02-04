README - Performance Test (k6) - FakeStoreAPI Login

1) Objetivo
Ejecutar una prueba de carga al endpoint de login:
POST https://fakestoreapi.com/auth/login

Requisitos del reto:
- Alcanzar al menos 20 TPS
- Tiempo de respuesta permitido: máximo 1.5 segundos (p(95) < 1500 ms)
- Tasa de error aceptable: menor al 3% (http_req_failed < 0.03)

2) Estructura del proyecto
- k6/src/login.test.js: script principal de performance
- k6/src/utils/csvReader.js: lector de datos CSV
- k6/data/users.csv: datos parametrizados (user, passwd)
- k6/reports/raw/results.json: resultados crudos de ejecución
- k6/reports/html/summary.html: reporte HTML exportable
- gherkin/login_performance.feature: diseño del escenario en Gherkin (documentación BDD)
- k6/evidence/: evidencias de configuración, ejecución y reporte

3) Pre-requisitos
- Tener instalado k6
  https://k6.io/docs/get-started/installation/

No se requieren dependencias adicionales.

4) Ejecución de la prueba
Desde la raíz del proyecto ejecutar:

k6 run k6/src/login.test.js

Opcionalmente, para generar salida JSON:

k6 run --out json=k6/reports/raw/results.json k6/src/login.test.js

5) Parámetros de carga (20 TPS)
El escenario utiliza el executor constant-arrival-rate:
- rate: 20
- timeUnit: 1s
- duration: 60s
- preAllocatedVUs: 50
- maxVUs: 200

6) Validaciones / Thresholds
- http_req_duration: p(95) < 1500 ms
- http_req_failed: rate < 0.03

7) Evidencias
Las evidencias del ejercicio se encuentran en:

k6/evidence/
- 01-config: configuración de escenarios y thresholds
- 02-run: ejecución por consola y archivo results.json
- 03-report: captura del reporte summary.html

8) Notas
Las credenciales se cargan dinámicamente desde el archivo:
k6/data/users.csv

Los datos se rotan entre iteraciones para simular múltiples usuarios.
