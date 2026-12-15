# 配置测试

在仓库根目录运行 `pnpm test`。构建完成后，Node 会运行 `test/*.test.js`。每个文件从包入口导入要测试的配置，使用 [ESLint.lintText](https://eslint.org/docs/latest/integrate/nodejs-api#-eslintlinttextcode-options) 检查代码片段。测试关闭了配置文件自动查找，避免仓库自己的 `eslint.config.js` 补上导出配置缺失的规则。

## 新增用例

在对应的测试文件里调用 `testRule`。优先覆盖新插件、文件类型或重要的规则选项。每个用例提供一对尽量相似的代码片段。

- `invalid` 应只触发一次指定规则，且严重级别与 `severity` 一致（`1` 表示警告，`2` 表示错误）。
- `valid` 应没有任何诊断。测试类型感知规则时，可以只改变变量类型，保留触发检查的表达式。
- 设置 `fix: true` 会额外验证自动修复的结果与 `valid` 完全一致，且修复后没有诊断。

例如，CSS 用例同时验证 `@eslint/css` 能解析样式、`cssicorn` 能报告旧语法并正确修复。当前配置只使用了 `@eslint/css` 的语言支持，没有启用 `css/*` 规则。

## 类型感知测试

复用同一扩展名的虚拟文件名即可，源码由 `lintText` 提供。新增需要类型信息的文件名时，把它加入 [fixtures/tsconfig.json](./fixtures/tsconfig.json) 的 `files`，并为它单独建立一个 `*.test.js`。这样 Node 会为每个虚拟文件启动独立的测试进程，避免 CI 模式下 TypeScript 项目服务找不到第二个虚拟文件。
