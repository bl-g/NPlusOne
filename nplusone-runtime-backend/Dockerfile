# syntax=docker/dockerfile:1
# Package the executable JAR produced by bootJar in build/libs.
FROM eclipse-temurin:25-jre-jammy
RUN groupadd --gid 10001 nplusone \
    && useradd --uid 10001 --gid nplusone --no-create-home nplusone \
    && mkdir -p /app /data && chown nplusone:nplusone /app /data
WORKDIR /app
COPY --chown=nplusone:nplusone *.jar app.jar
ENV NPLUSONE_DATABASE_PATH=/data/nplusone.db
USER nplusone
EXPOSE 8081 4317
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
