# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testcase2_SELL.spec.ts >> Login & TradePage scenarios >> Order Type STOP LIMIT - SELL SL greater than Price and TP less than Stop Limit Price
- Location: tests\testcase2_SELL.spec.ts:79:3

# Error details

```
Error: Order rejected after confirm: Invalid Price submitted.
```

# Page snapshot

```yaml
- generic [ref=f2e2]:
  - generic [ref=f2e5]:
    - generic [ref=f2e7]:
      - generic [ref=f2e8]:
        - img "COMPANY_LOGO" [ref=f2e10]
        - generic [ref=f2e13]:
          - button [ref=f2e14] [cursor=pointer]
          - textbox "Symbol / Name" [ref=f2e18]
      - generic [ref=f2e19]:
        - button "Manage Funds" [ref=f2e21] [cursor=pointer]
        - button "Try Demo on Mobile" [ref=f2e27] [cursor=pointer]
        - generic [ref=f2e35] [cursor=pointer]:
          - generic [ref=f2e36]:
            - generic [ref=f2e37]: Equity
            - generic [ref=f2e38]: $1,009,007.11
          - generic [ref=f2e39]:
            - generic [ref=f2e40]: Profit/Loss
            - generic [ref=f2e41]: +$1,005.00
          - generic [ref=f2e44]:
            - generic [ref=f2e45]: Margin Level
            - generic [ref=f2e46]: 7,867.23%
        - generic [ref=f2e52] [cursor=pointer]:
          - generic [ref=f2e53]: C
          - generic [ref=f2e55]:
            - generic [ref=f2e56]: Chuong Nguyen
            - generic [ref=f2e60]: DEMO
        - generic [ref=f2e61]:
          - generic [ref=f2e63] [cursor=pointer]
          - generic [ref=f2e68] [cursor=pointer]
          - generic [ref=f2e75] [cursor=pointer]
    - generic [ref=f2e80]:
      - generic [ref=f2e82]:
        - generic [ref=f2e83] [cursor=pointer]: Trade
        - generic [ref=f2e89] [cursor=pointer]: Markets
        - generic [ref=f2e94] [cursor=pointer]: Assets
        - generic [ref=f2e99] [cursor=pointer]: Signal
        - generic [ref=f2e104] [cursor=pointer]: News
        - generic [ref=f2e109] [cursor=pointer]: Calendar
        - generic [ref=f2e114] [cursor=pointer]: Learn
        - generic [ref=f2e119] [cursor=pointer]: Copy Trade
      - generic [ref=f2e125]:
        - generic [ref=f2e126]:
          - generic [ref=f2e133]:
            - generic [ref=f2e134]: "AQX Announcement: :"
            - text: Welcome to AQX Trader!
          - generic [ref=f2e135]: "Server Time : 2026-12-15 10:10:05"
        - generic [ref=f2e136]:
          - generic [ref=f2e137]:
            - generic [ref=f2e138]:
              - generic [ref=f2e140]:
                - generic [ref=f2e141]:
                  - generic [ref=f2e144]:
                    - generic [ref=f2e145] [cursor=pointer]: All
                    - generic [ref=f2e146] [cursor=pointer]: Favorites
                    - generic [ref=f2e147] [cursor=pointer]: Top Picks
                    - generic [ref=f2e148] [cursor=pointer]: Top Gainers
                    - generic [ref=f2e149] [cursor=pointer]: Top Losers
                  - generic [ref=f2e150] [cursor=pointer]
                - generic [ref=f2e154]:
                  - generic [ref=f2e155]: Symbol
                  - generic [ref=f2e157]: Last Price | Spread
                  - generic [ref=f2e159]: Chg %
                - generic [ref=f2e163]:
                  - generic [ref=f2e165] [cursor=pointer]:
                    - generic [ref=f2e166]:
                      - generic [ref=f2e167]: XAGUSD
                      - generic [ref=f2e169]: Silver vs US Dollar
                    - generic [ref=f2e174]:
                      - generic [ref=f2e175]: "42.776"
                      - generic [ref=f2e177]: "0.020"
                    - generic [ref=f2e179]:
                      - generic [ref=f2e180]: CMD
                      - generic [ref=f2e187]: +1.96%
                  - generic [ref=f2e191] [cursor=pointer]:
                    - generic [ref=f2e192]:
                      - generic [ref=f2e193]: XAUUSD
                      - generic [ref=f2e195]: Gold vs Dollar
                    - generic [ref=f2e200]:
                      - generic [ref=f2e201]: 3,704.68
                      - generic [ref=f2e203]: "0.22"
                    - generic [ref=f2e205]:
                      - generic [ref=f2e206]: CMD
                      - generic [ref=f2e213]: +1.08%
                  - generic [ref=f2e217] [cursor=pointer]:
                    - generic [ref=f2e218]:
                      - generic [ref=f2e219]: XTIUSD
                      - generic [ref=f2e221]: WTI Crude Oil (min 0.01)
                    - generic [ref=f2e226]:
                      - generic [ref=f2e227]: "77.250"
                      - generic [ref=f2e229]: "0.036"
                    - generic [ref=f2e231]:
                      - generic [ref=f2e232]: CMD
                      - generic [ref=f2e239]: +0.71%
                  - generic [ref=f2e243] [cursor=pointer]:
                    - generic [ref=f2e244]:
                      - generic [ref=f2e245]: EURAUD
                      - generic [ref=f2e247]: Euro vs Australian Dollar
                    - generic [ref=f2e252]:
                      - generic [ref=f2e253]: "1.66290"
                      - generic [ref=f2e255]: "0.00100"
                    - generic [ref=f2e257]:
                      - generic [ref=f2e258]: FX
                      - generic [ref=f2e265]: +0.62%
                  - generic [ref=f2e269] [cursor=pointer]:
                    - generic [ref=f2e270]:
                      - generic [ref=f2e271]: UKOIL
                      - generic [ref=f2e273]: Brent Crude Oil (min 0.01)
                    - generic [ref=f2e278]:
                      - generic [ref=f2e279]: "83.912"
                      - generic [ref=f2e281]: "0.040"
                    - generic [ref=f2e283]:
                      - generic [ref=f2e284]: CMD
                      - generic [ref=f2e291]: +0.50%
                  - generic [ref=f2e295] [cursor=pointer]:
                    - generic [ref=f2e296]:
                      - generic [ref=f2e297]: NZDJPY
                      - generic [ref=f2e299]: New Zealand Dollar vs Japanese Yen
                    - generic [ref=f2e304]:
                      - generic [ref=f2e305]: "86.567"
                      - generic [ref=f2e307]: "0.023"
                    - generic [ref=f2e309]:
                      - generic [ref=f2e310]: FX
                      - generic [ref=f2e317]: +0.43%
                  - generic [ref=f2e321] [cursor=pointer]:
                    - generic [ref=f2e322]:
                      - generic [ref=f2e323]: USDCAD
                      - generic [ref=f2e325]: US Dollar vs Canadian Dollar
                    - generic [ref=f2e330]:
                      - generic [ref=f2e331]: "1.44175"
                      - generic [ref=f2e333]: "0.00040"
                    - generic [ref=f2e335]:
                      - generic [ref=f2e336]: FX
                      - generic [ref=f2e343]: +0.26%
                  - generic [ref=f2e347] [cursor=pointer]:
                    - generic [ref=f2e348]:
                      - generic [ref=f2e349]: USDSGD
                      - generic [ref=f2e351]: US Dollar vs Singapore Dollar
                    - generic [ref=f2e356]:
                      - generic [ref=f2e357]: "1.29989"
                      - generic [ref=f2e359]: "0.00025"
                    - generic [ref=f2e361]:
                      - generic [ref=f2e362]: FX
                      - generic [ref=f2e369]: +0.11%
                  - generic [ref=f2e373] [cursor=pointer]:
                    - generic [ref=f2e374]:
                      - generic [ref=f2e375]: NZDUSD
                      - generic [ref=f2e377]: New Zealand Dollar vs US Dollar
                    - generic [ref=f2e382]:
                      - generic [ref=f2e383]: "0.53497"
                      - generic [ref=f2e385]: "0.00021"
                    - generic [ref=f2e387]:
                      - generic [ref=f2e388]: FX
                      - generic [ref=f2e395]: +0.08%
                  - generic [ref=f2e399] [cursor=pointer]:
                    - generic [ref=f2e400]:
                      - generic [ref=f2e401]: CHFJPY
                      - generic [ref=f2e403]: Swiss Frank vs Japanese Yen
                    - generic [ref=f2e408]:
                      - generic [ref=f2e409]: "186.736"
                      - generic [ref=f2e411]: "0.060"
                    - generic [ref=f2e413]:
                      - generic [ref=f2e414]: FX
                      - generic [ref=f2e421]: +0.05%
              - generic [ref=f2e424]:
                - generic [ref=f2e425]:
                  - generic [ref=f2e427]:
                    - generic [ref=f2e428]:
                      - generic [ref=f2e429]: XAGUSD
                      - generic [ref=f2e430]: Silver vs US Dollar
                    - generic [ref=f2e431]:
                      - generic [ref=f2e432]: Last Price
                      - generic [ref=f2e433]: "42.776"
                    - generic [ref=f2e439]:
                      - generic [ref=f2e440]:
                        - generic [ref=f2e441]: Chg (%)
                        - generic [ref=f2e442] [cursor=pointer]
                      - generic [ref=f2e448]: +1.96%
                    - generic [ref=f2e450]:
                      - generic [ref=f2e451]: Spread
                      - generic [ref=f2e453]: "0.020"
                    - generic [ref=f2e454]:
                      - generic [ref=f2e455]: 24hr High
                      - generic [ref=f2e457]: "42.985"
                    - generic [ref=f2e458]:
                      - generic [ref=f2e459]: 24hr Low
                      - generic [ref=f2e461]: "41.783"
                  - generic [ref=f2e462]:
                    - button [ref=f2e463] [cursor=pointer]
                    - button [ref=f2e467] [cursor=pointer]
                - generic [ref=f2e471]:
                  - generic [ref=f2e472]:
                    - generic [ref=f2e473]:
                      - generic [ref=f2e474]:
                        - generic [ref=f2e475] [cursor=pointer]: 1m
                        - generic [ref=f2e477] [cursor=pointer]: 5m
                        - generic [ref=f2e479] [cursor=pointer]: 15m
                        - generic [ref=f2e481] [cursor=pointer]: 30m
                        - generic [ref=f2e483] [cursor=pointer]: 1H
                        - generic [ref=f2e485] [cursor=pointer]: 4H
                        - generic [ref=f2e487] [cursor=pointer]: 1D
                        - generic [ref=f2e489] [cursor=pointer]: 1W
                        - generic [ref=f2e491] [cursor=pointer]: 1M
                        - generic [ref=f2e494] [cursor=pointer]
                      - generic [ref=f2e500] [cursor=pointer]
                      - generic [ref=f2e510]: Indicator
                    - generic [ref=f2e517]:
                      - generic [ref=f2e518]:
                        - generic [ref=f2e519] [cursor=pointer]: Original
                        - generic [ref=f2e521] [cursor=pointer]: Trading View
                      - generic [ref=f2e524] [cursor=pointer]
                      - generic [ref=f2e528] [cursor=pointer]
                  - generic [ref=f2e534]:
                    - generic [ref=f2e536] [cursor=pointer]
                    - generic [ref=f2e540]:
                      - generic [ref=f2e541]:
                        - generic "Trend Line" [ref=f2e542] [cursor=pointer]
                        - generic "Vertical Line" [ref=f2e547] [cursor=pointer]
                        - generic "Horizontal Line" [ref=f2e552] [cursor=pointer]
                        - generic "Cross Line" [ref=f2e557] [cursor=pointer]
                        - generic "Fibonacci Retracement" [ref=f2e563] [cursor=pointer]
                      - generic [ref=f2e570]:
                        - generic "Lock All" [ref=f2e571] [cursor=pointer]: lock_open
                        - generic "Toggle Visibility" [ref=f2e573] [cursor=pointer]: visibility
                        - generic "Delete All" [ref=f2e575] [cursor=pointer]: delete
                    - generic [ref=f2e578]:
                      - table [ref=f2e580]:
                        - row [ref=f2e581]:
                          - cell
                          - cell [ref=f2e582]
                          - cell [ref=f2e586]
                        - row [ref=f2e590]:
                          - cell
                          - cell [ref=f2e591]
                          - cell [ref=f2e595]
                      - generic [ref=f2e602]:
                        - generic [ref=f2e603]: Open 45.115
                        - generic [ref=f2e604]: High 46.760
                        - generic [ref=f2e605]: Low 45.105
                        - generic [ref=f2e606]: Close 45.492
                        - generic [ref=f2e607]: Chg% +0.008 (+0.836%)
                    - generic [ref=f2e609] [cursor=pointer]
                  - generic [ref=f2e614] [cursor=pointer]
            - generic [ref=f2e619]:
              - generic [ref=f2e621]:
                - generic [ref=f2e622]:
                  - generic [ref=f2e623] [cursor=pointer]: Open Positions (7)
                  - generic [ref=f2e624] [cursor=pointer]: Pending Orders (10)
                  - generic [ref=f2e625] [cursor=pointer]: Positions History
                  - generic [ref=f2e626] [cursor=pointer]: Orders & Deals
                - generic [ref=f2e628]:
                  - generic [ref=f2e629] [cursor=pointer]: Hide Other Symbols
                  - generic [ref=f2e636]: Bulk Close
                  - button "Summary" [ref=f2e643] [cursor=pointer]
                  - button "DD/MM/YYYY - DD/MM/YYYY" [ref=f2e650] [cursor=pointer]
                  - button "Filter" [ref=f2e657] [cursor=pointer]
                  - button [ref=f2e663] [cursor=pointer]
              - generic [ref=f2e670]:
                - generic [ref=f2e671]:
                  - generic [ref=f2e672]: Total
                  - generic [ref=f2e673]: "7"
                - generic [ref=f2e674]:
                  - generic [ref=f2e675]: Profit/Loss
                  - generic [ref=f2e676]: +1,010.00
              - table [ref=f2e680]:
                - rowgroup [ref=f2e681]:
                  - row [ref=f2e682]:
                    - columnheader "Open Date" [ref=f2e683]
                    - columnheader "Order No." [ref=f2e686]
                    - columnheader "Symbol" [ref=f2e689]
                    - columnheader "Type" [ref=f2e692]
                    - columnheader "Profit/Loss" [ref=f2e695]
                    - columnheader "ROI%" [ref=f2e698]
                    - columnheader "Volume" [ref=f2e701]
                    - columnheader "Units" [ref=f2e704]
                    - columnheader "Margin Used" [ref=f2e707]
                    - columnheader "Entry Price" [ref=f2e710]
                    - columnheader "Current Price" [ref=f2e713]
                    - columnheader "Take Profit" [ref=f2e716]
                    - columnheader "Stop Loss" [ref=f2e719]
                    - columnheader "Swap" [ref=f2e722]
                    - columnheader "Comment" [ref=f2e725]
                    - columnheader "Track" [ref=f2e728]
                    - columnheader "Edit" [ref=f2e731]
                    - columnheader "Share" [ref=f2e734]
                    - columnheader "Close" [ref=f2e737]
                - rowgroup [ref=f2e740]:
                  - row [ref=f2e741] [cursor=pointer]:
                    - cell "2026-12-15 09:59:06" [ref=f2e742]
                    - cell "3160864" [ref=f2e744]
                    - cell "XAGUSD" [ref=f2e746]
                    - cell "SELL" [ref=f2e748]
                    - cell "+123.00" [ref=f2e751]
                    - cell "+28.74%" [ref=f2e754]
                    - cell "0.2" [ref=f2e757]
                    - cell "1,000" [ref=f2e759]
                    - cell "429.19" [ref=f2e761]
                    - cell "42.919" [ref=f2e763]
                    - cell "42.796" [ref=f2e765]
                    - cell "8.583" [ref=f2e768]
                    - cell "47.208" [ref=f2e770]
                    - cell "--" [ref=f2e772]
                    - cell "wt|o:OHtTUoy8OzbiViclWdxg-D" [ref=f2e774]
                    - cell [ref=f2e776]:
                      - button [ref=f2e778]
                    - cell [ref=f2e783]:
                      - button [ref=f2e785]
                    - cell [ref=f2e789]:
                      - button [ref=f2e791]
                    - cell [ref=f2e796]:
                      - button [ref=f2e798]
                  - row [ref=f2e803] [cursor=pointer]:
                    - cell "2026-12-15 09:58:53" [ref=f2e804]
                    - cell "3160862" [ref=f2e806]
                    - cell "XAGUSD" [ref=f2e808]
                    - cell "BUY" [ref=f2e810]
                    - cell "-1,510.00" [ref=f2e813]
                    - cell "-35.30%" [ref=f2e816]
                    - cell "2" [ref=f2e819]
                    - cell "10,000" [ref=f2e821]
                    - cell "4,292.70" [ref=f2e823]
                    - cell "42.927" [ref=f2e825]
                    - cell "42.776" [ref=f2e827]
                    - cell "85.820" [ref=f2e830]
                    - cell "38.619" [ref=f2e832]
                    - cell "--" [ref=f2e834]
                    - cell "wt|o:8OJiEIhr_1Nsmdnr86NH-D" [ref=f2e836]
                    - cell [ref=f2e838]:
                      - button [ref=f2e840]
                    - cell [ref=f2e845]:
                      - button [ref=f2e847]
                    - cell [ref=f2e851]:
                      - button [ref=f2e853]
                    - cell [ref=f2e858]:
                      - button [ref=f2e860]
                  - row [ref=f2e865] [cursor=pointer]:
                    - cell "2026-12-15 09:30:46" [ref=f2e866]
                    - cell "3160858" [ref=f2e868]
                    - cell "XAGUSD" [ref=f2e870]
                    - cell "SELL" [ref=f2e872]
                    - cell "+86.00" [ref=f2e875]
                    - cell "+20.10%" [ref=f2e878]
                    - cell "0.2" [ref=f2e881]
                    - cell "1,000" [ref=f2e883]
                    - cell "428.82" [ref=f2e885]
                    - cell "42.882" [ref=f2e887]
                    - cell "42.796" [ref=f2e889]
                    - cell "8.577" [ref=f2e892]
                    - cell "47.171" [ref=f2e894]
                    - cell "--" [ref=f2e896]
                    - cell "wt|o:oabktQRJGpThiiXQxyzA-D" [ref=f2e898]
                    - cell [ref=f2e900]:
                      - button [ref=f2e902]
                    - cell [ref=f2e907]:
                      - button [ref=f2e909]
                    - cell [ref=f2e913]:
                      - button [ref=f2e915]
                    - cell [ref=f2e920]:
                      - button [ref=f2e922]
                  - row [ref=f2e927] [cursor=pointer]:
                    - cell "2026-12-15 09:30:21" [ref=f2e928]
                    - cell "3160857" [ref=f2e930]
                    - cell "XAGUSD" [ref=f2e932]
                    - cell "SELL" [ref=f2e934]
                    - cell "+81.00" [ref=f2e937]
                    - cell "+18.93%" [ref=f2e940]
                    - cell "0.2" [ref=f2e943]
                    - cell "1,000" [ref=f2e945]
                    - cell "428.77" [ref=f2e947]
                    - cell "42.877" [ref=f2e949]
                    - cell "42.796" [ref=f2e951]
                    - cell "8.577" [ref=f2e954]
                    - cell "47.171" [ref=f2e956]
                    - cell "--" [ref=f2e958]
                    - cell "wt|o:KtJHXDhpLWsbqL8Tmgrp-D" [ref=f2e960]
                    - cell [ref=f2e962]:
                      - button [ref=f2e964]
                    - cell [ref=f2e969]:
                      - button [ref=f2e971]
                    - cell [ref=f2e975]:
                      - button [ref=f2e977]
                    - cell [ref=f2e982]:
                      - button [ref=f2e984]
                  - row [ref=f2e989] [cursor=pointer]:
                    - cell "2026-12-15 09:24:46" [ref=f2e990]
                    - cell "3160856" [ref=f2e992]
                    - cell "XAGUSD" [ref=f2e994]
                    - cell "SELL" [ref=f2e996]
                    - cell "+118.00" [ref=f2e999]
                    - cell "+27.57%" [ref=f2e1002]
                    - cell "0.2" [ref=f2e1005]
                    - cell "1,000" [ref=f2e1007]
                    - cell "429.14" [ref=f2e1009]
                    - cell "42.914" [ref=f2e1011]
                    - cell "42.796" [ref=f2e1013]
                    - cell "42.200" [ref=f2e1016]
                    - cell "50.000" [ref=f2e1018]
                    - cell "--" [ref=f2e1020]
                    - cell "wt|o:QBe4tuYumWntYogEOdIR-M" [ref=f2e1022]
                    - cell [ref=f2e1024]:
                      - button [ref=f2e1026]
                    - cell [ref=f2e1031]:
                      - button [ref=f2e1033]
                    - cell [ref=f2e1037]:
                      - button [ref=f2e1039]
                    - cell [ref=f2e1044]:
                      - button [ref=f2e1046]
                  - row [ref=f2e1051] [cursor=pointer]:
                    - cell "2026-12-15 09:17:47" [ref=f2e1052]
                    - cell "3160855" [ref=f2e1054]
                    - cell "XAGUSD" [ref=f2e1056]
                    - cell "SELL" [ref=f2e1058]
                    - cell "+112.00" [ref=f2e1061]
                    - cell "+26.17%" [ref=f2e1064]
                    - cell "0.2" [ref=f2e1067]
                    - cell "1,000" [ref=f2e1069]
                    - cell "429.08" [ref=f2e1071]
                    - cell "42.908" [ref=f2e1073]
                    - cell "42.796" [ref=f2e1075]
                    - cell "8.581" [ref=f2e1078]
                    - cell "47.196" [ref=f2e1080]
                    - cell "--" [ref=f2e1082]
                    - cell "wt|o:zMwLJtiq4vsV2msh9gQq-D" [ref=f2e1084]
                    - cell [ref=f2e1086]:
                      - button [ref=f2e1088]
                    - cell [ref=f2e1093]:
                      - button [ref=f2e1095]
                    - cell [ref=f2e1099]:
                      - button [ref=f2e1101]
                    - cell [ref=f2e1106]:
                      - button [ref=f2e1108]
                  - row [ref=f2e1113] [cursor=pointer]:
                    - cell "2026-12-15 08:53:43" [ref=f2e1114]
                    - cell "3160849" [ref=f2e1116]
                    - cell "XAGUSD" [ref=f2e1118]
                    - cell "BUY" [ref=f2e1120]
                    - cell "+2,000.00" [ref=f2e1123]
                    - cell "+46.76%" [ref=f2e1126]
                    - cell "2" [ref=f2e1129]
                    - cell "10,000" [ref=f2e1131]
                    - cell "4,257.60" [ref=f2e1133]
                    - cell "42.576" [ref=f2e1135]
                    - cell "42.776" [ref=f2e1137]
                    - cell "85.114" [ref=f2e1140]
                    - cell "38.301" [ref=f2e1142]
                    - cell "--" [ref=f2e1144]
                    - cell "wt|o:zsn0EgRDE9m41ysDkwPd-D" [ref=f2e1146]
                    - cell [ref=f2e1148]:
                      - button [ref=f2e1150]
                    - cell [ref=f2e1155]:
                      - button [ref=f2e1157]
                    - cell [ref=f2e1161]:
                      - button [ref=f2e1163]
                    - cell [ref=f2e1168]:
                      - button [ref=f2e1170]
          - generic [ref=f2e1177]:
            - generic [ref=f2e1179]:
              - generic [ref=f2e1180] [cursor=pointer]: Trade
              - generic [ref=f2e1181] [cursor=pointer]: Specification
            - generic [ref=f2e1182]:
              - generic [ref=f2e1183]:
                - button "BUY 42.796" [ref=f2e1184] [cursor=pointer]:
                  - generic [ref=f2e1185]:
                    - generic [ref=f2e1186]: BUY
                    - generic [ref=f2e1187]: "42.796"
                - button "SELL 42.776" [ref=f2e1188] [cursor=pointer]:
                  - generic [ref=f2e1189]:
                    - generic [ref=f2e1190]: SELL
                    - generic [ref=f2e1191]: "42.776"
              - generic [ref=f2e1192]:
                - generic [ref=f2e1194]:
                  - generic [ref=f2e1195]: Order Type
                  - generic [ref=f2e1199]: Stop Limit
                - generic [ref=f2e1207]:
                  - generic [ref=f2e1208]:
                    - generic [ref=f2e1209]: Units
                    - button "Swap to Volume" [ref=f2e1212] [cursor=pointer]
                  - 'textbox "Min: 500" [ref=f2e1220]': "500"
                  - generic [ref=f2e1222]:
                    - generic [ref=f2e1223]: Volume
                    - generic [ref=f2e1225]: "0.1"
                - generic [ref=f2e1227]:
                  - generic [ref=f2e1228]: Fill Policy
                  - generic [ref=f2e1232]: Return
                - generic [ref=f2e1239]: "One point equals: 0.001"
                - generic [ref=f2e1243]:
                  - generic [ref=f2e1246]:
                    - generic [ref=f2e1247]: Price
                    - generic [ref=f2e1249] [cursor=pointer]
                  - textbox "$" [ref=f2e1256]: "43.637"
                - generic [ref=f2e1258]:
                  - generic [ref=f2e1261]:
                    - generic [ref=f2e1262]: Stop Limit Price
                    - generic [ref=f2e1264] [cursor=pointer]
                  - textbox "$" [ref=f2e1271]: "43.423"
                - generic [ref=f2e1272]:
                  - generic [ref=f2e1273]: Stop Loss
                  - generic [ref=f2e1275]:
                    - generic [ref=f2e1278]:
                      - generic [ref=f2e1279]: Price
                      - textbox "$" [ref=f2e1285]: "44.492"
                    - generic [ref=f2e1288]:
                      - generic [ref=f2e1289]: Points
                      - 'textbox "Min: 0" [ref=f2e1295]': "1069"
                - generic [ref=f2e1296]:
                  - generic [ref=f2e1297]: Take Profit
                  - generic [ref=f2e1299]:
                    - generic [ref=f2e1302]:
                      - generic [ref=f2e1303]: Price
                      - textbox "$" [ref=f2e1309]: "42.353"
                    - generic [ref=f2e1312]:
                      - generic [ref=f2e1313]: Points
                      - 'textbox "Min: 0" [ref=f2e1319]': "1070"
                - generic [ref=f2e1321]:
                  - generic [ref=f2e1322]: Expiry
                  - generic [ref=f2e1326]: Good Till Canceled
                - generic [ref=f2e1333]:
                  - generic [ref=f2e1335]:
                    - generic [ref=f2e1336]:
                      - generic [ref=f2e1337] [cursor=pointer]: Trade Details (USD)
                      - generic [ref=f2e1352] [cursor=pointer]
                    - generic [ref=f2e1358]:
                      - generic [ref=f2e1359]:
                        - generic [ref=f2e1360]: Trade Volume
                        - generic [ref=f2e1361]: 21,711.50
                      - generic [ref=f2e1362]:
                        - generic [ref=f2e1363]: Est. Margin Required
                        - generic [ref=f2e1364]: "434.23"
                      - generic [ref=f2e1365]:
                        - generic [ref=f2e1366]: Amount Per Tick
                        - generic [ref=f2e1367]: +/- 0.50
                      - generic [ref=f2e1368]:
                        - generic [ref=f2e1369]: Potential Loss | Triggered by Stop Loss
                        - generic [ref=f2e1370]: "-534.50"
                      - generic [ref=f2e1371]:
                        - generic [ref=f2e1372]: Potential Gain | Triggered by Take Profit
                        - generic [ref=f2e1373]: "535.00"
                      - generic [ref=f2e1374]:
                        - generic [ref=f2e1375]: Risk:Reward
                        - generic [ref=f2e1376]: "1 : 1.00"
                  - button "Place Sell Order" [active] [ref=f2e1379] [cursor=pointer]
  - generic [ref=f2e1382]:
    - generic [ref=f2e1388]: Invalid Price submitted.
    - generic [ref=f2e1390] [cursor=pointer]
```

# Test source

```ts
  42  | 
  43  |     // For SELL STOP: Stop Price below Last Price, SL > Price, TP < Price
  44  |     const expectedStopPrice = Number((lastPrice * 0.8).toFixed(5));
  45  |     const stopPriceInput = page.locator('input[name="price"], input[placeholder="$"]').first();
  46  |     await stopPriceInput.fill(String(expectedStopPrice));
  47  |     await expect(stopPriceInput).toHaveValue(String(expectedStopPrice));
  48  | 
  49  |     const minStopLossAbovePrice = Number((expectedStopPrice * 1.3).toFixed(5));
  50  |     const expectedStopLoss = Number((expectedStopPrice * 1.35).toFixed(5));
  51  |     const expectedTakeProfit = Number((expectedStopPrice * 0.95).toFixed(5));
  52  | 
  53  |     await tradePage.setStopLossPrice(expectedStopLoss);
  54  |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  55  | 
  56  |     const stopLossPrice = await tradePage.getStopLossPrice();
  57  |     const takeProfitPrice = await tradePage.getTakeProfitPrice();
  58  | 
  59  |     expect(stopLossPrice).toBeGreaterThan(minStopLossAbovePrice);
  60  |     expect(stopLossPrice).toBeGreaterThan(expectedStopPrice);
  61  |     expect(takeProfitPrice).toBeLessThan(expectedStopPrice);
  62  |     expect(stopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  63  |     expect(takeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  64  | 
  65  |     await tradePage.submitOrder();
  66  | 
  67  |     await confirmationPage.waitForModalVisible();
  68  |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  69  |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  70  | 
  71  |     expect(modalStopLossPrice).toBeGreaterThan(minStopLossAbovePrice);
  72  |     expect(modalStopLossPrice).toBeCloseTo(stopLossPrice, 2);
  73  |     expect(modalTakeProfitPrice).toBeCloseTo(takeProfitPrice, 2);
  74  | 
  75  |     await confirmationPage.confirmOrder();
  76  |     await page.waitForTimeout(5000);
  77  |   });
  78  | 
  79  |   test('Order Type STOP LIMIT - SELL SL greater than Price and TP less than Stop Limit Price', async ({
  80  |     page,
  81  |   }) => {
  82  |     const tradePage = new TradePageBuy(page);
  83  |     const confirmationPage = new OrderConfirmationPage(page);
  84  | 
  85  |     await tradePage.selectOrderType('Stop Limit');
  86  | 
  87  |     await tradePage.selectSide('SELL');
  88  |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  89  |       timeout: 10000,
  90  |     });
  91  | 
  92  |     await tradePage.setUnits(500);
  93  |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  94  | 
  95  |     await expect
  96  |       .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
  97  |       .toBeGreaterThan(0);
  98  |     const lastPrice = await tradePage.getLastPrice();
  99  | 
  100 |     const decimals = 3;
  101 |     // Keep price offsets close to Last Price to avoid "Invalid Price submitted." rejection
  102 |     const expectedOrderPrice = Number((lastPrice * 1.02).toFixed(decimals));
  103 |     const expectedStopLimitPrice = Number((lastPrice * 1.015).toFixed(decimals));
  104 |     const expectedStopLoss = Number((lastPrice * 1.04).toFixed(decimals));
  105 |     const expectedTakeProfit = Number((lastPrice * 0.99).toFixed(decimals));
  106 | 
  107 |     await tradePage.setOrderPrice(expectedOrderPrice);
  108 |     await tradePage.setStopLimitPrice(expectedStopLimitPrice);
  109 |     await tradePage.setStopLossPrice(expectedStopLoss);
  110 |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  111 | 
  112 |     const actualOrderPrice = await tradePage.getOrderPrice();
  113 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  114 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  115 |     const actualTakeProfitPrice = await tradePage.getTakeProfitPrice();
  116 | 
  117 |     expect(actualOrderPrice).toBeCloseTo(expectedOrderPrice, 2);
  118 |     expect(actualStopLimitPrice).toBeCloseTo(expectedStopLimitPrice, 2);
  119 |     expect(actualStopLossPrice).toBeGreaterThan(actualOrderPrice);
  120 |     expect(actualTakeProfitPrice).toBeLessThan(actualStopLimitPrice);
  121 |     expect(actualStopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  122 |     expect(actualTakeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  123 | 
  124 |     // Click Place Sell Order
  125 |     await tradePage.submitOrder();
  126 | 
  127 |     await confirmationPage.waitForModalVisible();
  128 |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  129 |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  130 | 
  131 |     expect(modalStopLossPrice).toBeCloseTo(actualStopLossPrice, 2);
  132 |     expect(modalTakeProfitPrice).toBeCloseTo(actualTakeProfitPrice, 2);
  133 | 
  134 |     await confirmationPage.confirmOrder();
  135 | 
  136 |     const errorBanner = page.getByTestId('notification-box-description').first();
  137 |     const hasError = await errorBanner
  138 |       .waitFor({ state: 'visible', timeout: 4000 })
  139 |       .then(() => true)
  140 |       .catch(() => false);
  141 |     if (hasError) {
> 142 |       throw new Error(`Order rejected after confirm: ${await errorBanner.innerText()}`);
      |             ^ Error: Order rejected after confirm: Invalid Price submitted.
  143 |     }
  144 | 
  145 |     await page.waitForTimeout(5000);
  146 |   });
  147 | 
  148 |   test('Order Type STOP LIMIT - Verify Stop Loss and Stop Limit Price match when set equal', async ({
  149 |     page,
  150 |   }) => {
  151 |     const tradePage = new TradePageBuy(page);
  152 | 
  153 |     await tradePage.selectOrderType('Stop Limit');
  154 | 
  155 |     await tradePage.selectSide('SELL');
  156 |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  157 |       timeout: 10000,
  158 |     });
  159 | 
  160 |     await tradePage.setUnits(500);
  161 |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  162 | 
  163 |     const lastPrice = await tradePage.getLastPrice();
  164 |     expect(lastPrice).toBeGreaterThan(0);
  165 | 
  166 |     const decimals = 3;
  167 |     const expectedOrderPrice = Number((lastPrice * 1.1).toFixed(decimals));
  168 |     const equalPriceValue = Number((expectedOrderPrice * 1.2).toFixed(decimals));
  169 | 
  170 |     await tradePage.setOrderPrice(expectedOrderPrice);
  171 |     await tradePage.setStopLimitPrice(equalPriceValue);
  172 |     await tradePage.setStopLossPrice(equalPriceValue);
  173 | 
  174 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  175 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  176 |     expect(actualStopLossPrice).toBeCloseTo(actualStopLimitPrice, 2);
  177 |   });
  178 | 
  179 |   test('Order Type STOP LIMIT - Verify "Invalid Price submitted." notification after order confirmation', async ({
  180 |     page,
  181 |   }) => {
  182 |     const tradePage = new TradePageBuy(page);
  183 |     const confirmationPage = new OrderConfirmationPage(page);
  184 | 
  185 |     await tradePage.selectOrderType('Stop Limit');
  186 | 
  187 |     await tradePage.selectSide('SELL');
  188 |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  189 |       timeout: 10000,
  190 |     });
  191 | 
  192 |     await tradePage.setUnits(500);
  193 |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  194 | 
  195 |     const lastPrice = await tradePage.getLastPrice();
  196 |     expect(lastPrice).toBeGreaterThan(0);
  197 | 
  198 |     const decimals = 3;
  199 |     const expectedOrderPrice = Number((lastPrice * 1.15).toFixed(decimals));
  200 |     const expectedStopLimitPrice = Number((expectedOrderPrice * 0.95).toFixed(decimals));
  201 |     const expectedStopLoss = Number((expectedOrderPrice * 1.25).toFixed(decimals));
  202 |     const expectedTakeProfit = Number((expectedStopLimitPrice * 0.9).toFixed(decimals));
  203 | 
  204 |     await tradePage.setOrderPrice(expectedOrderPrice);
  205 |     await tradePage.setStopLimitPrice(expectedStopLimitPrice);
  206 |     await tradePage.setStopLossPrice(expectedStopLoss);
  207 |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  208 | 
  209 |     const actualOrderPrice = await tradePage.getOrderPrice();
  210 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  211 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  212 |     const actualTakeProfitPrice = await tradePage.getTakeProfitPrice();
  213 | 
  214 |     expect(actualOrderPrice).toBeCloseTo(expectedOrderPrice, 2);
  215 |     expect(actualStopLimitPrice).toBeCloseTo(expectedStopLimitPrice, 2);
  216 |     expect(actualStopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  217 |     expect(actualTakeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  218 | 
  219 |     // Click Place Sell Order and confirm on the modal
  220 |     await tradePage.submitOrder();
  221 | 
  222 |     await confirmationPage.waitForModalVisible();
  223 |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  224 |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  225 | 
  226 |     expect(modalStopLossPrice).toBeCloseTo(actualStopLossPrice, 2);
  227 |     expect(modalTakeProfitPrice).toBeCloseTo(actualTakeProfitPrice, 2);
  228 | 
  229 |     await confirmationPage.confirmOrder();
  230 | 
  231 |     // Verify the error notification element "Invalid Price submitted." appears
  232 |     const errorNotification = page
  233 |       .getByTestId('notification-box-description')
  234 |       .filter({ hasText: /Invalid Price submitted\./i })
  235 |       .first();
  236 |     await expect(errorNotification).toBeVisible({ timeout: 10000 });
  237 |     await expect(errorNotification).toHaveText(/Invalid Price submitted\./i);
  238 |   });
  239 | });
```