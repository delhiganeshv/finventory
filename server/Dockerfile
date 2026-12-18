FROM node:24.24.0-bookworm-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8 AS client
WORKDIR /build/client
COPY client/package.json client/package-lock.json ./
RUN npm ci --strict-peer-deps
COPY client/ ./
RUN npm run build

FROM eclipse-temurin:26.0.2.1_1-jdk-noble@sha256:9c0e8eddecccc0d5679b317b0c90fa7103ad25cae33df1c00280675eb681c7f8 AS server
WORKDIR /build/server
RUN apt-get update && apt-get install -y --no-install-recommends unzip && rm -rf /var/lib/apt/lists/*
COPY server/.mvn/ .mvn/
COPY server/mvnw server/pom.xml ./
COPY server/src/main/ src/main/
COPY --from=client /build/client/dist/ src/main/resources/static/
RUN sh ./mvnw -B -DskipTests package

FROM eclipse-temurin:26.0.2.1_1-jre-noble@sha256:adfd44c114916dc79fa9a24087fbac34252096edb9892d1c2d9d82db3f8947b3
# Patch the affected Noble runtime packages using the standard Ubuntu repositories.
RUN shadow_fixed='1:4.13+dfsg1-4ubuntu3.4' \
    && apt-get update \
    && apt-get install -y --only-upgrade --no-install-recommends login passwd dpkg perl-base \
    && dpkg --compare-versions "$(dpkg-query -W -f='${Version}' login)" ge "$shadow_fixed" \
    && dpkg --compare-versions "$(dpkg-query -W -f='${Version}' passwd)" ge "$shadow_fixed" \
    && dpkg --compare-versions "$(dpkg-query -W -f='${Version}' dpkg)" ge '1.22.6ubuntu6.7' \
    && dpkg --compare-versions "$(dpkg-query -W -f='${Version}' perl-base)" ge '5.38.2-3.2ubuntu0.8' \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=server /build/server/target/finventory-server-*.jar /app/finventory.jar
USER 10001:10001
ENV FINVENTORY_MANAGEMENT_PORT=8081
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --start-period=120s --retries=5 \
    CMD ["bash", "-ec", "exec 3<>/dev/tcp/127.0.0.1/8081; printf 'GET /actuator/health HTTP/1.0\\r\\n\\r\\n' >&3; read -r protocol status reason <&3; test \"$status\" = 200"]
ENTRYPOINT ["java", "-jar", "/app/finventory.jar"]
