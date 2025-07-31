const esbuild = require("esbuild");
const path = require("path");

const isWatching = process.argv.includes("--watch");

const entryPoints = {
    "active_admin": "app/assets/javascripts/active_admin.js"
};

const buildOptions = {
    entryPoints: Object.values(entryPoints),
    entryNames: "[name]", // сохраняет имена файлов как active_admin.js и т.д.
    bundle: true,
    sourcemap: true,
    format: "iife",
    platform: "browser",
    outdir: "app/assets/builds",
    publicPath: "/assets",
    target: ["es2017"],
    loader: {
        ".js": "js",
    },
    logLevel: "info"
};

(async () => {
    if (isWatching) {
        const ctx = await esbuild.context(buildOptions);
        await ctx.watch();
        console.log("👀 Watching JS builds:", Object.keys(entryPoints).join(", "));
    } else {
        await esbuild.build(buildOptions);
        console.log("✅ Build complete for:", Object.keys(entryPoints).join(", "));
    }
})();