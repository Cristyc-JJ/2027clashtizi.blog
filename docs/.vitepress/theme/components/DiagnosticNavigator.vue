<script setup lang="ts">
const symptoms = [
  { code: 'E01', title: '无法连接', hint: '先校对系统时间（误差 ≤ 60s）与系统代理开关', link: '/knowledge/troubleshooting/connection-failed/' },
  { code: 'E02', title: '节点超时', hint: '切换同地区备用节点，检查套餐余额与端口监听', link: '/knowledge/troubleshooting/connection-failed/' },
  { code: 'E03', title: '订阅失效', hint: '确认复制的是 Clash YAML 链接而非 Base64', link: '/knowledge/troubleshooting/subscription-error/' },
  { code: 'E04', title: 'DNS 异常', hint: '刷新 DNS 缓存，排查 Fake-IP / 上游解析冲突', link: '/knowledge/rules/modes-and-dns/' },
  { code: 'E05', title: 'TUN 启动失败', hint: '检查是否已安装服务模式并关闭冲突虚拟网卡', link: '/knowledge/rules/tun-mode-guide/' },
  { code: 'E06', title: '配置错误', hint: '查看报错行号，旧版内核不识别新协议需升级', link: '/knowledge/troubleshooting/subscription-error/' },
]
</script>

<template>
  <section class="cdl-band">
    <div class="cdl-ed-head">
      <div>
        <span class="cdl-ed-kicker">06 · DIAGNOSTIC FLOW</span>
        <h2>故障排查诊断台</h2>
        <p>按手绘排查链路直接定位症状，告别盲目重装客户端。</p>
      </div>
    </div>

    <div class="dn-flow-bar" aria-hidden="true">
      <span>症状识别</span>
      <b>→</b>
      <span>时间 / 开关自检</span>
      <b>→</b>
      <span>日志关键词定位</span>
      <b>→</b>
      <span>按方案修复</span>
    </div>

    <div class="dn-grid">
      <a v-for="s in symptoms" :key="s.code" :href="s.link" class="dn-row">
        <span class="dn-code">{{ s.code }}</span>
        <div class="dn-body">
          <strong>{{ s.title }}</strong>
          <p>{{ s.hint }}</p>
        </div>
        <span class="dn-arrow">→</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.dn-flow-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  padding: 12px 16px;
  background: var(--cdl-yellow-soft);
  border: 1.5px dashed #16181d;
  font-size: 13px;
  font-weight: 800;
  color: #16181d;
  margin-bottom: 18px;
}

.dn-flow-bar b {
  color: var(--cdl-blue);
}

.dn-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px 26px;
}

.dn-row {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) 20px;
  gap: 12px;
  align-items: center;
  padding: 14px 0;
  border-bottom: 2px solid var(--cdl-line);
  text-decoration: none !important;
  color: inherit !important;
}

.dn-row:hover {
  border-bottom-color: var(--cdl-blue);
}

.dn-code {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 900;
  background: var(--cdl-ink);
  color: var(--cdl-paper);
  text-align: center;
  padding: 5px 0;
  border-radius: 4px;
}

.dn-body strong {
  display: block;
  font-size: 15px;
  font-weight: 800;
}

.dn-body p {
  margin: 2px 0 0;
  font-size: 12px;
  color: var(--cdl-muted);
  line-height: 1.5;
}

.dn-arrow {
  font-weight: 900;
  color: var(--cdl-blue);
}

@media (max-width: 960px) {
  .dn-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .dn-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
