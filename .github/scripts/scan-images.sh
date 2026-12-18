#!/usr/bin/env bash
set -euo pipefail

reports="$RUNNER_TEMP/trivy-reports"
mkdir -p "$reports"
curl -fsSL --retry 3 https://github.com/aquasecurity/trivy/releases/download/v0.77.0/trivy_0.77.0_Linux-64bit.tar.gz -o "$RUNNER_TEMP/trivy.tgz"
echo "c9504e6ff8184b91e8e7266c84ad8538f76347f1e5488e07cb083855883cd9a6  $RUNNER_TEMP/trivy.tgz" | sha256sum -c
tar -xzf "$RUNNER_TEMP/trivy.tgz" -C "$RUNNER_TEMP" trivy

status=0
for service in app postgres; do
  container="$(docker compose --profile packaged ps -aq "$service")"
  if [[ -z "$container" ]]; then
    echo "::error::No $service container to identify the tested image"
    status=1
    continue
  fi
  image="$(docker inspect --format '{{.Image}}' "$container")"
  docker image inspect --format '{"id":{{json .Id}},"manifestDigests":{{json .RepoDigests}},"architecture":{{json .Architecture}}}' \
    "$image" > "$reports/$service-image.json"
  if "$RUNNER_TEMP/trivy" image --image-src docker --scanners vuln --timeout 5m \
    --format json --output "$reports/$service.json" "$image"; then
    if ! jq -e --arg image "$image" '
      .SchemaVersion == 2 and .ArtifactType == "container_image"
      and .ArtifactName == $image
      and (.Results | type == "array" and any(.[]; .Class == "os-pkgs"))
    ' "$reports/$service.json"; then
      echo "::error::Trivy did not produce a complete image report for $service."
      status=1
    elif ! jq -e 'all(.Results[].Vulnerabilities[]?; .Severity != "HIGH" and .Severity != "CRITICAL")' "$reports/$service.json"; then
      echo "::error::Trivy identified High or Critical findings in $service. See the full scan artifact."
      status=1
    fi
  else
    status=1
  fi
done
exit "$status"
