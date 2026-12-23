var e=`# The whole library on one machine: docker compose up --build, then open http://localhost:3000.
services:
  web:
    build: { context: ., dockerfile: services/web/Dockerfile }
    ports: ["3000:3000"]
    environment:
      CATALOG_URL: http://catalog:8000
      LOANS_ADDR: loans:9090
      SESSION_SECRET: \${SESSION_SECRET}
    depends_on: [catalog, loans]

  catalog:
    build: services/catalog
    environment:
      DATABASE_URL: postgresql+psycopg://catalog:\${CATALOG_DB_PASSWORD}@catalog-db:5432/catalog
    depends_on: [catalog-db]

  loans:
    build: { context: ., dockerfile: services/loans/Dockerfile }
    environment:
      LOANS_DB_PASSWORD: \${LOANS_DB_PASSWORD}
      KAFKA_BOOTSTRAP: kafka:9092
    depends_on: [loans-db, kafka, catalog, fees]

  fees:
    build: { context: ., dockerfile: services/fees/Dockerfile }
    environment:
      FEE_GRACE_DAYS: "1"
      FEE_CAP_CENTS: "3000"

  notify:
    build: services/notify
    environment:
      KAFKA_BOOTSTRAP: kafka:9092
      MAIL_API_KEY: \${MAIL_API_KEY}
    depends_on: [kafka]

  catalog-db:
    image: postgres:16
    environment:
      POSTGRES_USER: catalog
      POSTGRES_PASSWORD: \${CATALOG_DB_PASSWORD}
      POSTGRES_DB: catalog

  loans-db:
    image: postgres:16
    environment:
      POSTGRES_USER: loans
      POSTGRES_PASSWORD: \${LOANS_DB_PASSWORD}
      POSTGRES_DB: loans

  kafka:
    image: bitnami/kafka:3.7
    environment:
      KAFKA_CFG_NODE_ID: "0"
      KAFKA_CFG_PROCESS_ROLES: controller,broker
      KAFKA_CFG_LISTENERS: PLAINTEXT://:9092,CONTROLLER://:9093
      KAFKA_CFG_CONTROLLER_QUORUM_VOTERS: 0@kafka:9093
      KAFKA_CFG_CONTROLLER_LISTENER_NAMES: CONTROLLER
`;export{e as default};