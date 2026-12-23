var e=`spring:
  application:
    name: loans
  datasource:
    url: jdbc:postgresql://loans-db:5432/loans
    username: loans
    password: \${LOANS_DB_PASSWORD}
  jpa:
    hibernate:
      ddl-auto: validate
  kafka:
    bootstrap-servers: \${KAFKA_BOOTSTRAP:kafka:9092}

grpc:
  server:
    port: 9090
  client:
    fees:
      address: static://fees:9091
      negotiation-type: plaintext

toolshed:
  catalog-url: http://catalog:8000
  max-loans-per-member: 3
`;export{e as default};