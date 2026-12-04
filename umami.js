(function () {
    if (document.querySelector('script[data-website-id="0bdb731a-9ed7-45ae-819f-99c7b82ddeec"]')) return;

    const script = document.createElement('script');
    script.defer = true;
    script.src = 'https://analysis.xbqx.com/app.js';
    script.setAttribute('data-website-id', '0bdb731a-9ed7-45ae-819f-99c7b82ddeec');
    // 可选：取消下一行注释并替换为你的文档正式域名，避免本地 mintlify dev 产生测试数据
    // script.setAttribute('data-domains', 'docs.poixe.com');
    document.head.appendChild(script);
})();