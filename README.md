# Markdown to HTML 集成转换器

这是一个集成了标题编号、markdown转HTML、图片base64嵌入功能的Python脚本, 生成的HTML无依赖，可独立运行

## 功能特性

1. **标题编号**: 自动为markdown标题添加层级编号（可选）
2. **Markdown转HTML**: 使用JavaScript引擎进行高质量转换，支持代码高亮
3. **图片嵌入**: 将外部图片转换为base64格式嵌入HTML，实现单文件分发
4. **目录生成**: 自动生成可点击的目录导航
5. **响应式设计**: 支持桌面和移动端显示

## 安装依赖

### 1. 安装Node.js依赖
```bash
npm install
```

### 2. 确保Python环境
脚本使用Python 3标准库，无需额外Python包。

## 使用方法

### 基本用法
```bash
./md2html_integrated input.md
```

### 完整参数
```bash
./md2html_integrated input.md \
  --title "我的文档" \
  --img "./images" \
  --output "output.html" \
  --no-numbering
```

### 参数说明
- `markdown_file`: 输入的markdown文件路径（必需）
- `--title`: 生成HTML的标题（默认: "文档"）
- `--img`: 图片所在路径（默认: "./"）
- `--output`: 输出HTML文件名（默认: 自动生成时间戳文件名）
- `--no-numbering`: 不给标题添加序号

## 示例

### 1. 基本转换
```bash
./md2html_integrated book.md
```
输出: `book_20231218143022.html`

### 2. 自定义标题和输出
```bash
./md2html_integrated book.md --title "技术文档" --output "tech_doc.html"
```

### 3. 指定图片路径
```bash
./md2html_integrated book.md --img "./img" --title "图文教程"
```

### 4. 不添加标题编号
```bash
./md2html_integrated book.md --no-numbering --title "原始文档"
```

## 输出特性

生成的HTML文件包含：
- 完整的CSS样式（GitHub风格）
- 代码语法高亮
- 可点击的目录导航
- 复制代码按钮
- 响应式布局
- 所有图片以base64嵌入（无外部依赖）

## 注意事项

1. 确保Node.js已安装并可在命令行中使用
2. 图片路径相对于指定的`--img`参数
3. 生成的HTML文件是完全独立的，可以直接分享
4. 大图片会显著增加HTML文件大小

### 图片路径问题
确保图片路径正确，脚本会显示找不到的图片警告但不会中断执行。

Node.js打包
```
npm install -g pkg
pkg md2html-converter.js --target node18-linux-x64 --output md2html-converter
```