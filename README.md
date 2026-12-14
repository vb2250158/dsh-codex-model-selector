# DSH Codex Model Selector

“更多模型”采用两栏菜单：左栏选择提供商，右栏选择模型。鼠标悬停可预览，点按也能切换提供商；搜索可匹配提供商或模型。

In More models, choose a provider on the left and a model on the right. Hover to preview a provider, or select it directly. Search matches providers and models.

常用模型、完整目录和当前模型按钮会按提供商显示品牌标识。未匹配的提供商继续使用文字名称。通过 `modelPickers.registerBrand` 注册的标识可以覆盖内置标识。

Recent models, the full catalog, and the current-model button show provider logos. Unmapped providers keep their text labels. Marks registered through `modelPickers.registerBrand` can override the bundled artwork.

## 0.1.18

智能规则等独立设置可通过公开 `modelPickers.CatalogPicker` 复用聊天模型选择器，支持常用模型、搜索和提供商分组。调用插件提供目录和保存回调；组件不切换聊天模型。

Independent settings can use `modelPickers.CatalogPicker` to share the chat model chooser, recent models, search, and provider groups. The caller supplies the catalog and save callback; the picker preserves the chat model selection.

接入字段与保存约定见 [模型选择组件 API / Picker API](docs/model-picker.md)。

Version 0.1.21 supports the Windows source Web of DSH 0.3.0-rc.2. Input Assist uses the same picker service in the composer. See [DSH 0.2 compatibility](docs/dsh-0.2-compatibility.md) for the earlier host line.

## 0.1.6

- 修复浏览器原生 `fetch` 被当作统计对象方法调用而触发 `Illegal invocation`，恢复实际请求记录参与常用模型排名。

## 0.1.5

- 模型入口先展示最近 30 天常用的最多 6 个模型，每项显示目录中的模型名称和提供商；完整目录与搜索收进“更多模型”，重定向规则编辑器共用此下拉。
- 排名合并用量插件记录的实际助手请求次数与此选择器成功切换模型的次数，次数相同时最近使用优先。提供商和模型 ID 共同作为身份，隐藏或已不可用的目录项不占常用名额。没有记录时保留“更多模型”入口。
- 请求记录读取已安装用量插件的公开 `/usage/api` 接口；成功选择记录从此版本开始保存在当前浏览器，规则草稿、失败选择和推理档位调整不计数。用量接口不可用时提示并使用已有记录，完整目录仍可操作。客户端更新后刷新页面生效。

## 0.1.4

- 中间模型入口悬停时显示贴合文字区域的圆角底色，按下时加深；键盘聚焦显示底色和轮廓。输入框模型按钮悬停也有背景变化，颜色跟随当前主题。

## 0.1.3

- 向模型列表设置提供 `settings.model-redirect.picker` 槽位，与输入框共用 `ModelSelect` 搜索下拉。规则编辑只回传草稿，不切换当前会话；Escape 关闭搜索列表。

- 输入框按钮显示“模型名称 · 提供商”，名称、大小写和空格取自模型目录；目录缺失时保留原始 ID。推理等级单独显示。

独立的模型选择器样式插件。紧凑卡片包含模型入口、推理等级分档滑条及默认等级重置；模型列表支持按提供方或模型的名称和 ID 本地搜索，模型和等级数据仍来自官方 `modelDirectories` 服务。选择经原有接口保存，不另建配置数据源。

安装：`dsh plugin --profile web add github:vb2250158/dsh-codex-model-selector#<commit>`，重启 DSH 并刷新页面。禁用插件会释放模型槽和样式，恢复官方选择器。无需修改官方源码。

组件基于 DeepSeek 的 MIT 授权 ModelSelect 改写，保留原有失败反馈、加载重试和模型分组。版权见 LICENSE。源码和构建产物均在此插件内维护。

验证：`pnpm test`，`pnpm run build`。

闪电按钮复用已安装订阅插件的 `loadSpeed` / `setSpeed` 注入接口：只有当前模型目录确认支持快速档时才可操作。普通速度控件在本插件启用时被同一槽位的较高优先级空视图替代，避免重复入口；卸载本插件自动恢复。快速模式会使用更多用量。底部按钮同时显示模型名称与推理等级。

配色全部继承 DSH 主题变量；插件只调整布局、尺寸和控件形状，不覆盖主题色。
滑条拖动过程中只预览档位，松手后提交一次。保存导致的临时失焦不会关闭卡片；点击外部或按 Escape 仍可关闭。
快速模式开启时，收起状态的模型按钮在模型名前显示实心闪电；首次加载也会读取已有速度状态。

## Git 安装来源

将 `<commit>` 替换为本仓库完整提交号。插件代码与运行所需产物随 Git 交付；用户设置、凭据和聊天记录不属于本仓库。

上游组件来自 https://github.com/deepseek-ai/deepseek-harness 的 `packages/client/ui-model-selection`；本仓库维护独立插件改动，并保留 DeepSeek MIT 版权声明。测试词典是同一上游词典的本地测试夹具。

卡片中央的强度文字、模型名称与提供商名称共用一个换模型按钮；提供商名称来自当前模型目录，目录缺失时显示提供商 ID，长名称截断后可悬停查看。思考强度由下方滑条和右侧重置按钮调整。

拖动强度滑条时，卡片级别文字实时预览当前档位，松手后保存；取消拖动恢复已保存的级别。

## Plugin display metadata

The plugin list shows **Model & reasoning selector** in English and **模型与推理选择** in Chinese, following the DSH interface language. `locale/en.json` and `locale/zh.json` provide the title and description; `icon.svg` supplies self-contained artwork. The package exports and publishes these resources. The icon is adapted from Lucide; see [ICON_LICENSE.txt](ICON_LICENSE.txt).

The icon uses a centered 36 × 36 viewBox to leave more space around the artwork inside the plugin icon frame.

## 独立设置中的完整模型选择

0.1.11 提供公开客户端服务 `modelPickers.Picker`，属性为 `sessionId`、`current`、`locked`、`select`。组件复用当前会话目录的可见模型和同一常用记录，只向调用者返回独立草稿选择，保持会话模型不变。调用者通过客户端依赖声明加载本插件，并注入 `modelPickers` 服务。嵌入模式在父浮层内展开，菜单材质由主题 MenuSurface 提供。

独立补齐入口 `modelPickers.Picker` 打开可搜索主题弹窗，沿用同一可见目录、常用排序和选中标记；选择只修改调用方草稿。`onOpenChange` 供外层菜单暂停外部点击关闭，避免弹窗交互卸载选择器。

The independent `modelPickers.Picker` opens a themed searchable dialog with the shared visible catalog, frequent models and current marker. Selection updates only the caller draft; `onOpenChange` lets an outer menu keep the dialog mounted.

## 0.1.13: Shared compact control / 共享紧凑控件

`modelPickers.Control` accepts the same properties as `Picker` and reuses the composer’s single-line model/provider/effort control, frequent models, searchable catalog and reasoning slider. The caller owns saving; returning `false` does not record a successful selection. It never changes the session model itself.

`modelPickers.Control` 与 `Picker` 使用相同属性，复用输入框的单行模型、提供商和强度显示，以及常用模型、目录搜索和思考强度滑条。保存由调用方负责；返回 `false` 不计入成功选择。组件不会自行切换会话模型。

## 0.1.14

- Menus choose the side with available viewport space and limit their height; a control in a top sidebar opens downward. Resizing recomputes placement.
- 菜单按窗口剩余空间选择展开方向并限制高度；右侧顶部的控件向下展开，窗口缩放时重新计算。

## 0.1.15

- Floating menus render outside scrolling panels, stay within the viewport and follow their trigger on scroll or resize. Search, reasoning controls and keyboard focus remain inside the open menu.
- 浮动菜单移到滚动面板之外，按窗口边界定位，随滚动和窗口缩放跟随入口；搜索、思考强度与键盘焦点保持正常。

0.1.16 keeps focus on the active menu pane when returning from search, including Escape dismissal.

0.1.16 从搜索返回时保持焦点在当前菜单内，支持 Escape 逐层关闭。

Client integration tests use real Cordis plugin scopes. Set DSH_HARNESS_ROOT to a built DSH checkout to test its vendored Cordis runtime; otherwise tests use the declared development dependency.
