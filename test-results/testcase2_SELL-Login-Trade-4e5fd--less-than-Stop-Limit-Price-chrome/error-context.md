# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testcase2_SELL.spec.ts >> Login & TradePage scenarios - SELL >> Order Type STOP LIMIT - SELL SL greater than Price and TP less than Stop Limit Price
- Location: tests\testcase2_SELL.spec.ts:83:2

# Error details

```
Error: Order rejected after confirm (ref=42.792, price=42.75, limit=42.66, sl=43.01, tp=42.54): Invalid Price submitted.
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
            - generic [ref=f2e38]: $1,008,977.11
          - generic [ref=f2e39]:
            - generic [ref=f2e40]: Profit/Loss
            - generic [ref=f2e41]: +$975.00
          - generic [ref=f2e44]:
            - generic [ref=f2e45]: Margin Level
            - generic [ref=f2e46]: 7,866.99%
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
            - generic [ref=f2e134]: "hi:"
            - text: hihi
          - generic [ref=f2e135]: "Server Time : 2026-12-15 10:17:55"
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
                      - generic [ref=f2e175]: "42.773"
                      - generic [ref=f2e177]: "0.018"
                    - generic [ref=f2e179]:
                      - generic [ref=f2e180]: CMD
                      - generic [ref=f2e187]: +1.96%
                  - generic [ref=f2e191] [cursor=pointer]:
                    - generic [ref=f2e192]:
                      - generic [ref=f2e193]: XAUUSD
                      - generic [ref=f2e195]: Gold vs Dollar
                    - generic [ref=f2e200]:
                      - generic [ref=f2e201]: 3,702.14
                      - generic [ref=f2e203]: "0.22"
                    - generic [ref=f2e205]:
                      - generic [ref=f2e206]: CMD
                      - generic [ref=f2e213]: +1.01%
                  - generic [ref=f2e217] [cursor=pointer]:
                    - generic [ref=f2e218]:
                      - generic [ref=f2e219]: XTIUSD
                      - generic [ref=f2e221]: WTI Crude Oil (min 0.01)
                    - generic [ref=f2e226]:
                      - generic [ref=f2e227]: "77.186"
                      - generic [ref=f2e229]: "0.036"
                    - generic [ref=f2e231]:
                      - generic [ref=f2e232]: CMD
                      - generic [ref=f2e239]: +0.62%
                  - generic [ref=f2e243] [cursor=pointer]:
                    - generic [ref=f2e244]:
                      - generic [ref=f2e245]: EURAUD
                      - generic [ref=f2e247]: Euro vs Australian Dollar
                    - generic [ref=f2e252]:
                      - generic [ref=f2e253]: "1.66257"
                      - generic [ref=f2e255]: "0.00100"
                    - generic [ref=f2e257]:
                      - generic [ref=f2e258]: FX
                      - generic [ref=f2e265]: +0.60%
                  - generic [ref=f2e269] [cursor=pointer]:
                    - generic [ref=f2e270]:
                      - generic [ref=f2e271]: UKOIL
                      - generic [ref=f2e273]: Brent Crude Oil (min 0.01)
                    - generic [ref=f2e278]:
                      - generic [ref=f2e279]: "83.825"
                      - generic [ref=f2e281]: "0.040"
                    - generic [ref=f2e283]:
                      - generic [ref=f2e284]: CMD
                      - generic [ref=f2e291]: +0.39%
                  - generic [ref=f2e295] [cursor=pointer]:
                    - generic [ref=f2e296]:
                      - generic [ref=f2e297]: NZDJPY
                      - generic [ref=f2e299]: New Zealand Dollar vs Japanese Yen
                    - generic [ref=f2e304]:
                      - generic [ref=f2e305]: "86.566"
                      - generic [ref=f2e307]: "0.020"
                    - generic [ref=f2e309]:
                      - generic [ref=f2e310]: FX
                      - generic [ref=f2e317]: +0.42%
                  - generic [ref=f2e321] [cursor=pointer]:
                    - generic [ref=f2e322]:
                      - generic [ref=f2e323]: USDCAD
                      - generic [ref=f2e325]: US Dollar vs Canadian Dollar
                    - generic [ref=f2e330]:
                      - generic [ref=f2e331]: "1.44181"
                      - generic [ref=f2e333]: "0.00040"
                    - generic [ref=f2e335]:
                      - generic [ref=f2e336]: FX
                      - generic [ref=f2e343]: +0.27%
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
                      - generic [ref=f2e375]: NZDCHF
                      - generic [ref=f2e377]: New Zealand Dollar vs Swiss Franc
                    - generic [ref=f2e382]:
                      - generic [ref=f2e383]: "0.46367"
                      - generic [ref=f2e385]: "0.00019"
                    - generic [ref=f2e387]:
                      - generic [ref=f2e388]: FX
                      - generic [ref=f2e395]: +0.08%
                  - generic [ref=f2e399] [cursor=pointer]:
                    - generic [ref=f2e400]:
                      - generic [ref=f2e401]: CADCHF
                      - generic [ref=f2e403]: Canadian Dollar vs Swiss Franc
                    - generic [ref=f2e408]:
                      - generic [ref=f2e409]: "0.60089"
                      - generic [ref=f2e411]: "0.00060"
                    - generic [ref=f2e413]:
                      - generic [ref=f2e414]: FX
                      - generic [ref=f2e421]: +0.07%
              - generic [ref=f2e424]:
                - generic [ref=f2e425]:
                  - generic [ref=f2e427]:
                    - generic [ref=f2e428]:
                      - generic [ref=f2e429]: XAGUSD
                      - generic [ref=f2e430]: Silver vs US Dollar
                    - generic [ref=f2e431]:
                      - generic [ref=f2e432]: Last Price
                      - generic [ref=f2e433]: "42.773"
                    - generic [ref=f2e439]:
                      - generic [ref=f2e440]:
                        - generic [ref=f2e441]: Chg (%)
                        - generic [ref=f2e442] [cursor=pointer]
                      - generic [ref=f2e448]: +1.96%
                    - generic [ref=f2e450]:
                      - generic [ref=f2e451]: Spread
                      - generic [ref=f2e453]: "0.018"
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
                  - generic [ref=f2e624] [cursor=pointer]: Pending Orders (11)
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
                  - generic [ref=f2e676]: "+975.00"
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
                    - cell "+128.00" [ref=f2e751]
                    - cell "+29.91%" [ref=f2e754]
                    - cell "0.2" [ref=f2e757]
                    - cell "1,000" [ref=f2e759]
                    - cell "429.19" [ref=f2e761]
                    - cell "42.919" [ref=f2e763]
                    - cell "42.791" [ref=f2e765]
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
                    - cell "-1,540.00" [ref=f2e813]
                    - cell "-36.00%" [ref=f2e816]
                    - cell "2" [ref=f2e819]
                    - cell "10,000" [ref=f2e821]
                    - cell "4,292.70" [ref=f2e823]
                    - cell "42.927" [ref=f2e825]
                    - cell "42.773" [ref=f2e827]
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
                    - cell "+91.00" [ref=f2e875]
                    - cell "+21.27%" [ref=f2e878]
                    - cell "0.2" [ref=f2e881]
                    - cell "1,000" [ref=f2e883]
                    - cell "428.82" [ref=f2e885]
                    - cell "42.882" [ref=f2e887]
                    - cell "42.791" [ref=f2e889]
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
                    - cell "+86.00" [ref=f2e937]
                    - cell "+20.10%" [ref=f2e940]
                    - cell "0.2" [ref=f2e943]
                    - cell "1,000" [ref=f2e945]
                    - cell "428.77" [ref=f2e947]
                    - cell "42.877" [ref=f2e949]
                    - cell "42.791" [ref=f2e951]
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
                    - cell "+123.00" [ref=f2e999]
                    - cell "+28.74%" [ref=f2e1002]
                    - cell "0.2" [ref=f2e1005]
                    - cell "1,000" [ref=f2e1007]
                    - cell "429.14" [ref=f2e1009]
                    - cell "42.914" [ref=f2e1011]
                    - cell "42.791" [ref=f2e1013]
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
                    - cell "+117.00" [ref=f2e1061]
                    - cell "+27.34%" [ref=f2e1064]
                    - cell "0.2" [ref=f2e1067]
                    - cell "1,000" [ref=f2e1069]
                    - cell "429.08" [ref=f2e1071]
                    - cell "42.908" [ref=f2e1073]
                    - cell "42.791" [ref=f2e1075]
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
                    - cell "+1,970.00" [ref=f2e1123]
                    - cell "+46.06%" [ref=f2e1126]
                    - cell "2" [ref=f2e1129]
                    - cell "10,000" [ref=f2e1131]
                    - cell "4,257.60" [ref=f2e1133]
                    - cell "42.576" [ref=f2e1135]
                    - cell "42.773" [ref=f2e1137]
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
                - button "BUY 42.791" [ref=f2e1184] [cursor=pointer]:
                  - generic [ref=f2e1185]:
                    - generic [ref=f2e1186]: BUY
                    - generic [ref=f2e1187]: "42.791"
                - button "SELL 42.773" [ref=f2e1188] [cursor=pointer]:
                  - generic [ref=f2e1189]:
                    - generic [ref=f2e1190]: SELL
                    - generic [ref=f2e1191]: "42.773"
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
                  - textbox "$" [ref=f2e1256]: "42.750"
                - generic [ref=f2e1258]:
                  - generic [ref=f2e1261]:
                    - generic [ref=f2e1262]: Stop Limit Price
                    - generic [ref=f2e1264] [cursor=pointer]
                  - textbox "$" [ref=f2e1271]: "42.660"
                - generic [ref=f2e1272]:
                  - generic [ref=f2e1273]: Stop Loss
                  - generic [ref=f2e1275]:
                    - generic [ref=f2e1278]:
                      - generic [ref=f2e1279]: Price
                      - textbox "$" [ref=f2e1285]: "43.010"
                    - generic [ref=f2e1288]:
                      - generic [ref=f2e1289]: Points
                      - 'textbox "Min: 0" [ref=f2e1295]': "350"
                - generic [ref=f2e1296]:
                  - generic [ref=f2e1297]: Take Profit
                  - generic [ref=f2e1299]:
                    - generic [ref=f2e1302]:
                      - generic [ref=f2e1303]: Price
                      - textbox "$" [ref=f2e1309]: "42.540"
                    - generic [ref=f2e1312]:
                      - generic [ref=f2e1313]: Points
                      - 'textbox "Min: 0" [ref=f2e1319]': "120"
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
                        - generic [ref=f2e1361]: 21,330.00
                      - generic [ref=f2e1362]:
                        - generic [ref=f2e1363]: Est. Margin Required
                        - generic [ref=f2e1364]: "426.60"
                      - generic [ref=f2e1365]:
                        - generic [ref=f2e1366]: Amount Per Tick
                        - generic [ref=f2e1367]: +/- 0.50
                      - generic [ref=f2e1368]:
                        - generic [ref=f2e1369]: Potential Loss | Triggered by Stop Loss
                        - generic [ref=f2e1370]: "-175.00"
                      - generic [ref=f2e1371]:
                        - generic [ref=f2e1372]: Potential Gain | Triggered by Take Profit
                        - generic [ref=f2e1373]: "60.00"
                      - generic [ref=f2e1374]:
                        - generic [ref=f2e1375]: Risk:Reward
                        - generic [ref=f2e1376]: "1 : 0.34"
                  - button "Place Sell Order" [active] [ref=f2e1379] [cursor=pointer]
  - generic [ref=f2e1382]:
    - generic [ref=f2e1388]: Invalid Price submitted.
    - generic [ref=f2e1390] [cursor=pointer]
```

# Test source

```ts
  63  |     expect(stopLossPrice).toBeGreaterThan(minStopLossAbovePrice);
  64  |     expect(stopLossPrice).toBeGreaterThan(expectedStopPrice);
  65  |     expect(takeProfitPrice).toBeLessThan(expectedStopPrice);
  66  |     expect(stopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  67  |     expect(takeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  68  | 
  69  |     await tradePage.submitOrder();
  70  | 
  71  |     await confirmationPage.waitForModalVisible();
  72  |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  73  |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  74  | 
  75  |     expect(modalStopLossPrice).toBeGreaterThan(minStopLossAbovePrice);
  76  |     expect(modalStopLossPrice).toBeCloseTo(stopLossPrice, 2);
  77  |     expect(modalTakeProfitPrice).toBeCloseTo(takeProfitPrice, 2);
  78  | 
  79  |     await confirmationPage.confirmOrder();
  80  |     await page.waitForTimeout(5000);
  81  |   });
  82  | 
  83  |  test('Order Type STOP LIMIT - SELL SL greater than Price and TP less than Stop Limit Price', async ({
  84  |     page,
  85  |   }) => {
  86  |     const tradePage = new TradePageBuy(page);
  87  |     const confirmationPage = new OrderConfirmationPage(page);
  88  | 
  89  |     await tradePage.selectOrderType('Stop Limit');
  90  | 
  91  |     // Select SELL only after choosing Order Type so the form does not revert to BUY
  92  |     await tradePage.selectSide('SELL');
  93  |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  94  |       timeout: 10000,
  95  |     });
  96  | 
  97  |     await tradePage.setUnits(500);
  98  |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  99  | 
  100 |     await expect
  101 |       .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
  102 |       .toBeGreaterThan(0);
  103 | 
  104 |     await page.waitForTimeout(1000);
  105 |     const referencePrice = await tradePage.getLastPrice();
  106 |     const decimals = referencePrice < 10 ? 4 : 2;
  107 | 
  108 |     // Keep tight offsets around current market price to satisfy server price rules
  109 |     const expectedStopLimitPrice = Number((referencePrice * 0.997).toFixed(decimals));
  110 |     const expectedOrderPrice = Number((referencePrice * 0.999).toFixed(decimals));
  111 |     const expectedStopLoss = Number((referencePrice * 1.005).toFixed(decimals));
  112 |     const expectedTakeProfit = Number((referencePrice * 0.994).toFixed(decimals));
  113 | 
  114 |     await tradePage.setOrderPrice(expectedOrderPrice);
  115 |     await tradePage.setStopLimitPrice(expectedStopLimitPrice);
  116 |     await tradePage.setStopLossPrice(expectedStopLoss);
  117 |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  118 | 
  119 |     const actualOrderPrice = await tradePage.getOrderPrice();
  120 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  121 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  122 |     const actualTakeProfitPrice = await tradePage.getTakeProfitPrice();
  123 | 
  124 |     expect(actualOrderPrice).toBeCloseTo(expectedOrderPrice, 2);
  125 |     expect(actualStopLimitPrice).toBeCloseTo(expectedStopLimitPrice, 2);
  126 |     expect(actualStopLossPrice).toBeGreaterThan(actualOrderPrice);
  127 |     expect(actualTakeProfitPrice).toBeLessThan(actualStopLimitPrice);
  128 |     expect(actualStopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  129 |     expect(actualTakeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  130 | 
  131 |     // Click Place Sell Order
  132 |     await tradePage.submitOrder();
  133 | 
  134 |     const errorBanner = page.getByTestId('notification-box-description').first();
  135 |     const rejectedBeforeModal = await errorBanner
  136 |       .waitFor({ state: 'visible', timeout: 2500 })
  137 |       .then(() => true)
  138 |       .catch(() => false);
  139 | 
  140 |     if (rejectedBeforeModal) {
  141 |       const errText = await errorBanner.innerText();
  142 |       throw new Error(
  143 |         `Order rejected before modal (ref=${referencePrice}, price=${expectedOrderPrice}, limit=${expectedStopLimitPrice}, sl=${expectedStopLoss}, tp=${expectedTakeProfit}): ${errText}`
  144 |       );
  145 |     }
  146 | 
  147 |     await confirmationPage.waitForModalVisible();
  148 |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  149 |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  150 | 
  151 |     expect(modalStopLossPrice).toBeCloseTo(actualStopLossPrice, 2);
  152 |     expect(modalTakeProfitPrice).toBeCloseTo(actualTakeProfitPrice, 2);
  153 | 
  154 |     await confirmationPage.confirmOrder();
  155 | 
  156 |     const rejectedAfterConfirm = await errorBanner
  157 |       .waitFor({ state: 'visible', timeout: 4000 })
  158 |       .then(() => true)
  159 |       .catch(() => false);
  160 | 
  161 |     if (rejectedAfterConfirm) {
  162 |       const errText = await errorBanner.innerText();
> 163 |       throw new Error(
      |             ^ Error: Order rejected after confirm (ref=42.792, price=42.75, limit=42.66, sl=43.01, tp=42.54): Invalid Price submitted.
  164 |         `Order rejected after confirm (ref=${referencePrice}, price=${expectedOrderPrice}, limit=${expectedStopLimitPrice}, sl=${expectedStopLoss}, tp=${expectedTakeProfit}): ${errText}`
  165 |       );
  166 |     }
  167 | 
  168 |     const confirmBtn = page.getByTestId('trade-confirmation-button-confirm');
  169 |     await expect(confirmBtn).toBeHidden({ timeout: 15000 }).catch(() => {});
  170 | 
  171 |     await page.waitForTimeout(3000);
  172 |   });
  173 | 
  174 |   test('Order Type STOP LIMIT - SELL verify Stop Loss and Stop Limit Price match when set equal', async ({
  175 |     page,
  176 |   }) => {
  177 |     const tradePage = new TradePageBuy(page);
  178 | 
  179 |     await tradePage.selectOrderType('Stop Limit');
  180 | 
  181 |     // Select SELL only after choosing Order Type so the form does not revert to BUY
  182 |     await tradePage.selectSide('SELL');
  183 |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  184 |       timeout: 10000,
  185 |     });
  186 | 
  187 |     await tradePage.setUnits(500);
  188 |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  189 | 
  190 |     await expect
  191 |       .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
  192 |       .toBeGreaterThan(0);
  193 |     const lastPrice = await tradePage.getLastPrice();
  194 | 
  195 |     const decimals = 3;
  196 |     const expectedOrderPrice = Number((lastPrice * 1.02).toFixed(decimals));
  197 |     const equalPriceValue = Number((expectedOrderPrice * 1.03).toFixed(decimals));
  198 | 
  199 |     await tradePage.setOrderPrice(expectedOrderPrice);
  200 |     await tradePage.setStopLimitPrice(equalPriceValue);
  201 |     await tradePage.setStopLossPrice(equalPriceValue);
  202 | 
  203 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  204 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  205 |     expect(actualStopLossPrice).toBeCloseTo(actualStopLimitPrice, 2);
  206 |   });
  207 | 
  208 |   test('Order Type STOP LIMIT - SELL verify "Invalid Price submitted." notification after order confirmation', async ({
  209 |     page,
  210 |   }) => {
  211 |     const tradePage = new TradePageBuy(page);
  212 |     const confirmationPage = new OrderConfirmationPage(page);
  213 | 
  214 |     await tradePage.selectOrderType('Stop Limit');
  215 | 
  216 |     // Select SELL only after choosing Order Type so the form does not revert to BUY
  217 |     await tradePage.selectSide('SELL');
  218 |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  219 |       timeout: 10000,
  220 |     });
  221 | 
  222 |     await tradePage.setUnits(500);
  223 |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  224 | 
  225 |     await expect
  226 |       .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
  227 |       .toBeGreaterThan(0);
  228 |     const lastPrice = await tradePage.getLastPrice();
  229 | 
  230 |     const decimals = 3;
  231 |     const expectedOrderPrice = Number((lastPrice * 0.9).toFixed(decimals));
  232 |     const expectedStopLimitPrice = Number((lastPrice * 0.6).toFixed(decimals));
  233 |     const expectedStopLoss = Number((lastPrice * 0.3).toFixed(decimals));
  234 |     const expectedTakeProfit = Number((lastPrice * 1.5).toFixed(decimals));
  235 | 
  236 |     await tradePage.setOrderPrice(expectedOrderPrice);
  237 |     await tradePage.setStopLimitPrice(expectedStopLimitPrice);
  238 |     await tradePage.setStopLossPrice(expectedStopLoss);
  239 |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  240 | 
  241 |     const actualOrderPrice = await tradePage.getOrderPrice();
  242 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  243 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  244 |     const actualTakeProfitPrice = await tradePage.getTakeProfitPrice();
  245 | 
  246 |     expect(actualOrderPrice).toBeCloseTo(expectedOrderPrice, 2);
  247 |     expect(actualStopLimitPrice).toBeCloseTo(expectedStopLimitPrice, 2);
  248 |     expect(actualStopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  249 |     expect(actualTakeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  250 | 
  251 |     // Click Place Sell Order and confirm on the modal
  252 |     await tradePage.submitOrder();
  253 | 
  254 |     await confirmationPage.waitForModalVisible();
  255 |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  256 |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  257 | 
  258 |     expect(modalStopLossPrice).toBeCloseTo(actualStopLossPrice, 2);
  259 |     expect(modalTakeProfitPrice).toBeCloseTo(actualTakeProfitPrice, 2);
  260 | 
  261 |     await confirmationPage.confirmOrder();
  262 | 
  263 |     // Verify the error notification element "Invalid Price submitted." appears
```