// 全局规则：对所有应用生效（受 disableIfAppGroupMatch 等约束）。
export default [
  {
    "key": 0,
    "name": "开屏广告-全局",
    "desc": "关闭打开应用时的开屏广告",
    "fastQuery": true,
    "matchTime": 8000,
    "actionMaximum": 2,
    "actionCd": 800,
    "resetMatch": "app",
    "rules": [
      {
        "key": 0,
        "name": "关闭打开应用时的开屏广告",
        "anyMatches": [
          "[text*=\"跳过\"][text.length<10][width<500 && height<300][visibleToUser=true]",
          "[text*=\"跳過\"][text.length<10][width<500 && height<300][visibleToUser=true]",
          "[desc*=\"跳过\"][desc.length<10][width<500 && height<300][visibleToUser=true]",
          "[desc*=\"跳過\"][desc.length<10][width<500 && height<300][visibleToUser=true]",
          "[text=\"关闭广告\"][visibleToUser=true]",
          "[desc=\"关闭广告\"][visibleToUser=true]",
          "[id$=\"tt_splash_skip_btn\"][visibleToUser=true]",
          "[vid=\"count_down\"][text*=\"跳过\"][visibleToUser=true]",
          "[vid*=\"splash_skip\"][visibleToUser=true]",
          "[vid*=\"skip_ad\"][visibleToUser=true]",
          "[vid=\"skip_btn\"][visibleToUser=true]",
          "[vid=\"tv_skip\"][visibleToUser=true]",
          "[vid=\"iv_skip\"][visibleToUser=true]",
          "[vid=\"btn_skip\"][visibleToUser=true]",
          "[vid=\"ad_skip\"][visibleToUser=true]",
          "@[clickable=true][childCount<2][width<300 && height<200][visibleToUser=true] - [text=\"互动广告\"][visibleToUser=true]",
          "[text~=\"(?is).*skip.*\"][text.length<12][width<500 && height<300][visibleToUser=true]",
          "[desc~=\"(?is).*skip.*\"][desc.length<12][width<500 && height<300][visibleToUser=true]"
        ],
        "excludeMatches": "([text*=\"搜索\" || text=\"历史记录\" || text=\"书签\"][text.length<10][visibleToUser=true])"
      }
    ],
    "order": -10,
    "disableIfAppGroupMatch": "开屏广告",
    "forcedTime": 8000,
    "priorityTime": 8000,
    "actionCdKey": 0,
    "actionMaximumKey": 0
  },
  {
    "key": 1,
    "name": "更新提示-全局",
    "desc": "关闭更新提示",
    "fastQuery": true,
    "matchTime": 15000,
    "actionMaximum": 1,
    "actionCd": 800,
    "resetMatch": "app",
    "rules": [
      {
        "key": 0,
        "name": "关闭更新提示",
        "anyMatches": [
          "[text=\"稍后再说\"][visibleToUser=true]",
          "@[text=\"以后再说\"][visibleToUser=true]",
          "[text=\"暂不更新\"][visibleToUser=true]",
          "[text=\"下次再说\"][visibleToUser=true]",
          "@[text=\"取消\"][visibleToUser=true] < * > [text*=\"更新\"][visibleToUser=true]"
        ],
        "excludeMatches": "([text=\"确认支付\" || text=\"立即支付\" || text=\"确认转账\" || text=\"确认还款\" || text=\"提交订单\" || text=\"确认订单\" || text=\"同意并继续\" || text=\"阅读并同意\"][visibleToUser=true])"
      }
    ],
    "order": -9
  },
  {
    "key": 2,
    "name": "青少年模式-全局",
    "desc": "关闭青少年模式提示",
    "fastQuery": true,
    "matchTime": 15000,
    "actionMaximum": 1,
    "actionCd": 800,
    "resetMatch": "app",
    "rules": [
      {
        "key": 0,
        "name": "关闭青少年模式提示",
        "anyMatches": [
          "@[text=\"我知道了\"][visibleToUser=true] < * > [text*=\"青少年\"][visibleToUser=true]",
          "@[text=\"知道了\"][visibleToUser=true] < * > [text*=\"未成年\"][visibleToUser=true]",
          "@[text=\"关闭\"][visibleToUser=true] < * > [text*=\"青少年模式\"][visibleToUser=true]",
          "@[desc=\"关闭\"][visibleToUser=true] < * > [text*=\"青少年\"][visibleToUser=true]"
        ]
      }
    ],
    "order": -8
  },
  {
    "key": 3,
    "name": "通知提示-全局",
    "desc": "关闭通知开启提示",
    "fastQuery": true,
    "matchTime": 15000,
    "actionMaximum": 1,
    "actionCd": 800,
    "resetMatch": "app",
    "rules": [
      {
        "key": 0,
        "name": "关闭通知开启提示",
        "anyMatches": [
          "[text=\"暂不开启\"][visibleToUser=true]",
          "[text=\"以后开启\"][visibleToUser=true]",
          "@[text=\"暂不\"][visibleToUser=true] < * > [text*=\"通知\"][visibleToUser=true]",
          "@[text=\"以后再说\"][visibleToUser=true] < * > [text*=\"通知\"][visibleToUser=true]",
          "@[text=\"不开启\"][visibleToUser=true] < * > [text*=\"通知\"][visibleToUser=true]",
          "@[desc=\"关闭\"][visibleToUser=true] < * > [text*=\"开启通知\"][visibleToUser=true]"
        ]
      }
    ],
    "order": -7
  },
  {
    "key": 4,
    "name": "评价提示-全局",
    "desc": "关闭评价提示",
    "fastQuery": true,
    "matchTime": 15000,
    "actionMaximum": 1,
    "actionCd": 800,
    "resetMatch": "app",
    "rules": [
      {
        "key": 0,
        "name": "关闭评价提示",
        "anyMatches": [
          "[text=\"暂不评价\"][visibleToUser=true]",
          "@[text=\"以后再说\"][visibleToUser=true] < * > [text*=\"评价\"][visibleToUser=true]",
          "@[text=\"不再提醒\"][visibleToUser=true] < * > [text*=\"好评\"][visibleToUser=true]",
          "[text=\"残忍拒绝\"][visibleToUser=true]"
        ]
      }
    ],
    "order": -6
  }
];
