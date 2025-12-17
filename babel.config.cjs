module.exports = {
  presets: [
    [
      "@babel/preset-env",
      {
        targets: {
          browsers: ["last 2 versions", "> 0.25%", "not dead"]
        },
        modules: false // 让babel不要处理 ES 模块，因为webpack依赖import/export语法来Tree Shaking
      }
    ],
    [
      "@babel/preset-react",
      {
        runtime: "automatic"
      }
    ],
    [
      "@babel/preset-typescript", // 负责把ts、tsx转换成js，消除类型，但babel不会检查类型错误，类型检查还是由tsc来做
      {
        isTSX: true, // 必须开启，否则无法解析 <JSX> 语法
        allExtensions: true // 确保 .ts, .tsx 等都被正确处理
      }
    ]
  ]
};
