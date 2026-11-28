export type Project = {
  id: string
  title: string
  background: string
  intro: string
  contributions: string[]
}

export const projects: Project[] = [
  {
    id: 'cache-middleware',
    title: '示例项目 · 分布式缓存中间件',
    background:
      '业务读多写少，单机 Redis 在峰值流量下出现热点与连接耗尽。团队需要在不改动上游 API 的前提下，引入一层可水平扩展的缓存集群，并保证故障时优雅降级。',
    intro:
      '基于一致性哈希与客户端智能路由，将热点 key 自动打散到多节点；配合异步回源与熔断策略，在节点抖动时限制击穿。观测侧统一接入延迟分位与命中率大盘，便于容量规划。',
    contributions: [
      '设计并实现分片路由 SDK，封装重试与超时策略，降低业务接入成本。',
      '牵头压测方案，定位连接池与序列化瓶颈，QPS 提升约 40%。',
      '编写降级 playbook，并在灰度环境完成两轮故障演练。',
    ],
  },
]
