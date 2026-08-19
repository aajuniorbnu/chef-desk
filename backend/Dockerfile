FROM maven:3.9.12-eclipse-temurin-25-alpine AS build
WORKDIR /workspace
COPY pom.xml .
COPY src src
RUN mvn --batch-mode --no-transfer-progress clean package -DskipTests

FROM eclipse-temurin:25-jre-alpine
RUN addgroup -S chefdesk && adduser -S chefdesk -G chefdesk
WORKDIR /app
COPY --from=build /workspace/target/chef-desk-api.jar app.jar
USER chefdesk
EXPOSE 8080
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75.0", "-Djava.security.egd=file:/dev/urandom", "-jar", "/app/app.jar"]

