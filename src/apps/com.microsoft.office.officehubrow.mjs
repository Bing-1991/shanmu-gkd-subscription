// Microsoft 365 (com.microsoft.office.officehubrow)
export default {
  "id": "com.microsoft.office.officehubrow",
  "name": "Microsoft 365",
  "groups": [
    {
      "key": 0,
      "name": "开屏广告-通用跳过",
      "desc": "点击跳过开屏广告",
      "fastQuery": true,
      "matchTime": 8000,
      "actionMaximum": 2,
      "actionCd": 800,
      "resetMatch": "app",
      "rules": [
        {
          "key": 0,
          "name": "点击跳过开屏广告",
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
      ]
    },
    {
      "key": 1,
      "name": "全屏广告-关闭弹窗",
      "desc": "关闭全屏/插屏弹窗广告",
      "fastQuery": true,
      "matchTime": 30000,
      "actionMaximum": 3,
      "actionCd": 800,
      "resetMatch": "app",
      "rules": [
        {
          "key": 0,
          "name": "关闭全屏/插屏弹窗广告",
          "anyMatches": [
            "[desc=\"关闭\"][clickable=true][visibleToUser=true]",
            "[desc*=\"关闭广告\"][visibleToUser=true]",
            "[desc*=\"关闭弹窗\"][visibleToUser=true]",
            "[text=\"关闭广告\"][visibleToUser=true]",
            "[text=\"关闭弹窗\"][visibleToUser=true]",
            "[text=\"不感兴趣\"][visibleToUser=true]",
            "[id$=\"/nativeclose\"][visibleToUser=true]",
            "[vid*=\"close_ad\"][visibleToUser=true]",
            "[vid=\"iv_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"img_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"btn_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"closeIv\"][clickable=true][visibleToUser=true]"
          ],
          "excludeMatches": "([text=\"确认支付\" || text=\"立即支付\" || text=\"确认转账\" || text=\"确认还款\" || text=\"提交订单\" || text=\"确认订单\" || text=\"同意并继续\" || text=\"阅读并同意\"][visibleToUser=true])"
        }
      ]
    },
    {
      "key": 2,
      "name": "更新提示-稍后处理",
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
      ]
    },
    {
      "key": 3,
      "name": "青少年模式-我知道了",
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
      ]
    },
    {
      "key": 4,
      "name": "通知提示-暂不开启",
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
      ]
    },
    {
      "key": 5,
      "name": "评价提示-暂不评价",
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
      ]
    },
    {
      "key": 6,
      "name": "权限提示-拒绝非必要",
      "desc": "拒绝权限请求（默认关，谨慎开启）",
      "fastQuery": true,
      "matchTime": 15000,
      "actionMaximum": 1,
      "actionCd": 800,
      "resetMatch": "app",
      "rules": [
        {
          "key": 0,
          "name": "拒绝权限请求（默认关，谨慎开启）",
          "anyMatches": [
            "@[text=\"拒绝\"][visibleToUser=true] < * > [text*=\"权限\"][visibleToUser=true]",
            "[text=\"暂不允许\"][visibleToUser=true]",
            "@[text=\"不允许\"][visibleToUser=true] < * > [text*=\"权限\"][visibleToUser=true]"
          ],
          "excludeMatches": "([text=\"确认支付\" || text=\"立即支付\" || text=\"确认转账\" || text=\"确认还款\" || text=\"提交订单\" || text=\"确认订单\" || text=\"同意并继续\" || text=\"阅读并同意\"][visibleToUser=true])"
        }
      ]
    },
    {
      "key": 7,
      "name": "局部广告-关闭广告",
      "desc": "关闭局部广告入口",
      "fastQuery": true,
      "matchTime": 30000,
      "actionMaximum": 3,
      "actionCd": 800,
      "resetMatch": "app",
      "rules": [
        {
          "key": 0,
          "name": "关闭局部广告入口",
          "anyMatches": [
            "[desc=\"关闭\"][clickable=true][visibleToUser=true]",
            "[desc*=\"关闭广告\"][visibleToUser=true]",
            "[desc*=\"关闭弹窗\"][visibleToUser=true]",
            "[text=\"关闭广告\"][visibleToUser=true]",
            "[text=\"关闭弹窗\"][visibleToUser=true]",
            "[text=\"不感兴趣\"][visibleToUser=true]",
            "[id$=\"/nativeclose\"][visibleToUser=true]",
            "[vid*=\"close_ad\"][visibleToUser=true]",
            "[vid=\"iv_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"img_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"btn_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"closeIv\"][clickable=true][visibleToUser=true]"
          ],
          "excludeMatches": "([text=\"确认支付\" || text=\"立即支付\" || text=\"确认转账\" || text=\"确认还款\" || text=\"提交订单\" || text=\"确认订单\" || text=\"同意并继续\" || text=\"阅读并同意\"][visibleToUser=true])"
        }
      ]
    },
    {
      "key": 8,
      "name": "分段广告-关闭广告",
      "desc": "关闭分段/信息流广告",
      "fastQuery": true,
      "matchTime": 30000,
      "actionMaximum": 3,
      "actionCd": 800,
      "resetMatch": "app",
      "rules": [
        {
          "key": 0,
          "name": "关闭分段/信息流广告",
          "anyMatches": [
            "[desc=\"关闭\"][clickable=true][visibleToUser=true]",
            "[desc*=\"关闭广告\"][visibleToUser=true]",
            "[desc*=\"关闭弹窗\"][visibleToUser=true]",
            "[text=\"关闭广告\"][visibleToUser=true]",
            "[text=\"关闭弹窗\"][visibleToUser=true]",
            "[text=\"不感兴趣\"][visibleToUser=true]",
            "[id$=\"/nativeclose\"][visibleToUser=true]",
            "[vid*=\"close_ad\"][visibleToUser=true]",
            "[vid=\"iv_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"img_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"btn_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"closeIv\"][clickable=true][visibleToUser=true]"
          ],
          "excludeMatches": "([text=\"确认支付\" || text=\"立即支付\" || text=\"确认转账\" || text=\"确认还款\" || text=\"提交订单\" || text=\"确认订单\" || text=\"同意并继续\" || text=\"阅读并同意\"][visibleToUser=true])"
        }
      ]
    },
    {
      "key": 9,
      "name": "其他-关闭弹窗",
      "desc": "关闭其他弹窗",
      "fastQuery": true,
      "matchTime": 20000,
      "actionMaximum": 2,
      "actionCd": 800,
      "resetMatch": "app",
      "rules": [
        {
          "key": 0,
          "name": "关闭其他弹窗",
          "anyMatches": [
            "[desc=\"关闭\"][clickable=true][visibleToUser=true]",
            "[desc*=\"关闭广告\"][visibleToUser=true]",
            "[desc*=\"关闭弹窗\"][visibleToUser=true]",
            "[text=\"关闭广告\"][visibleToUser=true]",
            "[text=\"关闭弹窗\"][visibleToUser=true]",
            "[text=\"不感兴趣\"][visibleToUser=true]",
            "[id$=\"/nativeclose\"][visibleToUser=true]",
            "[vid*=\"close_ad\"][visibleToUser=true]",
            "[vid=\"iv_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"img_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"btn_close\"][clickable=true][visibleToUser=true]",
            "[vid=\"closeIv\"][clickable=true][visibleToUser=true]"
          ],
          "excludeMatches": "([text=\"确认支付\" || text=\"立即支付\" || text=\"确认转账\" || text=\"确认还款\" || text=\"提交订单\" || text=\"确认订单\" || text=\"同意并继续\" || text=\"阅读并同意\"][visibleToUser=true])"
        }
      ]
    }
  ]
};
