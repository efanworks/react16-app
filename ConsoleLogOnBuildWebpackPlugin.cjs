class ConsoleLogOnBuildWebpackPlugin {
  apply(compiler) {
    compiler.hooks.run.tap("ConsoleLogOnBuildWebpackPlugin", (compilation) => {
      console.log("构建正在启动..");
    });
  }
}

module.exports = ConsoleLogOnBuildWebpackPlugin;
