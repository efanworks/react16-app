const prefixSelector = require("postcss-prefix-selector");

module.exports = {
  plugins: [
    require("autoprefixer"), // 引入插件
    // 你可以在这里继续添加解决污染问题的插件，如 postcss-prefix-selector
    prefixSelector({
      prefix: ".app-dashboard", // 你的命名空间
      transform(prefix, selector, prefixedSelector) {
        // 如果是 html 或 body，直接替换成前缀类名
        if (selector === "body" || selector === "html") {
          return prefix;
        }
        // 对于原本就有的全局类名（如 .global-xxx），可以排除
        if (selector.includes(".global-")) {
          return selector;
        }
        return prefixedSelector;
      }
    })
  ]
};
