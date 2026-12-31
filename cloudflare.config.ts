import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "portfolio",
		compatibilityDate: "2026-04-01",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		previewUrls: false,
		observability: {
			enabled: true,
		},
		domains: ["brandonma.dev"],
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
