# KEYMAP — старые строковые ключи → реальные имена

Это таблица для перехода между `6.deobfuscated.js` (где ключи были бессмысленными строками
вроде `"nMIyqM"`, `"DFDSeFD"`) и `7.final.js` (где они заменены на осмысленные имена).

## Что это за ключи

В VM-обёртке пейлоада (`funcFamiliarStopped` + нативные обработчики) каждый нативный вызов
получает объект-scope. Свойства этого объекта обфускатор задал строковыми ключами:

- `get ["KEY"]() { return varX; }` — чтение хостовой переменной `varX`;
- `get/set ["KEY"]() { ... }` — чтение/запись живой хостовой переменной;
- `["KEY"](...a) { return funcF(...a); }` — прокси-вызов хостовой функции `funcF`;
- если целью прокси является свойство другого объекта (`varAfternoonStill["OTHER"]`),
  имя вычисляется по цепочке до конечной функции/переменной.

Итого: **361** уникальный ключ (`get` — 104, `get+set` — 29, `method` — 228).
Они соответствуют **172** различным целям (хостовым переменным/функциям).
Если на одну цель приходится несколько ключей, первый (по алфавиту) получает чистое
имя цели, а остальные — имя вида `ЦЕЛЬ__СТАРЫЙ_КЛЮЧ`; так сохраняется однозначность
и возможность сверяться с этой таблицей. Имена с `__` не являются «новыми сущностями»,
это альтернативные имена того же прокси.

Ключи байткод-программ мини-VM (`"7amSXZ"`, `"sxMupj"`, `"t9NCFH"`, …) в эту таблицу не входят:
это ID программ для `funcFamiliarStopped(id, ...)`, а не имена хостовых переменных.

## Быстрые примеры

| Старый ключ | Новое имя | Вид | Цель |
|---|---|---|---|
| `nMIyqM` | `varLunchSmaller` | get+set | `varLunchSmaller` |
| `DFDSeFD` | `varFeetPractice` | get | `varFeetPractice` |
| `W_XeEre` | `funcClothingSatisfied` | method | `funcClothingSatisfied` |
| `CuPYsJ9` | `argBirthdaySlip` | get | `argBirthdaySlip` |
| `JcvVa3` | `varBirthdayPaint` | get | `varBirthdayPaint` |
| `MndTUz` | `varFeetPractice__MndTUz` | get | `varFeetPractice` |
| `yJS0Qd` | `funcFilmScore__yJS0Qd` | method | `funcFilmScore` |
| `LdJKjA` | `funcJarRange__LdJKjA` | method | `funcJarRange` |

## Полная таблица по целям

### `argAgoOpinion`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `DyZpQr2` | `argAgoOpinion` | get | `argAgoOpinion` | 13744 |

### `argBirdsPrinted`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `BqbfNm` | `argBirdsPrinted` | method | `argBirdsPrinted` | 13168 |

### `argBirthdaySlip`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `CuPYsJ9` | `argBirthdaySlip` | get | `argBirthdaySlip` | 14274 |

### `argDirectlyStiff`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `FI0CcY` | `argDirectlyStiff` | method | `argDirectlyStiff` | 13196 |

### `argFlagWorth`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `bUfuXGe` | `argFlagWorth` | get | `argFlagWorth` | 13162 |

### `argGainMeat`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `CHf2DZf` | `argGainMeat` | method | `argGainMeat` | 13165 |

### `argHeavyShop`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `yktrr4` | `argHeavyShop__yktrr4` | get | `argHeavyShop` | 13230 |
| `yOi5jV` | `argHeavyShop` | get | `argHeavyShop` | 13193 |

### `argHurryQueen`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `HXHBvPc` | `argHurryQueen` | method | `argHurryQueen` | 13233 |

### `argLionShould`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `vy2wBt_` | `argLionShould` | get | `argLionShould` | 13159 |

### `funcAboutTwice`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `__75ov` | `funcAboutTwice____75ov` | method | `varDamageWe["FkfVvS9"]` | 12276 |
| `FkfVvS9` | `funcAboutTwice` | method | `funcAboutTwice` | 13943 |

### `funcAcceptOfficial`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `H1I3qs` | `funcAcceptOfficial` | method | `funcAcceptOfficial` | 13182 |

### `funcAcresStandard`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `vlAo0qa` | `funcAcresStandard` | method | `funcAcresStandard` | 13952 |

### `funcAdditionalNot`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `AuJZFc` | `funcAdditionalNot` | method | `funcAdditionalNot` | 14651 |

### `funcAgeSentence`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `glnPIkt` | `funcAgeSentence__glnPIkt` | method | `varAfternoonStill["Z7Hc5Q1"]` | 10992 |
| `Z7Hc5Q1` | `funcAgeSentence` | method | `funcAgeSentence` | 14181 |

### `funcAliveUpon`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `EW5IPC` | `funcAliveUpon` | method | `varBiggerPine["MlF3SM1"]` | 11722 |
| `jpTkar` | `funcAliveUpon__jpTkar` | method | `funcAliveUpon` | 14121 |
| `MlF3SM1` | `funcAliveUpon__MlF3SM1` | method | `varAfternoonStill["jpTkar"]` | 10806 |
| `opwf8Mz` | `funcAliveUpon__opwf8Mz` | method | `varAfternoonStill["jpTkar"]` | 10717 |

### `funcAloudOutside`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `nf_7V5Q` | `funcAloudOutside__nf_7V5Q` | method | `funcAloudOutside` | 14499 |
| `UWLKQbX` | `funcAloudOutside` | method | `funcAloudOutside` | 14360 |

### `funcAnimalSome`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `jUCHdw` | `funcAnimalSome` | method | `funcAnimalSome` | 14573 |

### `funcAnswerMap`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `KCYJs9L` | `funcAnswerMap` | method | `funcAnswerMap` | 14199 |

### `funcApartSurrounded`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `GxbuR2` | `funcApartSurrounded` | method | `funcApartSurrounded` | 14097 |
| `S4T6vtn` | `funcApartSurrounded__S4T6vtn` | method | `varAfternoonStill["GxbuR2"]` | 10645 |

### `funcArmyReview`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `IJLlRVa` | `funcArmyReview` | method | `funcArmyReview` | 10750 |

### `funcAroundRegular`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `ca8xQY` | `funcAroundRegular` | method | `funcAroundRegular` | 13937 |
| `xwnD9DQ` | `funcAroundRegular__xwnD9DQ` | method | `varDamageWe["ca8xQY"]` | 12250 |

### `funcAteRich`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `X8AEIM` | `funcAteRich` | method | `funcAteRich` | 14425 |

### `funcBalloonSugar`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `WFftC3a` | `funcBalloonSugar` | method | `funcBalloonSugar` | 14211 |

### `funcBankWonder`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `Zluv5EJ` | `funcBankWonder` | method | `funcBankWonder` | 14085 |

### `funcBentYoung`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `ALW5Yi` | `funcBentYoung` | method | `funcBentYoung` | 13239 |

### `funcBestShake`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `u7Ts0F` | `funcBestShake` | method | `funcBestShake` | 14166 |

### `funcBicycleNothing`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `QmY6xR` | `funcBicycleNothing` | method | `funcBicycleNothing` | 14172 |
| `s2J_tBr` | `funcBicycleNothing__s2J_tBr` | method | `varAfternoonStill["QmY6xR"]` | 10974 |

### `funcBloodPlanned`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `PcHYoW` | `funcBloodPlanned` | method | `funcBloodPlanned` | 14428 |

### `funcBorderOrbit`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `Uz73Ar` | `funcBorderOrbit` | method | `funcBorderOrbit` | 14109 |

### `funcBoundMeet`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `nX2iAd` | `funcBoundMeet__nX2iAd` | method | `varDamageWe["O9OriBz"]` | 12247 |
| `O9OriBz` | `funcBoundMeet` | method | `funcBoundMeet` | 13934 |

### `funcBoyTwice`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `eLUPfT` | `funcBoyTwice__eLUPfT` | get | `funcBoyTwice` | 13176 |
| `iPO0HN` | `funcBoyTwice__iPO0HN` | get | `varFeetSolar["eLUPfT"]` | 13021 |
| `L1zIe6` | `funcBoyTwice` | get | `varAgoOut["YB2nnd"]` | 12984 |
| `YB2nnd` | `funcBoyTwice__YB2nnd` | get | `funcBoyTwice` | 13190 |

### `funcBranchSpin`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `cQ_aor9` | `funcBranchSpin` | method | `funcBranchSpin` | 14445 |

### `funcBroadSilly`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `XCEIYa` | `funcBroadSilly` | method | `funcBroadSilly` | 14493 |

### `funcBusinessPaid`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `JQrRPy` | `funcBusinessPaid` | method | `funcBusinessPaid` | 13940 |

### `funcBusyRemain`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `_qP28bE` | `funcBusyRemain___qP28bE` | method | `varAfternoonStill["cxtbZd"]` | 10576 |
| `cxtbZd` | `funcBusyRemain__cxtbZd` | method | `funcBusyRemain` | 14070 |
| `S_z89M` | `funcBusyRemain` | method | `varAfternoonStill["cxtbZd"]` | 11012 |
| `tb6etL` | `funcBusyRemain__tb6etL` | method | `varAfternoonStill["cxtbZd"]` | 11026 |

### `funcCameraTroops`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `cOsEzTX` | `funcCameraTroops__cOsEzTX` | method | `funcCameraTroops` | 10779 |
| `GYnORg` | `funcCameraTroops` | method | `varBiggerPine["cOsEzTX"]` | 11677 |
| `LKZbP_u` | `funcCameraTroops__LKZbP_u` | method | `varBiggerPine["cOsEzTX"]` | 11665 |
| `RNVW99C` | `funcCameraTroops__RNVW99C` | method | `funcCameraTroops` | 10682 |
| `ZlehlsQ` | `funcCameraTroops__ZlehlsQ` | method | `varBiggerPine["cOsEzTX"]` | 11689 |
| `zQWmsa` | `funcCameraTroops__zQWmsa` | method | `funcCameraTroops` | 11034 |

### `funcCastleSpider`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `xyEpbB` | `funcCastleSpider` | method | `funcCastleSpider` | 14196 |

### `funcCenturyOn`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `IjRXJ1` | `funcCenturyOn` | method | `varBiggerPine["J3EVbvP"]` | 11731 |
| `J3EVbvP` | `funcCenturyOn__J3EVbvP` | method | `funcCenturyOn` | 10815 |
| `QyovZR` | `funcCenturyOn__QyovZR` | method | `funcCenturyOn` | 10708 |

### `funcCertainlyStood`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `QK6Dyiv` | `funcCertainlyStood` | method | `varAfternoonStill["t7fVM6"]` | 10980 |
| `t7fVM6` | `funcCertainlyStood__t7fVM6` | method | `funcCertainlyStood` | 14178 |

### `funcChartMeat`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `MFklx29` | `funcChartMeat` | method | `funcChartMeat` | 10570 |

### `funcChiefMet`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `ezNRZq` | `funcChiefMet` | method | `varAfternoonStill["muJhlg"]` | 10977 |
| `muJhlg` | `funcChiefMet__muJhlg` | method | `funcChiefMet` | 14175 |

### `funcChoseStill`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `J_2bPG` | `funcChoseStill` | method | `funcChoseStill` | 14454 |

### `funcCitizenSolid`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `rtij8B` | `funcCitizenSolid` | method | `funcCitizenSolid` | 14648 |

### `funcClearRoad`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `gpNCfi` | `funcClearRoad` | method | `funcClearRoad` | 13199 |

### `funcClothingSatisfied`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `W_XeEre` | `funcClothingSatisfied` | method | `funcClothingSatisfied` | 14058 |

### `funcClubTonight`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `FQzHVxZ` | `funcClubTonight` | method | `funcClubTonight` | 14073 |

### `funcCoffeeSaw`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `fRWjfY` | `funcCoffeeSaw` | method | `funcCoffeeSaw` | 14448 |

### `funcColorSilent`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `SpJ0Uf` | `funcColorSilent` | method | `funcColorSilent` | 14082 |

### `funcColumnProblem`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `jPxlcov` | `funcColumnProblem` | method | `funcColumnProblem` | 14169 |

### `funcCommunitySeeing`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `DatpIs` | `funcCommunitySeeing__DatpIs` | method | `funcCommunitySeeing` | 14094 |
| `DPamOs` | `funcCommunitySeeing` | method | `varAfternoonStill["DatpIs"]` | 10735 |
| `HKB5Va` | `funcCommunitySeeing__HKB5Va` | method | `funcCommunitySeeing` | 13958 |
| `XiITkV` | `funcCommunitySeeing__XiITkV` | method | `funcCommunitySeeing` | 13881 |
| `xk0F3vj` | `funcCommunitySeeing__xk0F3vj` | method | `varAfternoonStill["DatpIs"]` | 10642 |

### `funcCompleteVast`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `_Jrthc` | `funcCompleteVast` | method | `funcCompleteVast` | 14190 |
| `deS3ZT` | `funcCompleteVast__deS3ZT` | method | `varAfternoonStill["_Jrthc"]` | 11006 |
| `srUFFPE` | `funcCompleteVast__srUFFPE` | method | `varAfternoonStill["_Jrthc"]` | 11020 |

### `funcConstantlyOil`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `b3KfFQ` | `funcConstantlyOil__b3KfFQ` | method | `varAfternoonStill["Sv_BIQg"]` | 10998 |
| `e11Kfq` | `funcConstantlyOil__e11Kfq` | method | `varAfternoonStill["Sv_BIQg"]` | 10741 |
| `Sv_BIQg` | `funcConstantlyOil` | method | `funcConstantlyOil` | 14133 |

### `funcContainSoldier`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `O2m__Mo` | `funcContainSoldier` | method | `funcContainSoldier` | 14357 |
| `O44rz1` | `funcContainSoldier__O44rz1` | method | `funcContainSoldier` | 14413 |

### `funcCreateStream`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `DZW5Rc` | `funcCreateStream` | method | `funcCreateStream` | 11052 |
| `I66bhP` | `funcCreateStream__I66bhP` | method | `funcCreateStream` | 11096 |

### `funcCustomsRace`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `EZ_80GW` | `funcCustomsRace` | method | `varAfternoonStill["W7euld"]` | 10714 |
| `hJ_waw` | `funcCustomsRace__hJ_waw` | method | `varAfternoonStill["W7euld"]` | 10803 |
| `owzR85` | `funcCustomsRace__owzR85` | method | `varBiggerPine["hJ_waw"]` | 11719 |
| `W7euld` | `funcCustomsRace__W7euld` | method | `funcCustomsRace` | 14118 |

### `funcDailyStar`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `VBFi5lv` | `funcDailyStar` | method | `funcDailyStar` | 14052 |

### `funcDeadSafe`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `CYYW2aA` | `funcDeadSafe` | method | `funcDeadSafe` | 14214 |

### `funcDeadSlip`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `IclcEth` | `funcDeadSlip` | method | `funcDeadSlip` | 14416 |
| `yRRugVM` | `funcDeadSlip__yRRugVM` | method | `funcDeadSlip` | 14335 |

### `funcDependOxygen`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `az8k4Xu` | `funcDependOxygen` | method | `funcDependOxygen` | 14139 |

### `funcDieWorse`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `gJERPd` | `funcDieWorse` | method | `funcDieWorse` | 14163 |

### `funcDifficultPart`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `CLU2Zrw` | `funcDifficultPart` | method | `funcDifficultPart` | 10747 |

### `funcDigRespect`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `qAdDMX` | `funcDigRespect__qAdDMX` | method | `funcDigRespect` | 14584 |
| `WSh2yho` | `funcDigRespect` | method | `funcDigRespect` | 14592 |

### `funcDishOrange`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `qn52oUR` | `funcDishOrange` | method | `funcDishOrange` | 14567 |

### `funcDishWilling`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `Osh1nzc` | `funcDishWilling` | method | `funcDishWilling` | 14151 |
| `wHiNaVb` | `funcDishWilling__wHiNaVb` | method | `varAfternoonStill["Osh1nzc"]` | 10818 |

### `funcDivideSpider`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `B8Lgdp` | `funcDivideSpider` | method | `funcDivideSpider` | 14142 |
| `jC0Lnj` | `funcDivideSpider__jC0Lnj` | method | `varAfternoonStill["B8Lgdp"]` | 10782 |

### `funcDrivingTune`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `Lrqp1W` | `funcDrivingTune` | method | `varAfternoonStill["qN2DE2x"]` | 11058 |
| `qN2DE2x` | `funcDrivingTune__qN2DE2x` | method | `funcDrivingTune` | 14202 |

### `funcEagerSource`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `BlvY87i` | `funcEagerSource` | method | `funcEagerSource` | 14490 |

### `funcEarlyTape`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `JEKnwIm` | `funcEarlyTape` | method | `funcEarlyTape` | 14157 |

### `funcEarSometime`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `k9Vd9s` | `funcEarSometime` | method | `funcEarSometime` | 14061 |

### `funcEasyProbably`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `g38OYk` | `funcEasyProbably` | method | `funcEasyProbably` | 13242 |

### `funcElectricityThroughout`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `RWKfDP` | `funcElectricityThroughout` | method | `funcElectricityThroughout` | 10986 |

### `funcElectricMedicine`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `_BH6qJ` | `funcElectricMedicine___BH6qJ` | method | `funcElectricMedicine` | 14091 |
| `mXfUeNO` | `funcElectricMedicine__mXfUeNO` | method | `varAfternoonStill["_BH6qJ"]` | 10732 |
| `of9OGZ` | `funcElectricMedicine__of9OGZ` | method | `varAfternoonStill["_BH6qJ"]` | 10639 |
| `OiTLgWF` | `funcElectricMedicine` | method | `funcElectricMedicine` | 13884 |
| `oW72J_` | `funcElectricMedicine__oW72J_` | method | `varAfternoonStill["_BH6qJ"]` | 11067 |
| `UuDMkjQ` | `funcElectricMedicine__UuDMkjQ` | method | `funcElectricMedicine` | 13955 |
| `Y451f1` | `funcElectricMedicine__Y451f1` | method | `varLaborPrinted["oW72J_"]` | 11214 |

### `funcEnergySubject`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `_cJkio` | `funcEnergySubject` | method | `funcEnergySubject` | 14657 |

### `funcEventuallySleep`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `adwy8lb` | `funcEventuallySleep__adwy8lb` | method | `funcEventuallySleep` | 14055 |
| `BmhYe4E` | `funcEventuallySleep` | method | `varAfternoonStill["adwy8lb"]` | 10773 |
| `kCpzbU3` | `funcEventuallySleep__kCpzbU3` | method | `funcEventuallySleep` | 13202 |
| `L67cuvT` | `funcEventuallySleep__L67cuvT` | method | `funcEventuallySleep` | 13236 |
| `Ll1flWe` | `funcEventuallySleep__Ll1flWe` | method | `funcEventuallySleep` | 13216 |
| `LpA99e` | `funcEventuallySleep__LpA99e` | method | `varAfternoonStill["adwy8lb"]` | 11061 |
| `oIVCcXU` | `funcEventuallySleep__oIVCcXU` | method | `varAfternoonStill["adwy8lb"]` | 10965 |
| `yMiFG3` | `funcEventuallySleep__yMiFG3` | method | `funcEventuallySleep` | 13179 |

### `funcExperienceMap`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `By5yde` | `funcExperienceMap` | method | `funcExperienceMap` | 14518 |
| `Nz1Iu4w` | `funcExperienceMap__Nz1Iu4w` | method | `funcExperienceMap` | 14507 |

### `funcExploreStick`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `EWH3KlG` | `funcExploreStick` | method | `varAfternoonStill["hvfrGD"]` | 10636 |
| `hvfrGD` | `funcExploreStick__hvfrGD` | method | `funcExploreStick` | 14088 |
| `rynQWm0` | `funcExploreStick__rynQWm0` | method | `varAfternoonStill["hvfrGD"]` | 10729 |

### `funcExpressPutting`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `_7EB29` | `funcExpressPutting` | method | `funcExpressPutting` | 14564 |

### `funcFairlyNails`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `QpYo5QT` | `funcFairlyNails` | method | `funcFairlyNails` | 14642 |

### `funcFartherSimplest`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `KjX5UV0` | `funcFartherSimplest` | method | `funcFartherSimplest` | 14112 |

### `funcFastenedWool`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `V9BY1rc` | `funcFastenedWool` | method | `funcFastenedWool` | 14187 |

### `funcFilmScore`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `B1QNBwO` | `funcFilmScore` | method | `varAfternoonStill["yJS0Qd"]` | 10665 |
| `DBLOMJ` | `funcFilmScore__DBLOMJ` | method | `varAfternoonStill["yJS0Qd"]` | 11102 |
| `EFC5cU` | `funcFilmScore__EFC5cU` | method | `varAfternoonStill["yJS0Qd"]` | 10726 |
| `LFuQb23` | `funcFilmScore__LFuQb23` | method | `funcFilmScore` | 13829 |
| `nfdPWX5` | `funcFilmScore__nfdPWX5` | method | `varAfternoonStill["yJS0Qd"]` | 10619 |
| `OGcdYs` | `funcFilmScore__OGcdYs` | method | `varBiggerPine["rYEFKj"]` | 11662 |
| `OoTK_S` | `funcFilmScore__OoTK_S` | method | `funcFilmScore` | 13928 |
| `orDK43V` | `funcFilmScore__orDK43V` | method | `varAfternoonStill["yJS0Qd"]` | 10989 |
| `rJ_pVt` | `funcFilmScore__rJ_pVt` | method | `varAfternoonStill["yJS0Qd"]` | 10633 |
| `rYEFKj` | `funcFilmScore__rYEFKj` | method | `varAfternoonStill["yJS0Qd"]` | 10776 |
| `UFLhXF` | `funcFilmScore__UFLhXF` | method | `varAfternoonStill["yJS0Qd"]` | 11073 |
| `yJS0Qd` | `funcFilmScore__yJS0Qd` | method | `funcFilmScore` | 14049 |

### `funcFinishUncle`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `gqYBMxl` | `funcFinishUncle__gqYBMxl` | method | `varAfternoonStill["S0NrRR"]` | 10668 |
| `S0NrRR` | `funcFinishUncle` | method | `funcFinishUncle` | 14106 |

### `funcFirmSteady`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `BGBHNJ1` | `funcFirmSteady` | method | `varBiggerPine["oreoetW"]` | 11725 |
| `lGXBkuG` | `funcFirmSteady__lGXBkuG` | method | `funcFirmSteady` | 14127 |
| `oreoetW` | `funcFirmSteady__oreoetW` | method | `varAfternoonStill["lGXBkuG"]` | 10809 |
| `z92FTC` | `funcFirmSteady__z92FTC` | method | `varAfternoonStill["lGXBkuG"]` | 10723 |

### `funcFishRemember`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `kpl8SQ` | `funcFishRemember__kpl8SQ` | method | `funcFishRemember` | 14419 |
| `V90_Dzo` | `funcFishRemember` | method | `funcFishRemember` | 14451 |

### `funcFoodPositive`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `m3jnus` | `funcFoodPositive` | method | `funcFoodPositive` | 13205 |

### `funcForgottenNewspaper`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `cMVSv8` | `funcForgottenNewspaper` | method | `funcForgottenNewspaper` | 12282 |

### `funcForwardSeven`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `BxSgGD` | `funcForwardSeven` | method | `funcForwardSeven` | 14067 |

### `funcFoundWhite`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `BL9NrD` | `funcFoundWhite` | method | `funcFoundWhite` | 10791 |
| `VGEpJju` | `funcFoundWhite__VGEpJju` | method | `varBiggerPine["BL9NrD"]` | 11707 |

### `funcFriendlySupper`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `vbGudgi` | `funcFriendlySupper` | method | `funcFriendlySupper` | 13949 |

### `funcFrozenWith`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `UIejvmb` | `funcFrozenWith` | method | `funcFrozenWith` | 14193 |

### `funcGenerallyNeeded`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `yGFeED` | `funcGenerallyNeeded__yGFeED` | method | `funcGenerallyNeeded` | 14208 |
| `YIvXjU` | `funcGenerallyNeeded` | method | `varAfternoonStill["yGFeED"]` | 11070 |

### `funcGetSmoke`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `EzA9tE4` | `funcGetSmoke` | method | `funcGetSmoke` | 13931 |
| `GiJFGx` | `funcGetSmoke__GiJFGx` | method | `varDamageWe["EzA9tE4"]` | 12273 |
| `hG0bQk` | `funcGetSmoke__hG0bQk` | method | `varDamageWe["EzA9tE4"]` | 12244 |

### `funcGrandmotherSuppose`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `EJ7RRk` | `funcGrandmotherSuppose` | method | `varBiggerPine["GcZqDK"]` | 11716 |
| `GcZqDK` | `funcGrandmotherSuppose__GcZqDK` | method | `varAfternoonStill["xfFyJDF"]` | 10800 |
| `VO6JE2` | `funcGrandmotherSuppose__VO6JE2` | method | `varAfternoonStill["xfFyJDF"]` | 10711 |
| `xfFyJDF` | `funcGrandmotherSuppose__xfFyJDF` | method | `funcGrandmotherSuppose` | 14115 |

### `funcGulfNature`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `qlTUAiB` | `funcGulfNature__qlTUAiB` | method | `funcGulfNature` | 14671 |
| `WXP5tY` | `funcGulfNature` | method | `funcGulfNature` | 14654 |

### `funcHaySuggest`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `CzLT9W` | `funcHaySuggest` | method | `funcHaySuggest` | 14148 |
| `TlzvTgJ` | `funcHaySuggest__TlzvTgJ` | method | `varAfternoonStill["CzLT9W"]` | 10788 |

### `funcHeRest`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `CT_dWh` | `funcHeRest` | method | `funcHeRest` | 10567 |
| `K3IPlX1` | `funcHeRest__K3IPlX1` | method | `funcHeRest` | 11023 |
| `WQkyGD` | `funcHeRest__WQkyGD` | method | `funcHeRest` | 11009 |

### `funcHighSpell`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `Ey0FTu` | `funcHighSpell` | method | `funcHighSpell` | 14154 |

### `funcHornYounger`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `iaXPPmv` | `funcHornYounger__iaXPPmv` | method | `funcHornYounger` | 14422 |
| `NcI2WGk` | `funcHornYounger` | method | `funcHornYounger` | 14457 |
| `t_UHd96` | `funcHornYounger__t_UHd96` | get | `funcHornYounger` | 14633 |

### `funcIndeedSang`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `dj4aXd` | `funcIndeedSang__dj4aXd` | method | `funcIndeedSang` | 14160 |
| `iW_b76` | `funcIndeedSang__iW_b76` | method | `varAfternoonStill["dj4aXd"]` | 10881 |
| `qd3V_B` | `funcIndeedSang__qd3V_B` | method | `varAfternoonStill["dj4aXd"]` | 11099 |
| `ViK1YC` | `funcIndeedSang` | method | `varAfternoonStill["dj4aXd"]` | 10968 |
| `zcmF9T` | `funcIndeedSang__zcmF9T` | method | `varAfternoonStill["dj4aXd"]` | 11076 |

### `funcIndicateSpoken`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `Ihs0R1` | `funcIndicateSpoken` | method | `funcIndicateSpoken` | 14079 |
| `qE9v_V` | `funcIndicateSpoken__qE9v_V` | method | `varAfternoonStill["Ihs0R1"]` | 10651 |
| `sUActx` | `funcIndicateSpoken__sUActx` | method | `varAfternoonStill["Ihs0R1"]` | 10662 |
| `WZ7e3TZ` | `funcIndicateSpoken__WZ7e3TZ` | method | `varAfternoonStill["Ihs0R1"]` | 10593 |

### `funcJarRange`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `FCe8CRL` | `funcJarRange` | method | `varAfternoonStill["LdJKjA"]` | 10659 |
| `HHMwZw` | `funcJarRange__HHMwZw` | method | `varAfternoonStill["LdJKjA"]` | 10590 |
| `Hopl3E` | `funcJarRange__Hopl3E` | method | `varAfternoonStill["LdJKjA"]` | 10971 |
| `LdJKjA` | `funcJarRange__LdJKjA` | method | `funcJarRange` | 14076 |
| `XQ8vf6` | `funcJarRange__XQ8vf6` | method | `varAfternoonStill["LdJKjA"]` | 10630 |

### `funcJoyMoon`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `aFQ5zcp` | `funcJoyMoon__aFQ5zcp` | method | `varBiggerPine["LaU2xmD"]` | 11728 |
| `EahPR_` | `funcJoyMoon` | method | `varLaborPrinted["Km5t71"]` | 11195 |
| `Km5t71` | `funcJoyMoon__Km5t71` | method | `varAfternoonStill["oNJqVoB"]` | 11055 |
| `lA7XBr` | `funcJoyMoon__lA7XBr` | method | `varAfternoonStill["oNJqVoB"]` | 10720 |
| `LaU2xmD` | `funcJoyMoon__LaU2xmD` | method | `varAfternoonStill["oNJqVoB"]` | 10812 |
| `oNJqVoB` | `funcJoyMoon__oNJqVoB` | method | `funcJoyMoon` | 14124 |

### `funcJoyTelevision`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `ecGgiK` | `funcJoyTelevision` | method | `funcJoyTelevision` | 10573 |

### `funcKeptMeant`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `v82MS5` | `funcKeptMeant` | method | `funcKeptMeant` | 13219 |

### `funcKnowledgeTwenty`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `lvgJ6U6` | `funcKnowledgeTwenty__lvgJ6U6` | method | `varAfternoonStill["MJrt0_q"]` | 10744 |
| `MJrt0_q` | `funcKnowledgeTwenty` | method | `funcKnowledgeTwenty` | 14136 |
| `SykNzp` | `funcKnowledgeTwenty__SykNzp` | method | `varAfternoonStill["MJrt0_q"]` | 10794 |
| `TaExz5F` | `funcKnowledgeTwenty__TaExz5F` | method | `varAfternoonStill["MJrt0_q"]` | 10884 |
| `WEuuId` | `funcKnowledgeTwenty__WEuuId` | method | `varBiggerPine["SykNzp"]` | 11710 |
| `xTgZF93` | `funcKnowledgeTwenty__xTgZF93` | method | `varAfternoonStill["MJrt0_q"]` | 10983 |

### `funcLaborPilot`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `mHYV2AB` | `funcLaborPilot__mHYV2AB` | get | `varBecomingObserve["NNXz2b2"]` | 12922 |
| `NNXz2b2` | `funcLaborPilot` | get | `funcLaborPilot` | 13227 |
| `so7HKKT` | `funcLaborPilot__so7HKKT` | get | `funcLaborPilot` | 13213 |
| `T5IEmO` | `funcLaborPilot__T5IEmO` | get | `varClassReady["so7HKKT"]` | 12959 |

### `funcLeaderRoom`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `lquEN_` | `funcLeaderRoom__lquEN_` | method | `varAfternoonStill["OjQS_nn"]` | 10553 |
| `OjQS_nn` | `funcLeaderRoom` | method | `funcLeaderRoom` | 14064 |

### `funcLeftUpper`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `esyiKfu` | `funcLeftUpper` | method | `funcLeftUpper` | 14103 |

### `funcLibraryWithin`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `Bbl1Yh` | `funcLibraryWithin` | method | `varAfternoonStill["kfSZOa7"]` | 10785 |
| `kfSZOa7` | `funcLibraryWithin__kfSZOa7` | method | `funcLibraryWithin` | 14145 |

### `funcLieRate`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `PkPJAHw` | `funcLieRate` | method | `funcLieRate` | 14570 |

### `funcLiftNative`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `cfeYSp` | `funcLiftNative__cfeYSp` | method | `funcLiftNative` | 14645 |
| `TBl1q0L` | `funcLiftNative` | method | `funcLiftNative` | 14479 |

### `funcLittleSeed`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `cvuxG7` | `funcLittleSeed` | method | `varAfternoonStill["sxDbU6"]` | 11064 |
| `odHvGz7` | `funcLittleSeed__odHvGz7` | method | `varLaborPrinted["cvuxG7"]` | 11211 |
| `sxDbU6` | `funcLittleSeed__sxDbU6` | method | `funcLittleSeed` | 14205 |

### `funcLocalYes`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `_mHjgdj` | `funcLocalYes___mHjgdj` | method | `funcLocalYes` | 10705 |
| `I6hwA6c` | `funcLocalYes` | method | `funcLocalYes` | 10797 |
| `qRdQrkw` | `funcLocalYes__qRdQrkw` | method | `varBiggerPine["I6hwA6c"]` | 11713 |

### `funcLooseWas`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `EDHcyyp` | `funcLooseWas` | method | `varDamageWe["wMTlgzL"]` | 12279 |
| `wMTlgzL` | `funcLooseWas__wMTlgzL` | method | `funcLooseWas` | 13946 |

### `funcLyingPile`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `VcvENiK` | `funcLyingPile` | method | `funcLyingPile` | 14496 |

### `funcMadRed`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `ENoMnNT` | `funcMadRed` | method | `varAfternoonStill["rmZfpm"]` | 10648 |
| `rmZfpm` | `funcMadRed__rmZfpm` | method | `funcMadRed` | 14100 |
| `TaC0wcn` | `funcMadRed__TaC0wcn` | method | `funcMadRed` | 13961 |

### `typeof_varBlueMilk`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `jb1g45` | `typeof_varBlueMilk__jb1g45` | get | `typeof varBlueMilk` | 14037 |
| `WfXKLFn` | `typeof_varBlueMilk` | get | `varAfternoonStill["jb1g45"]` | 10702 |

### `typeof_varDustMap`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `kipX2b2` | `typeof_varDustMap` | get | `typeof varDustMap` | 14043 |

### `typeof_varHimMinerals`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `cbaEzj1` | `typeof_varHimMinerals__cbaEzj1` | get | `varAfternoonStill["V8v6EA"]` | 10616 |
| `eiNw_x` | `typeof_varHimMinerals__eiNw_x` | get | `varAfternoonStill["V8v6EA"]` | 10959 |
| `rW_17J` | `typeof_varHimMinerals__rW_17J` | get | `varEnemySnake["eiNw_x"]` | 11410 |
| `V8v6EA` | `typeof_varHimMinerals` | get | `typeof varHimMinerals` | 14034 |

### `typeof_varJackRecord`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `EDHi_Kw` | `typeof_varJackRecord` | get | `typeof varJackRecord` | 14046 |
| `FvWXl9B` | `typeof_varJackRecord__FvWXl9B` | get | `varAfternoonStill["EDHi_Kw"]` | 10962 |

### `typeof_varLabelPrivate`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `r_MVXT` | `typeof_varLabelPrivate__r_MVXT` | get | `typeof varLabelPrivate` | 14040 |
| `YAhVrC` | `typeof_varLabelPrivate` | get | `varAfternoonStill["r_MVXT"]` | 10770 |

### `varAboardWant`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `g6cZmge` | `varAboardWant` | get | `varAboardWant` | 14374 |

### `varAdditionTemperature`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `VaD8yL3` | `varAdditionTemperature` | get | `varAdditionTemperature` | 14385 |

### `varAloudThree`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `koYMPLO` | `varAloudThree` | get+set | `varAloudThree` | 14627, 14630 |

### `varAlsoWhen`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `uNgCjs` | `varAlsoWhen__uNgCjs` | get+set | `varAlsoWhen` | 14665, 14668 |
| `XMVJJl8` | `varAlsoWhen` | get | `varAlsoWhen` | 14639 |

### `varBarnNeeds`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `VpjWYJ` | `varBarnNeeds` | get | `varBarnNeeds` | 14555 |

### `varBarnOwner`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `hzivK6c` | `varBarnOwner` | get | `varBarnOwner` | 11192 |
| `v3E0ps` | `varBarnOwner__v3E0ps` | get | `varBarnOwner` | 11208 |

### `varBirthdayPaint`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `_5yFKr` | `varBirthdayPaint___5yFKr` | get+set | `varBirthdayPaint` | 13977, 13980 |
| `JcvVa3` | `varBirthdayPaint` | get | `varBirthdayPaint` | 14266 |
| `vI3SIsM` | `varBirthdayPaint__vI3SIsM` | get+set | `varBirthdayPaint` | 14222, 14225 |

### `varBlueMilk`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `FLGZuQ` | `varBlueMilk` | method | `varAfternoonStill["iw7V_bP"]` | 10738 |
| `iw7V_bP` | `varBlueMilk__iw7V_bP` | method | `varBlueMilk` | 14130 |
| `NoXJWwP` | `varBlueMilk__NoXJWwP` | get+set | `varBlueMilk` | 13989, 13992 |
| `Th2sgh` | `varBlueMilk__Th2sgh` | get+set | `varBlueMilk` | 14237, 14240 |

### `varBoardThroughout`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `dZHSO3` | `varBoardThroughout__dZHSO3` | get+set | `varBoardThroughout` | 11084, 11087 |
| `Yssbf4` | `varBoardThroughout` | get | `varBoardThroughout` | 11046 |
| `zOJLjy` | `varBoardThroughout__zOJLjy` | get | `varBoardThroughout` | 10564 |

### `varBranchTheory`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `tXM10q` | `varBranchTheory__tXM10q` | get | `varBranchTheory` | 14543 |
| `Z6tRPry` | `varBranchTheory` | get | `varBranchTheory` | 14487 |

### `varBreatheSubstance`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `TT7Njy` | `varBreatheSubstance` | get | `varBreatheSubstance` | 12267 |

### `varBuiltScene`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `KirsPzN` | `varBuiltScene` | get | `varBuiltScene` | 14404 |

### `varCapitalSail`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `lr5IOo` | `varCapitalSail` | get | `varCapitalSail` | 12238 |
| `mSgXUUX` | `varCapitalSail__mSgXUUX` | get | `varCapitalSail` | 12270 |

### `varCaptainTales`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `sVBq70` | `varCaptainTales` | get | `varCaptainTales` | 14561 |

### `varCheeseShoulder`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `q5ISprc` | `varCheeseShoulder` | get | `varCheeseShoulder` | 12962 |

### `varClayStraight`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `_55ASXq` | `varClayStraight___55ASXq` | get+set | `varClayStraight` | 10584, 10587 |
| `aMSnRc` | `varClayStraight__aMSnRc` | get+set | `varClayStraight` | 10601, 10604 |
| `cYr3Ld` | `varClayStraight__cYr3Ld` | get | `varClayStraight` | 11043 |
| `DVSVDb_` | `varClayStraight` | get | `varClayStraight` | 10878 |
| `GjNZN8G` | `varClayStraight__GjNZN8G` | get+set | `varClayStraight` | 10690, 10693 |
| `hCro_a` | `varClayStraight__hCro_a` | get | `varLaborPrinted["cYr3Ld"]` | 11189 |
| `il4pBoQ` | `varClayStraight__il4pBoQ` | get | `varLaborPrinted["cYr3Ld"]` | 11205 |
| `Kz1xWqg` | `varClayStraight__Kz1xWqg` | get | `varClayStraight` | 10627 |
| `nNnB5y` | `varClayStraight__nNnB5y` | get+set | `varBiggerPine["og6VmG"]` | 11656, 11659 |
| `O8YY9T` | `varClayStraight__O8YY9T` | get+set | `varClayStraight` | 10895, 10898 |
| `og6VmG` | `varClayStraight__og6VmG` | get+set | `varClayStraight` | 10758, 10761 |
| `Pu0u7Mp` | `varClayStraight__Pu0u7Mp` | get+set | `varClayStraight` | 10676, 10679 |
| `rlbNZs` | `varClayStraight__rlbNZs` | get | `varEnemySnake["xApGawX"]` | 11401 |
| `uhTXwQ` | `varClayStraight__uhTXwQ` | get+set | `varClayStraight` | 10914, 10917 |
| `V_kbAh` | `varClayStraight__V_kbAh` | get+set | `varBiggerPine["og6VmG"]` | 11698, 11701 |
| `xApGawX` | `varClayStraight__xApGawX` | get+set | `varClayStraight` | 10932, 10935 |
| `xk_ety` | `varClayStraight__xk_ety` | get+set | `varClayStraight` | 11090, 11093 |

### `varClayUpper`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `wa4Rrwk` | `varClayUpper` | get | `varClayUpper` | 14401 |

### `varCloserStatement`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `uh47Ckf` | `varCloserStatement` | get | `varCloserStatement` | 12930 |

### `varCombinationPractical`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `OnO3fP` | `varCombinationPractical` | get | `varCombinationPractical` | 12241 |

### `varConsiderUnderstanding`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `gWzgYzJ` | `varConsiderUnderstanding__gWzgYzJ` | get | `varConsiderUnderstanding` | 14407 |
| `UF6KXN2` | `varConsiderUnderstanding` | get | `varConsiderUnderstanding` | 14439 |

### `varCopperPolitical`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `L3pSK5` | `varCopperPolitical` | get | `varCopperPolitical` | 14558 |

### `varDarknessStems`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `H2hrrb` | `varDarknessStems` | get | `varDarknessStems` | 12150 |

### `varDeepShout`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `FYxNBDp` | `varDeepShout` | get | `varDeepShout` | 14031 |
| `P81vBAr` | `varDeepShout__P81vBAr` | get | `varAfternoonStill["FYxNBDp"]` | 10956 |

### `varDifferentMyself`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `WHKnbZ` | `varDifferentMyself` | get | `varDifferentMyself` | 12992 |

### `varDoingTales`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `dc4_6E` | `varDoingTales` | get | `varDoingTales` | 14552 |

### `varDustMap`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `dAshwxw` | `varDustMap__dAshwxw` | get | `varAfternoonStill["Lggi3b"]` | 10920 |
| `Lggi3b` | `varDustMap` | get | `varDustMap` | 14025 |

### `varEatenTransportation`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `ZgJ442A` | `varEatenTransportation__ZgJ442A` | get | `varEatenTransportation` | 14028 |
| `ZN7uu_r` | `varEatenTransportation` | get | `varAfternoonStill["ZgJ442A"]` | 10950 |

### `varEggTook`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `iJU4Jg_` | `varEggTook` | get | `varEggTook` | 11049 |

### `varEitherPie`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `CjPsMM` | `varEitherPie` | get | `varEitherPie` | 14371 |

### `varEnergyOldest`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `h8tME_v` | `varEnergyOldest` | get | `varEnergyOldest` | 14624 |

### `varEquallyTears`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `p2IEP4` | `varEquallyTears__p2IEP4` | get | `varEquallyTears` | 14436 |
| `Pah0kuQ` | `varEquallyTears` | get | `varEquallyTears` | 14410 |

### `varExcitedWent`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `mWjeVtZ` | `varExcitedWent` | get | `varExcitedWent` | 14546 |

### `varFamilyQuickly`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `KYRq9l_` | `varFamilyQuickly` | get+set | `varFamilyQuickly` | 14255, 14258 |
| `LriGpXg` | `varFamilyQuickly__LriGpXg` | get | `varAfternoonStill["wKfKm9k"]` | 10613 |
| `wKfKm9k` | `varFamilyQuickly__wKfKm9k` | get+set | `varFamilyQuickly` | 14007, 14010 |

### `varFeetPractice`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `DFDSeFD` | `varFeetPractice` | get | `varFeetPractice` | 14013 |
| `MndTUz` | `varFeetPractice__MndTUz` | get | `varFeetPractice` | 14228 |

### `varFinallyVertical`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `IJ0h08` | `varFinallyVertical` | get | `varFinallyVertical` | 12264 |

### `varFindTank`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `brLSo_` | `varFindTank__brLSo_` | get+set | `varFindTank` | 14001, 14004 |
| `EwLN4My` | `varFindTank` | get | `varAfternoonStill["brLSo_"]` | 10610 |
| `s0HPo23` | `varFindTank__s0HPo23` | get+set | `varFindTank` | 14249, 14252 |

### `varFinePretty`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `DvPeTg1` | `varFinePretty` | get | `varFinePretty` | 12261 |
| `n3Q2EI` | `varFinePretty__n3Q2EI` | get | `varFinePretty` | 12235 |

### `varForestMain`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `oKJ22z` | `varForestMain` | get | `varForestMain` | 14442 |

### `varFurPost`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `F5Pw7s` | `varFurPost` | get | `varFurPost` | 10538 |

### `varHappenPackage`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `hDrcjs` | `varHappenPackage` | get | `varHappenPackage` | 12232 |
| `rpfLafL` | `varHappenPackage__rpfLafL` | get | `varHappenPackage` | 12258 |

### `varHimMinerals`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `eimnREG` | `varHimMinerals__eimnREG` | get | `varEnemySnake["U3uLkeg"]` | 11404 |
| `U3uLkeg` | `varHimMinerals` | get | `varAfternoonStill["YCLW1zh"]` | 10944 |
| `YCLW1zh` | `varHimMinerals__YCLW1zh` | get | `varHimMinerals` | 14022 |
| `zWq2i26` | `varHimMinerals__zWq2i26` | get | `varAfternoonStill["YCLW1zh"]` | 10901 |

### `varJackRecord`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `GQfsT8` | `varJackRecord` | get+set | `varJackRecord` | 14231, 14234 |
| `P1fsx_` | `varJackRecord__P1fsx_` | method | `varAfternoonStill["xBiqC_x"]` | 10995 |
| `xBiqC_x` | `varJackRecord__xBiqC_x` | method | `varJackRecord` | 14184 |
| `Zmg6bZ` | `varJackRecord__Zmg6bZ` | get+set | `varJackRecord` | 13983, 13986 |

### `varKeyThee`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `KPZTue` | `varKeyThee` | get | `varKeyThee` | 14636 |

### `varKeyThin`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `fK0Ypfg` | `varKeyThin` | get | `varKeyThin` | 10561 |

### `varKitchenWithout`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `TawYeQx` | `varKitchenWithout` | get | `varKitchenWithout` | 14019 |
| `ZBOwdo` | `varKitchenWithout__ZBOwdo` | get | `varAfternoonStill["TawYeQx"]` | 10947 |

### `varKnifeWall`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `DJKVv2Z` | `varKnifeWall` | get | `varKnifeWall` | 13024 |

### `varLabelPrivate`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `mNeQDD` | `varLabelPrivate` | get | `varAfternoonStill["nhFzFGa"]` | 10764 |
| `nhFzFGa` | `varLabelPrivate__nhFzFGa` | get | `varLabelPrivate` | 14016 |

### `varLightMoment`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `_kWxEpx` | `varLightMoment___kWxEpx` | get | `varLightMoment` | 10923 |
| `BNV8JQK` | `varLightMoment` | get+set | `varLightMoment` | 10938, 10941 |
| `CVQw0yy` | `varLightMoment__CVQw0yy` | get | `varEnemySnake["BNV8JQK"]` | 11382 |
| `higbq7` | `varLightMoment__higbq7` | get | `varBiggerPine["RVCzb4"]` | 11653 |
| `paXfoWu` | `varLightMoment__paXfoWu` | get | `varLightMoment` | 10904 |
| `QAzCH7` | `varLightMoment__QAzCH7` | get | `varEnemySnake["BNV8JQK"]` | 11407 |
| `QM4WVY` | `varLightMoment__QM4WVY` | get | `varLightMoment` | 10696 |
| `RVCzb4` | `varLightMoment__RVCzb4` | get | `varLightMoment` | 10767 |
| `ryd5UvO` | `varLightMoment__ryd5UvO` | get+set | `varEnemySnake["BNV8JQK"]` | 11390, 11393 |
| `xscu8b5` | `varLightMoment__xscu8b5` | get | `varBiggerPine["RVCzb4"]` | 11704 |

### `varLooseRan`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `vWh_iza` | `varLooseRan` | get | `varLooseRan` | 14549 |

### `varLowSugar`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `MMLly_` | `varLowSugar` | get+set | `varLowSugar` | 14243, 14246 |
| `MzeZeo` | `varLowSugar__MzeZeo` | get | `varAfternoonStill["UIdc55"]` | 10699 |
| `PjRqpq` | `varLowSugar__PjRqpq` | get | `varAfternoonStill["UIdc55"]` | 10607 |
| `tWIYtAH` | `varLowSugar__tWIYtAH` | get | `varAfternoonStill["UIdc55"]` | 10953 |
| `UIdc55` | `varLowSugar__UIdc55` | get+set | `varLowSugar` | 13995, 13998 |

### `varLunchSmaller`

| Старый ключ | Новое имя | Вид | Куда ведёт | Строка в `6.deobfuscated.js` |
|---|---|---|---|---|
| `nMIyqM` | `varLunchSmaller` | get+set | `varLunchSmaller` | 14618, 14621 |

