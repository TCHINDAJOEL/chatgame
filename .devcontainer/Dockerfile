FROM mcr.microsoft.com/devcontainers/javascript-node:20

# Install additional tools
RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
    && apt-get -y install --no-install-recommends \
    postgresql-client \
    && apt-get clean -y && rm -rf /var/lib/apt/lists/*

# Install global npm packages
RUN npm install -g @adonisjs/cli @capacitor/cli pnpm

# Set up working directory
WORKDIR /workspace

# Configure git to be safe for the workspace
RUN git config --global --add safe.directory /workspace
