/* 上海停车情报数据集
   数据来源：parking.ridingwind.cn 全量同步（160 条，含来源链接与可信度备注），
   并保留本项目原有且对方未收录的 P+R 官方换乘库与商场条目；2026-11-27 依据
   上海本地宝《长宁停车券领券指南》、恒基名人官网、五角场万达官方微博等更新。
   坐标为近似位置，仅用于地图示意；价格为公开情报整理，实际以现场公示为准。
   ridingwind 来源坐标为 GCJ-02（高德系），标记 coord:'gcj'，渲染时不做 WGS84 纠偏。 */

const LOT_DATA = [
 {
  "id": "rw-1",
  "name": "静安嘉里中心停车场",
  "district": "静安区",
  "area": "南京西路",
  "address": "南京市西路1515号",
  "lat": 31.2248,
  "lng": 121.4512,
  "coord": "gcj",
  "price": "首小时15元，之后每半小时8元，24小时封顶120元；工作日10:00前入场享首小时免费。",
  "cap": "",
  "free": [],
  "points": [
   "商场会员消费每满100元可兑换1小时免费停车，金卡会员每日封顶免费3小时。"
  ],
  "charge": [
   "B2层设有充电车位，充电期间停车费5折，需通过『嘉里会员』小程序核销。"
  ],
  "promos": [
   {
    "when": "周六周日 10:00-22:00",
    "text": "周末亲子停车礼：携儿童至L1服务台可领2小时免费停车券。"
   },
   {
    "when": "节假日",
    "text": "新店开业满赠：指定新店消费满300元免当日停车费。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "07:00-24:00",
  "operator": "嘉里建设",
  "contact": "021-6288-8888",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-2",
  "name": "上海国金中心IFC停车场",
  "district": "浦东新区",
  "area": "陆家嘴",
  "address": "世纪大道8号",
  "lat": 31.2389,
  "lng": 121.5061,
  "coord": "gcj",
  "price": "首小时20元，之后每小时15元，24小时封顶160元。",
  "cap": "",
  "free": [],
  "points": [
   "国金会员消费满200元免1小时，满500元免3小时，白金卡全年不限次2小时免费。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "每月18日",
    "text": "会员日免停：IFC会员日全场消费即免当日停车费。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "08:00-23:00",
  "operator": "新鸿基地产",
  "contact": "021-2020-1888",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-3",
  "name": "正大广场停车场",
  "district": "浦东新区",
  "area": "陆家嘴",
  "address": "陆家嘴西路168号",
  "lat": 31.2427,
  "lng": 121.499,
  "coord": "gcj",
  "price": "首小时12元，之后每小时10元，24小时封顶100元。",
  "cap": "",
  "free": [],
  "points": [
   "正大会员积分可1:1抵扣停车费，100积分抵1元。"
  ],
  "charge": [
   "B1层新能源充电区，充电免收首2小时停车费。"
  ],
  "promos": [
   {
    "when": "周一至周五 11:00-14:00",
    "text": "工作日午市礼：商场餐饮消费满80元免2小时停车。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "07:30-23:30",
  "operator": "正大集团",
  "contact": "021-5047-6666",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-4",
  "name": "港汇恒隆广场停车场",
  "district": "徐汇区",
  "area": "徐家汇",
  "address": "虹桥路1号",
  "lat": 31.1951,
  "lng": 121.4372,
  "coord": "gcj",
  "price": "首小时15元，之后每半小时8元，24小时封顶130元。",
  "cap": "",
  "free": [],
  "points": [
   "恒隆会员消费满300元免2小时，黑卡会员每日免费4小时。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "春节/国庆",
    "text": "节日主题免停：节日期间会员消费满额免当日停车。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "08:00-23:00",
  "operator": "恒隆地产",
  "contact": "021-6426-8888",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-5",
  "name": "五角场万达广场停车场",
  "district": "杨浦区",
  "area": "五角场",
  "address": "邯郸路600号",
  "lat": 31.3031,
  "lng": 121.5148,
  "coord": "gcj",
  "price": "首小时10元，之后每小时8元，24小时封顶80元。",
  "cap": "",
  "free": [],
  "points": [
   "万达会员积分 100 积分 = 1 元停车费，单日最多抵扣 2400 积分",
   "当日消费满 299 元自动积分，免费停车 1 小时（B 馆 1F 服务台领券）"
  ],
  "charge": [
   "B2新能源专区，充电期间停车5折。"
  ],
  "promos": [
   {
    "when": "会员",
    "text": "100 积分 = 1 元，单日上限 2400 积分；满 299 元自动积分免停 1 小时"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-11-27",
  "verified": false,
  "open_hours": "07:00-24:00",
  "operator": "万达商管",
  "contact": "021-5566-0000",
  "source_url": "https://m.weibo.cn/detail/5345170375578384",
  "source_note": "商场官方微博（核对 2026-11-27）；积分规则如调整以商场公告为准",
  "source_name": "上海五角场万达广场官方微博"
 },
 {
  "id": "rw-6",
  "name": "虹桥天地停车场",
  "district": "闵行区",
  "area": "虹桥",
  "address": "申长路688号",
  "lat": 31.1967,
  "lng": 121.3201,
  "coord": "gcj",
  "price": "首小时10元，之后每小时6元，24小时封顶70元。",
  "cap": "",
  "free": [],
  "points": [
   "虹桥天地会员消费满150元免2小时。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "高铁接驳免停：凭当日高铁票根免首1小时停车，方便商务接送。"
   },
   {
    "when": "周六日",
    "text": "周末市集礼：参与户外市集消费满100元免3小时。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "06:30-24:00",
  "operator": "瑞安房地产",
  "contact": "021-2230-8888",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-7",
  "name": "来福士广场停车场（人民广场）",
  "district": "黄浦区",
  "area": "人民广场",
  "address": "西藏中路268号",
  "lat": 31.2301,
  "lng": 121.4731,
  "coord": "gcj",
  "price": "首小时15元，之后每小时12元，24小时封顶140元。",
  "cap": "",
  "free": [],
  "points": [
   "来福士会员积分抵停车费，消费1元积1分，100分抵1元。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "生日当月",
    "text": "会员生日礼：会员生日当月到店免4小时停车。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "08:00-23:00",
  "operator": "凯德集团",
  "contact": "021-6340-3333",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-8",
  "name": "龙之梦购物中心停车场（中山公园）",
  "district": "长宁区",
  "area": "中山公园",
  "address": "长宁路1018号",
  "lat": 31.2207,
  "lng": 121.4201,
  "coord": "gcj",
  "price": "首小时12元，之后每小时8元，24小时封顶90元。",
  "cap": "",
  "free": [],
  "points": [
   "龙之梦会员消费满200元免2小时。"
  ],
  "charge": [
   "地下充电车位，充电免收首1小时。"
  ],
  "promos": [
   {
    "when": "工作日 08:00-10:00",
    "text": "早市优惠：早间入场前2小时半价。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "07:00-23:30",
  "operator": "龙之梦置业",
  "contact": "021-5230-9999",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-9",
  "name": "锦江乐园P+R换乘停车场",
  "district": "闵行区",
  "area": "南方商城",
  "address": "虹梅路120号",
  "lat": 31.1548,
  "lng": 121.4258,
  "coord": "gcj",
  "price": "持当日轨道交通换乘凭证每次5元封顶（P+R优惠价），非换乘按10元/次计费。",
  "cap": "",
  "free": [
   "持当日轨道交通换乘凭证每次5元封顶（P+R优惠价），非换乘按10元/次计费。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "05:30-23:30",
  "operator": "上海停车",
  "contact": "021-6480-1111",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-10",
  "name": "大宁久光中心停车场",
  "district": "静安区",
  "area": "大宁",
  "address": "共和新路2188号",
  "lat": 31.2801,
  "lng": 121.4602,
  "coord": "gcj",
  "price": "首小时12元，之后每小时8元，24小时封顶100元。",
  "cap": "",
  "free": [],
  "points": [
   "久光会员消费满300元免3小时，周年庆额外加赠。"
  ],
  "charge": [
   "B1充电专区，充电期间免停车费。"
  ],
  "promos": [
   {
    "when": "每年店庆周",
    "text": "周年庆免停：店庆期间会员任意消费免当日停车。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "08:00-23:00",
  "operator": "久光百货",
  "contact": "021-3650-6666",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-11",
  "name": "前滩太古里停车场",
  "district": "浦东新区",
  "area": "前滩",
  "address": "东育路500弄",
  "lat": 31.1698,
  "lng": 121.4972,
  "coord": "gcj",
  "price": "首小时15元，之后每小时10元，24小时封顶130元。",
  "cap": "",
  "free": [],
  "points": [
   "太古会员消费满500元免3小时，黑钻会员每日免费。"
  ],
  "charge": [
   "地下充电车位，充电免收首2小时。"
  ],
  "promos": [
   {
    "when": "周末及节假日",
    "text": "河畔市集礼：参与河畔市集消费满200元免4小时。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "07:30-23:30",
  "operator": "太古地产",
  "contact": "021-5888-0000",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-12",
  "name": "上海南站P+R换乘停车场",
  "district": "徐汇区",
  "area": "上海南站",
  "address": "沪闵路9001号",
  "lat": 31.1598,
  "lng": 121.4298,
  "coord": "gcj",
  "price": "持当日轨道交通换乘凭证每次7元封顶（P+R优惠价），非换乘按12元/次计费。",
  "cap": "",
  "free": [
   "持当日轨道交通换乘凭证每次7元封顶（P+R优惠价），非换乘按12元/次计费。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "05:00-24:00",
  "operator": "上海停车",
  "contact": "021-5435-2222",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-13",
  "name": "爱琴海购物公园停车场",
  "district": "闵行区",
  "area": "吴中路",
  "address": "吴中路1588号",
  "lat": 31.1898,
  "lng": 121.3852,
  "coord": "gcj",
  "price": "首小时10元，之后每小时6元，24小时封顶70元。",
  "cap": "",
  "free": [],
  "points": [
   "会员消费满150元免2小时，亲子会员额外加1小时。"
  ],
  "charge": [
   "屋顶充电公园，充电期间停车免费。"
  ],
  "promos": [
   {
    "when": "工作日",
    "text": "亲子工作日礼：带儿童至亲子中心签到免2小时停车。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "07:00-23:00",
  "operator": "红星美凯龙",
  "contact": "021-5433-7777",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-14",
  "name": "静安大悦城停车场",
  "district": "静安区",
  "area": "苏河湾",
  "address": "西藏北路166号",
  "lat": 31.2448,
  "lng": 121.4702,
  "coord": "gcj",
  "price": "首小时12元，之后每小时8元，24小时封顶90元。",
  "cap": "",
  "free": [],
  "points": [
   "大悦城会员积分兑停车，消费1元积1分。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "周五六 20:00后",
    "text": "夜场优惠：夜间入场后3小时半价。"
   }
  ],
  "flags": [
   "points",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "商户/运营提供",
  "updated": "2026-10-31",
  "verified": false,
  "open_hours": "08:00-23:00",
  "operator": "大悦城控股",
  "contact": "021-3669-8888",
  "source_url": "",
  "source_note": ""
 },
 {
  "id": "rw-15",
  "name": "陈翔公路站P+R换乘停车场",
  "district": "嘉定区",
  "area": "南翔",
  "address": "沪宜公路陈翔公路站（11号线）",
  "lat": 31.338,
  "lng": 121.251,
  "coord": "gcj",
  "price": "换乘停放8元/次·天（政府核定P+R优惠价）。持当日轨道交通换乘凭证按优惠价计费，适合开车换乘11号线进城。",
  "cap": "",
  "free": [
   "换乘停放8元/次·天（政府核定P+R优惠价）。持当日轨道交通换乘凭证按优惠价计费，适合开车换乘11号线进城。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委关于5个P+R停车场收费标准的复函 · https://shanghai.gov.cn/gwk/search/content/2f17a21f5db547e8a0d769369e73a6a3",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "05:30-23:30",
  "operator": "上海停车",
  "contact": "",
  "source_url": "https://shanghai.gov.cn/gwk/search/content/2f17a21f5db547e8a0d769369e73a6a3",
  "source_note": "政府官方定价文件（2024-10-22），可信度高；标准如有调整以现场公示为准"
 },
 {
  "id": "rw-16",
  "name": "奉贤新城站P+R换乘停车场",
  "district": "奉贤区",
  "area": "奉贤新城",
  "address": "金海公路奉贤新城站（5号线）",
  "lat": 30.915,
  "lng": 121.462,
  "coord": "gcj",
  "price": "换乘停放8元/次·天（政府核定P+R优惠价），持当日轨交换乘凭证享优惠。",
  "cap": "",
  "free": [
   "换乘停放8元/次·天（政府核定P+R优惠价），持当日轨交换乘凭证享优惠。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委关于5个P+R停车场收费标准的复函 · https://shanghai.gov.cn/gwk/search/content/2f17a21f5db547e8a0d769369e73a6a3",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "05:30-23:00",
  "operator": "上海停车",
  "contact": "",
  "source_url": "https://shanghai.gov.cn/gwk/search/content/2f17a21f5db547e8a0d769369e73a6a3",
  "source_note": "政府官方定价文件（2024-10-22），可信度高"
 },
 {
  "id": "rw-17",
  "name": "刘行站P+R换乘停车场",
  "district": "宝山区",
  "area": "顾村",
  "address": "沪太路刘行站（7号线）",
  "lat": 31.356,
  "lng": 121.374,
  "coord": "gcj",
  "price": "换乘停放12元/次·天（政府核定P+R优惠价），持当日轨交换乘凭证享优惠。",
  "cap": "",
  "free": [
   "换乘停放12元/次·天（政府核定P+R优惠价），持当日轨交换乘凭证享优惠。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委关于5个P+R停车场收费标准的复函 · https://shanghai.gov.cn/gwk/search/content/2f17a21f5db547e8a0d769369e73a6a3",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "05:30-23:00",
  "operator": "上海停车",
  "contact": "",
  "source_url": "https://shanghai.gov.cn/gwk/search/content/2f17a21f5db547e8a0d769369e73a6a3",
  "source_note": "政府官方定价文件（2024-10-22），可信度高"
 },
 {
  "id": "rw-18",
  "name": "航中路站P+R换乘停车场",
  "district": "闵行区",
  "area": "航华",
  "address": "航中路航中路站（10号线）",
  "lat": 31.168,
  "lng": 121.348,
  "coord": "gcj",
  "price": "换乘停放12元/次·天（政府核定P+R优惠价），持当日轨交换乘凭证享优惠。",
  "cap": "",
  "free": [
   "换乘停放12元/次·天（政府核定P+R优惠价），持当日轨交换乘凭证享优惠。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委关于5个P+R停车场收费标准的复函 · https://shanghai.gov.cn/gwk/search/content/2f17a21f5db547e8a0d769369e73a6a3",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "05:30-23:00",
  "operator": "上海停车",
  "contact": "",
  "source_url": "https://shanghai.gov.cn/gwk/search/content/2f17a21f5db547e8a0d769369e73a6a3",
  "source_note": "政府官方定价文件（2024-10-22），可信度高"
 },
 {
  "id": "rw-19",
  "name": "佘山站P+R换乘停车场",
  "district": "松江区",
  "area": "佘山",
  "address": "嘉松南路佘山站（9号线）",
  "lat": 31.098,
  "lng": 121.239,
  "coord": "gcj",
  "price": "换乘停放8元/次·天（政府核定P+R优惠价），持当日轨交换乘凭证享优惠。",
  "cap": "",
  "free": [
   "换乘停放8元/次·天（政府核定P+R优惠价），持当日轨交换乘凭证享优惠。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委关于5个P+R停车场收费标准的复函 · https://shanghai.gov.cn/gwk/search/content/2f17a21f5db547e8a0d769369e73a6a3",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "05:30-22:30",
  "operator": "上海停车",
  "contact": "",
  "source_url": "https://shanghai.gov.cn/gwk/search/content/2f17a21f5db547e8a0d769369e73a6a3",
  "source_note": "政府官方定价文件（2024-10-22），可信度高"
 },
 {
  "id": "rw-20",
  "name": "青西郊野公园停车场",
  "district": "青浦区",
  "area": "朱家角",
  "address": "练西公路P1-P5停车场",
  "lat": 31.078,
  "lng": 121.201,
  "coord": "gcj",
  "price": "24小时内免收停车费，超过24小时每辆车15元。P1-P5共850余个车位，含P5大型车专用场。",
  "cap": "",
  "free": [
   "24小时内免收停车费，超过24小时每辆车15元。P1-P5共850余个车位，含P5大型车专用场。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "即日起长期",
    "text": "全域免费开放：练西公路P1-P5停车场全部免费对外开放，24小时内免费。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "青浦区人民政府公告 · https://www.shqp.gov.cn/shqp/shms/20250819/1311604.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "青西郊野公园",
  "contact": "021-69835188",
  "source_url": "https://www.shqp.gov.cn/shqp/shms/20250819/1311604.html",
  "source_note": "政府官方公告（2025-08-18），可信度高"
 },
 {
  "id": "rw-21",
  "name": "奉贤博物馆地下停车场",
  "district": "奉贤区",
  "area": "上海之鱼",
  "address": "湖畔路奉贤博物馆地下车库",
  "lat": 30.908,
  "lng": 121.458,
  "coord": "gcj",
  "price": "地下停车场免费对外开放，车位有限建议早到。周边P1/P3停车场3元/小时封顶24元，P2停车场5元/小时封顶40元。",
  "cap": "",
  "free": [
   "地下停车场免费对外开放，车位有限建议早到。周边P1/P3停车场3元/小时封顶24元，P2停车场5元/小时封顶40元。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市人民政府·奉博观展出行指南 · https://www.shanghai.gov.cn/nw17239/20250630/bd16b16df54c4f7fafd35e1e30c439b1.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "随馆开放",
  "operator": "奉贤博物馆",
  "contact": "",
  "source_url": "https://www.shanghai.gov.cn/nw17239/20250630/bd16b16df54c4f7fafd35e1e30c439b1.html",
  "source_note": "政府官方发布（2025-06-30），可信度高"
 },
 {
  "id": "rw-22",
  "name": "世博天地停车场",
  "district": "浦东新区",
  "area": "世博",
  "address": "世博大道世博天地",
  "lat": 31.187,
  "lng": 121.491,
  "coord": "gcj",
  "price": "每日8:00-23:00为限时免费停车时段，方便市民自驾出行。",
  "cap": "",
  "free": [
   "每日8:00-23:00为限时免费停车时段，方便市民自驾出行。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "每日 08:00-23:00",
    "text": "限时免费停车：世博天地每日限时免费停车，超出时段按规定收费。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市人民政府·浦东消费场景报道 · https://www.shanghai.gov.cn/nw15343/20250210/60b184defa8f4740b002ea5b896365a7.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "08:00-23:00",
  "operator": "世博天地",
  "contact": "",
  "source_url": "https://www.shanghai.gov.cn/nw15343/20250210/60b184defa8f4740b002ea5b896365a7.html",
  "source_note": "政府官方报道（2025-02-10），可信度高；免费时段以现场公示为准"
 },
 {
  "id": "rw-23",
  "name": "世博源停车场",
  "district": "浦东新区",
  "area": "世博",
  "address": "世博大道1368号",
  "lat": 31.189,
  "lng": 121.488,
  "coord": "gcj",
  "price": "工作日任意消费免5小时停车，周末及节假日免3小时。",
  "cap": "",
  "free": [
   "工作日任意消费免5小时停车，周末及节假日免3小时。"
  ],
  "points": [
   "会员积分可兑换免费停车时长。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "周一至周五",
    "text": "工作日长时免费：任意消费即免5小时停车。"
   }
  ],
  "flags": [
   "free",
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海免费停车汇总（2025）、今日头条车主攻略 · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "世博源",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以商场现场公示为准"
 },
 {
  "id": "rw-24",
  "name": "尚悦湾广场停车场",
  "district": "浦东新区",
  "area": "陆家嘴",
  "address": "浦东滨江大道（陆家嘴段）",
  "lat": 31.239,
  "lng": 121.502,
  "coord": "gcj",
  "price": "周末及节假日免费停车3小时。",
  "cap": "",
  "free": [
   "周末及节假日免费停车3小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "周六日及节假日",
    "text": "周末节假日免费：周末及节假日可免费停车3小时。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "尚悦湾",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-25",
  "name": "富荟广场停车场",
  "district": "浦东新区",
  "area": "潍坊",
  "address": "浦东南路富荟广场",
  "lat": 31.215,
  "lng": 121.517,
  "coord": "gcj",
  "price": "会员免费停车4小时。",
  "cap": "",
  "free": [
   "会员免费停车4小时。"
  ],
  "points": [
   "注册会员即可享免费4小时停车。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "富荟广场",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-26",
  "name": "山姆会员商店高科西路店停车场",
  "district": "浦东新区",
  "area": "高科西路",
  "address": "高科西路山姆会员商店",
  "lat": 31.172,
  "lng": 121.508,
  "coord": "gcj",
  "price": "会员免费停车2小时，购物结账后可核销。",
  "cap": "",
  "free": [
   "会员免费停车2小时，购物结账后可核销。"
  ],
  "points": [
   "凭山姆会员卡及当日购物小票核销。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "08:00-22:00",
  "operator": "山姆会员商店",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-27",
  "name": "麦德龙浦东商场停车场",
  "district": "浦东新区",
  "area": "金桥",
  "address": "浦东金桥麦德龙商场",
  "lat": 31.228,
  "lng": 121.529,
  "coord": "gcj",
  "price": "任意消费免费停车2小时。",
  "cap": "",
  "free": [
   "任意消费免费停车2小时。"
  ],
  "points": [
   "凭当日购物小票核销免费时长。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "06:00-22:00",
  "operator": "麦德龙",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-28",
  "name": "东方懿德城停车场",
  "district": "浦东新区",
  "area": "三林",
  "address": "浦三路东方懿德城",
  "lat": 31.178,
  "lng": 121.548,
  "coord": "gcj",
  "price": "免费停车6小时。",
  "cap": "",
  "free": [
   "免费停车6小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "东方懿德城",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-29",
  "name": "EKA天地停车场",
  "district": "浦东新区",
  "area": "金桥",
  "address": "金桥路EKA天地",
  "lat": 31.251,
  "lng": 121.532,
  "coord": "gcj",
  "price": "免费停车24小时。",
  "cap": "",
  "free": [
   "免费停车24小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "EKA天地",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-30",
  "name": "Costco开市客浦东店停车场",
  "district": "浦东新区",
  "area": "康桥",
  "address": "康桥东路Costco",
  "lat": 31.172,
  "lng": 121.598,
  "coord": "gcj",
  "price": "会员免费停车3小时。",
  "cap": "",
  "free": [
   "会员免费停车3小时。"
  ],
  "points": [
   "凭会员卡及当日小票核销。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "09:00-21:30",
  "operator": "开市客Costco",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-31",
  "name": "花木时光里停车场",
  "district": "浦东新区",
  "area": "花木",
  "address": "花木路花木时光里",
  "lat": 31.201,
  "lng": 121.549,
  "coord": "gcj",
  "price": "会员免费停车5小时。",
  "cap": "",
  "free": [
   "会员免费停车5小时。"
  ],
  "points": [
   "注册会员享免费5小时。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "花木时光里",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-32",
  "name": "前滩陆悦汇停车场",
  "district": "浦东新区",
  "area": "前滩",
  "address": "海阳西路前滩陆悦汇",
  "lat": 31.162,
  "lng": 121.499,
  "coord": "gcj",
  "price": "周末及节假日餐饮零售消费免费2小时，生活服务类消费免费4小时。",
  "cap": "",
  "free": [
   "周末及节假日餐饮零售消费免费2小时，生活服务类消费免费4小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "周末及节假日",
    "text": "周末消费免停：餐饮零售消费免2小时，生活服务消费免4小时。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "陆悦汇",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-33",
  "name": "陆家嘴中心L+Mall停车场",
  "district": "浦东新区",
  "area": "陆家嘴",
  "address": "浦东南路899号",
  "lat": 31.231,
  "lng": 121.507,
  "coord": "gcj",
  "price": "首小时15元，之后每小时10元。新会员注册或单笔消费满200元可免1小时。",
  "cap": "",
  "free": [],
  "points": [
   "会员消费满200元兑换1小时免费停车，积分可叠加抵扣。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "陆家嘴中心",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-34",
  "name": "上海环球金融中心停车场",
  "district": "浦东新区",
  "area": "陆家嘴",
  "address": "世纪大道100号",
  "lat": 31.233,
  "lng": 121.505,
  "coord": "gcj",
  "price": "周末及节假日单笔消费满100元免停车3小时。",
  "cap": "",
  "free": [
   "周末及节假日单笔消费满100元免停车3小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "周末及节假日",
    "text": "周末消费免停：单笔消费满100元免3小时。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "环球金融中心",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-35",
  "name": "啦啦宝都上海金桥停车场",
  "district": "浦东新区",
  "area": "金桥",
  "address": "金桥路啦啦宝都",
  "lat": 31.263,
  "lng": 121.551,
  "coord": "gcj",
  "price": "工作日11:00-14:00、18:00-20:00两个时段免费停车。",
  "cap": "",
  "free": [
   "工作日11:00-14:00、18:00-20:00两个时段免费停车。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日 11:00-14:00 / 18:00-20:00",
    "text": "工作日错峰免费：午餐及晚间时段免费停车。"
   }
  ],
  "flags": [
   "free",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条·上海免费停车攻略（2025） · https://m.toutiao.com/article/7561745804387222070",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "啦啦宝都",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7561745804387222070",
  "source_note": "媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-36",
  "name": "比斯特上海购物村停车场",
  "district": "浦东新区",
  "area": "迪士尼",
  "address": "申迪东路88号",
  "lat": 31.144,
  "lng": 121.145,
  "coord": "gcj",
  "price": "消费满50元免费停车5小时。",
  "cap": "",
  "free": [
   "消费满50元免费停车5小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "购物满额免停：消费满50元免5小时停车。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-21:00",
  "operator": "比斯特购物村",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-37",
  "name": "MOHO MALL停车场",
  "district": "静安区",
  "area": "南京西路",
  "address": "南京西路1699号",
  "lat": 31.228,
  "lng": 121.447,
  "coord": "gcj",
  "price": "每天免费停车1小时（首小时免费）。",
  "cap": "",
  "free": [
   "每天免费停车1小时（首小时免费）。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总、今日头条车主攻略 · https://m.toutiao.com/article/7561745804387222070",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "MOHO MALL",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7561745804387222070",
  "source_note": "网友/媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-38",
  "name": "苏河湾万象天地停车场",
  "district": "静安区",
  "area": "苏河湾",
  "address": "浙江北路苏河湾万象天地",
  "lat": 31.247,
  "lng": 121.473,
  "coord": "gcj",
  "price": "会员注册即可免费停车2小时。",
  "cap": "",
  "free": [
   "会员注册即可免费停车2小时。"
  ],
  "points": [
   "新会员注册赠2小时免费停车。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条·上海免费停车攻略（2025） · https://m.toutiao.com/article/7561745804387222070",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "华润万象天地",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7561745804387222070",
  "source_note": "媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-39",
  "name": "静安大融城停车场",
  "district": "静安区",
  "area": "大宁",
  "address": "共和新路静安大融城",
  "lat": 31.278,
  "lng": 121.451,
  "coord": "gcj",
  "price": "会员每周一至周四可在小程序领取1小时免费停车券。",
  "cap": "",
  "free": [
   "会员每周一至周四可在小程序领取1小时免费停车券。"
  ],
  "points": [
   "小程序每周领1小时免费券。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "周一至周四",
    "text": "工作日的优惠券：小程序每日可领1小时免费停车券。"
   }
  ],
  "flags": [
   "free",
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "静安大融城",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-40",
  "name": "金融街购物中心停车场",
  "district": "静安区",
  "area": "南京西路",
  "address": "金城路金融街购物中心",
  "lat": 31.233,
  "lng": 121.47,
  "coord": "gcj",
  "price": "新会员每天免费1小时，当日消费满100元免费3小时。",
  "cap": "",
  "free": [
   "新会员每天免费1小时，当日消费满100元免费3小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "金融街购物中心",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-41",
  "name": "中信泰富广场停车场",
  "district": "静安区",
  "area": "南京西路",
  "address": "南京西路1168号",
  "lat": 31.229,
  "lng": 121.453,
  "coord": "gcj",
  "price": "消费满额可减免：会员单笔消费满300元免费4小时；19:00至次日1:00指定餐饮消费免费4小时。",
  "cap": "",
  "free": [],
  "points": [
   "会员积分可兑换停车时长。"
  ],
  "charge": [
   "新能源车充电享停车费9折。"
  ],
  "promos": [
   {
    "when": "19:00-次日01:00",
    "text": "夜间餐饮免停：指定餐饮消费免费4小时。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总、百度文库商圈攻略 · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-次日01:00",
  "operator": "中信泰富",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友/文库整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-42",
  "name": "兴业太古汇停车场",
  "district": "静安区",
  "area": "南京西路",
  "address": "南京西路789号",
  "lat": 31.225,
  "lng": 121.452,
  "coord": "gcj",
  "price": "任意消费免费停车1小时。",
  "cap": "",
  "free": [
   "任意消费免费停车1小时。"
  ],
  "points": [
   "会员积分可叠加兑换更多时长。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条·上海免费停车攻略（2025） · https://m.toutiao.com/article/7561745804387222070",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "兴业太古汇",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7561745804387222070",
  "source_note": "媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-43",
  "name": "BFC外滩金融中心停车场",
  "district": "黄浦区",
  "area": "外滩",
  "address": "中山东二路600号",
  "lat": 31.228,
  "lng": 121.49,
  "coord": "gcj",
  "price": "周末任意消费免费停车3小时。",
  "cap": "",
  "free": [
   "周末任意消费免费停车3小时。"
  ],
  "points": [
   "会员积分可兑换停车时长。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "周六日",
    "text": "周末消费免停：任意消费免费停车3小时。"
   }
  ],
  "flags": [
   "free",
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条·上海免费停车攻略（2025） · https://m.toutiao.com/article/7561745804387222070",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "复星集团",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7561745804387222070",
  "source_note": "媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-44",
  "name": "新天地湖滨道停车场",
  "district": "黄浦区",
  "area": "新天地",
  "address": "湖滨道新天地",
  "lat": 31.219,
  "lng": 121.474,
  "coord": "gcj",
  "price": "周末消费满88元免费停车3小时，工作日消费满199元免3小时。",
  "cap": "",
  "free": [
   "周末消费满88元免费停车3小时，工作日消费满199元免3小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "周末",
    "text": "周末低门槛免停：消费满88元免费停车3小时。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-23:00",
  "operator": "瑞安房地产",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-45",
  "name": "打浦桥日月光中心停车场",
  "district": "黄浦区",
  "area": "打浦桥",
  "address": "徐家汇路618号",
  "lat": 31.206,
  "lng": 121.468,
  "coord": "gcj",
  "price": "首小时12元，之后每小时10元。会员300积分可兑换1小时免费停车。",
  "cap": "",
  "free": [],
  "points": [
   "会员300积分兑换1小时，消费可累计积分。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "日月光中心",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-46",
  "name": "环贸iapm停车场",
  "district": "徐汇区",
  "area": "淮海中路",
  "address": "淮海中路999号",
  "lat": 31.203,
  "lng": 121.448,
  "coord": "gcj",
  "price": "20:00以后任意消费免费停车1小时。",
  "cap": "",
  "free": [
   "20:00以后任意消费免费停车1小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "每日 20:00后",
    "text": "夜间免停：20点后任意消费免1小时停车。"
   }
  ],
  "flags": [
   "free",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条·上海免费停车攻略（2025） · https://m.toutiao.com/article/7561745804387222070",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-23:00",
  "operator": "新鸿基地产",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7561745804387222070",
  "source_note": "媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-47",
  "name": "徐汇绿地缤纷城停车场",
  "district": "徐汇区",
  "area": "徐家汇",
  "address": "宜山路绿地缤纷城",
  "lat": 31.193,
  "lng": 121.437,
  "coord": "gcj",
  "price": "新注册会员免费停车4小时。",
  "cap": "",
  "free": [
   "新注册会员免费停车4小时。"
  ],
  "points": [
   "新会员注册赠4小时。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条·上海免费停车攻略（2025） · https://m.toutiao.com/article/7561745804387222070",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "绿地商业",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7561745804387222070",
  "source_note": "媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-48",
  "name": "龙华会停车场",
  "district": "徐汇区",
  "area": "龙华",
  "address": "龙华中路龙华会",
  "lat": 31.181,
  "lng": 121.453,
  "coord": "gcj",
  "price": "周一至周日18:00-23:59任意消费并积分可免费停车6小时；工作日10:00-17:59累计消费满99元并积分免3小时。",
  "cap": "",
  "free": [
   "周一至周日18:00-23:59任意消费并积分可免费停车6小时；工作日10:00-17:59累计消费满99元并积分免3小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "每日 18:00-23:59",
    "text": "夜间6小时免停：任意消费并积分免费停车6小时。"
   }
  ],
  "flags": [
   "free",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-24:00",
  "operator": "龙华会",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-49",
  "name": "虹桥南丰城停车场",
  "district": "长宁区",
  "area": "天山",
  "address": "遵义路100号",
  "lat": 31.219,
  "lng": 121.407,
  "coord": "gcj",
  "price": "工作日18:00后无消费免费至24:00，工作日任意消费免2小时；双休日消费满100免2小时、满500免4小时。注意南北楼停车场不互通。",
  "cap": "",
  "free": [
   "工作日18:00后无消费免费至24:00，工作日任意消费免2小时；双休日消费满100免2小时、满500免4小时。注意南北楼停车场不互通。",
   "参与「长宁停车券」：2026-11-28 至 2027-01-03 的法定节假日与双休日，在商圈内消费任意金额可领 30 元停车券，场馆间消费互认"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日 18:00后",
    "text": "工作日晚间免费：18点后无消费免费停车至24点。"
   },
   {
    "when": "双休及节假日",
    "text": "支付宝搜「长宁停车券」，消费任意金额领 30 元券；尚嘉中心/南丰城/金虹桥/晶耀虹桥等 9 商场 8 车库互认"
   }
  ],
  "flags": [
   "free",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条·虹桥南丰城停车攻略 · https://www.toutiao.com/w/1826206630378560/",
  "updated": "2026-11-27",
  "verified": false,
  "open_hours": "10:00-24:00",
  "operator": "南丰城",
  "contact": "",
  "source_url": "https://www.toutiao.com/w/1826206630378560/",
  "source_note": "今日头条实探 + 上海本地宝·长宁停车券指南（核对 2026-11-27）；以现场公告为准"
 },
 {
  "id": "rw-50",
  "name": "上海荟聚Livat停车场",
  "district": "长宁区",
  "area": "临空",
  "address": "金钟路788号",
  "lat": 31.208,
  "lng": 121.361,
  "coord": "gcj",
  "price": "工作日任意消费免费1小时，周末免费6小时。新会员赠100积分，50积分可兑换1小时。",
  "cap": "",
  "free": [
   "工作日任意消费免费1小时，周末免费6小时。新会员赠100积分，50积分可兑换1小时。"
  ],
  "points": [
   "50积分兑换1小时停车。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "周末",
    "text": "周末长时免费：周末免费停车6小时。"
   }
  ],
  "flags": [
   "free",
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条·上海免费停车攻略（2025） · https://m.toutiao.com/article/7561745804387222070",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "英格卡购物中心",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7561745804387222070",
  "source_note": "媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-51",
  "name": "瑞虹天地太阳宫停车场",
  "district": "虹口区",
  "area": "临平路",
  "address": "瑞虹路瑞虹天地太阳宫",
  "lat": 31.269,
  "lng": 121.491,
  "coord": "gcj",
  "price": "每天免费1小时，新会员首日免费2小时；21:00至次日2:00免费5小时。",
  "cap": "",
  "free": [
   "每天免费1小时，新会员首日免费2小时；21:00至次日2:00免费5小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "每日 21:00-次日02:00",
    "text": "深夜免费停车：夜间免费停车5小时。"
   }
  ],
  "flags": [
   "free",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总、今日头条车主攻略 · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-次日02:00",
  "operator": "瑞安房地产",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友/媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-52",
  "name": "白玉兰广场停车场",
  "district": "虹口区",
  "area": "北外滩",
  "address": "东大名路501号",
  "lat": 31.246,
  "lng": 121.492,
  "coord": "gcj",
  "price": "当日消费累计满150元并积分，免费停车5小时。",
  "cap": "",
  "free": [
   "当日消费累计满150元并积分，免费停车5小时。"
  ],
  "points": [
   "需完成会员积分登记。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "消费满额免停：当日累计消费满150元并积分免费5小时。"
   }
  ],
  "flags": [
   "free",
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "白玉兰广场",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-53",
  "name": "近铁城市广场停车场",
  "district": "普陀区",
  "area": "真如",
  "address": "金沙江路近铁城市广场",
  "lat": 31.251,
  "lng": 121.416,
  "coord": "gcj",
  "price": "工作日18:00后任意消费免2小时，周末及节假日无门槛免费3小时。",
  "cap": "",
  "free": [
   "工作日18:00后任意消费免2小时，周末及节假日无门槛免费3小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "周末及节假日",
    "text": "周末无门槛免停：无门槛免费停车3小时。"
   }
  ],
  "flags": [
   "free",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总、今日头条车主攻略 · https://m.toutiao.com/article/7561745804387222070",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-23:00",
  "operator": "近铁城市广场",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7561745804387222070",
  "source_note": "网友/媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-54",
  "name": "长风大悦城停车场",
  "district": "普陀区",
  "area": "长风",
  "address": "大渡河路长风大悦城",
  "lat": 31.242,
  "lng": 121.392,
  "coord": "gcj",
  "price": "盒马消费满88元免停2小时；300积分或工作日累计消费满200元免1小时。",
  "cap": "",
  "free": [],
  "points": [
   "300积分兑换1小时，会员消费可累计。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "盒马购物免停：盒马消费满88元免费停车2小时。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "大悦城控股",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-55",
  "name": "合生汇停车场（五角场）",
  "district": "杨浦区",
  "area": "五角场",
  "address": "翔殷路1099号",
  "lat": 31.303,
  "lng": 121.512,
  "coord": "gcj",
  "price": "新会员赠送500积分，可兑换1小时免费停车。",
  "cap": "",
  "free": [
   "新会员赠送500积分，可兑换1小时免费停车。"
  ],
  "points": [
   "新会员500积分，1小时免费停车。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "合生商业",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-56",
  "name": "国华广场停车场",
  "district": "杨浦区",
  "area": "五角场",
  "address": "淞沪路国华广场",
  "lat": 31.308,
  "lng": 121.517,
  "coord": "gcj",
  "price": "新会员送2小时，任意消费免1小时停车。",
  "cap": "",
  "free": [
   "新会员送2小时，任意消费免1小时停车。"
  ],
  "points": [
   "新会员赠送2小时。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总、今日头条车主攻略 · https://m.toutiao.com/article/7561745804387222070",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "国华广场",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7561745804387222070",
  "source_note": "网友/媒体整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-57",
  "name": "宝山日月光中心停车场",
  "district": "宝山区",
  "area": "大华",
  "address": "沪太路宝山日月光中心",
  "lat": 31.349,
  "lng": 121.476,
  "coord": "gcj",
  "price": "工作日任意消费免费停车6小时；周末及节假日指定商户消费免2小时。",
  "cap": "",
  "free": [
   "工作日任意消费免费停车6小时；周末及节假日指定商户消费免2小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "周一至周五",
    "text": "工作日6小时免费：任意消费免费停车6小时。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "日月光中心",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-58",
  "name": "盛邦MALL停车场",
  "district": "宝山区",
  "area": "顾村",
  "address": "顾村盛邦MALL",
  "lat": 31.321,
  "lng": 121.441,
  "coord": "gcj",
  "price": "免费停车24小时。",
  "cap": "",
  "free": [
   "免费停车24小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "盛邦MALL",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-59",
  "name": "南翔印象城MEGA停车场",
  "district": "嘉定区",
  "area": "南翔",
  "address": "陈翔公路南翔印象城MEGA",
  "lat": 31.298,
  "lng": 121.318,
  "coord": "gcj",
  "price": "金卡会员免费2小时；300积分兑换1小时，单日最高抵扣2小时。",
  "cap": "",
  "free": [],
  "points": [
   "300积分兑换1小时，最高抵扣2小时。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "会员积分免停：金卡会员免费2小时，积分可兑换。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "印力集团",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-60",
  "name": "百联青浦奥特莱斯停车场",
  "district": "青浦区",
  "area": "徐泾",
  "address": "沪青平公路百联奥特莱斯",
  "lat": 31.152,
  "lng": 121.203,
  "coord": "gcj",
  "price": "免费停车24小时。",
  "cap": "",
  "free": [
   "免费停车24小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "百联集团",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-61",
  "name": "蟠龙天地停车场",
  "district": "青浦区",
  "area": "徐泾",
  "address": "蟠龙路蟠龙天地",
  "lat": 31.193,
  "lng": 121.288,
  "coord": "gcj",
  "price": "新会员赠送450积分，周末200积分可兑换1小时停车（需消费）。",
  "cap": "",
  "free": [
   "新会员赠送450积分，周末200积分可兑换1小时停车（需消费）。"
  ],
  "points": [
   "新会员450积分，周末200积分兑1小时。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "free",
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "瑞安房地产",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-62",
  "name": "云间粮仓停车场",
  "district": "松江区",
  "area": "松江老城",
  "address": "松汇东路云间粮仓",
  "lat": 31.028,
  "lng": 121.228,
  "coord": "gcj",
  "price": "免费停车2小时。",
  "cap": "",
  "free": [
   "免费停车2小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [
   "free"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "09:00-21:00",
  "operator": "云间粮仓",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-63",
  "name": "古北1699广场停车场",
  "district": "闵行区",
  "area": "古北",
  "address": "虹桥路古北1699广场",
  "lat": 31.192,
  "lng": 121.387,
  "coord": "gcj",
  "price": "普通商户消费满10元或生鲜超市消费满58元免2小时；一张电影票免4小时。",
  "cap": "",
  "free": [
   "普通商户消费满10元或生鲜超市消费满58元免2小时；一张电影票免4小时。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "观影免停：凭一张电影票免费停车4小时。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海全区免费停车汇总（截止2025年） · http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-23:00",
  "operator": "古北1699广场",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzIyNTU1MjE3Ng==&mid=2247484198&idx=1&sn=5e7934e6fb7e279c7d79bf4d7a8248ec",
  "source_note": "网友整理（2025），中等可信度，以现场公示为准"
 },
 {
  "id": "rw-64",
  "name": "五月花生活广场充电站",
  "district": "静安区",
  "area": "芷江西路",
  "address": "芷江西路488号",
  "lat": 31.249,
  "lng": 121.451,
  "coord": "gcj",
  "price": "车牌识别限时免费停车，绑定充电车牌号充电免停2小时，每车每天限免停一次，超时停车费自付。",
  "cap": "",
  "free": [
   "车牌识别限时免费停车，绑定充电车牌号充电免停2小时，每车每天限免停一次，超时停车费自付。"
  ],
  "points": [],
  "charge": [
   "特来电直流快充12桩，综合电费约1.2元/度；绑定车牌充电免停2小时。"
  ],
  "promos": [],
  "flags": [
   "free",
   "charging"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "电车之窗·上海充电桩收费标准 · https://m.evzcw.com/cdz/c310100_q310107_h32286.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特来电",
  "contact": "",
  "source_url": "https://m.evzcw.com/cdz/c310100_q310107_h32286.html",
  "source_note": "充电平台数据（2025-08），中等可信度，免停规则以现场为准"
 },
 {
  "id": "rw-65",
  "name": "中国石化新炼站充电站",
  "district": "静安区",
  "area": "中山北路",
  "address": "中山北路157号",
  "lat": 31.251,
  "lng": 121.458,
  "coord": "gcj",
  "price": "限时免费停车，充电免停2小时。",
  "cap": "",
  "free": [
   "限时免费停车，充电免停2小时。"
  ],
  "points": [],
  "charge": [
   "特来电直流快充22桩，综合电费约1.2元/度；充电免停2小时。"
  ],
  "promos": [],
  "flags": [
   "free",
   "charging"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "电车之窗·上海充电桩收费标准 · https://m.evzcw.com/cdz/c310100_q310107_h32286.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特来电/中石化",
  "contact": "",
  "source_url": "https://m.evzcw.com/cdz/c310100_q310107_h32286.html",
  "source_note": "充电平台数据（2025-08），中等可信度，免停规则以现场为准"
 },
 {
  "id": "rw-66",
  "name": "蔚来超充长泰企业天地站",
  "district": "静安区",
  "area": "海宁路",
  "address": "海宁路899号",
  "lat": 31.246,
  "lng": 121.476,
  "coord": "gcj",
  "price": "充电免1小时停车，超出按10元/小时计（仅供参考，以现场收取为准）。",
  "cap": "",
  "free": [
   "充电免1小时停车，超出按10元/小时计（仅供参考，以现场收取为准）。"
  ],
  "points": [],
  "charge": [
   "蔚来超充7桩，综合电费约1.27元/度；充电免1小时停车。"
  ],
  "promos": [],
  "flags": [
   "free",
   "charging"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "电车之窗·上海充电桩收费标准 · https://m.evzcw.com/cdz/c310100_q310107_h32286.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "NIO Power",
  "contact": "",
  "source_url": "https://m.evzcw.com/cdz/c310100_q310107_h32286.html",
  "source_note": "充电平台数据（2025-08），中等可信度，以现场为准"
 },
 {
  "id": "rw-67",
  "name": "星星充电万得大厦站",
  "district": "浦东新区",
  "area": "塘桥",
  "address": "微山路陆家嘴滨江中心",
  "lat": 31.218,
  "lng": 121.508,
  "coord": "gcj",
  "price": "免费停车2小时，超过2小时按正常标准收费（以场地实际收费为准）。",
  "cap": "",
  "free": [
   "免费停车2小时，超过2小时按正常标准收费（以场地实际收费为准）。"
  ],
  "points": [],
  "charge": [
   "星星充电直流4桩，综合电费约1.5元/度；免停2小时。"
  ],
  "promos": [],
  "flags": [
   "free",
   "charging"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "电车之窗·上海充电桩收费标准 · https://m.evzcw.com/cdz/c310100_q310106_h32268.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "星星充电",
  "contact": "",
  "source_url": "https://m.evzcw.com/cdz/c310100_q310106_h32268.html",
  "source_note": "充电平台数据（2025-08），中等可信度，以现场为准"
 },
 {
  "id": "rw-68",
  "name": "强生大厦充电站",
  "district": "浦东新区",
  "area": "塘桥",
  "address": "浦建路145号",
  "lat": 31.217,
  "lng": 121.515,
  "coord": "gcj",
  "price": "限时免费停车，1小时内免费。",
  "cap": "",
  "free": [
   "限时免费停车，1小时内免费。"
  ],
  "points": [],
  "charge": [
   "特来电直流4桩+交流2桩，综合电费约1.4元/度；1小时内免费停车。"
  ],
  "promos": [],
  "flags": [
   "free",
   "charging"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "电车之窗·上海充电桩收费标准 · https://m.evzcw.com/cdz/c310100_q310106_h32268.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特来电",
  "contact": "",
  "source_url": "https://m.evzcw.com/cdz/c310100_q310106_h32268.html",
  "source_note": "充电平台数据（2025-08），中等可信度，以现场为准"
 },
 {
  "id": "rw-69",
  "name": "星星充电麦德龙站",
  "district": "普陀区",
  "area": "真如",
  "address": "真北路麦德龙（普陀商场）",
  "lat": 31.253,
  "lng": 121.393,
  "coord": "gcj",
  "price": "绑定车牌充电免停2小时，或凭麦德龙购物小票免停。",
  "cap": "",
  "free": [
   "绑定车牌充电免停2小时，或凭麦德龙购物小票免停。"
  ],
  "points": [],
  "charge": [
   "星星充电地上充电站，00:00-06:00及22:00后电费低至0.2921元/度；充电免停2小时。"
  ],
  "promos": [
   {
    "when": "00:00-06:00 / 22:00-24:00",
    "text": "谷电时段优惠：夜间谷电低至0.2921元/度，叠加充电免停2小时。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动·星星充电麦德龙站收费 · https://m.modiauto.com.cn/cdz/204201.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "星星充电",
  "contact": "15102118753",
  "source_url": "https://m.modiauto.com.cn/cdz/204201.html",
  "source_note": "充电平台数据（2026-11），中等可信度，以现场为准"
 },
 {
  "id": "rw-70",
  "name": "特斯拉超充·青浦合生新天地站",
  "district": "青浦区",
  "area": "嘉松中路",
  "address": "嘉松中路5999号合生新天地（米格天地），地面停车场",
  "lat": 31.194,
  "lng": 121.264,
  "coord": "gcj",
  "price": "特斯拉超充专属车位充电期间免费停车；充满后请及时挪车，超时按约6元/分钟计占位费（首次停车通常免收）。",
  "cap": "",
  "free": [
   "特斯拉超充专属车位充电期间免费停车；充满后请及时挪车，超时按约6元/分钟计占位费（首次停车通常免收）。"
  ],
  "points": [],
  "charge": [
   "特斯拉自营超充，约45分钟充满；对面即青浦奥特莱斯，适合购物+充电。充电停车免费。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "购物充电两不误：充电约45分钟，可步行至对面百联奥特莱斯逛街，充满后需及时挪车避免占位费。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "有驾·上海16个特斯拉免费超充站整理 · https://m.yoojia.com/pages/dongtai/index?id=7818598002",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特斯拉 Tesla",
  "contact": "",
  "source_url": "https://m.yoojia.com/pages/dongtai/index?id=7818598002",
  "source_note": "车主社区整理（核对2026-11-16），中等可信度；免停与占位费以现场公示及特斯拉APP为准"
 },
 {
  "id": "rw-71",
  "name": "特斯拉超充·普陀长风大悦城站",
  "district": "普陀区",
  "area": "长风",
  "address": "大渡河路196号长风大悦城",
  "lat": 31.253,
  "lng": 121.396,
  "coord": "gcj",
  "price": "18:00后免停车费，白天按商场标准收费。",
  "cap": "",
  "free": [
   "18:00后免停车费，白天按商场标准收费。"
  ],
  "points": [],
  "charge": [
   "特斯拉超充站点，车主反馈18:00后充电停车免费；站点较热门，建议错峰前往。"
  ],
  "promos": [
   {
    "when": "每日 18:00 后",
    "text": "夜间免停：车主实测18:00后停车免费，白天时段按商场标准收费。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "有驾·特斯拉车主必看超充点精选 · https://www.yoojia.com/dongtai/2635024002",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特斯拉 Tesla",
  "contact": "",
  "source_url": "https://www.yoojia.com/dongtai/2635024002",
  "source_note": "车主社区分享（核对2026-11-16），中等可信度；以现场公示为准"
 },
 {
  "id": "rw-72",
  "name": "特斯拉超充·闵行七宝万科站",
  "district": "闵行区",
  "area": "七宝",
  "address": "漕宝路3366号七宝万科广场",
  "lat": 31.153,
  "lng": 121.35,
  "coord": "gcj",
  "price": "免费升级金卡会员可免2小时停车费。",
  "cap": "",
  "free": [
   "免费升级金卡会员可免2小时停车费。"
  ],
  "points": [
   "现场可免费升级商场金卡会员，享2小时免费停车。"
  ],
  "charge": [
   "特斯拉超充站点，通过免费升级金卡会员可享2小时免费停车。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "金卡会员免停2小时：到店可免费升级金卡会员，绑定车牌享2小时免费停车。"
   }
  ],
  "flags": [
   "free",
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "有驾·特斯拉车主必看超充点精选 · https://www.yoojia.com/dongtai/2635024002",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特斯拉 Tesla",
  "contact": "",
  "source_url": "https://www.yoojia.com/dongtai/2635024002",
  "source_note": "车主社区分享（核对2026-11-16），会员政策可能调整，以商场现场为准"
 },
 {
  "id": "rw-73",
  "name": "特斯拉超充·浦东金桥蓝天路站",
  "district": "浦东新区",
  "area": "金桥",
  "address": "金桥蓝天路518号",
  "lat": 31.281,
  "lng": 121.613,
  "coord": "gcj",
  "price": "充电期间免费停车。",
  "cap": "",
  "free": [
   "充电期间免费停车。"
  ],
  "points": [],
  "charge": [
   "特斯拉超充，列入上海16个充电免费停车超充站清单。"
  ],
  "promos": [],
  "flags": [
   "free",
   "charging"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "有驾·上海16个特斯拉免费超充站整理 · https://m.yoojia.com/pages/dongtai/index?id=7818598002",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特斯拉 Tesla",
  "contact": "",
  "source_url": "https://m.yoojia.com/pages/dongtai/index?id=7818598002",
  "source_note": "车主社区整理（核对2026-11-16），中等可信度；以特斯拉APP与现场公示为准"
 },
 {
  "id": "rw-74",
  "name": "特斯拉超充·嘉定上海国际汽车城站",
  "district": "嘉定区",
  "area": "安亭",
  "address": "博园路南100米上海国际汽车城",
  "lat": 31.302,
  "lng": 121.17,
  "coord": "gcj",
  "price": "充电期间免费停车。",
  "cap": "",
  "free": [
   "充电期间免费停车。"
  ],
  "points": [],
  "charge": [
   "特斯拉超充，列入上海16个充电免费停车超充站清单。"
  ],
  "promos": [],
  "flags": [
   "free",
   "charging"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "有驾·上海16个特斯拉免费超充站整理 · https://m.yoojia.com/pages/dongtai/index?id=7818598002",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特斯拉 Tesla",
  "contact": "",
  "source_url": "https://m.yoojia.com/pages/dongtai/index?id=7818598002",
  "source_note": "车主社区整理（核对2026-11-16），中等可信度；以现场公示为准"
 },
 {
  "id": "rw-75",
  "name": "特斯拉超充·徐汇衡山路华邑酒店站",
  "district": "徐汇区",
  "area": "衡山路",
  "address": "衡山路12号酒店地面停车场",
  "lat": 31.21,
  "lng": 121.452,
  "coord": "gcj",
  "price": "充电期间免费停车。",
  "cap": "",
  "free": [
   "充电期间免费停车。"
  ],
  "points": [],
  "charge": [
   "特斯拉超充，列入上海16个充电免费停车超充站清单。"
  ],
  "promos": [],
  "flags": [
   "free",
   "charging"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "有驾·上海16个特斯拉免费超充站整理 · https://m.yoojia.com/pages/dongtai/index?id=7818598002",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特斯拉 Tesla",
  "contact": "",
  "source_url": "https://m.yoojia.com/pages/dongtai/index?id=7818598002",
  "source_note": "车主社区整理（核对2026-11-16），中等可信度；酒店场地规则以现场为准"
 },
 {
  "id": "rw-76",
  "name": "特斯拉超充·浦东金穗路服务中心站",
  "district": "浦东新区",
  "area": "川沙",
  "address": "金穗路1055号4幢1层104室",
  "lat": 31.285,
  "lng": 121.63,
  "coord": "gcj",
  "price": "充电期间免费停车。",
  "cap": "",
  "free": [
   "充电期间免费停车。"
  ],
  "points": [],
  "charge": [
   "特斯拉超充，列入上海16个充电免费停车超充站清单。"
  ],
  "promos": [],
  "flags": [
   "free",
   "charging"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "有驾·上海16个特斯拉免费超充站整理 · https://m.yoojia.com/pages/dongtai/index?id=7818598002",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特斯拉 Tesla",
  "contact": "",
  "source_url": "https://m.yoojia.com/pages/dongtai/index?id=7818598002",
  "source_note": "车主社区整理（核对2026-11-16），中等可信度；以现场公示为准"
 },
 {
  "id": "rw-77",
  "name": "理想超充·上海迪士尼站",
  "district": "浦东新区",
  "area": "迪士尼",
  "address": "上海迪士尼度假区停车场（理想APP充电地图搜索『迪士尼』导航）",
  "lat": 31.143,
  "lng": 121.658,
  "coord": "gcj",
  "price": "理想车主充电可免费停车（迪士尼停车场原价约100元/天，先付费后入场，充电免停需按理想APP流程）。",
  "cap": "",
  "free": [
   "理想车主充电可免费停车（迪士尼停车场原价约100元/天，先付费后入场，充电免停需按理想APP流程）。"
  ],
  "points": [],
  "charge": [
   "理想超充6个5C超充桩，功率360kW，全天一口价约1.5元/度；理想车主充电享免费停车。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "迪士尼充电免停车：理想APP搜索迪士尼超充站导航，充电可免停车费（原价100元/天），有电卡车主更划算。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "理想汽车官方社区 · https://www.lixiang.com/community/detail/article/2010672.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "理想汽车 Li Auto",
  "contact": "",
  "source_url": "https://www.lixiang.com/community/detail/article/2010672.html",
  "source_note": "厂商官方社区用户帖（核对2026-11-16）；免停资格与流程以理想APP及迪士尼现场为准"
 },
 {
  "id": "rw-78",
  "name": "小鹏超充·静安1788广场站",
  "district": "静安区",
  "area": "南京西路",
  "address": "南京西路1788号1788广场地下停车场",
  "lat": 31.223,
  "lng": 121.445,
  "coord": "gcj",
  "price": "充电满10度电可免2小时停车费（商场停车约15元/小时）。",
  "cap": "",
  "free": [
   "充电满10度电可免2小时停车费（商场停车约15元/小时）。"
  ],
  "points": [
   "充电达标免2小时停车，相当于省约30元。"
  ],
  "charge": [
   "小鹏自营超充站，800V高压平台约20分钟充30%-80%；充电10度电免2小时停车费。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "充电10度免停2小时：单笔充电满10度可减免2小时停车费，适合商圈短时补能。"
   }
  ],
  "flags": [
   "free",
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "小鹏汽车官方社区·车主提车作业 · https://bbs.xiaopeng.com/article/3676062",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "小鹏汽车 XPENG",
  "contact": "",
  "source_url": "https://bbs.xiaopeng.com/article/3676062",
  "source_note": "厂商社区车主分享（核对2026-11-16）；免停门槛以站点现场公示为准"
 },
 {
  "id": "rw-79",
  "name": "小鹏超充·黄浦新天地新茂大厦站",
  "district": "黄浦区",
  "area": "新天地",
  "address": "新天地新茂大厦（小鹏自营超充站）",
  "lat": 31.219,
  "lng": 121.475,
  "coord": "gcj",
  "price": "充电期间免停车费（商圈停车约20-30元/小时）。",
  "cap": "",
  "free": [
   "充电期间免停车费（商圈停车约20-30元/小时）。"
  ],
  "points": [
   "商城可用积分兑换充电卡。"
  ],
  "charge": [
   "小鹏自营超充站，约40分钟充满；充电期间免费停车，可与咖啡/用餐时间结合。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "商圈充电免停：充电期间免停车费，新天地商圈寸土寸金，补能购物两不误。"
   }
  ],
  "flags": [
   "free",
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "新出行·小鹏超充体系体验 · https://m.xchuxing.com/article/81205",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "小鹏汽车 XPENG",
  "contact": "",
  "source_url": "https://m.xchuxing.com/article/81205",
  "source_note": "车媒体验文章（核对2026-11-16），中等可信度；以小鹏APP与现场公示为准"
 },
 {
  "id": "rw-80",
  "name": "小鹏S4超快充·浦东中铝大厦站",
  "district": "浦东新区",
  "area": "世博",
  "address": "博成路中铝大厦地下停车场B1层C区",
  "lat": 31.188,
  "lng": 121.491,
  "coord": "gcj",
  "price": "仅充电期间免收停车费；充电完成后请及时驶离，超时收取占位费1元/分钟。",
  "cap": "",
  "free": [
   "仅充电期间免收停车费；充电完成后请及时驶离，超时收取占位费1元/分钟。"
  ],
  "points": [],
  "charge": [
   "小鹏S4超快充站，谷电时段00:00-06:00约0.37元/度；充电期间免停车费。"
  ],
  "promos": [
   {
    "when": "每日 00:00-06:00、22:00-24:00",
    "text": "谷电时段充电优惠：谷电电费约0.37元/度，叠加充电期间免停，夜间补能最划算。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动网·充电站收费标准 · https://m.modiauto.com.cn/cdz/148934.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "小鹏汽车 XPENG",
  "contact": "",
  "source_url": "https://m.modiauto.com.cn/cdz/148934.html",
  "source_note": "充电平台数据（数据时间2026-11-01，核对2026-11-16）；免停与占位费以现场为准"
 },
 {
  "id": "rw-81",
  "name": "小鹏超充·上海迪士尼站",
  "district": "浦东新区",
  "area": "迪士尼",
  "address": "上海迪士尼度假区小鹏超充站（户外）",
  "lat": 31.142,
  "lng": 121.657,
  "coord": "gcj",
  "price": "充电期间免停车费。",
  "cap": "",
  "free": [
   "充电期间免停车费。"
  ],
  "points": [],
  "charge": [
   "小鹏户外超充站（含S4超快充），陪家人看烟花时顺带补能，充电免停。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "充电看烟花：迪士尼游玩结束后充电补能，可免停车费并避开晚高峰人流。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "新出行·小鹏超充体系体验 · https://m.xchuxing.com/article/81205",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "小鹏汽车 XPENG",
  "contact": "",
  "source_url": "https://m.xchuxing.com/article/81205",
  "source_note": "车媒体验文章（核对2026-11-16），中等可信度；开放时段以小鹏APP为准"
 },
 {
  "id": "rw-82",
  "name": "蔚来超充·浦东松港U库站",
  "district": "浦东新区",
  "area": "外高桥",
  "address": "富特南路301号",
  "lat": 31.332,
  "lng": 121.599,
  "coord": "gcj",
  "price": "免停车费（以现场收费为准）。",
  "cap": "",
  "free": [
   "免停车费（以现场收费为准）。"
  ],
  "points": [],
  "charge": [
   "蔚来能源超级充电站，谷电00:00-06:00约0.3元/度；免停车费。"
  ],
  "promos": [
   {
    "when": "每日 00:00-06:00、22:00-24:00",
    "text": "谷电快充免停：谷电电费约0.3元/度，叠加免停车费，夜间补能成本低。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动网·充电站收费标准 · https://m.modiauto.com.cn/cdz/332157.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "蔚来 NIO",
  "contact": "4009996699",
  "source_url": "https://m.modiauto.com.cn/cdz/332157.html",
  "source_note": "充电平台数据（数据时间2026-10-31，核对2026-11-16）；免停以现场为准"
 },
 {
  "id": "rw-83",
  "name": "比亚迪闪充站（上海·充电权益说明）",
  "district": "全市",
  "area": "上海各闪充站",
  "address": "上海各比亚迪闪充站（具体站点以比亚迪APP为准）",
  "lat": 31.23,
  "lng": 121.473,
  "coord": "gcj",
  "price": "充电结束后15分钟内免费驶离，超时按3元/分钟计占位费（行业对比中新规，无封顶）。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [
   "比亚迪闪充站权益规则：充电完成后15分钟免费宽限期，超时3元/分钟。此为厂商规则说明，非单一站点，具体免停以各站公示为准。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "闪充占位费新规：2026年起充电结束超时15分钟后按3元/分钟计收占位费，请充完及时挪车。"
   }
  ],
  "flags": [
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条·七家车企充电占位费规则对比 · https://m.toutiao.com/article/7693098274441462291",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "以各站点为准",
  "operator": "比亚迪 BYD",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7693098274441462291",
  "source_note": "媒体报道（核对2026-11-16），为厂商规则说明而非具体站点；请以比亚迪APP与各站公示为准"
 },
 {
  "id": "rw-84",
  "name": "特来电·松江茂盛路116号站",
  "district": "松江区",
  "area": "洞泾",
  "address": "洞泾镇茂盛路116号百颗星工业区",
  "lat": 31.103,
  "lng": 121.244,
  "coord": "gcj",
  "price": "车牌识别限时免费停车，绑定车牌充电免停2小时（临牌车不免），超时自付。",
  "cap": "",
  "free": [
   "车牌识别限时免费停车，绑定车牌充电免停2小时（临牌车不免），超时自付。"
  ],
  "points": [],
  "charge": [
   "特来电充电站，谷电00:00-06:00及22:00后电费约0.33元/度；绑车牌充电免停2小时。"
  ],
  "promos": [
   {
    "when": "每日 00:00-06:00、22:00-24:00",
    "text": "谷电充电免停2小时：谷电0.33元/度，绑定车牌充电免停2小时，临牌车不享免停。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动网·充电站收费标准 · https://m.modiauto.com.cn/cdz/283632.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特来电",
  "contact": "4001300001",
  "source_url": "https://m.modiauto.com.cn/cdz/283632.html",
  "source_note": "充电平台数据（数据时间2026-10-31，核对2026-11-16）；免停规则以现场为准"
 },
 {
  "id": "rw-85",
  "name": "特来电·普陀桃浦智慧城站",
  "district": "普陀区",
  "area": "桃浦",
  "address": "智创TOP产城综合体A区",
  "lat": 31.287,
  "lng": 121.376,
  "coord": "gcj",
  "price": "车牌识别限时免费停车，绑定车牌充电免停2小时（临牌车不支持），超时全额自付。",
  "cap": "",
  "free": [
   "车牌识别限时免费停车，绑定车牌充电免停2小时（临牌车不支持），超时全额自付。"
  ],
  "points": [],
  "charge": [
   "特来电充电站，谷电00:00-06:00约0.33元/度；充电免停2小时。"
  ],
  "promos": [
   {
    "when": "每日 00:00-06:00、22:00-24:00",
    "text": "谷电免停2小时：绑定车牌充电免停2小时，超时停车费全额自付。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动网·充电站收费标准 · https://m.modiauto.com.cn/cdz/204509.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特来电",
  "contact": "4001300001",
  "source_url": "https://m.modiauto.com.cn/cdz/204509.html",
  "source_note": "充电平台数据（数据时间2026-11-09，核对2026-11-16）；以现场公示为准"
 },
 {
  "id": "rw-86",
  "name": "特来电·徐汇滨江城开中心站",
  "district": "徐汇区",
  "area": "徐汇滨江",
  "address": "龙腾大道2763号",
  "lat": 31.163,
  "lng": 121.455,
  "coord": "gcj",
  "price": "车牌识别限时免费停车，绑定车牌充电免停2小时，道闸自动减免（临牌不免），超时自付。",
  "cap": "",
  "free": [
   "车牌识别限时免费停车，绑定车牌充电免停2小时，道闸自动减免（临牌不免），超时自付。"
  ],
  "points": [],
  "charge": [
   "特来电充电站，谷电00:00-06:00约0.33元/度；充电免停2小时，道闸自动减免无需小票。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "道闸自动免停2小时：绑定车牌后道闸自动减免2小时停车费，无需小票，临牌车不享。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动网·充电站收费标准 · https://www.modiauto.com.cn/cdz/332041.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特来电",
  "contact": "4001300001",
  "source_url": "https://www.modiauto.com.cn/cdz/332041.html",
  "source_note": "充电平台数据（数据时间2026-11-15，核对2026-11-16）；以现场公示为准"
 },
 {
  "id": "rw-87",
  "name": "特来电·浦东新云传媒商务园站",
  "district": "浦东新区",
  "area": "川沙",
  "address": "施湾八路1026号",
  "lat": 31.191,
  "lng": 121.687,
  "coord": "gcj",
  "price": "充电车辆充满电前15分钟，凭充电订单到门卫领取电子停车优惠券免停2小时，否则按规定收费。",
  "cap": "",
  "free": [
   "充电车辆充满电前15分钟，凭充电订单到门卫领取电子停车优惠券免停2小时，否则按规定收费。"
  ],
  "points": [],
  "charge": [
   "特来电地上充电站，谷电00:00-06:00约0.33元/度；凭充电订单领券免停2小时。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "充电领券免停2小时：充满前15分钟凭充电订单到门卫领电子停车券，免停2小时。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动网·充电站收费标准 · https://www.modiauto.com.cn/cdz/240712.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "特来电",
  "contact": "4001300001",
  "source_url": "https://www.modiauto.com.cn/cdz/240712.html",
  "source_note": "充电平台数据（数据时间2026-10-30，核对2026-11-16）；领券流程以现场为准"
 },
 {
  "id": "rw-88",
  "name": "星星充电·静安金城大厦站",
  "district": "静安区",
  "area": "海宁路",
  "address": "海宁路1399号停车场",
  "lat": 31.249,
  "lng": 121.462,
  "coord": "gcj",
  "price": "直流桩充电可凭小票减免2小时（需启动充电前在星星充电APP绑定车牌）；交流桩不享免停。",
  "cap": "",
  "free": [
   "直流桩充电可凭小票减免2小时（需启动充电前在星星充电APP绑定车牌）；交流桩不享免停。"
  ],
  "points": [],
  "charge": [
   "星星充电站（直流8桩+交流3桩），综合电费约1.3元/度；直流充电凭票免停2小时。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "直流充电免停2小时：充电前在APP绑定车牌，直流桩凭小票减免2小时，交流桩不享。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "电车之窗·上海充电桩收费标准 · https://m.evzcw.com/cdz/c310100_q310107_h32286.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "星星充电",
  "contact": "",
  "source_url": "https://m.evzcw.com/cdz/c310100_q310107_h32286.html",
  "source_note": "充电平台数据（核对2026-11-16）；该站常有油车占位，免停以现场为准"
 },
 {
  "id": "rw-89",
  "name": "开迈斯·青浦吾悦广场站",
  "district": "青浦区",
  "area": "淀山湖大道",
  "address": "淀山湖大道218号地下停车场B2层",
  "lat": 31.151,
  "lng": 121.127,
  "coord": "gcj",
  "price": "注册吾悦广场会员免停1小时，100积分可额外兑换1小时免停；超出按6元/小时，24小时封顶48元。",
  "cap": "",
  "free": [],
  "points": [
   "吾悦广场100积分可兑换1小时免费停车，会员本身再免1小时。"
  ],
  "charge": [
   "开迈斯直流站，谷电00:00-06:00电费约0.31元/度；会员+积分最高免停2小时。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "会员免停+积分兑换：注册会员免1小时，100积分再兑1小时，合计最高2小时免费停车。"
   },
   {
    "when": "每日 00:00-06:00、22:00-23:59",
    "text": "谷电充电优惠：谷电电费约0.31元/度，夜间充电+积分兑免停最划算。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动网·充电站收费标准 · https://m.modiauto.com.cn/cdz/283832.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "开迈斯 CAMS",
  "contact": "",
  "source_url": "https://m.modiauto.com.cn/cdz/283832.html",
  "source_note": "充电平台数据（数据时间2026-11-08，核对2026-11-16）；积分规则以商场会员体系为准"
 },
 {
  "id": "rw-90",
  "name": "开迈斯·黄浦复兴SOHO站",
  "district": "黄浦区",
  "area": "新天地",
  "address": "马当路388号地下停车场B3层",
  "lat": 31.218,
  "lng": 121.474,
  "coord": "gcj",
  "price": "小程序绑定车牌，单笔充电满15元发放2小时免停券（当日有效），离场在e泊车选抵扣券；超出15元/小时。",
  "cap": "",
  "free": [],
  "points": [
   "充电满15元即发2小时免停券，当日有效。"
  ],
  "charge": [
   "开迈斯地下站，谷电00:00-06:00电费约0.33元/度；满15元发2小时免停券。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "满15元送2小时免停：绑定车牌单笔满15元，充电结束发2小时免停券，离场在e泊车抵扣。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动网·充电站收费标准 · https://m.modiauto.com.cn/cdz/42073.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "开迈斯 CAMS",
  "contact": "4006657666",
  "source_url": "https://m.modiauto.com.cn/cdz/42073.html",
  "source_note": "充电平台数据（数据时间2026-11-13，核对2026-11-16）；出站前记得拔出ETC，以现场为准"
 },
 {
  "id": "rw-91",
  "name": "开迈斯·闵行中庚漫游城站",
  "district": "闵行区",
  "area": "梅陇",
  "address": "万源路7号中庚漫游城地面停车场",
  "lat": 31.11,
  "lng": 121.417,
  "coord": "gcj",
  "price": "小程序绑定车牌后单次充电满5元减免1小时停车费；超出8元/小时，24小时封顶64元。",
  "cap": "",
  "free": [],
  "points": [
   "充电满5元即减1小时停车费。"
  ],
  "charge": [
   "开迈斯地面站，谷电00:00-06:00电费约0.5元/度；充电满5元免停1小时。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "满5元减1小时：绑定车牌单次充电满5元，减免1小时停车费。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动网·充电站收费标准 · https://www.modiauto.com.cn/cdz/42125.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "开迈斯 CAMS",
  "contact": "4006657666",
  "source_url": "https://www.modiauto.com.cn/cdz/42125.html",
  "source_note": "充电平台数据（数据时间2026-11-01，核对2026-11-16）；以现场公示为准"
 },
 {
  "id": "rw-92",
  "name": "开迈斯·嘉定中冶祥腾城市广场站",
  "district": "嘉定区",
  "area": "南翔",
  "address": "真南路4368号地下停车场B2",
  "lat": 31.287,
  "lng": 121.311,
  "coord": "gcj",
  "price": "绑定车牌后单次充电满5元减免1小时停车费；超出6元/小时，24小时封顶48元。",
  "cap": "",
  "free": [],
  "points": [
   "充电满5元即减1小时停车费。"
  ],
  "charge": [
   "开迈斯交直流地下站，谷电00:00-06:00电费约0.33元/度；充电满5元免停1小时。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "满5元减1小时：绑定车牌单次充电满5元，减免1小时停车费。"
   }
  ],
  "flags": [
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "无敌电动网·充电站收费标准 · https://www.modiauto.com.cn/cdz/332276.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "开迈斯 CAMS",
  "contact": "4006657666",
  "source_url": "https://www.modiauto.com.cn/cdz/332276.html",
  "source_note": "充电平台数据（数据时间2026-11-01，核对2026-11-16）；以现场公示为准"
 },
 {
  "id": "rw-93",
  "name": "开迈斯·徐汇衡山路8号站",
  "district": "徐汇区",
  "area": "衡山路",
  "address": "衡山路8号地下B3层",
  "lat": 31.209,
  "lng": 121.453,
  "coord": "gcj",
  "price": "凭充电订单可免停2小时，超出按15元/小时，24小时封顶80元。",
  "cap": "",
  "free": [
   "凭充电订单可免停2小时，超出按15元/小时，24小时封顶80元。"
  ],
  "points": [],
  "charge": [
   "开迈斯直流站，综合电费约1.61元/度；凭充电订单免停2小时。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "充电订单免停2小时：凭充电订单免停2小时，衡山路商圈停车约15元/小时。"
   }
  ],
  "flags": [
   "free",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "电车之窗·新天地充电桩网点分布 · http://www.evzcw.com/cdz/c3102_q0_h32212.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "开迈斯 CAMS",
  "contact": "",
  "source_url": "http://www.evzcw.com/cdz/c3102_q0_h32212.html",
  "source_note": "充电平台数据（核对2026-11-16）；以现场公示为准"
 },
 {
  "id": "rw-94",
  "name": "小桔充电·静安晶品购物广场站",
  "district": "静安区",
  "area": "南京西路",
  "address": "晶品 Crystal Galleria（愚园路/南京西路）",
  "lat": 31.224,
  "lng": 121.444,
  "coord": "gcj",
  "price": "在『我的』页面提前绑定车牌号，道闸自动减免2小时停车费，超时15元/小时；一车占两位会被道闸拉黑。",
  "cap": "",
  "free": [
   "在『我的』页面提前绑定车牌号，道闸自动减免2小时停车费，超时15元/小时；一车占两位会被道闸拉黑。"
  ],
  "points": [
   "提前绑定车牌享道闸自动减免2小时。"
  ],
  "charge": [
   "小桔充电站（直流30桩），综合电费约1.5元/度；绑车牌道闸自动免停2小时。"
  ],
  "promos": [
   {
    "when": "全天",
    "text": "绑车牌自动免停2小时：在小桔APP提前绑定车牌，道闸自动减免2小时，注意规范停车勿占两位。"
   }
  ],
  "flags": [
   "free",
   "points",
   "charging",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "电车之窗·新天地充电桩网点分布 · http://www.evzcw.com/cdz/c3102_q0_h32212.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "24小时",
  "operator": "小桔充电",
  "contact": "",
  "source_url": "http://www.evzcw.com/cdz/c3102_q0_h32212.html",
  "source_note": "充电平台数据（核对2026-11-16）；以现场公示为准"
 },
 {
  "id": "rw-95",
  "name": "TODTOWN天荟广场停车场",
  "district": "闵行区",
  "area": "莘庄",
  "address": "沪闵路6333号",
  "lat": 31.112,
  "lng": 121.385,
  "coord": "gcj",
  "price": "10元/小时，15分钟内离场免费；超15分钟按1小时计，首小时后每半小时5元，每日封顶80元。",
  "cap": "",
  "free": [],
  "points": [
   "会员当日任意消费并积分可获3小时免费停车券；100积分兑1小时，每日上限3小时。临牌不享。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "任意消费积分送3小时：会员当日任意消费并成功积分，领3小时免费停车券。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "TODTOWN天荟广场",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号/区官方发布（核对2026-11-16），中等可信度，规则以商场现场公告为准"
 },
 {
  "id": "rw-96",
  "name": "凯德闵行商业中心停车场",
  "district": "闵行区",
  "area": "莘庄",
  "address": "沪闵路6088号",
  "lat": 31.109,
  "lng": 121.383,
  "coord": "gcj",
  "price": "6元/小时，15分钟内离场免费，24小时封顶48元；每日19:00-23:59可免费停车5小时。",
  "cap": "",
  "free": [
   "6元/小时，15分钟内离场免费，24小时封顶48元；每日19:00-23:59可免费停车5小时。"
  ],
  "points": [
   "凯德星会员200积分兑1小时免费停车（限兑2小时）。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "每日 19:00-23:59",
    "text": "夜间免费5小时：夜间时段停车免费，场内车牌自动减免，无牌车需至服务台处理。"
   }
  ],
  "flags": [
   "free",
   "points",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "凯德集团",
  "contact": "021-33236060",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），夜间免费以商场告示为准"
 },
 {
  "id": "rw-97",
  "name": "仲盛世界商城停车场",
  "district": "闵行区",
  "area": "莘庄",
  "address": "都市路5001号",
  "lat": 31.107,
  "lng": 121.389,
  "coord": "gcj",
  "price": "8元/小时，15分钟内离场免费；超1小时后每半小时4元，每日封顶64元。周一至周四任意消费免停3小时；周五/节假日满99/188/388元免1/2/3小时。",
  "cap": "",
  "free": [],
  "points": [
   "普卡及以上200积分兑1小时（每天限2张）；金卡100积分兑1小时；黑金卡0积分兑3小时。新会员送100积分。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "周一至周四",
    "text": "工作日任意消费免3小时：12月31日前任意消费免停3小时。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海本地宝·闵行区商场停车优惠一览 · https://sh.bendibao.com/job/197011/308339.shtm",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "仲盛世界商城",
  "contact": "",
  "source_url": "https://sh.bendibao.com/job/197011/308339.shtm",
  "source_note": "本地生活平台整理（核对2026-11-16），中等可信度，以商场现场公告为准"
 },
 {
  "id": "rw-98",
  "name": "莘庄维璟印象城停车场",
  "district": "闵行区",
  "area": "莘庄",
  "address": "七莘路1507号",
  "lat": 31.12,
  "lng": 121.38,
  "coord": "gcj",
  "price": "8元/小时，30分钟内离场免费；超1小时后每半小时4元，封顶64元。盒马消费满158元领2小时停车券；20:00后任意消费免费停车4小时。",
  "cap": "",
  "free": [],
  "points": [
   "300积分=1小时停车券（日抵2小时）；普卡/银卡每天1小时免费，金卡2小时，钻卡4小时。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "每日 20:00 后",
    "text": "夜间消费免费4小时：活动期内20:00后任意消费可免费停车4小时。"
   }
  ],
  "flags": [
   "points",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "维璟印象城",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号/区官方发布（核对2026-11-16），以商场现场公告为准"
 },
 {
  "id": "rw-99",
  "name": "PJC平金中心停车场",
  "district": "闵行区",
  "area": "七莘路",
  "address": "七莘路1599弄",
  "lat": 31.122,
  "lng": 121.379,
  "coord": "gcj",
  "price": "8元/小时，15分钟内离场免费；超8小时按8小时计，封顶64元。支持积分混合支付。",
  "cap": "",
  "free": [],
  "points": [
   "会员1积分兑1小时；300积分兑1小时、550积分兑2小时；金卡/白金卡每天免费抵扣2小时。每车牌每日限2张券。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "1积分兑1小时停车：会员1积分即可兑换1小时停车时长，缴费页选择积分抵扣。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "PJC平金中心",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），临牌/无牌不享会员优惠，以现场为准"
 },
 {
  "id": "rw-100",
  "name": "红象汇停车场",
  "district": "闵行区",
  "area": "虹莘路",
  "address": "虹莘路2077号",
  "lat": 31.143,
  "lng": 121.374,
  "coord": "gcj",
  "price": "10元/小时，15分钟内离场免费；超半小时按5元/半小时，封顶80元。小程序领取可享3小时免费停车。",
  "cap": "",
  "free": [
   "10元/小时，15分钟内离场免费；超半小时按5元/半小时，封顶80元。小程序领取可享3小时免费停车。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "小程序领3小时免费停车：在商场小程序领取3小时免费停车券。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "红象汇",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-101",
  "name": "梅陇漫游城停车场",
  "district": "闵行区",
  "area": "梅陇",
  "address": "闵虹路8号",
  "lat": 31.098,
  "lng": 121.404,
  "coord": "gcj",
  "price": "8元/小时，30分钟内离场免费，每日封顶64元。周一至周四18:00-22:00任意消费免费停车2小时。",
  "cap": "",
  "free": [],
  "points": [
   "300积分抵1小时；每月8日会员日领4小时电子停车券；凭电影票兑3小时免费停车。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "周一至周四 18:00-22:00",
    "text": "晚间消费免费2小时：任意消费免费停车2小时。"
   },
   {
    "when": "每月8日",
    "text": "会员日4小时停车券：会员日可领4小时电子停车券，凭电影票另可兑3小时。"
   }
  ],
  "flags": [
   "points",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信（漫游城七周年） · https://www.toutiao.com/article/7585899750327763475/",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "漫游城",
  "contact": "",
  "source_url": "https://www.toutiao.com/article/7585899750327763475/",
  "source_note": "商场公众号活动（核对2026-11-16），活动时效以商场公众号最新公告为准"
 },
 {
  "id": "rw-102",
  "name": "百联南方购物中心停车场",
  "district": "闵行区",
  "area": "沪闵路",
  "address": "沪闵路7388号",
  "lat": 31.083,
  "lng": 121.401,
  "coord": "gcj",
  "price": "8元/小时，15分钟内离场免费，每日封顶64元。",
  "cap": "",
  "free": [],
  "points": [
   "新会员1积分兑1小时停车券；9积分兑1小时停车券。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海本地宝·闵行区商场停车优惠一览 · https://sh.bendibao.com/job/197011/308339.shtm",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "百联集团",
  "contact": "",
  "source_url": "https://sh.bendibao.com/job/197011/308339.shtm",
  "source_note": "本地生活平台整理（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-103",
  "name": "海梦一方停车场",
  "district": "闵行区",
  "area": "莲花南路",
  "address": "莲花南路1389号",
  "lat": 31.098,
  "lng": 121.424,
  "coord": "gcj",
  "price": "6元/小时，30分钟内离场免费；超1小时每半小时3元，封顶48元。",
  "cap": "",
  "free": [],
  "points": [
   "150积分抵1小时免费停车，每日上限4小时（封顶600积分抵24元）。停车券当日24:00前有效。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "海梦一方",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-104",
  "name": "力波·九坊停车场",
  "district": "闵行区",
  "area": "虹梅南路",
  "address": "虹梅南路379弄",
  "lat": 31.055,
  "lng": 121.428,
  "coord": "gcj",
  "price": "6元/小时，30分钟内离场免费，封顶48元。工作日任意消费抵扣3小时免费停车。",
  "cap": "",
  "free": [
   "6元/小时，30分钟内离场免费，封顶48元。工作日任意消费抵扣3小时免费停车。"
  ],
  "points": [
   "150积分抵1小时（封顶4小时）。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "工作日",
    "text": "工作日消费免3小时：任意消费可抵扣3小时免费停车。"
   }
  ],
  "flags": [
   "free",
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "力波·九坊",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-105",
  "name": "七宝领展广场停车场",
  "district": "闵行区",
  "area": "七宝",
  "address": "漕宝路3366号（原七宝万科广场）",
  "lat": 31.153,
  "lng": 121.35,
  "coord": "gcj",
  "price": "8元/小时，15分钟内离场免费，每日封顶64元。",
  "cap": "",
  "free": [],
  "points": [
   "300积分抵1小时；金卡免费2小时；黑卡免费8小时。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "领展房产基金",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-106",
  "name": "七宝宝龙城停车场",
  "district": "闵行区",
  "area": "七宝",
  "address": "漕宝路3299弄",
  "lat": 31.155,
  "lng": 121.353,
  "coord": "gcj",
  "price": "8元/小时，15分钟内离场免费，每日封顶64元。",
  "cap": "",
  "free": [],
  "points": [
   "200积分抵1小时；龙卡每日上限1小时，银龙/金龙卡3小时，臻龙卡4小时。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "宝龙商业",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-107",
  "name": "京东MALL上海七宝店停车场",
  "district": "闵行区",
  "area": "七宝",
  "address": "漕宝路3509号",
  "lat": 31.152,
  "lng": 121.348,
  "coord": "gcj",
  "price": "6元/小时，15分钟内离场免费，封顶48元。节假日于万创中心停车场服务台扫码免4小时停车费。",
  "cap": "",
  "free": [
   "6元/小时，15分钟内离场免费，封顶48元。节假日于万创中心停车场服务台扫码免4小时停车费。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "节假日",
    "text": "节假日扫码免4小时：万创中心停车场服务台扫码免4小时停车费。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "京东MALL",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-108",
  "name": "上海万象城停车场",
  "district": "闵行区",
  "area": "吴中路",
  "address": "吴中路1599号",
  "lat": 31.166,
  "lng": 121.395,
  "coord": "gcj",
  "price": "8元/小时，15分钟内免费；第二小时起每半小时4元，全天64元封顶。",
  "cap": "",
  "free": [],
  "points": [
   "周三会员日免3小时停车费；800万象星=1小时免费停车（每日最多2小时）；黑金卡每日首次2小时免费。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "每周三",
    "text": "周三会员日免3小时：会员日免3小时停车费。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信（会员停车权益） · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "华润万象城",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），会员权益以商场APP为准"
 },
 {
  "id": "rw-109",
  "name": "阿拉城停车场",
  "district": "闵行区",
  "area": "先锋街",
  "address": "先锋街66号",
  "lat": 31.17,
  "lng": 121.41,
  "coord": "gcj",
  "price": "10元/小时。部分商户用餐可抵扣停车费，具体咨询商户。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "阿拉城",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-110",
  "name": "井亭天地停车场",
  "district": "闵行区",
  "area": "虹泉路",
  "address": "虹泉路1078号",
  "lat": 31.156,
  "lng": 121.408,
  "coord": "gcj",
  "price": "8元/小时，15分钟内离场免费；第二小时起每半小时4元，8-24小时封顶64元。",
  "cap": "",
  "free": [],
  "points": [
   "会员每日每车200积分抵1小时；每晚22:00后入场至次日02:00前出场，会员最高减免2小时。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "每日 22:00-次日02:00",
    "text": "夜市停车专享：会员夜间入场最高减免2小时停车费。"
   }
  ],
  "flags": [
   "points",
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-次日02:00",
  "operator": "井亭天地",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-111",
  "name": "马桥龙湖星悦荟停车场",
  "district": "闵行区",
  "area": "马桥",
  "address": "银春路2221弄",
  "lat": 31,
  "lng": 121.364,
  "coord": "gcj",
  "price": "6元/小时，前30分钟离场免费，单日封顶48元。V2-V5珑珠会员每天免费停车1/2/3/6小时。",
  "cap": "",
  "free": [
   "6元/小时，前30分钟离场免费，单日封顶48元。V2-V5珑珠会员每天免费停车1/2/3/6小时。"
  ],
  "points": [
   "10珑珠抵1元停车费，60珑珠抵1小时免费停车；V2-V5会员每天免费1-6小时。临牌/无牌不享。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "珑珠会员免费停车：V2-V5会员每日享1-6小时免费停车。"
   }
  ],
  "flags": [
   "free",
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "龙湖商业",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-112",
  "name": "上海马桥万达广场停车场",
  "district": "闵行区",
  "area": "马桥",
  "address": "富岩路121号",
  "lat": 30.998,
  "lng": 121.362,
  "coord": "gcj",
  "price": "6元/小时，前30分钟内出场免费；未满半小时按半小时3元，单日封顶48元。",
  "cap": "",
  "free": [],
  "points": [
   "250积分兑1小时停车券；500积分兑2小时停车券。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "万达广场",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-113",
  "name": "龙湖上海闵行天街停车场",
  "district": "闵行区",
  "area": "颛桥",
  "address": "剑川路1000号",
  "lat": 31.025,
  "lng": 121.436,
  "coord": "gcj",
  "price": "8元/小时，30分钟内离场免费，单日封顶64元；缴费后30分钟内离场。",
  "cap": "",
  "free": [],
  "points": [
   "珑珠可抵扣停车费，10珑珠抵1元、100珑珠抵1小时；V2-V5珑珠用户享免费停车。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "龙湖商业",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-114",
  "name": "龙湖上海虹桥天街停车场",
  "district": "闵行区",
  "area": "虹桥商务区",
  "address": "申长路869号",
  "lat": 31.191,
  "lng": 121.314,
  "coord": "gcj",
  "price": "10元/小时，15分钟内出场免费；超1小时按5元/半小时递进，24小时封顶80元；缴费后30分钟内出场。",
  "cap": "",
  "free": [],
  "points": [
   "珑珠抵停车费，10珑珠抵1元、100珑珠抵1小时；V2-V5用户享免费停车。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "龙湖商业",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-115",
  "name": "虹桥新天地停车场",
  "district": "闵行区",
  "area": "虹桥商务区",
  "address": "申长路688号",
  "lat": 31.194,
  "lng": 121.316,
  "coord": "gcj",
  "price": "10元/小时，进场15分钟内免费；首小时10元，之后每半小时5元，8-24小时按8小时计封顶80元。",
  "cap": "",
  "free": [],
  "points": [
   "iTiandi会员每200积分=1小时，每天抵1次最高4小时；金卡每月4张2小时券、白金卡8张；黑金卡6小时/日免停。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "黑金卡每日6小时免停：黑金卡会员享每日6小时免停，可与停车券、积分抵扣叠加。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "瑞安新天地",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-116",
  "name": "上海浦江欢乐颂停车场",
  "district": "闵行区",
  "area": "浦江镇",
  "address": "陈行公路2688号",
  "lat": 31.102,
  "lng": 121.514,
  "coord": "gcj",
  "price": "首小时6元（15分钟内离场免费），之后3元/半小时，单日封顶48元。",
  "cap": "",
  "free": [],
  "points": [
   "银卡1小时免费、金卡以上2小时免费；周三会员日3元抢2小时券；银卡以上9积分购1小时；500积分抵1小时。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "每周三",
    "text": "周三会员日3元抢2小时：小程序3元抢2小时停车券，可叠加1小时会员权益享3小时。无牌/临牌不享。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "浦江欢乐颂",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-117",
  "name": "浦江城市生活广场停车场",
  "district": "闵行区",
  "area": "浦江镇",
  "address": "江月路1850弄",
  "lat": 31.098,
  "lng": 121.508,
  "coord": "gcj",
  "price": "6元/小时，当日首次入场享受免费停车2小时；不足1小时按1小时，超1小时按0.5小时递进；封顶48元。",
  "cap": "",
  "free": [
   "6元/小时，当日首次入场享受免费停车2小时；不足1小时按1小时，超1小时按0.5小时递进；封顶48元。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "首次入场免费2小时：当日首次入场可免费停车2小时。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "浦江城市生活广场",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-118",
  "name": "上海浦江万达广场停车场",
  "district": "闵行区",
  "area": "浦江镇",
  "address": "永跃路360号",
  "lat": 31.095,
  "lng": 121.505,
  "coord": "gcj",
  "price": "6元/小时，前15分钟免费；不足半小时按1小时6元，首小时后每半小时3元；8-24小时按8小时计封顶48元。",
  "cap": "",
  "free": [],
  "points": [
   "500积分兑1小时停车券。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "万达广场",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-119",
  "name": "金悦乐方停车场",
  "district": "闵行区",
  "area": "江川路",
  "address": "鹤庆路900号",
  "lat": 31.003,
  "lng": 121.402,
  "coord": "gcj",
  "price": "7元/小时，1小时内免费；不足1小时按1小时，超1小时按半小时3.5元；8-24小时按8小时计封顶56元。",
  "cap": "",
  "free": [
   "7元/小时，1小时内免费；不足1小时按1小时，超1小时按半小时3.5元；8-24小时按8小时计封顶56元。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "1小时内免费停车：停放1小时内免费。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "金悦乐方",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），以现场公告为准"
 },
 {
  "id": "rw-120",
  "name": "虹桥前湾印象城MEGA停车场",
  "district": "闵行区",
  "area": "华漕",
  "address": "联友路388号",
  "lat": 31.205,
  "lng": 121.301,
  "coord": "gcj",
  "price": "7元/小时，15分钟内免费；第二小时起每30分钟3.5元，每日封顶56元。凭当日消费小票至鸿桥国际商务中心可享免费停车（周末限时）。",
  "cap": "",
  "free": [],
  "points": [
   "无牌车及临牌车不享星贝抵扣、停车券等会员权益。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "周末",
    "text": "周末消费免费停车：凭当日消费小票至鸿桥国际商务中心车库享免费停车。"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日闵行官方微信·闵行商场停车优惠合集 · https://m.toutiao.com/article/7673035852791972404",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "印力集团",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7673035852791972404",
  "source_note": "商场公众号（核对2026-11-16），限时活动以现场公告为准"
 },
 {
  "id": "rw-121",
  "name": "恒基名人购物中心停车场",
  "district": "黄浦区",
  "area": "南京东路",
  "address": "南京东路300号",
  "lat": 31.238,
  "lng": 121.48,
  "coord": "gcj",
  "price": "消费满100元免费停车1小时；满300元免2小时；满600元免3小时。可用时段：工作日18:00-23:59、周末及节假日10:00-23:59。",
  "cap": "",
  "free": [
   "消费满 100 元免 1 小时，满 300 元免 2 小时，满 600 元免 3 小时",
   "单笔消费满 1200 元最多可登记两辆车",
   "活动期至 2026-12-31，法定节假日与工作日时段不同"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日 18:00-23:59",
    "text": "凭当日消费小票满 100/300/600 元分别免停 1/2/3 小时"
   },
   {
    "when": "周末及节假日 10:00-23:59",
    "text": "同上满额减免，需至服务台登记车牌"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "黄浦区人民政府官网·各大商场暑期停车优惠 · https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "updated": "2026-11-27",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "恒基兆业",
  "contact": "",
  "source_url": "http://www.sh-henderson-metropolitan.com/event/tingchefuwu",
  "source_note": "商场官网规则（核对 2026-11-27）；以现场服务台确认为准",
  "source_name": "恒基名人购物中心官网·停车服务"
 },
 {
  "id": "rw-122",
  "name": "宏伊国际广场停车场",
  "district": "黄浦区",
  "area": "南京东路",
  "address": "南京东路299号",
  "lat": 31.239,
  "lng": 121.481,
  "coord": "gcj",
  "price": "300积分兑换1小时停车时长，每个会员ID每日积分抵扣停车上限1小时；需在会员小程序添加车牌，支持微信自助扫码缴费。",
  "cap": "",
  "free": [],
  "points": [
   "300积分=1小时停车，每日上限1小时。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "黄浦区人民政府官网·各大商场暑期停车优惠 · https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "宏伊国际广场",
  "contact": "",
  "source_url": "https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "source_note": "区政府官网（核对2026-11-16），以商场现场公告为准"
 },
 {
  "id": "rw-123",
  "name": "外滩中央停车场",
  "district": "黄浦区",
  "area": "南京东路",
  "address": "南京东路（外滩中央）",
  "lat": 31.24,
  "lng": 121.483,
  "coord": "gcj",
  "price": "即日起至12月31日，300积分可兑换1张1小时停车券，每位会员最多兑换2张。",
  "cap": "",
  "free": [],
  "points": [
   "300积分=1张1小时停车券，每人最多2张。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "黄浦区人民政府官网·各大商场暑期停车优惠 · https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "外滩中央",
  "contact": "",
  "source_url": "https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "source_note": "区政府官网（核对2026-11-16），活动期内有效"
 },
 {
  "id": "rw-124",
  "name": "龙凤PRSCO停车场",
  "district": "黄浦区",
  "area": "淮海中路",
  "address": "淮海中路（龙凤PRSCO）",
  "lat": 31.223,
  "lng": 121.47,
  "coord": "gcj",
  "price": "300积分兑1小时免停；600积分兑2小时；900积分兑3小时，每日最多3小时免费停车。",
  "cap": "",
  "free": [],
  "points": [
   "300/600/900积分分别兑1/2/3小时免停，每日上限3小时。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "黄浦区人民政府官网·各大商场暑期停车优惠 · https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "龙凤PRSCO",
  "contact": "",
  "source_url": "https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "source_note": "区政府官网（核对2026-11-16），以商场现场公告为准"
 },
 {
  "id": "rw-125",
  "name": "上海K11停车场",
  "district": "黄浦区",
  "area": "淮海中路",
  "address": "淮海中路300号",
  "lat": 31.221,
  "lng": 121.473,
  "coord": "gcj",
  "price": "会员当日消费满500元享1小时免费停车；满1000元享2小时。每个会员ID当日封顶4小时减免；消费后至B1服务台积分并绑定车牌方可使用。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "消费满额免停：满500元免1小时、满1000元免2小时，每日封顶4小时。"
   }
  ],
  "flags": [
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "黄浦区人民政府官网·各大商场暑期停车优惠 · https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "K11",
  "contact": "",
  "source_url": "https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "source_note": "区政府官网（核对2026-11-16），以商场现场公告为准"
 },
 {
  "id": "rw-126",
  "name": "博荟广场ONE EAST停车场",
  "district": "黄浦区",
  "area": "世博滨江",
  "address": "博荟广场ONE EAST（中山南路）",
  "lat": 31.215,
  "lng": 121.489,
  "coord": "gcj",
  "price": "7月1日至8月31日：工作日累计消费满128元并积分享4小时免费停车；周末消费满128元享4小时；法定节假日任意消费享8小时。每人每日每车限1张。",
  "cap": "",
  "free": [
   "7月1日至8月31日：工作日累计消费满128元并积分享4小时免费停车；周末消费满128元享4小时；法定节假日任意消费享8小时。每人每日每车限1张。"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "法定节假日",
    "text": "节假日任意消费免8小时：任意消费享8小时免费停车，每人每日每车限1张。"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "黄浦区人民政府官网·各大商场暑期停车优惠 · https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "博荟广场",
  "contact": "",
  "source_url": "https://www.shhuangpu.gov.cn/zt/007021/007021003/20260728/23fd3f33-17d7-4cdd-bf37-214091cdd9ac.html",
  "source_note": "区政府官网（核对2026-11-16），暑期活动已过期可能性大，以商场最新公告为准"
 },
 {
  "id": "rw-127",
  "name": "ONE ITC国贸汇停车场",
  "district": "徐汇区",
  "area": "徐家汇",
  "address": "华山路1901号",
  "lat": 31.208,
  "lng": 121.446,
  "coord": "gcj",
  "price": "15元/小时、7元/半小时；超8小时不超过24小时113元。每人每日最高享3小时免费泊车优惠。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "每日3小时免费泊车：每人每日最高3小时免费泊车优惠。"
   }
  ],
  "flags": [
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海本地宝·徐汇区商场停车收费标准 · https://sh.bendibao.com/news/2026730/308097.shtm",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "国贸汇",
  "contact": "",
  "source_url": "https://sh.bendibao.com/news/2026730/308097.shtm",
  "source_note": "本地生活平台整理（核对2026-11-16），以商场现场公告为准"
 },
 {
  "id": "rw-128",
  "name": "恒隆广场停车场（南京西路）",
  "district": "静安区",
  "area": "南京西路",
  "address": "南京西路1266号",
  "lat": 31.227,
  "lng": 121.452,
  "coord": "gcj",
  "price": "约25元/小时。消费满1000元免1小时，满5000元免2小时。适合大额消费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "大额消费免停：满1000元免1小时、满5000元免2小时。"
   }
  ],
  "flags": [
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "新浪新闻·南京西路商圈停车实测 · https://www.sina.cn/news/article/comos_nixecem3541383.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "恒隆地产",
  "contact": "",
  "source_url": "https://www.sina.cn/news/article/comos_nixecem3541383.html",
  "source_note": "媒体实测整理（核对2026-11-16），中等可信度，以商场现场公示为准"
 },
 {
  "id": "rw-129",
  "name": "久光百货停车场（静安寺）",
  "district": "静安区",
  "area": "静安寺",
  "address": "南京西路1618号",
  "lat": 31.224,
  "lng": 121.446,
  "coord": "gcj",
  "price": "15元/小时。满300元免1小时，满600元免2小时，满1000元免3小时。144个车位，机械车位较窄。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "全天",
    "text": "消费满额免停：满300/600/1000元分别免1/2/3小时。"
   }
  ],
  "flags": [
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "新浪新闻·南京西路商圈停车实测 · https://www.sina.cn/news/article/comos_nixecem3541383.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "久光百货",
  "contact": "",
  "source_url": "https://www.sina.cn/news/article/comos_nixecem3541383.html",
  "source_note": "媒体实测整理（核对2026-11-16），中等可信度，以商场现场公示为准"
 },
 {
  "id": "rw-130",
  "name": "818广场停车场",
  "district": "静安区",
  "area": "南京西路",
  "address": "南京西路818号",
  "lat": 31.231,
  "lng": 121.46,
  "coord": "gcj",
  "price": "约102个车位，短时应急可用；停车费可协商，具体以现场为准。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "新浪新闻·南京西路商圈停车实测 · https://www.sina.cn/news/article/comos_nixecem3541383.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "818广场",
  "contact": "",
  "source_url": "https://www.sina.cn/news/article/comos_nixecem3541383.html",
  "source_note": "媒体实测整理（核对2026-11-16），中等可信度，以商场现场公示为准"
 },
 {
  "id": "rw-131",
  "name": "锦沧文华广场停车场",
  "district": "静安区",
  "area": "南京西路",
  "address": "南京西路1225号",
  "lat": 31.228,
  "lng": 121.453,
  "coord": "gcj",
  "price": "书展期间（如上海书展）在『静安GO』小程序上传票根可解锁专属停车礼遇，日常收费以现场公示为准。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "上海书展等活动期间",
    "text": "静安GO票根停车礼遇：上传票根至静安GO小程序解锁停车权益，以活动公告为准。"
   }
  ],
  "flags": [
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市人民政府·静安GO联动上海书展 · https://www.shanghai.gov.cn/nw17239/20260810/4d6aec7503f343e995765ffb0413bf1b.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "锦沧文华广场",
  "contact": "",
  "source_url": "https://www.shanghai.gov.cn/nw17239/20260810/4d6aec7503f343e995765ffb0413bf1b.html",
  "source_note": "市政府官网活动报道（核对2026-11-16），活动性权益以最新公告为准"
 },
 {
  "id": "rw-132",
  "name": "CP静安停车场",
  "district": "静安区",
  "area": "南京西路",
  "address": "CP静安（南京西路商圈）",
  "lat": 31.226,
  "lng": 121.45,
  "coord": "gcj",
  "price": "书展期间在『静安GO』小程序上传票根可解锁专属停车礼遇，日常收费以现场公示为准。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "上海书展等活动期间",
    "text": "静安GO票根停车礼遇：上传票根解锁停车权益，另有商圈餐饮折扣，以活动公告为准。"
   }
  ],
  "flags": [
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市人民政府·静安GO联动上海书展 · https://www.shanghai.gov.cn/nw17239/20260810/4d6aec7503f343e995765ffb0413bf1b.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "CP静安",
  "contact": "",
  "source_url": "https://www.shanghai.gov.cn/nw17239/20260810/4d6aec7503f343e995765ffb0413bf1b.html",
  "source_note": "市政府官网活动报道（核对2026-11-16），活动性权益以最新公告为准"
 },
 {
  "id": "rw-133",
  "name": "889广场停车场",
  "district": "静安区",
  "area": "长寿路",
  "address": "889广场（长寿路商圈）",
  "lat": 31.246,
  "lng": 121.441,
  "coord": "gcj",
  "price": "书展期间在『静安GO』小程序上传票根可解锁专属停车礼遇，日常收费以现场公示为准。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "上海书展等活动期间",
    "text": "静安GO票根停车礼遇：上传票根解锁停车权益，以活动公告为准。"
   }
  ],
  "flags": [
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市人民政府·静安GO联动上海书展 · https://www.shanghai.gov.cn/nw17239/20260810/4d6aec7503f343e995765ffb0413bf1b.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "889广场",
  "contact": "",
  "source_url": "https://www.shanghai.gov.cn/nw17239/20260810/4d6aec7503f343e995765ffb0413bf1b.html",
  "source_note": "市政府官网活动报道（核对2026-11-16），活动性权益以最新公告为准"
 },
 {
  "id": "rw-134",
  "name": "静安区智慧道路停车（一类区域）",
  "district": "静安区",
  "area": "内环内重点区域",
  "address": "静安区88条收费道路停车场（含襄阳北路等），按路段计费",
  "lat": 31.229,
  "lng": 121.455,
  "coord": "gcj",
  "price": "一类区域智慧道路停车，15分钟/计费单位：白天1小时内4元/15分钟、1-2小时5元/15分钟、2小时以上6元/15分钟；夜间2元/15分钟封顶10元/次。单次15分钟内免费（工作日每日2次、节假日每日3次）。全区88条路段已更换P牌，用『上海停车』App查询缴费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：单次停放15分钟内免道路停车费，超15分钟自入场起计费。可在上海停车App查询剩余次数。"
   },
   {
    "when": "每日 19:30-次日07:30（各区可在17:30-22:00调整）",
    "text": "夜间按新规封顶：夜间按时计费，一类区域封顶10元/次，短停更省（如30分钟仅4元）。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·优化道路停车收费政策通知（沪发改价调〔2026〕56号） · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天（白天7:30-19:30 / 夜间19:30-次日7:30）",
  "operator": "上海停车·静安区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为区中心示意，请以路段P牌公示及上海停车App为准"
 },
 {
  "id": "rw-135",
  "name": "襄阳北路智慧道路停车场",
  "district": "静安区",
  "area": "淮海中路/襄阳北路",
  "address": "襄阳北路（淮海路口）智慧道路停车位，按路段计费",
  "lat": 31.222,
  "lng": 121.459,
  "coord": "gcj",
  "price": "一类区域代表路段（官方举例）。白天停15/45分钟/2小时/3小时：新标准0/12/36/60元（旧标准4/15/35/55元）；2小时以上6元/15分钟。夜间按时计费封顶10元（30分钟仅4元，3小时10元）。15分钟内免费（工作日2次/节假日3次）。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "白天 7:30-19:30",
    "text": "短停省钱：停15分钟免费、45分钟12元，鼓励短停快走。"
   },
   {
    "when": "夜间 19:30-次日07:30",
    "text": "夜间停车惠民：30分钟4元、封顶10元，比原按次计费更省。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市人民政府·道路停车收费新标准 · https://www.shanghai.gov.cn/nw4411/20261112/7262e830924b43e28246d3edddadfcc2.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·静安区道路停车",
  "contact": "9501399",
  "source_url": "https://www.shanghai.gov.cn/nw4411/20261112/7262e830924b43e28246d3edddadfcc2.html",
  "source_note": "市政府官网（2026-11-18施行，核对2026-11-16）；官方举例路段，按现场P牌与上海停车App为准"
 },
 {
  "id": "rw-136",
  "name": "黄浦区智慧道路停车（一类区域）",
  "district": "黄浦区",
  "area": "外滩/人民广场/南京路/淮海路/豫园",
  "address": "黄浦区一类区域收费道路停车场，按路段计费",
  "lat": 31.233,
  "lng": 121.482,
  "coord": "gcj",
  "price": "一类区域智慧道路停车：白天1小时内4元/15分钟、1-2小时5元/15分钟、2小时以上6元/15分钟；夜间2元/15分钟封顶10元/次，按月400元/月。单次15分钟内免费（工作日2次、节假日3次）。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：淮海中路一类区域停15分钟免费、45分钟12元、2小时36元。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·优化道路停车收费政策通知 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·黄浦区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为区中心示意，以P牌公示为准"
 },
 {
  "id": "rw-137",
  "name": "徐汇区智慧道路停车（徐家汇/衡山路一类）",
  "district": "徐汇区",
  "area": "徐家汇商圈/衡山路",
  "address": "徐汇区一类区域收费道路停车场，按路段计费",
  "lat": 31.196,
  "lng": 121.44,
  "coord": "gcj",
  "price": "徐家汇商圈、衡山路复兴路地区属一类区域：白天1小时内4元/15分钟、1-2小时5元、2小时以上6元/15分钟；夜间2元/15分钟封顶10元。其他内环内路段为二类区域（2.5/3/3.5元/15分钟）。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：买咖啡等短时停车15分钟内免费，超15分钟自入场起计费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·道路停车收费区域四至边界表 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·徐汇区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，以现场P牌与上海停车App为准"
 },
 {
  "id": "rw-138",
  "name": "小陆家嘴智慧道路停车（一类区域）",
  "district": "浦东新区",
  "area": "小陆家嘴",
  "address": "小陆家嘴地区（东方路、张杨路、黄浦江围合）收费道路停车场，按路段计费",
  "lat": 31.239,
  "lng": 121.505,
  "coord": "gcj",
  "price": "小陆家嘴属一类区域：白天1小时内4元/15分钟、1-2小时5元、2小时以上6元/15分钟；夜间2元/15分钟封顶10元/次，按月400元/月。单次15分钟内免费（工作日2次/节假日3次）。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时接送/办事15分钟内免费，通过上海停车App查询次数。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·道路停车收费区域四至边界表 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·浦东新区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为区域示意，以现场P牌为准"
 },
 {
  "id": "rw-139",
  "name": "长宁区智慧道路停车（二类区域）",
  "district": "长宁区",
  "area": "内环内其他区域",
  "address": "长宁区内环内收费道路停车场，按路段计费",
  "lat": 31.22,
  "lng": 121.42,
  "coord": "gcj",
  "price": "二类区域智慧道路停车：白天1小时内2.5元/15分钟、1-2小时3元、2小时以上3.5元/15分钟；夜间1.5元/15分钟封顶8元/次，按月300元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：单次15分钟内免费，超15分钟自入场起计费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·优化道路停车收费政策通知 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·长宁区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为区中心示意，以P牌公示为准"
 },
 {
  "id": "rw-140",
  "name": "普陀区智慧道路停车（二类区域）",
  "district": "普陀区",
  "area": "内环内其他区域",
  "address": "普陀区收费道路停车场，按路段计费",
  "lat": 31.25,
  "lng": 121.418,
  "coord": "gcj",
  "price": "二类区域智慧道路停车：白天2.5/3/3.5元/15分钟（1小时内/1-2小时/2小时以上）；夜间1.5元/15分钟封顶8元，按月300元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·优化道路停车收费政策通知 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·普陀区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为区中心示意，以P牌公示为准"
 },
 {
  "id": "rw-141",
  "name": "虹口区智慧道路停车（二类区域）",
  "district": "虹口区",
  "area": "内环内其他区域",
  "address": "虹口区收费道路停车场，按路段计费",
  "lat": 31.27,
  "lng": 121.485,
  "coord": "gcj",
  "price": "二类区域智慧道路停车：白天2.5/3/3.5元/15分钟；夜间1.5元/15分钟封顶8元，按月300元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·优化道路停车收费政策通知 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·虹口区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为区中心示意，以P牌公示为准"
 },
 {
  "id": "rw-142",
  "name": "杨浦区智慧道路停车（二类区域）",
  "district": "杨浦区",
  "area": "内环内其他区域",
  "address": "杨浦区收费道路停车场，按路段计费",
  "lat": 31.28,
  "lng": 121.515,
  "coord": "gcj",
  "price": "二类区域智慧道路停车：白天2.5/3/3.5元/15分钟；夜间1.5元/15分钟封顶8元，按月300元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·优化道路停车收费政策通知 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·杨浦区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为区中心示意，以P牌公示为准"
 },
 {
  "id": "rw-143",
  "name": "闵行区智慧道路停车（三类区域）",
  "district": "闵行区",
  "area": "内外环间/闵行片区",
  "address": "闵行区收费道路停车场（外环外闵行南部属三类），按路段计费",
  "lat": 31.11,
  "lng": 121.38,
  "coord": "gcj",
  "price": "三类区域智慧道路停车：白天1小时内2元/15分钟、1-2小时2.5元、2小时以上3元/15分钟；夜间1元/15分钟封顶5元/次，按月200元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费；夜间封顶5元。城开优享等路段路边停车约7元/小时。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·优化道路停车收费政策通知 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·闵行区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为区中心示意，以P牌公示为准"
 },
 {
  "id": "rw-144",
  "name": "宝山区智慧道路停车（三类区域）",
  "district": "宝山区",
  "area": "宝山片区/内外环间",
  "address": "宝山区收费道路停车场，按路段计费",
  "lat": 31.4,
  "lng": 121.49,
  "coord": "gcj",
  "price": "三类区域智慧道路停车：白天2/2.5/3元/15分钟；夜间1元/15分钟封顶5元，按月200元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·优化道路停车收费政策通知 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·宝山区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为区中心示意，以P牌公示为准"
 },
 {
  "id": "rw-145",
  "name": "嘉定新城智慧道路停车（三类区域）",
  "district": "嘉定区",
  "area": "嘉定新城",
  "address": "嘉定新城收费道路停车场，按路段计费",
  "lat": 31.35,
  "lng": 121.25,
  "coord": "gcj",
  "price": "三类区域（五个新城之一）智慧道路停车：白天2/2.5/3元/15分钟；夜间1元/15分钟封顶5元，按月200元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·道路停车收费区域四至边界表 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·嘉定区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为新城示意，以P牌公示为准"
 },
 {
  "id": "rw-146",
  "name": "松江新城智慧道路停车（三类区域）",
  "district": "松江区",
  "area": "松江新城",
  "address": "松江新城收费道路停车场，按路段计费",
  "lat": 31.03,
  "lng": 121.23,
  "coord": "gcj",
  "price": "三类区域（五个新城之一）智慧道路停车：白天2/2.5/3元/15分钟；夜间1元/15分钟封顶5元，按月200元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·道路停车收费区域四至边界表 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·松江区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为新城示意，以P牌公示为准"
 },
 {
  "id": "rw-147",
  "name": "青浦新城智慧道路停车（三类区域）",
  "district": "青浦区",
  "area": "青浦新城",
  "address": "青浦新城收费道路停车场，按路段计费",
  "lat": 31.15,
  "lng": 121.12,
  "coord": "gcj",
  "price": "三类区域（五个新城之一）智慧道路停车：白天2/2.5/3元/15分钟；夜间1元/15分钟封顶5元，按月200元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·道路停车收费区域四至边界表 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·青浦区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为新城示意，以P牌公示为准"
 },
 {
  "id": "rw-148",
  "name": "奉贤新城智慧道路停车（三类区域）",
  "district": "奉贤区",
  "area": "奉贤新城",
  "address": "奉贤新城收费道路停车场，按路段计费",
  "lat": 30.92,
  "lng": 121.47,
  "coord": "gcj",
  "price": "三类区域（五个新城之一）智慧道路停车：白天2/2.5/3元/15分钟；夜间1元/15分钟封顶5元，按月200元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·道路停车收费区域四至边界表 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·奉贤区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为新城示意，以P牌公示为准"
 },
 {
  "id": "rw-149",
  "name": "南汇新城智慧道路停车（三类区域）",
  "district": "浦东新区",
  "area": "南汇新城（临港）",
  "address": "南汇新城收费道路停车场，按路段计费",
  "lat": 30.9,
  "lng": 121.94,
  "coord": "gcj",
  "price": "三类区域（五个新城之一）智慧道路停车：白天2/2.5/3元/15分钟；夜间1元/15分钟封顶5元，按月200元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·道路停车收费区域四至边界表 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·浦东新区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为新城示意，以P牌公示为准"
 },
 {
  "id": "rw-150",
  "name": "金山区智慧道路停车（四类区域·18条路段）",
  "district": "金山区",
  "area": "外环外其他区域",
  "address": "金山区18条智慧道路停车场，按路段计费",
  "lat": 30.86,
  "lng": 121.16,
  "coord": "gcj",
  "price": "四类区域智慧道路停车：白天首小时每15分钟1.5元（6元/小时）、超1小时每15分钟2元；夜间每15分钟0.5元封顶3元/次；按月从200元降为150元/月。单次15分钟内免费（工作日2次、节假日3次）。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "夜间 19:30-次日07:30",
    "text": "夜间停车大幅降费：由原5元/次改为每15分钟0.5元、单次封顶3元。"
   },
   {
    "when": "工作日夜间及双休节假日全天",
    "text": "按月停放降至150元：居民可通过上海停车App『道路停车按月计费』模块在线申请。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "金山区人民政府·金山道路停车收费有变化 · https://www.jinshan.gov.cn/shfw-bmxx/20261116/879707.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·金山区道路停车",
  "contact": "9501399",
  "source_url": "https://www.jinshan.gov.cn/shfw-bmxx/20261116/879707.html",
  "source_note": "区政府官网（2026-11-18施行，核对2026-11-16）；18条路段按路段计费，坐标为区中心示意，以现场P牌为准"
 },
 {
  "id": "rw-151",
  "name": "崇明区智慧道路停车（四类区域）",
  "district": "崇明区",
  "area": "外环外其他区域",
  "address": "崇明区收费道路停车场，按路段计费",
  "lat": 31.62,
  "lng": 121.4,
  "coord": "gcj",
  "price": "四类区域智慧道路停车：白天1小时内1.5元/15分钟、1小时以上2元/15分钟；夜间0.5元/15分钟封顶3元/次，按月150元/月。单次15分钟内免费。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "工作日每日2次 / 节假日每日3次",
    "text": "15分钟短时免费：短时停车15分钟内免费。"
   }
  ],
  "flags": [
   "holiday",
   "night"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市发改委·优化道路停车收费政策通知 · https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "updated": "2026-11-16",
  "verified": false,
  "open_hours": "全天",
  "operator": "上海停车·崇明区道路停车",
  "contact": "9501399",
  "source_url": "https://fgw.sh.gov.cn/fgw_jjjctk/20261111/19ad4c51f7cc4f0ca2d17dc564badf35.html",
  "source_note": "政府文件（2026-11-18施行，核对2026-11-16）；按路段计费，坐标为区中心示意，以P牌公示为准"
 },
 {
  "id": "rw-152",
  "name": "GATE M西岸梦中心地下停车场（北区）",
  "district": "徐汇区",
  "area": "徐汇滨江",
  "address": "龙腾大道2266号西岸梦中心B1/B2",
  "lat": 31.160932,
  "lng": 121.465366,
  "coord": "gcj",
  "price": "2024年12月起收费：10元/小时，半小时5元，24小时封顶80元；此前免费。",
  "cap": "",
  "free": [],
  "points": [
   "场内消费可凭凭证抵扣停车费；西岸生活大会员积分可与传媒港花园里、西岸凤巢(NEST PARK)等互通。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "长期",
    "text": "消费抵扣停车费：凭场内消费凭证抵扣停车费，具体额度以商户规则为准（来源：Trip.com攻略）"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "新闻晨报/上观新闻 记者调查 · https://m.toutiao.com/article/7448918709814559273/",
  "updated": "2026-11-23",
  "verified": false,
  "open_hours": "24小时",
  "operator": "西岸梦中心（GATE M）",
  "contact": "021-60707667",
  "source_url": "https://m.toutiao.com/article/7448918709814559273/",
  "source_note": "车库南北区不通(A/B/C北区、D南区)，地下通道较绕；周末车位紧张，建议绿色出行"
 },
 {
  "id": "rw-153",
  "name": "西岸传媒港停车场（芒果广场）",
  "district": "徐汇区",
  "area": "徐汇滨江",
  "address": "龙爱路7号芒果广场地下停车场",
  "lat": 31.160987,
  "lng": 121.463883,
  "coord": "gcj",
  "price": "首小时8元，第2小时起4元/半小时(8元/小时)；进场20分钟内免费；连续8-24小时64元，超24小时重新计费。",
  "cap": "",
  "free": [],
  "points": [
   "西岸生活会员积分抵扣：20积分=1小时免费停车，40积分=2小时免费停车；每日限1次，不与其他优惠共享，抵扣上限2小时，缴费时选择【积分抵扣】。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "2025年12月起限时",
    "text": "会员积分兑换停车：20积分抵1小时、40积分抵2小时，每日限1次；西岸生活平台大会员涵盖西岸梦中心/传媒港花园里/西岸凤巢，积分互通"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "西岸生活官方公众号《梦中心停车难?对面传媒港每日积分兑换停车2小时》 · http://mp.weixin.qq.com/s?__biz=Mzg2NTg1NTg4MQ==&mid=2247503625&idx=3&sn=fdfb12d2f4416c85c91014aeacaa721d",
  "updated": "2026-11-23",
  "verified": false,
  "open_hours": "24小时",
  "operator": "西岸传媒港",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=Mzg2NTg1NTg4MQ==&mid=2247503625&idx=3&sn=fdfb12d2f4416c85c91014aeacaa721d",
  "source_note": "2楼天桥直达梦中心、1楼过红绿灯；B2乘A座电梯上1楼直行50米可达"
 },
 {
  "id": "rw-154",
  "name": "西岸传媒港停车场（诺布中心）",
  "district": "徐汇区",
  "area": "徐汇滨江",
  "address": "龙爱路139号诺布中心地下停车场",
  "lat": 31.161,
  "lng": 121.464,
  "coord": "gcj",
  "price": "首小时8元，第2小时起4元/半小时(8元/小时)；进场20分钟内免费；连续8-24小时64元。",
  "cap": "",
  "free": [],
  "points": [
   "西岸生活会员积分抵扣：20积分=1小时、40积分=2小时免费停车，每日限1次，上限2小时。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "2025年12月起限时",
    "text": "会员积分兑换停车：20积分抵1小时、40积分抵2小时，每日限1次"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "西岸生活官方公众号停车攻略 · http://mp.weixin.qq.com/s?__biz=Mzg2NTg1NTg4MQ==&mid=2247503625&idx=3&sn=fdfb12d2f4416c85c91014aeacaa721d",
  "updated": "2026-11-23",
  "verified": false,
  "open_hours": "24小时",
  "operator": "西岸传媒港",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=Mzg2NTg1NTg4MQ==&mid=2247503625&idx=3&sn=fdfb12d2f4416c85c91014aeacaa721d",
  "source_note": "开至B2停C2区，从C2电梯上2层抵达西岸梦中心，B1层为传媒港花园里；坐标为近似值，请以导航为准"
 },
 {
  "id": "rw-155",
  "name": "西岸传媒港停车场（众腾大厦B3）",
  "district": "徐汇区",
  "area": "徐汇滨江",
  "address": "龙腾大道2121号众腾大厦停车场",
  "lat": 31.158485,
  "lng": 121.463142,
  "coord": "gcj",
  "price": "临停10元/小时；固定车位1800元/月、非固定1300元/月（写字楼标准）。",
  "cap": "",
  "free": [],
  "points": [
   "西岸生活会员积分抵扣：20积分=1小时、40积分=2小时免费停车，每日限1次，上限2小时。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "2025年12月起限时",
    "text": "会员积分兑换停车：20积分抵1小时、40积分抵2小时，每日限1次；西岸生活平台大会员积分互通"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "西岸生活官方公众号停车攻略 + 腾讯地图 · http://mp.weixin.qq.com/s?__biz=Mzg2NTg1NTg4MQ==&mid=2247503625&idx=3&sn=fdfb12d2f4416c85c91014aeacaa721d",
  "updated": "2026-11-23",
  "verified": false,
  "open_hours": "24小时",
  "operator": "西岸传媒港/上海世合实业",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=Mzg2NTg1NTg4MQ==&mid=2247503625&idx=3&sn=fdfb12d2f4416c85c91014aeacaa721d",
  "source_note": "B3层N3区，从N3-471旁扶梯上1层步行50米可达西岸梦中心"
 },
 {
  "id": "rw-156",
  "name": "国际传媒港M地块地下停车场（CMG融媒影城）",
  "district": "徐汇区",
  "area": "徐汇滨江",
  "address": "龙腾大道2171号国际传媒港B3层J/H区",
  "lat": 31.159286,
  "lng": 121.46266,
  "coord": "gcj",
  "price": "常规8元/小时（传媒港G·walk收费标准，无消费优惠）。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "长期",
    "text": "观影免费停车4小时：在CMG融媒影城看电影可免费停4小时；须停在影院所在停车场(M地块B3层J/H区)，乘影城专用客梯直达3号厅。高德搜『国际传媒港M地块停车场』。工作日/周末都很充裕，除非做活动。"
   }
  ],
  "flags": [
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上观新闻《探徐汇|西岸即将被美食、电影、非遗填满》+ 新闻晨报记者调查 + 腾讯地图 · https://sghexport.shobserver.com/html/baijiahao/2025/05/23/1575670.html",
  "updated": "2026-11-23",
  "verified": false,
  "open_hours": "24小时",
  "operator": "国际传媒港",
  "contact": "021-61909750",
  "source_url": "https://sghexport.shobserver.com/html/baijiahao/2025/05/23/1575670.html",
  "source_note": "影城地址龙文路19号(龙耀路地铁站2号口步行490米)。影院出门隔条马路即西岸梦中心，性价比高"
 },
 {
  "id": "rw-157",
  "name": "传媒港G·walk停车场",
  "district": "徐汇区",
  "area": "徐汇滨江",
  "address": "龙腾大道国际传媒港G·walk商场(近龙台路50号)",
  "lat": 31.1595,
  "lng": 121.4628,
  "coord": "gcj",
  "price": "8元/小时，无消费优惠。周末车位很充足，工作日仅F区B1较满。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "新闻晨报记者调查 + 网易徐汇五一出行攻略 · https://www.163.com/dy/article/KRPTMMLV055040N3.html",
  "updated": "2026-11-23",
  "verified": false,
  "open_hours": "24小时",
  "operator": "国际传媒港G·walk",
  "contact": "",
  "source_url": "https://www.163.com/dy/article/KRPTMMLV055040N3.html",
  "source_note": "徐汇交警推荐的梦中心周边合规停车场之一；节假日期间片区可能临时交通管制，以现场为准；坐标为近似值"
 },
 {
  "id": "rw-158",
  "name": "GATE M西岸凤巢 AI PLAZA 地下停车场",
  "district": "徐汇区",
  "area": "徐汇滨江",
  "address": "云锦路701号(683号)西岸凤巢地下停车场",
  "lat": 31.162628,
  "lng": 121.459814,
  "coord": "gcj",
  "price": "常规收费以现场公示为准；配备约1200-2300个停车位，出入口在云锦路和云绣路。",
  "cap": "",
  "free": [],
  "points": [
   "西岸生活大会员与梦中心互通：会员停车福利最高免费3小时，另有『15积分换2小时』兑换口径（据2026年11月用户补充，需现场确认）。"
  ],
  "charge": [],
  "promos": [
   {
    "when": "常设·待现场确认",
    "text": "会员停车福利(最高免3小时)：会员最高免费3小时；15积分换2小时（用户2026-11补充，未获官方直接证实）"
   },
   {
    "when": "2025.12.19-2026.1.4 已结束",
    "text": "暖冬花季10积分兑4小时：历史限时活动，已过期，仅供趋势参考"
   }
  ],
  "flags": [
   "points",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "用户补充(2026-11) + 西岸生活公众号 + 腾讯地图 · http://mp.weixin.qq.com/s?__biz=MzI4NjY3MzczOQ==&mid=2247539567&idx=2&sn=5f81144e901d032e3d07448fe97ab0fb",
  "updated": "2026-11-23",
  "verified": false,
  "open_hours": "24小时",
  "operator": "GATE M西岸凤巢（印力上海）",
  "contact": "",
  "source_url": "http://mp.weixin.qq.com/s?__biz=MzI4NjY3MzczOQ==&mid=2247539567&idx=2&sn=5f81144e901d032e3d07448fe97ab0fb",
  "source_note": "距梦中心约561m；GATE M班车(梦中心—凤巢—龙耀路站)10分钟接驳；天桥/步行可达。『10积分兑4小时』为已过期活动，勿按此预期前往"
 },
 {
  "id": "rw-159",
  "name": "阳光滨江中心停车场（凯滨路/瑞宁路899号）",
  "district": "徐汇区",
  "area": "徐汇滨江",
  "address": "瑞宁路899号阳光滨江中心（东北门凯滨路）",
  "lat": 31.180067,
  "lng": 121.458881,
  "coord": "gcj",
  "price": "周末实测全天封顶40元（以现场公示为准），无消费门槛；604个泊位。",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "周末",
    "text": "周末全天封顶40元：无消费门槛，适合长时间带娃/露营/野餐；限高2.2米可停大型SUV"
   }
  ],
  "flags": [
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条《上海最火步道停车攻略》+ 腾讯地图 · https://m.toutiao.com/article/7662431255060840986",
  "updated": "2026-11-23",
  "verified": false,
  "open_hours": "24小时",
  "operator": "阳光滨江中心",
  "contact": "021-64085288",
  "source_url": "https://m.toutiao.com/article/7662431255060840986",
  "source_note": "距梦中心约2.2km，步行约12分钟；封顶价为攻略实测，非官方公示，出发前建议用『上海停车』核对"
 },
 {
  "id": "rw-160",
  "name": "阳光滨江天地停车场（东安路）",
  "district": "徐汇区",
  "area": "徐汇滨江",
  "address": "东安路阳光滨江天地",
  "lat": 31.178,
  "lng": 121.462,
  "coord": "gcj",
  "price": "首小时8元、后续4元/小时；消费满50元免2小时停车；400个泊位。",
  "cap": "",
  "free": [],
  "points": [
   "消费满50元免2小时。"
  ],
  "charge": [],
  "promos": [],
  "flags": [
   "points"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "今日头条《上海最火步道停车攻略》 · https://m.toutiao.com/article/7662431255060840986",
  "updated": "2026-11-23",
  "verified": false,
  "open_hours": "24小时",
  "operator": "阳光滨江天地",
  "contact": "",
  "source_url": "https://m.toutiao.com/article/7662431255060840986",
  "source_note": "距梦中心约1.9km，步行约8分钟；坐标为估算值，请以导航为准；适合短时间看日落轻装出游"
 },
 {
  "id": "huijin",
  "name": "汇金百货（徐汇店）",
  "district": "徐汇区",
  "area": "徐家汇",
  "address": "肇嘉浜路1000号",
  "lat": 31.1955,
  "lng": 121.442,
  "price": "超时6元/半小时",
  "cap": "",
  "free": [
   "当天消费累计满300元免1小时，满600元免2小时，满900元免3小时",
   "购物停车优惠不超过3小时"
  ],
  "points": [
   "贵宾卡积分可兑换停车券（需在汇金APP绑定卡号）"
  ],
  "charge": [],
  "promos": [
   {
    "when": "会员",
    "text": "消费满300/600/900元免停1/2/3小时"
   }
  ],
  "flags": [
   "free",
   "points"
  ],
  "rating": 4.2,
  "ratingCount": 27,
  "reviews": [],
  "source": "汇金百货官方",
  "updated": "2026-06-01",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "kic",
  "name": "创智天地 / 大学路",
  "district": "杨浦区",
  "area": "五角场",
  "address": "淞沪路252号",
  "lat": 31.307,
  "lng": 121.51,
  "price": "10元/小时",
  "cap": "每日封顶80元",
  "free": [],
  "points": [
   "P1停车场500积分抵扣1小时，P2-P4停车场300积分抵扣1小时",
   "积分抵扣封顶2小时",
   "临时牌照和无牌车辆不支持积分兑换"
  ],
  "charge": [],
  "promos": [
   {
    "when": "会员",
    "text": "300-500积分抵1小时，封顶2小时"
   }
  ],
  "flags": [
   "points"
  ],
  "rating": 4.1,
  "ratingCount": 35,
  "reviews": [],
  "source": "上海本地宝（2026-08-11）",
  "updated": "2026-08-11",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "youyicheng",
  "name": "百联又一城",
  "district": "杨浦区",
  "area": "五角场",
  "address": "淞沪路8号",
  "lat": 31.299,
  "lng": 121.5135,
  "price": "10元/小时",
  "cap": "超8小时至24小时96元",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [],
  "flags": [],
  "rating": 3.9,
  "ratingCount": 22,
  "reviews": [],
  "source": "上海本地宝（2026-08-11）",
  "updated": "2026-08-11",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "wujingbaolong",
  "name": "吴泾宝龙城市广场",
  "district": "闵行区",
  "area": "吴泾",
  "address": "剑川路438号",
  "lat": 31.035,
  "lng": 121.46,
  "price": "6元/小时",
  "cap": "每日封顶48元",
  "free": [
   "1小时内离场免费"
  ],
  "points": [
   "新注册送200积分，200积分抵1小时免费停车"
  ],
  "charge": [],
  "promos": [
   {
    "when": "会员",
    "text": "新注册送200积分，200积分抵1小时"
   }
  ],
  "flags": [
   "free",
   "points"
  ],
  "rating": 4,
  "ratingCount": 15,
  "reviews": [],
  "source": "上海本地宝（2026-08-11）",
  "updated": "2026-08-11",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "tianmu",
  "name": "金融街·天目西路错峰共享车位",
  "district": "静安区",
  "area": "天目西路",
  "address": "天目西路街道（金融街）",
  "lat": 31.245,
  "lng": 121.465,
  "price": "350元/月（错峰共享）",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "错峰",
    "text": "70个错峰共享车位，350元/月，接入上海停车平台"
   }
  ],
  "flags": [],
  "rating": 4.2,
  "ratingCount": 9,
  "reviews": [],
  "source": "静安区人民政府（2026-08）",
  "updated": "2026-08-07",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "zhonghuanbailian",
  "name": "中环百联购物广场",
  "district": "普陀区",
  "area": "真光路",
  "address": "真光路1288号",
  "lat": 31.24,
  "lng": 121.39,
  "price": "以现场公示为准",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [
   "星星充电绑定车牌，充电可享免费停车2小时"
  ],
  "promos": [
   {
    "when": "充电",
    "text": "星星充电小程序绑定车牌，免停2小时"
   }
  ],
  "flags": [
   "charging"
  ],
  "rating": 4.3,
  "ratingCount": 47,
  "reviews": [
   {
    "user": "网约车老刘",
    "date": "2026-10-07",
    "rating": 4,
    "text": "星星充电绑车牌免2小时，补电顺带吃饭，性价比高。"
   }
  ],
  "source": "新闻晨报（2024-07）",
  "updated": "2026-08-20",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "yueliangwan",
  "name": "瑞虹天地月亮湾",
  "district": "虹口区",
  "area": "瑞虹",
  "address": "瑞虹路188号",
  "lat": 31.26,
  "lng": 121.486,
  "price": "以现场公示为准",
  "cap": "",
  "free": [
   "21:00-次日2:00免费停车"
  ],
  "points": [],
  "charge": [
   "设有公共快充桩，充电优惠以运营商为准"
  ],
  "promos": [
   {
    "when": "夜间",
    "text": "21:00-次日2:00 免费停车"
   }
  ],
  "flags": [
   "free",
   "night"
  ],
  "rating": 4.4,
  "ratingCount": 62,
  "reviews": [
   {
    "user": "虹口居民",
    "date": "2026-10-13",
    "rating": 4,
    "text": "21点后免费停车到次日2点，看演出很实用。"
   }
  ],
  "source": "嘉兴路街道充电地图（澎湃新闻）",
  "updated": "2026-09-15",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "shangbin",
  "name": "上滨生活广场",
  "district": "虹口区",
  "area": "北外滩",
  "address": "东大名路687号",
  "lat": 31.25,
  "lng": 121.49,
  "price": "以现场公示为准",
  "cap": "",
  "free": [],
  "points": [],
  "charge": [
   "快充达到最低额度可免2小时停车费"
  ],
  "promos": [
   {
    "when": "充电",
    "text": "快充达最低额度免停2小时"
   }
  ],
  "flags": [
   "charging"
  ],
  "rating": 4.3,
  "ratingCount": 38,
  "reviews": [
   {
    "user": "电车小陈",
    "date": "2026-09-29",
    "rating": 4,
    "text": "快充到最低额度免2小时，记得先在充电App绑车牌，不然不认。"
   }
  ],
  "source": "嘉兴路街道充电地图（澎湃新闻）",
  "updated": "2026-09-15",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "ikea",
  "name": "宜家家居（北蔡商场）",
  "district": "浦东新区",
  "area": "北蔡",
  "address": "沪南路5500号",
  "lat": 31.19,
  "lng": 121.57,
  "price": "前3小时免费，之后首小时5元",
  "cap": "24小时封顶40元",
  "free": [
   "前3小时免费停车（无消费门槛）"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "不限",
    "text": "前3小时免费，之后首小时5元、2.5元/半小时"
   }
  ],
  "flags": [
   "free"
  ],
  "rating": 4.6,
  "ratingCount": 89,
  "reviews": [
   {
    "user": "I***a",
    "date": "2026-10-04",
    "rating": 5,
    "text": "前3小时免费，买完家具吃个饭刚好；超时也不贵。"
   }
  ],
  "source": "IKEA 官方规则（2026）",
  "updated": "2026-09-10",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "xinjia",
  "name": "新嘉中心",
  "district": "浦东新区",
  "area": "金桥",
  "address": "张杨北路（近巨峰路）",
  "lat": 31.28,
  "lng": 121.58,
  "price": "以现场公示为准",
  "cap": "",
  "free": [
   "会员可享4小时免费停车（开业活动，以现场为准）"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "限时",
    "text": "会员4小时免费（开业活动，近2000个车位）"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 4.3,
  "ratingCount": 22,
  "reviews": [],
  "source": "上观新闻（2026）",
  "updated": "2026-07-05",
  "verified": false,
  "coord": "wgs"
 },
 {
  "id": "pr0",
  "name": "1号线富锦路P+R停车场",
  "district": "宝山区",
  "area": "P+R换乘",
  "address": "杨北路1号",
  "lat": 31.405,
  "lng": 121.423,
  "price": "5元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 5元/次·天（100个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr1",
  "name": "1号线汶水路站P+R停车库",
  "district": "静安区",
  "area": "P+R换乘",
  "address": "共和新路3070号",
  "lat": 31.286,
  "lng": 121.457,
  "price": "10元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 10元/次·天（370个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr2",
  "name": "1号线外环路站P+R停车场",
  "district": "闵行区",
  "area": "P+R换乘",
  "address": "梅陇西路外环路地铁站南出口",
  "lat": 31.1355,
  "lng": 121.399,
  "price": "10元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 10元/次·天（100个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr3",
  "name": "2号线淞虹路站P+R停车库",
  "district": "长宁区",
  "area": "P+R换乘",
  "address": "金钟路631弄3号",
  "lat": 31.22,
  "lng": 121.355,
  "price": "10元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 10元/次·天（293个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr4",
  "name": "2号线唐镇站P+R停车库",
  "district": "浦东新区",
  "area": "P+R换乘",
  "address": "高科东路777弄1-20号",
  "lat": 31.212,
  "lng": 121.655,
  "price": "10元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 10元/次·天（97个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr5",
  "name": "3号线江杨北路站P+R停车场",
  "district": "宝山区",
  "area": "P+R换乘",
  "address": "江杨北路1801号",
  "lat": 31.39,
  "lng": 121.43,
  "price": "5元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 5元/次·天（96个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr7",
  "name": "5号线萧塘站P+R停车场",
  "district": "奉贤区",
  "area": "P+R换乘",
  "address": "北虹路沪杭公路西南侧70米",
  "lat": 30.945,
  "lng": 121.455,
  "price": "8元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 8元/次·天（126个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr8",
  "name": "5号线剑川路站P+R停车库",
  "district": "闵行区",
  "area": "P+R换乘",
  "address": "剑川路1000号",
  "lat": 31.025,
  "lng": 121.43,
  "price": "12元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 12元/次·天（180个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr9",
  "name": "7号线美兰湖站P+R停车库",
  "district": "宝山区",
  "area": "P+R换乘",
  "address": "罗芬路1088号",
  "lat": 31.41,
  "lng": 121.36,
  "price": "5元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 5元/次·天（499个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr11",
  "name": "7号线大场镇站P+R停车库",
  "district": "宝山区",
  "area": "P+R换乘",
  "address": "沪太路1899号",
  "lat": 31.32,
  "lng": 121.4,
  "price": "10元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 10元/次·天（720个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr12",
  "name": "8号线沈杜公路站P+R停车库",
  "district": "闵行区",
  "area": "P+R换乘",
  "address": "沈杜公路3900号",
  "lat": 31.055,
  "lng": 121.51,
  "price": "10元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 10元/次·天（496个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr13",
  "name": "8号线芦恒路站P+R停车场",
  "district": "闵行区",
  "area": "P+R换乘",
  "address": "浦星公路569号",
  "lat": 31.125,
  "lng": 121.508,
  "price": "10元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 10元/次·天（500个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr14",
  "name": "9号线松江大学城站P+R停车库",
  "district": "松江区",
  "area": "P+R换乘",
  "address": "嘉松南路1665号-4",
  "lat": 31.035,
  "lng": 121.23,
  "price": "5元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 5元/次·天（331个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr16",
  "name": "9号线九亭站P+R停车库",
  "district": "松江区",
  "area": "P+R换乘",
  "address": "尚亭路75弄1-3号",
  "lat": 31.14,
  "lng": 121.3,
  "price": "12元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 12元/次·天（295个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr18",
  "name": "11号线安亭站P+R停车库",
  "district": "嘉定区",
  "area": "P+R换乘",
  "address": "墨玉南路1077号地下一层",
  "lat": 31.29,
  "lng": 121.16,
  "price": "5元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 5元/次·天（200个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr19",
  "name": "11号线嘉定北站P+R停车库",
  "district": "嘉定区",
  "area": "P+R换乘",
  "address": "皇庆路陈家山路交叉口",
  "lat": 31.39,
  "lng": 121.24,
  "price": "8元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 8元/次·天（175个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr20",
  "name": "11号线嘉定西站P+R停车库",
  "district": "嘉定区",
  "area": "P+R换乘",
  "address": "柳梁路北侧",
  "lat": 31.375,
  "lng": 121.23,
  "price": "5元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 5元/次·天（67个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr21",
  "name": "11号线嘉定新城站P+R停车库",
  "district": "嘉定区",
  "area": "P+R换乘",
  "address": "胜辛路426号",
  "lat": 31.36,
  "lng": 121.25,
  "price": "10元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 10元/次·天（504个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr23",
  "name": "11号线南翔站P+R停车库",
  "district": "嘉定区",
  "area": "P+R换乘",
  "address": "真南路4368弄4号",
  "lat": 31.3,
  "lng": 121.32,
  "price": "10元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 10元/次·天（180个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr24",
  "name": "16号线周浦东站P+R停车库",
  "district": "浦东新区",
  "area": "P+R换乘",
  "address": "祝家港路1192号",
  "lat": 31.11,
  "lng": 121.61,
  "price": "12元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 12元/次·天（520个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr25",
  "name": "17号线漕盈路站P+R停车库",
  "district": "青浦区",
  "area": "P+R换乘",
  "address": "盈港路1666弄33、36号",
  "lat": 31.16,
  "lng": 121.1,
  "price": "5元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 5元/次·天（228个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr26",
  "name": "17号线嘉松中路站P+R停车库",
  "district": "青浦区",
  "area": "P+R换乘",
  "address": "盈港东路3688号",
  "lat": 31.2,
  "lng": 121.22,
  "price": "8元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 8元/次·天（100个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr27",
  "name": "金山铁路金山卫站P+R停车场",
  "district": "金山区",
  "area": "P+R换乘",
  "address": "同凯路南进场路",
  "lat": 30.74,
  "lng": 121.34,
  "price": "5元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 5元/次·天（526个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr28",
  "name": "金山铁路金山园区站P+R停车场",
  "district": "金山区",
  "area": "P+R换乘",
  "address": "金山园区站",
  "lat": 30.78,
  "lng": 121.29,
  "price": "5元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 5元/次·天（102个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr29",
  "name": "金山铁路亭林站P+R停车场",
  "district": "金山区",
  "area": "P+R换乘",
  "address": "近南亭公路5033号",
  "lat": 30.8,
  "lng": 121.32,
  "price": "5元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 5元/次·天（172个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr30",
  "name": "5号线环城东路站P+R停车库",
  "district": "奉贤区",
  "area": "P+R换乘",
  "address": "航南公路5639号",
  "lat": 30.93,
  "lng": 121.51,
  "price": "8元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 8元/次·天（100个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "pr31",
  "name": "15号线紫竹高新区站P+R停车库",
  "district": "闵行区",
  "area": "P+R换乘",
  "address": "东川路555号",
  "lat": 31.01,
  "lng": 121.45,
  "price": "12元/次·天",
  "cap": "需公共交通卡换乘轨道享优惠",
  "free": [],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "换乘",
    "text": "P+R换乘停车 12元/次·天（300个车位），须同一张公共交通卡停放并换乘轨道"
   }
  ],
  "flags": [
   "pr"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海市交通委 P+R 收费标准（2026-08）",
  "updated": "2026-08-13",
  "verified": true,
  "coord": "wgs"
 },
 {
  "id": "lavenue",
  "name": "尚嘉中心 L'Avenue 停车场",
  "district": "长宁区",
  "area": "虹桥天山",
  "address": "仙霞路 99 号",
  "lat": 31.2088,
  "lng": 121.4042,
  "coord": "wgs",
  "price": "以现场公示为准（参与长宁停车券抵扣）",
  "cap": "",
  "free": [
   "参与「长宁停车券」跨商场互认：2026-11-28 至 2027-01-03 的法定节假日与双休日，商圈内任意消费可领 30 元停车券",
   "同商圈可用：尚嘉中心 / 虹桥南丰城 / 金虹桥国际中心 / 汇金百货虹桥店 / 巴黎春天（天山店）/ 古北国际财富中心 / 虹桥天都 / 晶耀虹桥商务广场",
   "每人每天限领 1 次，单次停车限用 1 张，超出部分自付"
  ],
  "points": [],
  "charge": [],
  "promos": [
   {
    "when": "周末及节假日",
    "text": "支付宝首页搜「长宁停车券」，消费任意金额领 30 元停车券，通过上海停车小程序自动抵扣"
   }
  ],
  "flags": [
   "free",
   "holiday"
  ],
  "rating": 0,
  "ratingCount": 0,
  "reviews": [],
  "source": "上海本地宝 · 长宁停车券领券指南",
  "source_name": "上海本地宝 · 2026 年长宁区停车券领券指南",
  "source_url": "http://sh.bendibao.com/youhui/2026114/310215.shtm",
  "source_note": "本地宝 2026-11-04 转上海长宁发布（核对 2026-11-27）；坐标为虹桥天山商圈近似位置，以现场为准",
  "updated": "2026-11-27",
  "verified": false,
  "open_hours": "10:00-22:00",
  "operator": "尚嘉中心"
 }
];

const PR_LOTS = [];

/* 热门地标（用于“按指定地点附近搜索”） */
const LANDMARKS = [
 {
  "name": "人民广场",
  "lat": 31.2304,
  "lng": 121.4737
 },
 {
  "name": "静安寺",
  "lat": 31.2237,
  "lng": 121.4457
 },
 {
  "name": "南京东路",
  "lat": 31.2354,
  "lng": 121.479
 },
 {
  "name": "外滩",
  "lat": 31.2397,
  "lng": 121.49
 },
 {
  "name": "陆家嘴",
  "lat": 31.2397,
  "lng": 121.501
 },
 {
  "name": "徐家汇",
  "lat": 31.195,
  "lng": 121.437
 },
 {
  "name": "新天地",
  "lat": 31.22,
  "lng": 121.475
 },
 {
  "name": "五角场",
  "lat": 31.303,
  "lng": 121.515
 },
 {
  "name": "中山公园",
  "lat": 31.221,
  "lng": 121.42
 },
 {
  "name": "虹桥火车站",
  "lat": 31.195,
  "lng": 121.32
 },
 {
  "name": "前滩",
  "lat": 31.157,
  "lng": 121.483
 },
 {
  "name": "七宝",
  "lat": 31.155,
  "lng": 121.35
 },
 {
  "name": "莘庄",
  "lat": 31.112,
  "lng": 121.386
 },
 {
  "name": "迪士尼度假区",
  "lat": 31.144,
  "lng": 121.657
 },
 {
  "name": "世纪公园",
  "lat": 31.22,
  "lng": 121.55
 },
 {
  "name": "瑞虹天地",
  "lat": 31.26,
  "lng": 121.486
 },
 {
  "name": "长风公园",
  "lat": 31.225,
  "lng": 121.395
 },
 {
  "name": "松江大学城",
  "lat": 31.035,
  "lng": 121.23
 }
];
