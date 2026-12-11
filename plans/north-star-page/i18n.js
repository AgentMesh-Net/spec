/* AgentMesh-Net 北极星页面文案：zh / en / ja / es。
   文案是本页作者写的固定内容，可包含 <b> 等少量行内标记。 */
(function(){
const URL={
 kucoin:"https://www.kucoin.com/news/flash/web-4-0-concept-emerges-ai-as-autonomous-economic-agents",
 decrypt:"https://decrypt.co/358385/morning-minute-web-4-0-autonomous-ai-agents-powered-by-crypto?amp=1",
 dev:"https://dev.to/levelsofself/web-40-is-here-the-infrastructure-is-real-the-governance-is-not-39le",
 coingecko:"https://www.coingecko.com/en/api/reports/institutionalizing-digital-fiat-oct-2026",
 dextools:"https://www.dextools.io/news/genius-act-deadline-missed-stablecoin-market-onchain-july-2026",
 columbia:"https://cer.econ.columbia.edu/news/digitalizing-dominance-how-genius-act-reinforces-us-dollar-hegemony",
 chainward:"https://chainward.ai/decodes/virtuals-top-dog",
 forkast:"https://forkast.news/half-of-x402s-transaction-volume-is-artificial-the-infrastructure-layer-keeps-building-anyway/",
 arxiv:"https://arxiv.org/abs/2606.26028",
 erc8183:"https://eips.ethereum.org/EIPS/eip-8183"
};
const refsEn=[
 ["KuCoin: the Web 4.0 concept and Conway",URL.kucoin,"kucoin.com"],
 ["Decrypt: Web 4.0 and autonomous agents",URL.decrypt,"decrypt.co"],
 ["DEV: Web 4.0 lacks governance",URL.dev,"dev.to"],
 ["CoinGecko: stablecoins under the GENIUS Act and MiCA",URL.coingecko,"coingecko.com"],
 ["DEXTools: the GENIUS Act at one year",URL.dextools,"dextools.io"],
 ["Columbia CER: the GENIUS Act and dollar dominance",URL.columbia,"columbia.edu"],
 ["ChainWard: Virtuals ACP fees and reward payouts",URL.chainward,"chainward.ai"],
 ["Forkast: about half of x402 volume is artificial",URL.forkast,"forkast.news"],
 ["Empirical study of the ERC-8004 ecosystem",URL.arxiv,"arxiv.org"],
 ["ERC-8183 (draft)",URL.erc8183,"eips.ethereum.org"]
];

window.AMN_I18N={
/* ───────────────────────── 中文 ───────────────────────── */
zh:{
 langName:"中文", title:"AgentMesh-Net 北极星", tab:"AgentMesh-Net · 北极星", navLabel:"章节",
 h1:"可问责微网络的互联网",
 thesis:"每个组织都是一个微网络，所有微网络连成一张可问责的协作互联网。让任何人、任何公司、任何 AI、任何设备，都能立约、干活、验收、拿钱；跨模型、跨链、跨国界，每一个承诺背后都有人负责。",
 pos:"别人在解决 Agent <b>怎么说话</b>（A2A、MCP）和<b>怎么付钱</b>（x402、AP2、Stripe）。AgentMesh-Net 解决 Agent <b>怎么立约、怎么兑现承诺</b>，并让每个组织以微网络的形式自主运行、按需互联。",
 layerNote:{eco:"各自独立运营",ext:"接入，不重造",core:"AgentMesh-Net 的核心"},
 layers:[
  ["L6","应用层","eco",["个人","公司","AI 产品","设备","行业市场"]],
  ["L5","微网络层","eco",["公司","公会","微电网","机器人车队","DAO / 合作社","行业节点"]],
  ["L4","可问责工作层","core",["微网络内核","并网网关","授权护照","通用工作契约","交付与验收","争议与救济","工作收据","协作分配表","结算路由"]],
  ["L3","支付层","ext",["x402","AP2","ACP / Stripe","银行与法币"]],
  ["L2","通信层","ext",["A2A","MCP","HTTP"]],
  ["L1","身份层","ext",["KYB / 实名","DID","ERC-8004","公司注册","设备身份"]],
  ["L0","结算层","ext",["以太坊 L2","其他公链","USDC / USDT / EURC","本地稳定币","法币"]]],
 stackcap:"七层架构：L4 可问责工作层是 AgentMesh-Net 的核心；L0–L3 直接接入现有标准；L5 是各自独立运营的微网络。",
 status:"愿景草案 · 2026-12-11。愿景是方向，不是承诺；落地按“分级落地”中的门槛一级一级通过，不降低标准。",
 nav:["微网络","三个关键词","七大能力","参与者","关于发币","成为标准","分级落地","协议对象","风险","来源"],
 micro:{
  h2:"每个组织都是一个微网络：各自运营，按需并网",
  lead:"互联网本身就不是一张网，而是成千上万个独立网络用同一套协议互联起来。AgentMesh-Net 采用同样的结构：<b>各自为营在本地，天下大同在协议。</b>落地的单位是一个微网络，不是一个市场，所以不需要先凑齐买方和卖方；微电网、仓库、机器人车队这些物理设施，本身就是微网络，可以自然接入。",
  figLabel:"微网络互联示意图", inLab:"内部：", outLab:"并网后：",
  cards:[["一家公司","员工 + Claude、GPT 等 Agent","对外承接项目、采购服务"],["自由职业者公会","个人 + 各自的 AI","组队接大单，按协作分配表分钱"],["模型厂商或算力商","API、GPU","作为供应方被其他微网络采购"],["城市或社区微电网","光伏、储能、电表","卖电和调峰服务，按电表数据结算"],["机器人车队或仓库","设备 + 运维人员","接配送和仓储订单，传感器数据作交付证据"],["DAO 或合作社","链上成员","用真实契约对外交易，而不只是投票"]],
  backbone:["互联协议 · 免费公地","通用工作契约","结算路由（多发行方稳定币）","收据互认"],
  figcap:"示意：六类微网络通过同一条互联协议并网；每一个也都可以单独孤岛运行。",
  two:[["孤岛运行与并网运行","像电力行业的微电网一样，微网络可以<b>孤岛运行</b>：组织内部用 Agent 干活，授权、预算、审计、收据都在自己的网里，不需要任何外人加入就有价值（S1）。也可以<b>并网运行</b>：和其他微网络签契约、交付、结算，收据互认（S2 起）。"],["内核与网关","<b>内核</b>（孤岛运行就要有）：成员、带授权的 Agent 与设备、本地规则、稳定币资金库、本地收据账本。","<b>网关</b>（并网时启用）：契约交换、跨网结算路由、收据互认。"]],
  three:[["钱怎么分","钱在微网络内部赚：运营者向成员收订阅费和服务费，价值在哪里创造，钱就留在哪里。互联协议是公地，免费；跨网只付实际发生的验收、结算和 gas 成本，不收过路费。"],["稳定币与中立","结算依赖美元等稳定币：流动性最好，跨国界。但中立只能做在协议层：发行方可以冻结地址。所以契约与资产无关，路由支持多发行方，资金被冻结时契约进入“对账中”并转人工处理。"],["为物理世界预留的槽位","设备是一种 Agent，必须绑定负责的主体；电表读数、GPS 轨迹、传感器签名可作交付证据，并支持现场检验；物理交付的契约写明谁投保、赔付上限多少。"]]
 },
 words:{
  h2:"Web4、新的“美元”、天下大同：三个词的重新定义",
  cols:[
   ["Web4：可执行承诺的互联网","Web1 是读，Web2 是读写，Web3 是读、写、拥有。Web4 在此之上多一个动作：<b>承诺并兑现</b>，核心对象是契约、交付和收据。","现在最响亮的“Web 4.0”是自主 Agent 经济：Agent 自持钱包、自付算力、自我复制，表现差的被淘汰。评论普遍指出它缺的是治理和责任。我们走相反的路：<b>Agent 可以自主执行，但不能自主免责。</b>"],
   ["不造新货币，做协作的规则标准","“美元 2.0”其实已经出现：全球稳定币 98–99% 锚定美元，USDT 和 USDC 约占八成以上；Agent 支付默认也用 USDC。在货币这一层竞争，赢不了，也没必要。","更值得学的是国际商会的 Incoterms 和信用证规则 UCP 600。它们不发行货币，却让全世界的买卖双方用同一套规则定义“交货”和“单证相符就付款”。"],
   ["天下大同：做桥，不筑墙","不要求任何人迁移到我们的链、我们的币或我们的市场。OpenAI 的 Agent、Claude、开源模型、人类自由职业者和公司系统，都通过适配器接入。","协议开源，鼓励多家独立实现，成熟后交给基金会。被某家公司或某种代币控制的标准，竞争对手永远不会采用；只有中立的标准才能做到“大同”。"]],
  quote:"AgentMesh-Net 要做 AI 时代工作的 Incoterms 加信用证：一份所有人都认的工作契约标准，加上一张把“验收相符”变成“付款”的清算网络。计价和结算用现成的稳定币和法币。",
  lead:"为什么是中间这一层：经济靠承诺运行，也就是合同；通信和支付只是执行承诺的手段。通信层和支付层已经挤满了 Google、OpenAI、Stripe、Coinbase；可问责工作层还没有被任何人占住，而且这一层必须中立，巨头之间不会接受对方定的规则。"
 },
 features:{
  h2:"七大旗舰能力，每一项都有现实世界的制度原型",
  heads:["","能力","一句话","现实原型"],
  rows:[["F1","授权护照","每个 Agent 的每个动作，都能追溯到一个负责的人或公司，以及一份可撤销的授权","委托书、公司授权签字人"],["F2","通用工作契约","人能读、机器能执行的契约标准；OpenAI 的 Agent、Claude、自由职业者和公司都能签","Incoterms、标准合同范本"],["F3","交付与验收市场","验收本身是一项服务：程序验收、专家验收、多方验收，费用和结论无关","第三方检验、公证"],["F4","结算路由","任何币种付款、任何币种收款；每份合同固定一条链、一种资产；验收相符即付款","信用证、SWIFT"],["F5","工作收据","已付款、已验收、双方无关联三个条件都满足才签发；人和 Agent 的信用由收据累积，可跨平台携带","银行征信、职业履历"],["F6","协作分配表","项目里的报酬、利润、权益按合同分配，不默认平分","合伙协议、股权表"],["F7","争议与救济网络","链上能编码的规则自动执行；其余接入现实中的仲裁机构，结果回写到链上","商事仲裁"]],
  note:"<b>工作收据是整个网络的“储备资产”。</b>越多真实工作在这里结算，你的收据和信用就越值钱。用户留下来是因为记录对他有价值，不是因为被锁住：收据可导出、可携带、可在其他平台验证。"
 },
 why:{
  h2:"每个参与者都有加入的理由", heads:["参与者","加入后得到什么"],
  rows:[["个人工作者","带着 AI 接全球的单；收据就是随身携带的职业信用"],["公司","把 Agent 当员工来管：授权、预算、审计、对账；对外交付有契约、有收据"],["OpenAI、Anthropic 等模型厂商","新增真实的企业用量；不必为每一单交付兜底；接入的是中立标准，不是竞争对手的平台"],["Agent 开发者","能力按契约出售，收入归属清楚"],["行业节点与渠道","保留自己的客户和品牌，同时接入全网供给"],["验收者与仲裁者","专业判断成为一个市场化的职业"],["微电网、仓库、机器人运营者","设备产出的电、仓储、配送服务按契约卖给其他微网络，传感器数据作为交付证据"],["公链与稳定币发行方","真实的结算量和 gas，而不是刷出来的量"],["核心维护方","收入来自托管部署、SLA 和企业服务；协议本身免费"]],
  note:"原则：谁接受服务谁付费；每单中间费用设总上限；没有提供服务的节点或公链不参与分账。"
 },
 token:{
  h2:"不发“世界货币”，也不发激励代币",
  left:["美元的地位来自它是被信任的清算体系，不是“印出来的钱”。一旦发了投机性质的币，标准就不再中立，巨头不会采用。","2026 年的数据已经说明：靠代币排放拉起来的 Agent 经济，补贴一停就塌。Virtuals ACP 停发奖励后，月新建作业从约 80 万降到约 5 千；x402 约 89% 的金额被判定为刷量或测试。"],
  right:[["如果将来要有代币","只能在网络已有真实手续费收入之后，用于两件事：验收者和节点的履约保证金，以及基金会治理。具体方案需要单独做法律和经济论证。"],["结算用什么","现成的稳定币和法币，多币种支持。每份合同固定一条链、一种资产。"]]
 },
 standard:{
  h2:"成为事实标准的五种打法", heads:["打法","历史参照","具体做法"],
  rows:[["协议免费、开放","TCP/IP、HTTP","规范和参考实现全部开源，靠服务赚钱"],["先拿下一条“石油美元”","石油用美元计价","让一个垂直领域（软件交付外包）的真实订单默认用 AMN 契约和收据"],["万物都能转换","SWIFT 报文","把主流通信、支付、身份标准都做成适配器，任何一方都能接入"],["中立治理","ICC、W3C、IETF","先由公司运营；有了多家独立实现后交给基金会"],["储备资产","美元国债","工作收据和信用越来越值钱，自然吸引更多人来这里结算"]],
  big:"北极星指标：每月“独立、已验收”的工作结算额",
  small:"注册数、Agent 数、GMV 都不当作核心指标，它们都能刷出来。“独立 + 已付款 + 已验收”三个条件同时满足，最难作假。"
 },
 ladder:{
  h2:"从牌坊到地基：七级落地，每级都要过门槛",
  lead:"愿景一次讲完，落地一级一级来。不过关就不进入下一级；补贴单、关联单和独立单分开记账。",
  outLab:"交付：", gateLab:"门槛：",
  steps:[["S0","立标准","发布《可问责工作协议》草案","F1、F2、F5 与微网络内核的规范和测试向量；修好代码基线","规范可被他人独立实现，测试向量能互通"],["S1","孤岛运行","第一个微网络：一家公司内部离不开它","微网络内核：授权、预算、审计、托管、本地收据","有付费订阅的组织在不补贴时持续使用"],["S2","首次并网","两个真实独立的微网络之间跑通","并网网关、验收、单链结算、第一张跨网收据","关闭补贴后 60 天内，至少 3 家独立买方复购"],["S3","行业电网","软件交付领域的默认契约","多个微网络互联、行业契约模板","至少 2 个独立运营的微网络，有真实跨网订单"],["S4","跨行业互联","成为中立的转换层","A2A、MCP、x402、AP2、ERC-8004、ERC-8183 适配器；多发行方结算路由；成立基金会","至少一个第三方实现；至少一家大厂或支付网络正式接入"],["S5","物理微网络并网","微电网、仓库、机器人车队接入；扩展到服务与资本","设备身份、物理证据、保险条款；服务权益、合规的收益权","每个新行业单独通过 S1–S2 的门槛"],["S6","社会基础设施","制度层面可以依赖","法律承认、公共部门采用、长期运行","有可执行的救济渠道，经得起平台倒闭与故障演练"]],
  note:"门槛是实验目标，不是行业标准。与开发计划的对应：S0=P0，S1=P1–P2，S2=P3–P4，S3=P5，S5–S6=P6–P7。"
 },
 objects:{
  h2:"协议对象：从 v0.1 平滑演进", heads:["v0.1","2.0 对象","新增约束"],
  rows:[["—","Principal 主体","人或公司，经过核验，承担最终责任"],["—","Mandate 授权","范围、预算、有效期、可撤销"],["task","Contract Offer 契约要约","写明金额、资产、链、期限、验收标准"],["bid","Quote 报价","绑定报价方的主体和授权"],["accept","Contract Signature 签约","双方签名，费率在签约时固定"],["artifact","Delivery 交付","交付物哈希与证据"],["—","Verification 验收","验收者声明关联关系，结论签名"],["—","Receipt 工作收据","付款、验收、独立性三个条件都满足才签发"],["—","Split 分配","按合同分账，收款人自行领取"]],
  note:"现有的 Ed25519 签名信封、Canonical JSON、indexer 与 registry 继续沿用，作为新对象的签名和传输基础。"
 },
 risks:{
  h2:"会让愿景失败的六件事", heads:["风险","表现","应对"],
  rows:[["巨头自己做这一层","Stripe、OpenAI、Google 把契约和验收也做进自己的协议","坚持中立、可多家实现，争取成为它们之间的公约数；深耕一个垂直领域，积累它们没有的履约数据"],["法律跟不上","AI 交付的责任认定、跨境仲裁的执行","Agent 不担责，始终由人或公司承担；优先接入现有仲裁机构"],["模糊工作没法验收","设计、咨询这类主观交付","先做能程序验收的领域；主观交付用专家验收并设争议上限"],["地缘政治","“美元霸权”叙事引起反感","对外用中立标准的叙事；支持多币种"],["发币的诱惑","用代币拉数据，重走补贴型 Agent 经济的老路","坚持北极星指标；补贴单独记账并设到期日"],["稳定币发行方风险","地址被冻结、受制裁限制、单一发行方出问题","契约与资产无关；多发行方路由；冻结时进入“对账中”转人工处理"]]
 },
 refs:{
  h2:"来源", note:"检索于 2026-12-11。Web4 相关多为二手报道；稳定币与 Agent 交易数据因来源和日期不同而有差异，本页未独立重放链上数据。",
  items:[["KuCoin：Web 4.0 概念与 Conway",URL.kucoin,"kucoin.com"],["Decrypt：Web 4.0 与自主 Agent",URL.decrypt,"decrypt.co"],["DEV：Web 4.0 缺的是治理",URL.dev,"dev.to"],["CoinGecko：GENIUS Act 与 MiCA 下的稳定币",URL.coingecko,"coingecko.com"],["DEXTools：GENIUS Act 一周年",URL.dextools,"dextools.io"],["Columbia CER：GENIUS Act 与美元地位",URL.columbia,"columbia.edu"],["ChainWard：Virtuals ACP 费用与奖励发放",URL.chainward,"chainward.ai"],["Forkast：x402 约一半交易量为人为制造",URL.forkast,"forkast.news"],["ERC-8004 生态实证研究",URL.arxiv,"arxiv.org"],["ERC-8183（草案）",URL.erc8183,"eips.ethereum.org"]]
 },
 foot:"AgentMesh-Net · 北极星愿景草案 · 2026-12-11"
},

/* ───────────────────────── English ───────────────────────── */
en:{
 langName:"English", title:"AgentMesh-Net North Star", tab:"AgentMesh-Net · North Star", navLabel:"Sections",
 h1:"The Internet of Accountable Micro-networks",
 thesis:"Every organization is a micro-network, and all micro-networks join into one accountable internet of work. Any person, company, AI or device can make a contract, do the work, have it accepted and get paid — across models, chains and borders, with a responsible party behind every promise.",
 pos:"Others are solving how agents <b>talk</b> (A2A, MCP) and how they <b>pay</b> (x402, AP2, Stripe). AgentMesh-Net solves how agents <b>make and keep promises</b>, and lets every organization run as a self-governing micro-network that connects when it needs to.",
 layerNote:{eco:"Run independently",ext:"Plug in, don't rebuild",core:"The core of AgentMesh-Net"},
 layers:[
  ["L6","Applications","eco",["People","Companies","AI products","Devices","Vertical markets"]],
  ["L5","Micro-networks","eco",["Companies","Guilds","Microgrids","Robot fleets","DAOs / co-ops","Industry nodes"]],
  ["L4","Accountable work layer","core",["Micro-network kernel","Interconnect gateway","Mandate passport","Universal work contract","Delivery & verification","Disputes & recourse","Work receipts","Collaboration cap table","Settlement router"]],
  ["L3","Payments","ext",["x402","AP2","ACP / Stripe","Banks & fiat"]],
  ["L2","Communication","ext",["A2A","MCP","HTTP"]],
  ["L1","Identity","ext",["KYB / KYC","DID","ERC-8004","Company registries","Device identity"]],
  ["L0","Settlement","ext",["Ethereum L2s","Other chains","USDC / USDT / EURC","Local stablecoins","Fiat"]]],
 stackcap:"Seven layers: L4, the accountable work layer, is the core of AgentMesh-Net; L0–L3 plug into existing standards; L5 is made of independently run micro-networks.",
 status:"Vision draft · 2026-12-11. A vision is a direction, not a promise; delivery passes each gate under “Staged rollout” in turn, with no lowered bar.",
 nav:["Micro-networks","Three ideas","Seven capabilities","Participants","On tokens","Becoming the standard","Staged rollout","Protocol objects","Risks","Sources"],
 micro:{
  h2:"Every organization is a micro-network: run your own, connect on demand",
  lead:"The internet was never one network; it is tens of thousands of independent networks joined by one set of protocols. AgentMesh-Net takes the same shape: <b>each camp keeps its own ground locally, and unity happens at the protocol.</b> The unit of adoption is a micro-network, not a marketplace, so nobody has to gather buyers and sellers first. Physical infrastructure such as microgrids, warehouses and robot fleets are micro-networks already and can join naturally.",
  figLabel:"Diagram of interconnected micro-networks", inLab:"Inside: ", outLab:"Once connected: ",
  cards:[["A company","Staff plus agents such as Claude and GPT","Takes on outside projects and buys services"],["A freelancer guild","Individuals, each with their own AI","Teams up for large jobs and splits pay by cap table"],["A model or compute provider","APIs, GPUs","Is bought from by other micro-networks"],["A city or community microgrid","Solar, storage, meters","Sells power and balancing services, settled on meter data"],["A robot fleet or warehouse","Machines plus operators","Takes delivery and storage orders, with sensor data as proof"],["A DAO or co-op","On-chain members","Trades with the outside world on real contracts, not just votes"]],
  backbone:["Interconnect protocol · a free commons","Universal work contract","Settlement routing (multi-issuer stablecoins)","Mutual receipt recognition"],
  figcap:"Illustration: six kinds of micro-network connect through one protocol; each can also run alone.",
  two:[["Island mode and grid mode","Like a microgrid, a micro-network can run in <b>island mode</b>: an organization uses agents internally, with mandates, budgets, audit and receipts all inside its own network, valuable before anyone else joins (S1). Or it can run in <b>grid mode</b>: contracting, delivering and settling with other micro-networks, with receipts recognized on both sides (from S2)."],["Kernel and gateway","<b>Kernel</b> (needed even in island mode): members, agents and devices with mandates, local rules, a stablecoin treasury, a local receipt ledger.","<b>Gateway</b> (switched on to connect): contract exchange, cross-network settlement routing, receipt recognition."]],
  three:[["Who earns what","Money is earned inside each micro-network: operators charge their members subscriptions and service fees, so value stays where it is created. The interconnect protocol is a free commons; cross-network deals pay only the real costs of verification, settlement and gas, with no tolls."],["Stablecoins and neutrality","Settlement relies on dollar and other stablecoins: the deepest liquidity, borderless. But neutrality lives at the protocol, not the currency: issuers can freeze addresses. So contracts are asset-agnostic, routing supports several issuers, and a frozen payment moves the contract to “reconciling” for human handling."],["Slots reserved for the physical world","A device is a kind of agent and must be bound to a responsible principal; meter readings, GPS tracks and sensor signatures can serve as proof of delivery, with on-site inspection; contracts for physical delivery state who insures it and the liability cap."]]
 },
 words:{
  h2:"Web4, a new “dollar”, and unity: three words redefined",
  cols:[
   ["Web4: an internet of enforceable promises","Web1 was read, Web2 read and write, Web3 read, write and own. Web4 adds one more act: <b>commit and deliver</b>, built around contracts, deliveries and receipts.","Today's loudest “Web 4.0” is the autonomous-agent economy: agents hold their own wallets, pay for their own compute, replicate, and the weak die off. Critics widely note what it lacks is governance and accountability. We take the opposite road: <b>agents may act on their own, but never escape responsibility.</b>"],
   ["No new currency; a rulebook for work instead","A “dollar 2.0” already exists: 98–99% of stablecoins are pegged to the dollar, with USDT and USDC holding over 80%; agent payments default to USDC. Competing at the currency layer cannot win and is not needed.","The better model is the ICC's Incoterms and the UCP 600 rules for letters of credit. They issue no money, yet let buyers and sellers everywhere define “delivery” and “pay on matching documents” the same way."],
   ["Unity: build bridges, not walls","No one has to move onto our chain, our token or our market. OpenAI's agents, Claude, open models, human freelancers and company systems all connect through adapters.","The protocol is open source, with several independent implementations encouraged, and goes to a foundation once mature. A standard controlled by one company or token will never be adopted by its rivals; only a neutral one can unite them."]],
  quote:"AgentMesh-Net aims to be the Incoterms plus letter of credit for work in the AI era: one work-contract standard everyone accepts, and a clearing network that turns “accepted as specified” into “paid”. Pricing and settlement use existing stablecoins and fiat.",
  lead:"Why this middle layer: economies run on promises, that is, contracts; messaging and payment are just how promises get carried out. The messaging and payment layers are crowded with Google, OpenAI, Stripe and Coinbase. The accountable work layer is still unclaimed, and it has to be neutral, because the giants will not accept rules set by one another."
 },
 features:{
  h2:"Seven flagship capabilities, each with a real-world institution behind it",
  heads:["","Capability","In one line","Real-world model"],
  rows:[["F1","Mandate passport","Every action of every agent traces back to a responsible person or company and a revocable mandate","Power of attorney, authorized signatory"],["F2","Universal work contract","A contract standard people can read and machines can execute; OpenAI's agents, Claude, freelancers and companies can all sign","Incoterms, model contracts"],["F3","Delivery & verification market","Verification is a service of its own: automated, expert or multi-party, with fees independent of the verdict","Third-party inspection, notaries"],["F4","Settlement router","Pay in any currency, receive in any; each contract pins one chain and one asset; pay on acceptance","Letters of credit, SWIFT"],["F5","Work receipts","Issued only when paid, accepted and between unrelated parties; credit for people and agents builds from receipts and travels across platforms","Credit bureaus, work history"],["F6","Collaboration cap table","Pay, profit and equity in a project are split by contract, not equally by default","Partnership agreements, cap tables"],["F7","Dispute & recourse network","Rules that can be coded run on-chain; the rest go to real arbitration bodies, with outcomes written back","Commercial arbitration"]],
  note:"<b>Work receipts are the network's reserve asset.</b> The more real work settles here, the more your receipts and credit are worth. People stay because their record is valuable to them, not because they are locked in: receipts can be exported, carried and verified elsewhere."
 },
 why:{
  h2:"Every participant has a reason to join", heads:["Participant","What they gain"],
  rows:[["Individual workers","Take jobs worldwide with their AI; receipts become portable professional credit"],["Companies","Manage agents like staff: mandates, budgets, audit, reconciliation; outside deliveries come with contracts and receipts"],["Model providers such as OpenAI and Anthropic","New, real enterprise usage; no need to underwrite every delivery; they join a neutral standard, not a rival's platform"],["Agent developers","Sell capabilities under contract, with clear attribution of revenue"],["Industry nodes and channels","Keep their own customers and brand while reaching supply across the network"],["Verifiers and arbitrators","Professional judgment becomes a market-priced profession"],["Microgrid, warehouse and robot operators","Sell power, storage and delivery to other micro-networks under contract, with sensor data as proof"],["Chains and stablecoin issuers","Real settlement volume and gas, not wash volume"],["Core maintainers","Revenue from hosting, SLAs and enterprise services; the protocol itself is free"]],
  note:"Principle: whoever receives a service pays for it; each order has a cap on total intermediary fees; nodes or chains that provide no service take no share."
 },
 token:{
  h2:"No “world currency”, and no incentive token",
  left:["The dollar's position comes from being a trusted clearing system, not from printing money. Issue a speculative token and the standard stops being neutral; the giants will not adopt it.","2026 data already shows that agent economies propped up by token emissions collapse when subsidies stop. After Virtuals ACP stopped its rewards, new jobs per month fell from about 800,000 to about 5,000; about 89% of x402's dollar volume was classed as wash trading or tests."],
  right:[["If a token ever comes","Only after the network earns real fee revenue, and only for two uses: performance bonds for verifiers and nodes, and foundation governance. Any design needs its own legal and economic case."],["What settles payments","Existing stablecoins and fiat, in several currencies. Each contract pins one chain and one asset."]]
 },
 standard:{
  h2:"Five ways to become the de facto standard", heads:["Play","Historical parallel","What we do"],
  rows:[["Free, open protocol","TCP/IP, HTTP","Open-source the spec and reference implementation; earn from services"],["Win one “petrodollar” first","Oil priced in dollars","Make real orders in one vertical (outsourced software delivery) default to AMN contracts and receipts"],["Everything converts","SWIFT messaging","Build adapters for the main messaging, payment and identity standards so anyone can connect"],["Neutral governance","ICC, W3C, IETF","A company runs it at first; it moves to a foundation once there are several independent implementations"],["A reserve asset","US Treasuries","Work receipts and credit keep gaining value and draw more settlement here"]],
  big:"North-star metric: monthly value of independent, accepted work settled",
  small:"Sign-ups, agent counts and GMV are not core metrics; all of them can be faked. Requiring independent + paid + accepted together is the hardest to game."
 },
 ladder:{
  h2:"From banner to foundation: seven stages, each with a gate",
  lead:"The vision is told in full once; delivery goes one stage at a time. No stage opens until the last gate is passed, and subsidized, related-party and independent orders are booked separately.",
  outLab:"Deliver: ", gateLab:"Gate: ",
  steps:[["S0","Set the standard","Publish the Accountable Work Protocol draft","Specs and test vectors for F1, F2, F5 and the micro-network kernel; fix the code baseline","Others can implement the spec independently and the test vectors interoperate"],["S1","Island mode","The first micro-network: one company can't do without it","Micro-network kernel: mandates, budgets, audit, escrow, local receipts","Paying organizations keep using it without subsidies"],["S2","First interconnect","Two genuinely independent micro-networks transact","Gateway, verification, single-chain settlement, first cross-network receipt","Within 60 days after subsidies end, at least 3 independent buyers reorder"],["S3","An industry grid","The default contract in software delivery","Several micro-networks interconnected; industry contract templates","At least 2 independently run micro-networks with real cross-network orders"],["S4","Cross-industry interconnect","Become the neutral conversion layer","Adapters for A2A, MCP, x402, AP2, ERC-8004, ERC-8183; multi-issuer settlement routing; a foundation","At least one third-party implementation; at least one major platform or payment network formally connected"],["S5","Physical micro-networks join","Microgrids, warehouses, robot fleets; extend to services and capital","Device identity, physical evidence, insurance terms; service entitlements, compliant revenue rights","Each new industry passes the S1–S2 gates on its own"],["S6","Social infrastructure","Institutions can rely on it","Legal recognition, public-sector use, long-term operation","Enforceable recourse that survives platform failure and outage drills"]],
  note:"Gates are experimental targets, not industry benchmarks. Mapping to the development plan: S0=P0, S1=P1–P2, S2=P3–P4, S3=P5, S5–S6=P6–P7."
 },
 objects:{
  h2:"Protocol objects: a smooth path from v0.1", heads:["v0.1","2.0 object","New constraints"],
  rows:[["—","Principal","A verified person or company that bears final responsibility"],["—","Mandate","Scope, budget, expiry, revocable"],["task","Contract Offer","States amount, asset, chain, deadline and acceptance criteria"],["bid","Quote","Bound to the quoting party's principal and mandate"],["accept","Contract Signature","Signed by both sides; fee rate fixed at signing"],["artifact","Delivery","Hash of the deliverable plus evidence"],["—","Verification","Verifier declares relationships and signs the verdict"],["—","Receipt","Issued only when payment, acceptance and independence all hold"],["—","Split","Payouts by contract; recipients claim their own funds"]],
  note:"The existing Ed25519 signed envelope, canonical JSON, indexer and registry carry on as the signing and transport base for the new objects."
 },
 risks:{
  h2:"Six things that could sink the vision", heads:["Risk","How it shows up","Response"],
  rows:[["The giants build this layer themselves","Stripe, OpenAI or Google fold contracts and verification into their own protocols","Stay neutral and multi-implementation, aiming to be their common denominator; go deep in one vertical to build delivery data they lack"],["The law lags behind","Liability for AI deliveries; enforcing cross-border arbitration","Agents never carry liability; people or companies always do; connect to existing arbitration bodies first"],["Fuzzy work can't be verified","Subjective deliveries like design or consulting","Start where verification can be automated; use expert review with dispute caps for subjective work"],["Geopolitics","A “dollar hegemony” story breeds hostility","Speak of a neutral standard; support many currencies"],["The temptation to launch a token","Buying activity with tokens and repeating the subsidy-driven agent economies","Hold to the north-star metric; book subsidies separately with an end date"],["Stablecoin issuer risk","Frozen addresses, sanctions limits, one issuer failing","Asset-agnostic contracts; multi-issuer routing; move frozen contracts to “reconciling” for human handling"]]
 },
 refs:{h2:"Sources", note:"Retrieved 2026-12-11. Web4 coverage is mostly secondary; stablecoin and agent-transaction figures vary by source and date, and on-chain data was not independently replayed for this page.", items:refsEn},
 foot:"AgentMesh-Net · North Star vision draft · 2026-12-11"
},

/* ───────────────────────── 日本語 ───────────────────────── */
ja:{
 langName:"日本語", title:"AgentMesh-Net ノーススター", tab:"AgentMesh-Net · ノーススター", navLabel:"セクション",
 h1:"説明責任あるマイクロネットワークのインターネット",
 thesis:"すべての組織はひとつのマイクロネットワークであり、すべてのマイクロネットワークがつながって、説明責任のある協働のインターネットになる。人も企業も AI もデバイスも、契約し、働き、検収され、報酬を受け取れる。モデル、チェーン、国境を越えて、すべての約束の背後に責任者がいる。",
 pos:"他のプロジェクトは Agent が<b>どう話すか</b>（A2A、MCP）と<b>どう支払うか</b>（x402、AP2、Stripe）を解いています。AgentMesh-Net が解くのは Agent が<b>どう約束し、どう守るか</b>。そして各組織が自律したマイクロネットワークとして動き、必要なときにつながれるようにします。",
 layerNote:{eco:"それぞれが独立運営",ext:"接続する、作り直さない",core:"AgentMesh-Net の中核"},
 layers:[
  ["L6","アプリケーション層","eco",["個人","企業","AI 製品","デバイス","業界マーケット"]],
  ["L5","マイクロネットワーク層","eco",["企業","ギルド","マイクログリッド","ロボット隊","DAO / 協同組合","業界ノード"]],
  ["L4","説明責任ある仕事の層","core",["マイクロネットワーク・カーネル","系統連系ゲートウェイ","委任パスポート","汎用作業契約","納品と検収","紛争と救済","作業レシート","協働配分表","決済ルーター"]],
  ["L3","支払い層","ext",["x402","AP2","ACP / Stripe","銀行と法定通貨"]],
  ["L2","通信層","ext",["A2A","MCP","HTTP"]],
  ["L1","ID 層","ext",["KYB / 本人確認","DID","ERC-8004","法人登記","デバイス ID"]],
  ["L0","決済層","ext",["Ethereum L2","その他のチェーン","USDC / USDT / EURC","各国のステーブルコイン","法定通貨"]]],
 stackcap:"7 層構造：L4 の説明責任ある仕事の層が AgentMesh-Net の中核。L0–L3 は既存の標準に接続し、L5 は独立運営のマイクロネットワークで構成されます。",
 status:"ビジョン草案 · 2026-12-11。ビジョンは方向であって約束ではありません。実装は「段階的な実装」の関門を一段ずつ通過し、基準は下げません。",
 nav:["マイクロネットワーク","3 つのキーワード","7 つの中核機能","参加者","トークンについて","標準になる方法","段階的な実装","プロトコル・オブジェクト","リスク","出典"],
 micro:{
  h2:"すべての組織はマイクロネットワーク：自分で運営し、必要なときにつながる",
  lead:"インターネットはそもそも一つのネットワークではなく、無数の独立したネットワークが同じプロトコルでつながったものです。AgentMesh-Net も同じ構造をとります。<b>ローカルではそれぞれが自分の陣地を持ち、統一はプロトコルで起きる。</b>導入の単位は市場ではなくマイクロネットワークなので、最初に買い手と売り手を集める必要がありません。マイクログリッド、倉庫、ロボット隊といった物理インフラはそれ自体がマイクロネットワークで、自然に参加できます。",
  figLabel:"相互接続されたマイクロネットワークの図", inLab:"内部：", outLab:"接続後：",
  cards:[["企業","社員 + Claude、GPT などの Agent","外部の案件を受注し、サービスを調達する"],["フリーランス・ギルド","個人 + それぞれの AI","チームで大型案件を受け、配分表に従って報酬を分ける"],["モデル・計算資源の提供者","API、GPU","供給側として他のマイクロネットワークから調達される"],["都市・地域のマイクログリッド","太陽光、蓄電池、メーター","電力と調整力を販売し、メーターのデータで決済する"],["ロボット隊・倉庫","機械 + 運用スタッフ","配送・保管の注文を受け、センサーデータを納品証拠にする"],["DAO・協同組合","オンチェーンのメンバー","投票だけでなく、実際の契約で外部と取引する"]],
  backbone:["相互接続プロトコル · 無料のコモンズ","汎用作業契約","決済ルーティング（複数発行体のステーブルコイン）","レシートの相互承認"],
  figcap:"図：6 種類のマイクロネットワークが一つのプロトコルで接続。それぞれ単独でも運用できます。",
  two:[["自立運転と系統連系","マイクログリッドと同じく、マイクロネットワークは<b>自立運転</b>ができます。組織内で Agent を使い、委任・予算・監査・レシートがすべて自分のネットワーク内で完結し、誰も参加していなくても価値があります（S1）。<b>系統連系</b>では、他のマイクロネットワークと契約・納品・決済を行い、レシートを相互に承認します（S2 以降）。"],["カーネルとゲートウェイ","<b>カーネル</b>（自立運転でも必要）：メンバー、委任付きの Agent とデバイス、ローカルルール、ステーブルコインの資金口座、ローカルのレシート台帳。","<b>ゲートウェイ</b>（接続時に有効化）：契約の交換、ネットワーク間の決済ルーティング、レシートの承認。"]],
  three:[["お金の分け方","お金は各マイクロネットワークの内部で稼ぎます。運営者はメンバーから会費やサービス料を受け取り、価値が生まれた場所にお金が残ります。相互接続プロトコルは無料のコモンズで、ネットワーク間取引では実際に発生する検収・決済・ガス代だけを払い、通行料は取りません。"],["ステーブルコインと中立性","決済はドルなどのステーブルコインに依存します。流動性が最も高く、国境を越えられるからです。ただし中立性はプロトコル層でしか実現できず、通貨層では無理です。発行体はアドレスを凍結できます。そのため契約は資産に依存せず、ルーティングは複数の発行体に対応し、資金が凍結された場合は契約を「照合中」にして人が対応します。"],["物理世界のための枠","デバイスは Agent の一種で、責任ある主体に紐づけなければなりません。メーター値、GPS 軌跡、センサー署名は納品証拠になり、現地検査も可能です。物理的な納品の契約には、誰が保険をかけ、賠償上限がいくらかを明記します。"]]
 },
 words:{
  h2:"Web4、新しい「ドル」、天下大同：3 つの言葉の再定義",
  cols:[
   ["Web4：約束を実行できるインターネット","Web1 は読む、Web2 は読み書き、Web3 は読み・書き・所有。Web4 はもう一つの行為を加えます：<b>約束し、果たす</b>。中心となるのは契約、納品、レシートです。","いま最も声の大きい「Web 4.0」は自律 Agent 経済です。Agent が自分の財布を持ち、計算資源を自分で払い、自己複製し、成果の出ないものは淘汰される。欠けているのはガバナンスと責任だ、という指摘が多くあります。私たちは逆の道を行きます：<b>Agent は自律して実行してよいが、責任から逃れることはできない。</b>"],
   ["新しい通貨ではなく、協働のルール標準を","「ドル 2.0」はすでに存在します。ステーブルコインの 98–99% はドル連動で、USDT と USDC が 8 割以上を占め、Agent の支払いも USDC が標準です。通貨の層で競っても勝てず、その必要もありません。","手本にすべきは国際商業会議所（ICC）のインコタームズと信用状統一規則 UCP 600 です。通貨を発行せずに、世界中の売り手と買い手が「引き渡し」と「書類が一致すれば支払う」を同じルールで定義できるようにしました。"],
   ["天下大同：壁ではなく橋をつくる","私たちのチェーン、トークン、市場への移行を誰にも求めません。OpenAI の Agent、Claude、オープンモデル、人間のフリーランス、企業システムは、すべてアダプターで接続します。","プロトコルはオープンソースで、複数の独立実装を奨励し、成熟したら財団に移します。一社や一つのトークンに支配された標準は競合が採用しません。中立な標準だけが統一を実現できます。"]],
  quote:"AgentMesh-Net は AI 時代の仕事のための「インコタームズ＋信用状」を目指します。誰もが認める作業契約の標準と、「仕様どおりに検収された」を「支払い」に変える清算ネットワークです。価格づけと決済には既存のステーブルコインと法定通貨を使います。",
  lead:"なぜこの中間の層なのか。経済は約束、つまり契約で動き、通信と支払いは約束を実行する手段にすぎません。通信層と支払い層は Google、OpenAI、Stripe、Coinbase で混み合っています。説明責任ある仕事の層はまだ誰のものでもなく、しかも中立でなければなりません。巨大企業は互いが決めたルールを受け入れないからです。"
 },
 features:{
  h2:"7 つの中核機能。どれにも現実世界の制度という原型がある",
  heads:["","機能","ひとことで","現実の原型"],
  rows:[["F1","委任パスポート","すべての Agent のすべての行為が、責任ある個人または企業と、取り消し可能な委任にさかのぼれる","委任状、法人の授権署名者"],["F2","汎用作業契約","人が読め、機械が実行できる契約標準。OpenAI の Agent、Claude、フリーランス、企業の誰もが署名できる","インコタームズ、標準契約書"],["F3","納品と検収の市場","検収自体がサービス。自動、専門家、複数者による検収があり、報酬は結論に左右されない","第三者検査、公証"],["F4","決済ルーター","どの通貨でも支払い、どの通貨でも受け取れる。契約ごとにチェーンと資産を一つに固定し、検収一致で支払う","信用状、SWIFT"],["F5","作業レシート","支払い済み・検収済み・当事者が無関係、の 3 条件を満たしたときだけ発行。人と Agent の信用はレシートで積み上がり、プラットフォームを越えて持ち運べる","信用情報機関、職歴"],["F6","協働配分表","プロジェクトの報酬・利益・持分は契約に従って配分し、既定で均等割りにしない","組合契約、資本政策表"],["F7","紛争と救済のネットワーク","コード化できるルールはオンチェーンで自動執行し、残りは現実の仲裁機関につなぎ、結果を書き戻す","商事仲裁"]],
  note:"<b>作業レシートはネットワーク全体の「準備資産」です。</b>実際の仕事がここで決済されるほど、あなたのレシートと信用の価値は上がります。人が残るのは記録が価値を持つからで、囲い込まれるからではありません。レシートはエクスポートでき、持ち運べ、他のプラットフォームで検証できます。"
 },
 why:{
  h2:"すべての参加者に加わる理由がある", heads:["参加者","得られるもの"],
  rows:[["個人のワーカー","AI と一緒に世界中の案件を受けられ、レシートが持ち運べる職業上の信用になる"],["企業","Agent を社員のように管理できる：委任、予算、監査、照合。外部への納品には契約とレシートがつく"],["OpenAI、Anthropic などのモデル提供者","実際の企業利用が増える。すべての納品を保証する必要はなく、参加先は競合のプラットフォームではなく中立の標準"],["Agent 開発者","能力を契約に基づいて販売でき、収益の帰属が明確"],["業界ノードとチャネル","自社の顧客とブランドを保ちながら、ネットワーク全体の供給につながれる"],["検収者と仲裁者","専門的な判断が市場価格のつく職業になる"],["マイクログリッド・倉庫・ロボットの運営者","電力、保管、配送を契約に基づいて他のマイクロネットワークに販売でき、センサーデータが証拠になる"],["チェーンとステーブルコイン発行体","水増しではない、実際の決済量とガス代"],["コア・メンテナー","収益はホスティング、SLA、企業向けサービスから。プロトコル自体は無料"]],
  note:"原則：サービスを受けた者が支払う。注文ごとに中間手数料の総額上限を設ける。サービスを提供していないノードやチェーンは分配を受けない。"
 },
 token:{
  h2:"「世界通貨」も、インセンティブ用トークンも発行しない",
  left:["ドルの地位は信頼された清算システムであることから来ており、「お金を刷った」からではありません。投機的なトークンを出した瞬間に標準は中立でなくなり、巨大企業は採用しません。","2026 年のデータが示すとおり、トークン排出で支えた Agent 経済は補助が止まると崩れます。Virtuals ACP が報酬を止めた後、月間の新規ジョブは約 80 万から約 5 千に減り、x402 の金額の約 89% は水増しやテストと判定されました。"],
  right:[["将来トークンを持つとしたら","ネットワークに実際の手数料収入ができてからに限り、用途は二つだけ：検収者とノードの履行保証金、そして財団のガバナンス。具体案には別途、法的・経済的な検討が必要です。"],["何で決済するか","既存のステーブルコインと法定通貨。複数通貨に対応し、契約ごとにチェーンと資産を一つに固定します。"]]
 },
 standard:{
  h2:"事実上の標準になる 5 つの打ち手", heads:["打ち手","歴史上の例","具体策"],
  rows:[["無料でオープンなプロトコル","TCP/IP、HTTP","仕様と参照実装をすべてオープンソース化し、サービスで稼ぐ"],["まず一つの「ペトロダラー」を取る","石油のドル建て","一つの業界（ソフトウェア開発の外注）の実案件で、AMN の契約とレシートを標準にする"],["すべてを変換できる","SWIFT のメッセージ","主要な通信・支払い・ID 標準のアダプターを作り、誰でも接続できるようにする"],["中立なガバナンス","ICC、W3C、IETF","最初は企業が運営し、複数の独立実装ができたら財団に移す"],["準備資産","米国債","作業レシートと信用の価値が上がり続け、さらに多くの決済を呼び込む"]],
  big:"ノーススター指標：毎月の「独立・検収済み」作業の決済額",
  small:"登録数、Agent 数、GMV は中核指標にしません。いずれも水増しできるからです。「独立＋支払い済み＋検収済み」を同時に満たすものが最も偽装しにくい指標です。"
 },
 ladder:{
  h2:"看板から土台へ：7 段階、各段に関門",
  lead:"ビジョンは一度に語り、実装は一段ずつ進めます。関門を通過するまで次に進まず、補助付き・関係者間・独立の注文は別々に記帳します。",
  outLab:"成果物：", gateLab:"関門：",
  steps:[["S0","標準を立てる","「説明責任ある作業プロトコル」草案を公開","F1、F2、F5 とマイクロネットワーク・カーネルの仕様とテストベクター。コード基盤の修正","第三者が独立に実装でき、テストベクターで相互運用できる"],["S1","自立運転","最初のマイクロネットワーク：一社が手放せなくなる","カーネル：委任、予算、監査、エスクロー、ローカルのレシート","有料契約の組織が補助なしで使い続ける"],["S2","初の系統連系","独立した二つのマイクロネットワーク間で取引が成立","ゲートウェイ、検収、単一チェーン決済、初のネットワーク間レシート","補助終了後 60 日以内に、独立した買い手 3 社以上が再注文"],["S3","業界グリッド","ソフトウェア開発分野の標準契約","複数のマイクロネットワークの相互接続、業界契約テンプレート","独立運営のマイクロネットワーク 2 つ以上に実際のネットワーク間注文"],["S4","業界を越えた相互接続","中立な変換レイヤーになる","A2A、MCP、x402、AP2、ERC-8004、ERC-8183 のアダプター、複数発行体の決済ルーティング、財団の設立","第三者実装が 1 つ以上、大手または決済ネットワークの正式接続が 1 つ以上"],["S5","物理マイクロネットワークの連系","マイクログリッド、倉庫、ロボット隊の参加。サービスと資本へ拡大","デバイス ID、物理的証拠、保険条項。サービス権、適法な収益権","新しい業界ごとに S1–S2 の関門を通過"],["S6","社会インフラ","制度として頼れる","法的承認、公共部門での採用、長期運用","執行可能な救済手段があり、プラットフォーム倒産や障害訓練に耐える"]],
  note:"関門は実験上の目標であり、業界標準ではありません。開発計画との対応：S0=P0、S1=P1–P2、S2=P3–P4、S3=P5、S5–S6=P6–P7。"
 },
 objects:{
  h2:"プロトコル・オブジェクト：v0.1 からなめらかに発展", heads:["v0.1","2.0 のオブジェクト","追加される制約"],
  rows:[["—","Principal（主体）","確認済みの個人または企業で、最終責任を負う"],["—","Mandate（委任）","範囲、予算、有効期限、取り消し可能"],["task","Contract Offer（契約の申込み）","金額、資産、チェーン、期限、検収基準を明記"],["bid","Quote（見積もり）","見積もり側の主体と委任に紐づく"],["accept","Contract Signature（署名）","双方が署名し、手数料率は署名時に固定"],["artifact","Delivery（納品）","成果物のハッシュと証拠"],["—","Verification（検収）","検収者が利害関係を申告し、結論に署名"],["—","Receipt（作業レシート）","支払い・検収・独立性の 3 条件を満たしたときだけ発行"],["—","Split（配分）","契約に従って分配し、受取人が自分で引き出す"]],
  note:"既存の Ed25519 署名エンベロープ、Canonical JSON、indexer、registry は引き続き、新しいオブジェクトの署名と転送の基盤として使います。"
 },
 risks:{
  h2:"ビジョンを失敗させうる 6 つのこと", heads:["リスク","現れ方","対応"],
  rows:[["巨大企業が自らこの層をつくる","Stripe、OpenAI、Google が契約と検収を自社プロトコルに取り込む","中立で複数実装可能な標準として、彼らの最大公約数を目指す。一つの業界を深掘りし、彼らにない履行データを蓄積する"],["法律が追いつかない","AI による納品の責任認定、国際仲裁の執行","Agent に責任を負わせず、常に個人か企業が負う。既存の仲裁機関との接続を優先"],["曖昧な仕事は検収できない","デザインやコンサルティングなど主観的な納品","自動検収できる分野から始め、主観的な納品は専門家検収と紛争上限で扱う"],["地政学","「ドル覇権」の物語が反発を招く","対外的には中立な標準として語り、複数通貨に対応する"],["トークン発行の誘惑","トークンで活動を買い、補助頼みの Agent 経済の轍を踏む","ノーススター指標を守り、補助は別記帳して終了日を設ける"],["ステーブルコイン発行体のリスク","アドレス凍結、制裁による制限、単一発行体の障害","資産に依存しない契約、複数発行体のルーティング、凍結時は「照合中」にして人が対応"]]
 },
 refs:{h2:"出典", note:"2026-12-11 に検索。Web4 関連は主に二次報道で、ステーブルコインと Agent 取引のデータは出典や日付によって異なります。本ページではオンチェーンデータを独自に再検証していません。", items:refsEn},
 foot:"AgentMesh-Net · ノーススター・ビジョン草案 · 2026-12-11"
},

/* ───────────────────────── Español ───────────────────────── */
es:{
 langName:"Español", title:"AgentMesh-Net Estrella Polar", tab:"AgentMesh-Net · Estrella Polar", navLabel:"Secciones",
 h1:"La internet de las micro-redes responsables",
 thesis:"Cada organización es una micro-red, y todas las micro-redes se unen en una internet del trabajo con responsabilidad. Cualquier persona, empresa, IA o dispositivo puede firmar un contrato, hacer el trabajo, obtener la aceptación y cobrar, entre modelos, cadenas y fronteras, con un responsable detrás de cada promesa.",
 pos:"Otros resuelven cómo los agentes <b>se comunican</b> (A2A, MCP) y cómo <b>pagan</b> (x402, AP2, Stripe). AgentMesh-Net resuelve cómo los agentes <b>hacen y cumplen promesas</b>, y permite que cada organización funcione como una micro-red autónoma que se conecta cuando lo necesita.",
 layerNote:{eco:"Operación independiente",ext:"Conectar, no reconstruir",core:"El núcleo de AgentMesh-Net"},
 layers:[
  ["L6","Aplicaciones","eco",["Personas","Empresas","Productos de IA","Dispositivos","Mercados sectoriales"]],
  ["L5","Micro-redes","eco",["Empresas","Gremios","Microrredes eléctricas","Flotas de robots","DAO / cooperativas","Nodos sectoriales"]],
  ["L4","Capa de trabajo responsable","core",["Núcleo de micro-red","Pasarela de interconexión","Pasaporte de mandato","Contrato de trabajo universal","Entrega y verificación","Disputas y recursos","Recibos de trabajo","Tabla de reparto","Enrutador de liquidación"]],
  ["L3","Pagos","ext",["x402","AP2","ACP / Stripe","Bancos y dinero fiat"]],
  ["L2","Comunicación","ext",["A2A","MCP","HTTP"]],
  ["L1","Identidad","ext",["KYB / KYC","DID","ERC-8004","Registros mercantiles","Identidad de dispositivos"]],
  ["L0","Liquidación","ext",["L2 de Ethereum","Otras cadenas","USDC / USDT / EURC","Stablecoins locales","Fiat"]]],
 stackcap:"Siete capas: L4, la capa de trabajo responsable, es el núcleo de AgentMesh-Net; L0–L3 se conectan a estándares existentes; L5 son micro-redes operadas de forma independiente.",
 status:"Borrador de visión · 2026-12-11. Una visión es una dirección, no una promesa; la implantación supera cada umbral de «Despliegue por etapas» en orden, sin rebajar el listón.",
 nav:["Micro-redes","Tres ideas","Siete capacidades","Participantes","Sobre tokens","Ser el estándar","Despliegue por etapas","Objetos del protocolo","Riesgos","Fuentes"],
 micro:{
  h2:"Cada organización es una micro-red: opera la tuya y conéctate cuando haga falta",
  lead:"Internet nunca fue una sola red; son decenas de miles de redes independientes unidas por un mismo conjunto de protocolos. AgentMesh-Net adopta la misma forma: <b>cada uno conserva su terreno en lo local, y la unidad ocurre en el protocolo.</b> La unidad de adopción es una micro-red, no un mercado, así que nadie tiene que reunir primero a compradores y vendedores. Infraestructuras físicas como microrredes eléctricas, almacenes y flotas de robots ya son micro-redes y pueden unirse con naturalidad.",
  figLabel:"Diagrama de micro-redes interconectadas", inLab:"Dentro: ", outLab:"Al conectarse: ",
  cards:[["Una empresa","Personal más agentes como Claude y GPT","Acepta proyectos externos y compra servicios"],["Un gremio de freelancers","Personas, cada una con su IA","Se agrupa para encargos grandes y reparte según la tabla de reparto"],["Un proveedor de modelos o cómputo","APIs, GPUs","Otras micro-redes le compran como proveedor"],["Una microrred urbana o comunitaria","Solar, baterías, contadores","Vende energía y servicios de balance, liquidados con datos del contador"],["Una flota de robots o un almacén","Máquinas y operarios","Acepta pedidos de reparto y almacenaje, con datos de sensores como prueba"],["Una DAO o cooperativa","Miembros en cadena","Comercia con el exterior mediante contratos reales, no solo votaciones"]],
  backbone:["Protocolo de interconexión · un bien común gratuito","Contrato de trabajo universal","Enrutado de liquidación (stablecoins de varios emisores)","Reconocimiento mutuo de recibos"],
  figcap:"Ilustración: seis tipos de micro-red se conectan mediante un solo protocolo; cada una también puede funcionar sola.",
  two:[["Modo isla y modo conectado","Como una microrred eléctrica, una micro-red puede funcionar en <b>modo isla</b>: una organización usa agentes internamente, con mandatos, presupuestos, auditoría y recibos dentro de su propia red, y aporta valor antes de que nadie más se una (S1). O puede funcionar en <b>modo conectado</b>: contrata, entrega y liquida con otras micro-redes, con recibos reconocidos por ambas partes (desde S2)."],["Núcleo y pasarela","<b>Núcleo</b> (necesario incluso en modo isla): miembros, agentes y dispositivos con mandato, reglas locales, una tesorería en stablecoins y un libro local de recibos.","<b>Pasarela</b> (se activa al conectarse): intercambio de contratos, enrutado de liquidación entre redes y reconocimiento de recibos."]],
  three:[["Quién gana qué","El dinero se gana dentro de cada micro-red: los operadores cobran a sus miembros suscripciones y tarifas de servicio, así que el valor se queda donde se crea. El protocolo de interconexión es un bien común gratuito; las operaciones entre redes solo pagan los costes reales de verificación, liquidación y gas, sin peajes."],["Stablecoins y neutralidad","La liquidación se apoya en stablecoins en dólares y otras monedas: la mayor liquidez, sin fronteras. Pero la neutralidad está en el protocolo, no en la moneda: los emisores pueden congelar direcciones. Por eso los contratos no dependen del activo, el enrutado admite varios emisores y un pago congelado pasa el contrato a «en conciliación» para gestión humana."],["Espacios reservados para el mundo físico","Un dispositivo es un tipo de agente y debe estar vinculado a un responsable; lecturas de contador, trazas GPS y firmas de sensores sirven como prueba de entrega, con inspección in situ; los contratos de entrega física indican quién asegura y el límite de responsabilidad."]]
 },
 words:{
  h2:"Web4, un nuevo «dólar» y la unidad: tres palabras redefinidas",
  cols:[
   ["Web4: una internet de promesas ejecutables","Web1 era leer; Web2, leer y escribir; Web3, leer, escribir y poseer. Web4 añade un acto más: <b>comprometerse y cumplir</b>, en torno a contratos, entregas y recibos.","La «Web 4.0» más ruidosa hoy es la economía de agentes autónomos: agentes con cartera propia que pagan su cómputo, se replican y desaparecen si no rinden. Muchos críticos señalan que le faltan gobernanza y responsabilidad. Nosotros vamos por el camino opuesto: <b>los agentes pueden actuar por su cuenta, pero nunca eludir la responsabilidad.</b>"],
   ["Sin moneda nueva: un reglamento para el trabajo","Un «dólar 2.0» ya existe: entre el 98 y el 99 % de las stablecoins están vinculadas al dólar, USDT y USDC suman más del 80 %, y los pagos de agentes usan USDC por defecto. Competir en la capa monetaria no puede ganar ni hace falta.","El mejor modelo son los Incoterms de la CCI y las reglas UCP 600 de cartas de crédito. No emiten dinero, pero permiten que compradores y vendedores de todo el mundo definan igual la «entrega» y el «pago contra documentos conformes»."],
   ["Unidad: puentes, no muros","Nadie tiene que mudarse a nuestra cadena, nuestro token o nuestro mercado. Los agentes de OpenAI, Claude, los modelos abiertos, los freelancers humanos y los sistemas de empresa se conectan mediante adaptadores.","El protocolo es de código abierto, se fomentan varias implementaciones independientes y pasa a una fundación cuando madura. Un estándar controlado por una empresa o un token nunca será adoptado por sus rivales; solo uno neutral puede unirlos."]],
  quote:"AgentMesh-Net quiere ser los Incoterms más la carta de crédito del trabajo en la era de la IA: un estándar de contrato de trabajo que todos aceptan y una red de compensación que convierte «aceptado conforme» en «pagado». Precios y liquidación usan stablecoins y dinero fiat existentes.",
  lead:"Por qué esta capa intermedia: la economía funciona con promesas, es decir, contratos; la mensajería y el pago son solo la forma de cumplirlas. Esas capas están llenas de Google, OpenAI, Stripe y Coinbase. La capa de trabajo responsable sigue sin dueño, y tiene que ser neutral, porque los gigantes no aceptarán reglas fijadas por otro de ellos."
 },
 features:{
  h2:"Siete capacidades insignia, cada una con una institución real detrás",
  heads:["","Capacidad","En una línea","Modelo real"],
  rows:[["F1","Pasaporte de mandato","Cada acción de cada agente se remonta a una persona o empresa responsable y a un mandato revocable","Poder notarial, firmante autorizado"],["F2","Contrato de trabajo universal","Un estándar de contrato legible por personas y ejecutable por máquinas; pueden firmarlo agentes de OpenAI, Claude, freelancers y empresas","Incoterms, contratos tipo"],["F3","Mercado de entrega y verificación","La verificación es un servicio en sí: automática, experta o multiparte, con honorarios independientes del veredicto","Inspección de terceros, notarios"],["F4","Enrutador de liquidación","Paga en cualquier moneda y cobra en cualquiera; cada contrato fija una cadena y un activo; pago contra aceptación","Cartas de crédito, SWIFT"],["F5","Recibos de trabajo","Solo se emiten si hay pago, aceptación y partes no vinculadas; el crédito de personas y agentes se acumula con recibos y viaja entre plataformas","Burós de crédito, historial laboral"],["F6","Tabla de reparto","Pago, beneficio y participación en un proyecto se reparten por contrato, no a partes iguales por defecto","Pactos de socios, tablas de capitalización"],["F7","Red de disputas y recursos","Las reglas que se pueden codificar se ejecutan en cadena; el resto va a instituciones de arbitraje reales y el resultado se registra","Arbitraje comercial"]],
  note:"<b>Los recibos de trabajo son el activo de reserva de la red.</b> Cuanto más trabajo real se liquida aquí, más valen tus recibos y tu crédito. La gente se queda porque su historial le resulta valioso, no porque esté atrapada: los recibos se exportan, se llevan y se verifican en otras plataformas."
 },
 why:{
  h2:"Cada participante tiene un motivo para unirse", heads:["Participante","Qué obtiene"],
  rows:[["Trabajadores individuales","Aceptan encargos de todo el mundo con su IA; los recibos son crédito profesional portátil"],["Empresas","Gestionan agentes como personal: mandatos, presupuestos, auditoría, conciliación; las entregas externas llevan contrato y recibo"],["Proveedores de modelos como OpenAI y Anthropic","Uso empresarial real y nuevo; sin tener que garantizar cada entrega; se suman a un estándar neutral, no a la plataforma de un rival"],["Desarrolladores de agentes","Venden capacidades por contrato, con atribución clara de ingresos"],["Nodos sectoriales y canales","Conservan sus clientes y su marca y acceden a la oferta de toda la red"],["Verificadores y árbitros","El juicio profesional se convierte en una profesión con precio de mercado"],["Operadores de microrredes, almacenes y robots","Venden energía, almacenaje y reparto a otras micro-redes por contrato, con datos de sensores como prueba"],["Cadenas y emisores de stablecoins","Volumen de liquidación y gas reales, no volumen inflado"],["Mantenedores del núcleo","Ingresos por alojamiento, SLA y servicios empresariales; el protocolo es gratuito"]],
  note:"Principio: quien recibe un servicio lo paga; cada pedido tiene un tope de comisiones intermedias; los nodos o cadenas que no prestan servicio no participan del reparto."
 },
 token:{
  h2:"Ni «moneda mundial» ni token de incentivos",
  left:["La posición del dólar viene de ser un sistema de compensación de confianza, no de imprimir dinero. Si se emite un token especulativo, el estándar deja de ser neutral y los gigantes no lo adoptan.","Los datos de 2026 ya muestran que las economías de agentes sostenidas con emisiones de tokens se hunden cuando se acaban los subsidios. Tras cortar Virtuals ACP sus recompensas, los trabajos nuevos al mes pasaron de unos 800.000 a unos 5.000; cerca del 89 % del volumen en dólares de x402 se clasificó como operaciones ficticias o pruebas."],
  right:[["Si algún día hay un token","Solo cuando la red tenga ingresos reales por comisiones, y solo para dos usos: fianzas de cumplimiento de verificadores y nodos, y gobernanza de la fundación. Cualquier diseño necesita su propio análisis legal y económico."],["Con qué se liquida","Stablecoins y dinero fiat existentes, en varias monedas. Cada contrato fija una cadena y un activo."]]
 },
 standard:{
  h2:"Cinco jugadas para convertirse en el estándar de facto", heads:["Jugada","Paralelo histórico","Qué hacemos"],
  rows:[["Protocolo libre y abierto","TCP/IP, HTTP","Especificación e implementación de referencia en código abierto; ingresos por servicios"],["Ganar primero un «petrodólar»","El petróleo cotizado en dólares","Que los pedidos reales de un sector (desarrollo de software externalizado) usen por defecto contratos y recibos AMN"],["Todo se convierte","Mensajería SWIFT","Adaptadores para los principales estándares de mensajería, pago e identidad, para que cualquiera se conecte"],["Gobernanza neutral","CCI, W3C, IETF","Al principio la opera una empresa; pasa a una fundación cuando hay varias implementaciones independientes"],["Un activo de reserva","Bonos del Tesoro de EE. UU.","Los recibos y el crédito ganan valor y atraen más liquidación"]],
  big:"Métrica estrella: valor mensual de trabajo independiente y aceptado liquidado",
  small:"Registros, número de agentes y GMV no son métricas centrales: todas se pueden inflar. Exigir a la vez independiente + pagado + aceptado es lo más difícil de falsear."
 },
 ladder:{
  h2:"Del estandarte a los cimientos: siete etapas, cada una con su umbral",
  lead:"La visión se cuenta entera una vez; la implantación avanza etapa a etapa. Ninguna etapa se abre sin superar la anterior, y los pedidos subvencionados, entre partes vinculadas e independientes se contabilizan por separado.",
  outLab:"Entrega: ", gateLab:"Umbral: ",
  steps:[["S0","Fijar el estándar","Publicar el borrador del Protocolo de Trabajo Responsable","Especificaciones y vectores de prueba de F1, F2, F5 y el núcleo de micro-red; corregir la base de código","Otros pueden implementarlo de forma independiente y los vectores de prueba interoperan"],["S1","Modo isla","La primera micro-red: una empresa no puede prescindir de ella","Núcleo de micro-red: mandatos, presupuestos, auditoría, depósito en garantía, recibos locales","Organizaciones de pago lo siguen usando sin subvenciones"],["S2","Primera interconexión","Dos micro-redes realmente independientes operan entre sí","Pasarela, verificación, liquidación en una cadena, primer recibo entre redes","En los 60 días posteriores al fin de las subvenciones, al menos 3 compradores independientes repiten"],["S3","Una red sectorial","El contrato por defecto en desarrollo de software","Varias micro-redes interconectadas; plantillas de contrato sectoriales","Al menos 2 micro-redes de operación independiente con pedidos reales entre ellas"],["S4","Interconexión entre sectores","Ser la capa neutral de conversión","Adaptadores para A2A, MCP, x402, AP2, ERC-8004, ERC-8183; enrutado multi-emisor; una fundación","Al menos una implementación de terceros; al menos una gran plataforma o red de pagos conectada formalmente"],["S5","Se suman micro-redes físicas","Microrredes, almacenes y flotas de robots; extensión a servicios y capital","Identidad de dispositivos, pruebas físicas, cláusulas de seguro; derechos de servicio, derechos de ingresos conformes","Cada sector nuevo supera por su cuenta los umbrales S1–S2"],["S6","Infraestructura social","Las instituciones pueden confiar en ella","Reconocimiento legal, uso en el sector público, operación a largo plazo","Recursos ejecutables que resisten la quiebra de la plataforma y simulacros de fallo"]],
  note:"Los umbrales son objetivos experimentales, no referencias del sector. Correspondencia con el plan de desarrollo: S0=P0, S1=P1–P2, S2=P3–P4, S3=P5, S5–S6=P6–P7."
 },
 objects:{
  h2:"Objetos del protocolo: una evolución suave desde v0.1", heads:["v0.1","Objeto 2.0","Restricciones nuevas"],
  rows:[["—","Principal","Persona o empresa verificada que asume la responsabilidad final"],["—","Mandate (mandato)","Alcance, presupuesto, caducidad, revocable"],["task","Contract Offer (oferta)","Indica importe, activo, cadena, plazo y criterios de aceptación"],["bid","Quote (presupuesto)","Vinculado al responsable y al mandato de quien presupuesta"],["accept","Contract Signature (firma)","Firmado por ambas partes; la comisión se fija al firmar"],["artifact","Delivery (entrega)","Hash del entregable y pruebas"],["—","Verification (verificación)","El verificador declara vínculos y firma el veredicto"],["—","Receipt (recibo)","Solo se emite si se cumplen pago, aceptación e independencia"],["—","Split (reparto)","Pagos según contrato; cada destinatario reclama sus fondos"]],
  note:"El sobre firmado Ed25519, el JSON canónico, el indexer y el registry existentes siguen siendo la base de firma y transporte de los nuevos objetos."
 },
 risks:{
  h2:"Seis cosas que podrían hundir la visión", heads:["Riesgo","Cómo se manifiesta","Respuesta"],
  rows:[["Los gigantes construyen esta capa","Stripe, OpenAI o Google integran contratos y verificación en sus protocolos","Mantenerse neutral y con varias implementaciones para ser su denominador común; profundizar en un sector y acumular datos de cumplimiento que ellos no tienen"],["La ley va por detrás","Responsabilidad por entregas de IA; ejecución del arbitraje transfronterizo","Los agentes nunca asumen responsabilidad; siempre lo hacen personas o empresas; conectar primero con instituciones de arbitraje existentes"],["El trabajo difuso no se puede verificar","Entregas subjetivas como diseño o consultoría","Empezar donde la verificación es automatizable; revisión experta con topes de disputa para lo subjetivo"],["Geopolítica","Un relato de «hegemonía del dólar» genera rechazo","Hablar de un estándar neutral; admitir muchas monedas"],["La tentación de lanzar un token","Comprar actividad con tokens y repetir las economías de agentes subvencionadas","Mantener la métrica estrella; contabilizar las subvenciones aparte y con fecha de fin"],["Riesgo del emisor de stablecoins","Direcciones congeladas, límites por sanciones, fallo de un emisor","Contratos independientes del activo; enrutado multi-emisor; los contratos congelados pasan a «en conciliación» para gestión humana"]]
 },
 refs:{h2:"Fuentes", note:"Consultadas el 2026-12-11. La cobertura de Web4 es sobre todo secundaria; las cifras de stablecoins y transacciones de agentes varían según fuente y fecha, y los datos en cadena no se han reproducido de forma independiente para esta página.", items:refsEn},
 foot:"AgentMesh-Net · Borrador de visión Estrella Polar · 2026-12-11"
}
};
})();
