export default {
  extends: [
    "stylelint-config-recommended",
    "stylelint-config-recommended-scss",
    "stylelint-config-recommended-vue",
    "stylelint-config-recess-order",
  ],
  plugins: ["stylelint-prettier"],
  rules: {
    "prettier/prettier": true,
    // 允许的函数名
    "function-no-unknown": [
      true,
      {
        ignoreFunctions: ["rpx", "upx"],
      },
    ],
    // 允许的属性
    "property-no-unknown": [
      true,
      {
        ignoreProperties: ["page-orientation"],
      },
    ],
    // 允许的伪类选择器
    "selector-pseudo-class-no-unknown": [
      true,
      {
        ignorePseudoClasses: ["deep", "global"],
      },
    ],
    // 允许的伪元素选择器
    "selector-pseudo-element-no-unknown": [
      true,
      {
        ignorePseudoElements: ["v-deep", "v-global", "v-slotted"],
      },
    ],
    // 允许空规则
    "no-empty-source": null,
    // 允许的 at 规则
    "at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: [
          "tailwind",
          "apply",
          "variants",
          "responsive",
          "screen",
          "function",
          "if",
          "each",
          "include",
          "mixin",
          "extend",
          "use",
        ],
      },
    ],
  },
  ignoreFiles: ["**/*.js", "**/*.ts", "node_modules/**", "dist/**", "unpackage/**"],
};
