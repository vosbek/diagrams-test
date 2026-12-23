var e=`# Built from the repo root (docker-compose.yml): the build generates gRPC classes from proto/.
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY proto ./proto
COPY services/loans/pom.xml ./services/loans/pom.xml
COPY services/loans/src ./services/loans/src
RUN mvn -q -f services/loans/pom.xml package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /src/services/loans/target/loans-0.4.0.jar app.jar
EXPOSE 9090
ENTRYPOINT ["java", "-jar", "app.jar"]
`;export{e as default};