FROM node:24.24.0-bookworm-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8 AS client
WORKDIR /build/client
COPY client/package.json client/package-lock.json ./
RUN npm ci --strict-peer-deps
COPY client/ ./
RUN npm run build

FROM eclipse-temurin:25.0.5.1_2-jdk-noble@sha256:0538ad255ad3893e3598b0b46f0314ae258481d483428c28f0ec3743602ac210 AS server
WORKDIR /build/server
RUN apt-get update && apt-get install -y --no-install-recommends unzip && rm -rf /var/lib/apt/lists/*
COPY server/.mvn/ .mvn/
COPY server/mvnw server/pom.xml ./
COPY server/src/main/ src/main/
COPY --from=client /build/client/dist/ src/main/resources/static/
RUN sh ./mvnw -B -DskipTests package

FROM eclipse-temurin:25.0.5.1_2-jre-noble@sha256:4d4dcd22a86e89648ddee73ca484ae307df38d26c33a7475fe0b0458d2da2c0e
# Ubuntu USN-9867-1 fixes CVE-2026-150246 in both binaries.
RUN fixed_version='1:4.13+dfsg1-4ubuntu3.4' \
    && apt-get update \
    && apt-get install -y --only-upgrade --no-install-recommends login passwd \
    && dpkg --compare-versions "$(dpkg-query -W -f='${Version}' login)" ge "$fixed_version" \
    && dpkg --compare-versions "$(dpkg-query -W -f='${Version}' passwd)" ge "$fixed_version" \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=server /build/server/target/finventory-server-*.jar /app/finventory.jar
USER 10001:10001
ENV FINVENTORY_MANAGEMENT_PORT=8081
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --start-period=120s --retries=5 \
    CMD ["bash", "-ec", "exec 3<>/dev/tcp/127.0.0.1/8081; printf 'GET /actuator/health HTTP/1.0\\r\\n\\r\\n' >&3; read -r protocol status reason <&3; test \"$status\" = 200"]
ENTRYPOINT ["java", "-jar", "/app/finventory.jar"]
