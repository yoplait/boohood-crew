CREW ?= http://localhost:5476
APP := boohood-event-crew

.PHONY: setup build test validate test-docs check install enable update dev

setup:            ## Install UI dependencies
	cd ui && npm ci

build:            ## Typecheck and build ui/dist/index.mjs (committed)
	cd ui && npm run build

test:             ## Unit and property-based tests
	cd ui && npm test

validate:         ## Validate app.json and referenced files
	node scripts/validate-app.mjs

test-docs:        ## Language pairs and relative links in public docs
	node scripts/check-docs.mjs

check: build test validate test-docs

install:          ## Install the app into the local Kiro Crew gateway
	kirocrew app install "$(CURDIR)"

enable:
	kirocrew app enable $(APP)

update:
	kirocrew app update $(APP) --source "$(CURDIR)"

dev:
	kirocrew app dev $(APP)
