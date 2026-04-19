# List all available recipes
default:
    just --list

# Install project dependencies
install:
    ./scripts/install.sh

# Lint source files
lint: install
    ./scripts/lint.sh

# Run the test suite
test: install
    ./scripts/test.sh

# Compile TypeScript to dist/
build: test
    ./scripts/build.sh

# Start the dashboard server — e.g. `just start` or `just start 8080`
start port="3000": build
    PORT={{port}} ./scripts/start.sh

# Remove dist/ and node_modules/
clean:
    ./scripts/clean.sh

# Full pipeline: install → lint → test → build
all: install lint test build
