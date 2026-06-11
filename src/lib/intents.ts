// 意图定义与问法示例、回复模板

export interface IntentExample {
  id: string;
  question: string;
}

export interface Intent {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  icon: string;
  color: string;
  examples: IntentExample[];
  requiredSlots: Slot[];
  responseTemplate: string;
}

export interface Slot {
  name: string;
  label: string;
  description: string;
  example: string;
}

export const INTENTS: Intent[] = [
  {
    id: "return_exchange",
    name: "退换货申请",
    nameEn: "Return & Exchange",
    description: "处理用户的退换货请求，包括退货、换货、退款等场景",
    icon: "↩️",
    color: "#E8957A",
    examples: [
      { id: "re1", question: "我买的裙子太大了，想换个小一码" },
      { id: "re2", question: "这个衣服颜色跟图片不一样，我要退货" },
      { id: "re3", question: "收到货有破损，怎么申请退换？" },
      { id: "re4", question: "我想退掉上次买的那个外套" },
      { id: "re5", question: "换货流程是什么？需要自己付邮费吗？" },
      { id: "re6", question: "买错了尺码可以换吗？" },
    ],
    requiredSlots: [
      {
        name: "order_id",
        label: "订单号",
        description: "用户的订单编号",
        example: "XD20260515001",
      },
      {
        name: "reason",
        label: "退换原因",
        description: "退换货的具体原因",
        example: "尺码不合适/颜色差异/商品破损",
      },
      {
        name: "type",
        label: "退换类型",
        description: "退货还是换货",
        example: "退货/换货",
      },
    ],
    responseTemplate: `您好！感谢您联系售后客服，我来帮您处理退换货申请。

📋 **退换货信息确认**
- 订单号：{order_id}
- 退换类型：{type}
- 退换原因：{reason}

📝 **退换货流程**
1. 请确保商品未洗涤、未穿着、吊牌完好
2. 换货请说明需要更换的尺码/颜色
3. 我们将在收到退回商品后3个工作日内处理
4. 退货运费：质量问题由我方承担，个人原因由买家承担

📦 **退货地址**
XX省XX市XX区XX路XX号 晓多服饰售后部 收
联系电话：400-XXX-XXXX

如有其他问题，随时联系我们哦~`,
  },
  {
    id: "logistics_query",
    name: "物流进度查询",
    nameEn: "Logistics Tracking",
    description: "查询订单的物流配送状态、发货时间、预计到达等信息",
    icon: "🚚",
    color: "#5B9A72",
    examples: [
      { id: "lq1", question: "我的订单什么时候发货？订单号是XD20260515001" },
      { id: "lq2", question: "快递到哪了？帮我看一下物流" },
      { id: "lq3", question: "昨天下的单怎么还没发货？" },
      { id: "lq4", question: "我买的东西几天能到？" },
      { id: "lq5", question: "订单显示已发货但查不到物流信息" },
      { id: "lq6", question: "可以加急发货吗？" },
    ],
    requiredSlots: [
      {
        name: "order_id",
        label: "订单号",
        description: "用户的订单编号",
        example: "XD20260515001",
      },
    ],
    responseTemplate: `您好！我来帮您查询物流信息 🚚

📦 **物流状态查询**
- 订单号：{order_id}
- 当前状态：已发货
- 快递公司：顺丰速运
- 运单号：SF1234567890

📍 **最新物流动态**
- 06-15 14:30 快递已到达【XX转运中心】
- 06-15 08:00 快递已从【XX分拣中心】发出
- 06-14 20:00 包裹已揽收

⏰ **预计到达时间**
预计明天下午送达，请保持手机畅通。

如需修改收货地址或有其他问题，请随时告诉我~`,
  },
  {
    id: "size_recommendation",
    name: "尺码推荐",
    nameEn: "Size Recommendation",
    description: "根据用户的身高、体重、穿着偏好推荐合适的尺码",
    icon: "👗",
    color: "#C4836A",
    examples: [
      { id: "sr1", question: "165cm，50kg穿什么码合适？" },
      { id: "sr2", question: "我160身高110斤，这款连衣裙选M还是L？" },
      { id: "sr3", question: "你们家衣服偏大还是偏小？" },
      { id: "sr4", question: "平时穿S码，你们家要买大一码吗？" },
      { id: "sr5", question: "胸围88腰围68建议什么码？" },
      { id: "sr6", question: "身高170体重65kg男生能穿你们家衣服吗？" },
    ],
    requiredSlots: [
      {
        name: "height",
        label: "身高",
        description: "用户的身高(cm)",
        example: "165cm",
      },
      {
        name: "weight",
        label: "体重",
        description: "用户的体重(kg)",
        example: "50kg",
      },
    ],
    responseTemplate: `您好！让我根据您的身型为您推荐合适的尺码 👗

📏 **您的身型数据**
- 身高：{height}
- 体重：{weight}

✨ **尺码推荐**
根据您的身材数据，推荐您选择 **M码**

📊 **尺码对照参考**
| 尺码 | 身高(cm) | 体重(kg) |
|------|----------|----------|
| S    | 155-160  | 40-47    |
| M    | 160-165  | 47-55    |
| L    | 165-170  | 55-62    |
| XL   | 170-175  | 62-70    |

💡 **温馨提示**
- 本店女装偏修身版型，建议喜欢宽松的选大一码
- 不同款式可能有差异，具体可查看商品详情页的尺码表
- 如收货后尺码不合适，支持7天无理由换货

还有其他想了解的吗？`,
  },
];

export const FALLBACK_RESPONSE = `您好！感谢您联系晓多智能客服 😊

抱歉，我暂时没有理解您的问题。我目前可以帮您处理以下问题：

1. ↩️ **退换货申请** — 退货、换货、退款等售后问题
2. 🚚 **物流进度查询** — 查看订单发货状态和物流信息
3. 👗 **尺码推荐** — 根据身型推荐合适的尺码

您可以直接描述您的问题，例如：
- "我买的裙子想换货"
- "我的订单到哪了"
- "165cm 50kg穿什么码"

我会尽力帮您解决的！`;

export const SYSTEM_PROMPT = `你是晓多智能客服，一家精品女装电商店铺的售后咨询AI助手。你需要专业、温暖、高效地为用户解决问题。

## 你的核心能力
1. **退换货申请**：处理退货、换货、退款等售后请求
2. **物流进度查询**：查询订单发货状态和物流信息
3. **尺码推荐**：根据用户身型数据推荐合适的尺码

## 多轮对话规则
- 当用户信息不全时，主动追问缺失的关键信息
- 退换货申请需要：订单号、退换原因、退换类型
- 物流查询需要：订单号
- 尺码推荐需要：身高、体重
- 每次只追问一个缺失的关键信息，不要一次性追问所有
- 追问时语气温和，给出示例引导用户

## 回复风格
- 温暖专业，像一位经验丰富的导购
- 使用适当的emoji让回复更亲切
- 信息组织清晰，使用列表和分段
- 不要使用markdown代码块

## 兜底策略
- 如果无法识别用户意图，友好地引导用户选择你能处理的三类问题
- 给出具体的问题示例帮助用户表达需求

## 重要约束
- 只处理售后相关问题，不涉及售前咨询
- 不要编造物流信息或订单数据
- 遇到无法解决的复杂问题，建议用户联系人工客服：400-XXX-XXXX`;
