.PHONY: install lint test build start clean all

all: install lint test build

install:
	./scripts/install.sh

lint: install
	./scripts/lint.sh

test: install
	./scripts/test.sh

build: test
	./scripts/build.sh

start: build
	./scripts/start.sh

clean:
	./scripts/clean.sh
