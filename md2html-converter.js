#!/usr/bin/env node

const markdownIt = require('markdown-it');
const hljs = require('highlight.js');
const { JSDOM } = require('jsdom');
const fs = require('fs');

// 初始化markdown-it
const md = markdownIt({
    breaks: true,
    html: true,
    linkify: true,
    typographer: true,
    highlight: function (str, lang) {
        if (lang && hljs.getLanguage(lang)) {
            try {
                return hljs.highlight(str, { language: lang }).value;
            } catch (__) {}
        }
        return '';
    }
});

function processMarkdown(markdownContent) {
    // 渲染HTML
    const renderedHTML = md.render(markdownContent);

    // 创建临时容器并添加ID
    const dom = new JSDOM(renderedHTML);
    const document = dom.window.document;

    const headers = document.querySelectorAll('h1, h2');
    headers.forEach((header, index) => {
        if (!header.id) header.id = `heading-${index}`;
    });

    // 生成目录
    let tocHtml = '';
    if (headers.length > 0) {
        const items = Array.from(headers).map((header) => ({
            level: parseInt(header.tagName.charAt(1)),
            text: header.textContent.trim(),
            id: header.id
        }));
        
        const groups = [];
        let currentGroup = null;
        const ungrouped = { title: '未分组', headerId: items[0] ? items[0].id : '', children: [] };
        
        items.forEach(item => {
            if (item.level === 1) {
                currentGroup = { title: item.text, headerId: item.id, children: [] };
                groups.push(currentGroup);
            } else {
                (currentGroup || ungrouped).children.push(item);
            }
        });
        
        if (ungrouped.children.length > 0) {
            groups.unshift(ungrouped);
        }
        
        tocHtml = groups.map((g, idx) => {
            const children = g.children.map(child => `
                <div class="toc-item level-${child.level}" data-id="${child.id}" onclick="scrollToHeading('${child.id}')">
                    ${child.text.replace(/</g, '&lt;').replace(/>/g, '&gt;')}
                </div>
            `).join('');
            return `
                <div class="toc-group" data-group="${idx}">
                    <div class="toc-item level-1" data-id="${g.headerId}" onclick="scrollToHeading('${g.headerId}')">
                        ${(g.title || '章节').replace(/</g, '&lt;').replace(/>/g, '&gt;')}
                    </div>
                    <div class="toc-children">
                        ${children}
                    </div>
                </div>
            `;
        }).join('');
    }

    return {
        content: document.body.innerHTML,
        toc: tocHtml,
        hasHeaders: headers.length > 0
    };
}

// 主程序逻辑
function main() {
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
        console.error('Usage: md2html-converter <markdown_file> or pipe markdown content');
        process.exit(1);
    }

    let markdownContent = '';

    if (args[0] === '--stdin') {
        // 从标准输入读取
        process.stdin.setEncoding('utf8');
        process.stdin.on('readable', () => {
            let chunk;
            while (null !== (chunk = process.stdin.read())) {
                markdownContent += chunk;
            }
        });
        process.stdin.on('end', () => {
            const result = processMarkdown(markdownContent);
            console.log(JSON.stringify(result));
        });
    } else {
        // 从文件读取
        const filePath = args[0];
        try {
            markdownContent = fs.readFileSync(filePath, 'utf8');
            const result = processMarkdown(markdownContent);
            console.log(JSON.stringify(result));
        } catch (error) {
            console.error('Error reading file:', error.message);
            process.exit(1);
        }
    }
}

if (require.main === module) {
    main();
}

module.exports = { processMarkdown };
