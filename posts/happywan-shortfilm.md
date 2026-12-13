《废墟片场》是我用阿里的新模型 **happywan** 做的一支 AI 短片，分两部分：第一部分 30 秒、10 个镜头，第二部分 35 秒、20 个镜头。

这一页放的是做这支片子用到的东西：电影感怎么来、资产图怎么准备、白模预演、三份最终提示词（复制就能用），最后是怎么剪成成片。

> 先定调子，再定镜头，最后才写提示词。

## 成片

整支片子的镜头都由 happywan 生成。第一部分讲一群平民在废墟大街上逃命，白色女性机器人赶来救人，并在镜头的环绕中变身成战斗形态；第二部分是她和三只机械怪物的打戏。

## 电影感从哪来

画面有没有电影感，主要看**色调**。

1. 先到 **ShotDeck** 找风格接近的电影镜头当参考图。
2. 照着参考图的色调，用生图模型生成场景图。
3. 后面所有镜头都拿这些场景图当参考，整支片子的色调自然就统一了。

比如这支片子的色调，参考的是 ShotDeck 上《浴血黑帮》第五季第五集里汽车燃烧的一帧：阴天黄昏的冷青色，加上火光的暖橙色。

<p><img src="assets/happywan-shortfilm/tone-shotdeck.jpg" alt="ShotDeck 上《浴血黑帮》S5E5 汽车燃烧的一帧，冷青色街道配暖橙色火光" loading="lazy"></p>

照着这个色调生成的场景图：

<p><img src="assets/happywan-shortfilm/asset-street.jpg" alt="按参考色调生成的废墟大街场景图" loading="lazy"></p>

## 资产图

happywan 里把参考素材叫做**资产图**，分角色、场景、道具三类，这支片子用到前两类：

- **角色**：每个角色一张，生成时长相和装甲才能前后一致。
- **场景**：同一条街要做**正打**和**反打**两张，镜头掉转方向时场景才对得上。

**角色**

<p><img src="assets/happywan-shortfilm/asset-char-robot.jpg" alt="角色资产图 char_robot：白色女性机器人，日常形态" loading="lazy"></p>

<p><img src="assets/happywan-shortfilm/asset-robot-max.jpg" alt="角色资产图 robot-max：机器人战斗形态" loading="lazy"></p>

<p><img src="assets/happywan-shortfilm/asset-monster-hound.jpg" alt="角色资产图 char_monster_hound：猩红色机械猎犬" loading="lazy"></p>

<p><img src="assets/happywan-shortfilm/asset-monster-hammer.jpg" alt="角色资产图 char_monster_hammer：双臂撞锤的猩猩状机械" loading="lazy"></p>

<p><img src="assets/happywan-shortfilm/asset-monster-boss.jpg" alt="角色资产图 char_monster_boss：钛钢灰的首领机械" loading="lazy"></p>

**场景：正打和反打**

<p><img src="assets/happywan-shortfilm/asset-street.jpg" alt="场景资产图 loc_scene_street：正打" loading="lazy"></p>

<p><img src="assets/happywan-shortfilm/asset-street-reverse.jpg" alt="场景资产图 loc_scene_street_reverse：反打，同一条街的反方向" loading="lazy"></p>

提示词里的 `@char_robot`、`@loc_scene_street` 这类标签就是资产图的名字，粘贴提示词后要把它们换成你自己的资产图。

## 白模预演

动作复杂的场景，我会先用三维软件做一段**白模**：只有灰色的人和场景，用来定机位、构图、运镜和每个角色走到哪。生成时把白模当参考视频传进去，模型就知道每个镜头该怎么拍。

<!-- TODO 上一期白模和摄影机教程的链接 -->

### 白模和成片对比

左边是白模，右边是同一个镜头生成出来的成片。

**第一部分 · 镜 4**

<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 24px"><figure style="margin:0"><img src="assets/happywan-shortfilm/p1-4-block.jpg" alt="第一部分 · 镜 4白模" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">白模</figcaption></figure><figure style="margin:0"><img src="assets/happywan-shortfilm/p1-4-final.jpg" alt="第一部分 · 镜 4成片" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">成片</figcaption></figure></div>

**第一部分 · 镜 5**

<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 24px"><figure style="margin:0"><img src="assets/happywan-shortfilm/p1-5-block.jpg" alt="第一部分 · 镜 5白模" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">白模</figcaption></figure><figure style="margin:0"><img src="assets/happywan-shortfilm/p1-5-final.jpg" alt="第一部分 · 镜 5成片" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">成片</figcaption></figure></div>

**第一部分 · 镜 7**

<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 24px"><figure style="margin:0"><img src="assets/happywan-shortfilm/p1-7-block.jpg" alt="第一部分 · 镜 7白模" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">白模</figcaption></figure><figure style="margin:0"><img src="assets/happywan-shortfilm/p1-7-final.jpg" alt="第一部分 · 镜 7成片" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">成片</figcaption></figure></div>

**第二部分 · 镜 1**（白模从她背后拍，成片是从正面拍的，角度不同）

<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 24px"><figure style="margin:0"><img src="assets/happywan-shortfilm/p2-1-block.jpg" alt="第二部分 · 镜 1白模" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">白模</figcaption></figure><figure style="margin:0"><img src="assets/happywan-shortfilm/p2-1-final.jpg" alt="第二部分 · 镜 1成片" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">成片</figcaption></figure></div>

**第二部分 · 镜 7A**

<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 24px"><figure style="margin:0"><img src="assets/happywan-shortfilm/p2-7A-block.jpg" alt="第二部分 · 镜 7A白模" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">白模</figcaption></figure><figure style="margin:0"><img src="assets/happywan-shortfilm/p2-7A-final.jpg" alt="第二部分 · 镜 7A成片" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">成片</figcaption></figure></div>

**第二部分 · 镜 8**

<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 24px"><figure style="margin:0"><img src="assets/happywan-shortfilm/p2-8-block.jpg" alt="第二部分 · 镜 8白模" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">白模</figcaption></figure><figure style="margin:0"><img src="assets/happywan-shortfilm/p2-8-final.jpg" alt="第二部分 · 镜 8成片" loading="lazy"><figcaption style="font-size:14px;opacity:.7;text-align:center">成片</figcaption></figure></div>

### 方向参考图

再配一张俯视的方向参考图，标出列车、墙、角色的位置和朝向，防止模型把左右搞反。它只给模型看，不会出现在画面里。

<p><img src="assets/happywan-shortfilm/p1-layout.png" alt="第一部分方向参考图：俯视平面图，标出列车、墙和角色的位置" loading="lazy"></p>

第二部分镜头多，分成前半和后半两张：

<p><img src="assets/happywan-shortfilm/p2-layout-1.png" alt="第二部分方向参考图（前半）" loading="lazy"></p>

<p><img src="assets/happywan-shortfilm/p2-layout-2.png" alt="第二部分方向参考图（后半）" loading="lazy"></p>

## 提示词

下面三份是最终用的提示词，点右上角「复制」即可。提示词是用 [电影感视频提示词 Skill](post.html?p=ai-realism) 写的，想写自己的片子可以装上它。

使用前注意：

- 把提示词里的 `@标签` 换成你自己的资产图，换完检查每个标签前后的字有没有被吃掉。
- 中文版比英文版短得多。英文版太长时会超出输入框的字数上限，结尾被截掉。

### 第一部分（30 秒 · 10 镜）

生成时选上：白模视频 `@video1`、方向参考图 `@layout_map`，以及 8 张资产图。

```text
场景说明
30 秒、10 个镜头，阴天黄昏，一条被毁的未来城市大街。五个平民迎着镜头逃命，身后一台巨型钛钢机械追来，一脚踩死了摔倒的黑人少年。一只猩红色的机械猎犬跳上脱轨磁悬浮列车的车头车顶，扑向摔倒在倾倒混凝土板旁的灰色连帽衫男子。白色女性机器人一拳把猎犬打进街道左边的楼里，在男子前面单膝落地，抬头、站起，然后在镜头的环绕中变身成战斗形态。全部动作都发生在列车车头周围十几米内。

参考说明
@video1 — 白模预演，只参考机位、构图、镜头感、运镜、剪辑点、节奏，以及每个角色站在哪、往哪走。镜 8 里机器人是一根普通的灰色柱子做的替身，只标出她站在哪、每一秒有多高。她每一秒的样子来自 @char_robot、@robot-max 和下面的"变身时间表"。所有身体、表面和材质都按参考，拍成真实的人、机械和地点，动作自然、有真实的重量。
@layout_map — 俯视平面图，只用来保证位置和方向一致，不出现在画面里。
@char_student — 非裔少年，约 15 岁，健康偏运动，浓密黑卷发，黑色立领拉链夹克，白 T 恤，深灰牛仔裤，白球鞋，什么都没背。少年的嗓音，哭喊时会破音。100% 符合参考。
@char_robot — 她的日常形态，15.0 秒到 23.0 秒出现，也是变身的起点。女性身形的机器人，身高正好 1.75 米，身材纤细。圆润的头盔状头部；整张脸是一整块光滑的黑色圆顶玻璃面罩，从额头到下巴，眼睛的高度有一条笔直的水平青色细线；头顶和后脑是白色外壳；两侧是带小圆镜头的白色耳部模块；黑色带棱纹的脖子。珍珠白装甲板，接缝是细细的青色线条；黑色腰腹，有一块圆形腹板；黑色分节的手；黑色膝盖；两只前臂有橙色条纹；黑色分节脊椎。肩膀光滑，背部光滑，前臂干净。100% 符合参考。
@robot-max — 她的战斗形态，只用来定她在 27.0 秒达到的完成样子。3 米高：黑白装甲，带头冠的头盔，冰青色 V 形目镜，高大的 V 形背翼，层叠肩甲，蓝色胸口反应堆，右前臂伸出蓝色光刃，左前臂是六边形能量护盾。100% 符合参考。
@char_monster_hound — 猩红加黑钢的四足机械，猎豹体态，肩高到成年人的头，钢颚，两只红色传感眼。100% 符合参考。
@char_monster_hammer — 警示橙黄加黑钢的猩猩状机械，有两个半人高，双前臂是液压撞锤，一直保持猩猩姿态、拳头撑地。100% 符合参考。
@char_monster_boss — 钛钢灰的直立机械，有三个人叠起来那么高，单只红色独眼，平整厚重的胸甲，背部熔岩红散热鳍片。100% 符合参考。
@loc_scene_street — 只提供从街道近端看向深处时的建筑、材质、残骸和光线：倾倒的混凝土板、斜停的磁悬浮列车、右侧露钢筋的厚墙、远处带塌落轨道的天桥、到处是积水。镜头离列车比这张图近得多；这张图只是场景参考，开场画面按"第一帧"那一段来。100% 符合参考。
@loc_scene_street_reverse — 同一条街的反方向：左边是巨型双面广告牌塔和带青色灯带的弧形玻璃楼，右边是斜倒的混凝土构件，远处是另一座天桥。100% 符合参考。
其他平民：三个穿普通深色城市服装的成年人，以及一个三十多岁、穿灰色连帽衫和深色长裤的男子。

场景布局
列车斜停在左侧和中间车道上，车头离镜头最近，后面的车厢往右斜向深处。列车右侧那条空车道笔直地通向镜头，就是逃跑路线。踩踏点在这条车道上，就在车头右侧、和车头同一个深度。厚墙在右侧中景。倾倒的混凝土板在左侧，位于镜头一侧和车头之间；再往后，左侧人行道上是一栋多层楼，底层是朝街的玻璃门面。踩完以后，首领一直站在踩踏点上；重锤怪蹲在它左后方几步远。残骸间烧着火，烟雾浓度 40%，15 米外开始能看到雾气，火星往上飘，湿柏油路面倒映着火光。

第一帧
视频开场是一个贴地低机位镜头：镜头离湿柏油路面 40 厘米，站在右侧的空车道上。列车车头离镜头 12 米，占画面左边三分之一，车身斜着伸向深处；厚墙在右侧中景；地平线在画面下三分之一的线上。五个平民都还在车头的深度后面，离镜头 15 到 30 米，已经沿着列车右侧全速朝镜头跑来，彼此隔着几步到十几步，少年跑在最后。他们身后 12 米，首领从烟里大步走出来，是一个被火光勾边的黑色剪影。列车车顶是空的。

格式
定时多镜头，10 个镜头，30.0 秒，只在写明的秒数硬切，摄影机不自己加剪辑点。全程实时速度；两次打击各停顿 2–3 帧。

光学
变形宽银幕的质感，椭圆焦外，水平眩光，180° 快门的自然动态模糊。每个镜头的视场角按写明的数值，除了写明变焦的地方，镜头中途不漂移。

摄影机
摄影机是有重量的实体：贴地、低机位、离动作很近，只在写明的地方有手持的不完美感。火光高光过渡柔和，暗部保留细节。

0.0–3.5 秒 — 镜 1，贴地，63°。镜头逆着人流以 3 km/h 匀速往前推，一共推进约 3 米，带一点极轻微的手持颤动。五个人踩着积水朝镜头狂奔；0.3 秒，人群中间的一个成年人边跑边挥手，用嘶哑破音的嗓子喊"Run!"，眼睛看着前方。跑在前面的人越来越大，从镜头左右两侧擦过、出画，擦过时看得清他们满是泥水、因恐惧而扭曲的脸。焦点先对着跑在最前面的人，1.5 秒移到少年身上。0.5 秒和 1.5 秒，首领的脚步震动地面：镜头一颤，积水荡开涟漪，列车顶上落下灰尘。2.3 秒，最重的一步踏在少年身后不远处；地面一跳，镜头一震，然后继续往前推；少年脚下一空，脸朝前扑进积水里，双手拍在水上，发出一声带哭腔的短促叫声。到 3.5 秒，其他人都已出画，少年一个人趴在车道中间，和列车车头在同一个深度，离镜头 8 米，首领就在他身后。
3.5 秒硬切
3.5–6.0 秒 — 镜 2，固定近景，29°，离地 30 厘米，在少年正前方 2 米。他的头肩在画面中间偏右，脸朝镜头；身后是焦外的路面、列车车头，深处的火光在他卷发边缘勾出亮边。他双手撑地抬起上身，泥水从下巴滴下来，扭头越过左肩往后看。4.2 秒，一片猩红光从他身后上方扫下来，把他的脸颊和头发照成红色。4.9 秒，他转回来对着镜头，崩溃了，一只手举过头顶，身后一只巨脚抬起、压下来，先挡住红光，再挡住火光；他头发上的亮边慢慢熄灭，画面从后往前暗下去，6.0 秒几乎全黑。
6.0 秒硬切
6.0–9.0 秒 — 镜 3，固定中景，47°，离地 30 厘米，在少年正前方 5 米。少年坐在画面中间偏下，占画面高度的一大半；身后只装得下首领的两条腿，膝盖以上都在画面上沿之外；深处、首领左后方，重锤怪拳头撑地蹲着，焦外。6.0–6.6 秒：另外四个人从镜头两侧冲过去，灰衣男子在左，三个人在右，身体糊成动态模糊。6.6 秒：少年半坐起来，一只手举过头顶，满脸泪水，直直地往上看；6.7 秒，他朝着落下来的巨脚哭喊"Help!"。一只巨大的钛钢灰机械脚从画面上沿垂直落下，完整可见。7.2 秒，它正正踩在他身上，把他压进柏油路面；这一帧停顿 2–3 帧。7.3–9.0 秒：三四米范围内炸起一圈齐膝高的灰黑色脏水和碎柏油，一圈涟漪沿着水面一路荡到镜头前，画面外两扇车窗被震碎，镜头一震，几滴泥水溅上镜头。
9.0 秒硬切
9.0–12.0 秒 — 镜 4，手持中景，29°，离地 35 厘米，在倾倒混凝土板的右后方，朝深处的列车车头看。混凝土板离镜头两三米，斜着占满画面左侧，是一片深色的前景；列车车顶是空的。9.0 秒，所有声音一下子抽空，只剩一阵细细的高频耳鸣；尘土和水雾在寂静中慢慢飘落。9.0–10.0 秒：灰衣男子从画面右侧跑进来，大口喘气，嘴张着，眼神慌乱；镜头往左横摇跟着他；他在混凝土板旁一绊，脸朝下重重摔进积水里，镜头跟着往下一沉约 15 厘米。10.0–11.0 秒：镜头带着像呼吸一样的轻微晃动，重新对准他；他翻身仰面，头朝镜头，脸朝深处；深处焦外，一道猩红加黑钢的身影从列车后面一跃而上，四爪重重落在车头车顶，车顶一沉，灰尘和积水从边缘震落。11.0–12.0 秒：猎犬怪在车顶伏低，两只红眼亮起，锁定他；他僵住，嘴张着发不出声，然后手脚乱蹬，用手肘撑着在积水里往后蹭，直到后背撞上混凝土板的底部。
12.0 秒硬切
12.0–13.2 秒 — 镜 5，越肩中景，47°，离地 50 厘米，紧贴在男子头后方。他焦外的后脑和肩膀在画面左下；车头车顶和猎犬怪在画面右侧三分之一线上，是清晰的。12.0 秒，尖叫、警报和火焰的轰鸣一下子砸回来。12.0–12.3 秒固定；12.3–13.2 秒，镜头以 2 km/h 缓慢往前推，略往上抬，越过他的左肩，他的后脑滑到画面左下边缘，猎犬怪在画面里越来越大。猎犬怪压低胸口，收紧后腿，慢慢张开钢颚；红光映在湿车顶上；喉咙里滚出一声金属咆哮。
13.2 秒硬切
13.2–14.2 秒 — 镜 5A，固定特写，18°，离地 50 厘米，在男子正前方 1 米。他的脸占满画面中间，背后是虚化的混凝土板；深处的火光照亮他的脸，猎犬怪的红光落在他脸上。焦点在他的眼睛上，眼睛死死盯着镜头上方的车顶。
14.2 秒硬切
14.2–15.2 秒 — 镜 5B，固定，47°，离地 50 厘米，在男子的位置往上看车顶，背后是阴沉的天空和烟。猎犬怪从车顶一跃而下，直扑向他，也直扑向镜头，在画面里迅速变大，利爪张开伸向镜头。
15.2 秒硬切
15.2–17.0 秒 — 镜 6，贴地中景，47°，离地 60 厘米，在半空截击点的右前方 5 米。猎犬怪占满画面左上，正扑向画面左下方画外的男子；它身后是列车车头，画面左侧、车头和混凝土板之间，是那栋楼的玻璃底层。画面右边缘空着。15.4 秒，她以 60 km/h 从画面右边缘冲进来，离镜头不到两米擦过，一瞬间占满半个画面，带起的积水溅上镜头；她就是 @char_robot 本身：1.75 米、纤细的珍珠白机器人，光滑的黑色圆顶面罩，前臂有橙色条纹。从背后看她冲向猎犬怪，在画面里迅速变小。15.7 秒，她在半空迎上猎犬怪，一记右拳打在它头侧；打中时停顿 2–3 帧，镜头一震。猎犬怪横着飞出去，穿过车头和混凝土板之间的空当，砸进那栋楼的底层：整面玻璃门面炸成一片玻璃雨，混凝土墙被砸出一个大洞，碎块和灰尘喷出来；镜头跟着它往左甩。16.4 秒，镜头甩回来，接住落地的她：她原地落下，没有滑行，重重地单膝跪地，一只拳头撑在积水里，低着头；一圈水雾在积水上推开。
17.0 秒硬切
17.0–22.0 秒 — 镜 7，低机位中景，离地 50 厘米，在她正前方 4 米，略微仰拍，镜头站在她和首领之间，首领在镜头身后 12 米。背景是大街的反方向（@loc_scene_street_reverse），火光和烟都在焦外。她在画面中间偏右，正对镜头，每一处细节都和 @char_robot 一模一样：从额头到下巴的光滑黑色圆顶面罩，一条笔直的水平青色细线，白色头部外壳，带小圆镜头的白色耳部模块，黑色棱纹脖子，带青色接缝的珍珠白装甲，圆形腹板，黑色膝盖，前臂的橙色条纹。她右肩后面、画面左侧的深处，是虚化的混凝土板和男子。焦点一直锁在她身上。火光从镜头身后照亮她的正面。17.0–19.0 秒，固定，47°：她单膝跪地一动不动，一只拳头撑在水里，上身微微前倾，头垂着，面罩朝着地面，眼带是暗的；她身后焦外，男子背靠混凝土板僵着，胸口剧烈起伏。19.0 秒起，镜头缓慢平稳地往前推，视场角从 47° 收到 29°。19.0–20.0 秒：她慢慢抬起头，直到面罩正对前方，黑色面罩上的青色细线"嗡"地亮起，变成一道冷硬的细线，光沿着湿漉漉的玻璃滑过；就在同一秒，男子手脚并用爬起来，在水里滑了一下，单手撑住，又爬起来开始跑。20.0–21.0 秒：她开始站起来，水从白色装甲上流下；男子踉跄着往深处跑，越跑越小，从画面左边出画。21.0–22.0 秒：她完全站直，身高 1.75 米，越过镜头盯着首领，纹丝不动。
22.0 秒硬切
22.0–30.0 秒 — 镜 8，一个连续运镜，63°。她全程站在同一个位置，面朝首领，只有镜头在动；她身体的变化完全按下面的"变身时间表"。22.0–23.0 秒：在她正前方的低机位全景，离地 45 厘米，4 米外，她身后是反方向的街景（左边广告牌塔，右边斜倒的混凝土构件）。22.5 秒起，镜头柔和地往前推，开始在她腰部的高度顺时针环绕，离她约 2 米，只略微仰拍，画面里一直保留她从膝盖到头的身体；环绕起步柔和，中间最快、背景带运动模糊，结尾柔和地放慢。她长高的过程中，镜头升到约 1.6 米、退到约 3 米，让她的头一直在画面里。23.0–24.0 秒，镜头在她右侧，背景是街道左边：楼上被撞穿的洞还在往下掉碎块，旁边是倾倒的混凝土板。24.0–25.0 秒，在她正后方，背景是正方向的街景：列车，街道深处首领直立、红眼亮着，重锤怪在它左边拳头撑地蹲着。25.0–26.0 秒，在她左侧，背景是街道近端：斜倒的混凝土构件和广告牌塔一角。26.0–27.0 秒，回到她正前方。27.0–28.3 秒：镜头柔和地退到约 4.5 米，变成低角度全身。28.3–30.0 秒：镜头先平稳地升到她头部的高度，再正对着她的脸往前推，视场角 63° 到 47° 到 29°，直到 V 形目镜占满画面。30.0 秒，画面定格在目镜上。

变身时间表（镜 8；白模里的灰柱子不体现任何变身，她的样子只按这段文字）
22.0–23.0 秒 — 她仍然完全是 @char_robot，1.75 米，所有部位都没变。她双脚踩实，一圈水雾在积水上炸开，青色光线沿着她原有的每一条装甲接缝飞速亮起，关节吐出蒸汽。
23.0–24.0 秒 — 只变腿。白色腿甲沿着原有的接缝分开，顺滑地向外打开，锃亮的活塞从里面伸出来，小腿变长，黑色战斗装甲从白色甲板下面滑出来封住缝隙。身高从 1.75 米升到约 2.2 米。胯部以上仍然完全是 @char_robot：同样光滑的背，同样干净的肩膀和前臂，同样的黑色圆顶面罩和笔直的青色细线。
24.0–25.0 秒 — 脊椎和背翼。黑色分节脊椎像涟漪一样一节一节顺滑地伸长；两块折叠的面板从脊椎上抬起，一节一节展开成高大的 V 形背翼，向上扫开，甩落一片水珠。身高到约 2.5 米。肩膀、前臂和头仍然是 @char_robot 的样子。
25.0–26.0 秒 — 肩甲和护盾。白色肩部护盖沿着铰链往外翻开，层叠的肩甲从下面扇形展开；左前臂的白色面板裂成六边形，一块块展开，锁成一面发光的六边形护盾。身高约 2.8 米。头部仍然是 @char_robot 的头：光滑的黑色圆顶面罩，笔直的青色细线。
26.0–27.0 秒 — 头、胸口、光刃。白色头部外壳上升起一道头冠，外壳往前滑过黑色面罩，笔直的青色细线收窄成 V 形目镜，目镜还是暗的；圆形腹板和胸板像光圈一样打开，蓝色反应堆转起来，越来越亮；右前臂的护壳打开，一道蓝色光刃从里面一节节伸出来。身高到 3 米。
27.0 秒以后 — 她完整地变成 @robot-max，和参考完全一致。29.5 秒，V 形目镜亮起冰青色，一道水平眩光横划过画面。
全程：每个部件都是坚硬的金属，滑动、绕铰链翻转、展开、伸长、锁定，运动过程持续这一秒的大部分时间，看得清楚；每个新部件都从她身上一个具体的原有部位长出来；变化像一道连续的波浪从下往上流过她全身，下面的部件还在归位，上面的已经开始动。她的珍珠白装甲从头到尾颜色和质感不变，打开的缝隙里填进黑色战斗装甲，接缝里是青色的光。

表演
每张脸都看得到皮肤层面的细节：毛孔、汗水、泥水、湿头发、呼出的白气，眼睛是活的，映着火光。
逃跑的人群是真实的恐慌：眉毛高高挑起、往中间挤，眼睛瞪到一圈眼白都露出来，嘴大张着喘气，脸色发白，脖子上青筋绷起，手臂乱摆，跌跌撞撞，谁也顾不上谁。
少年从头到尾是一个吓坏了、一直在哭的边缘的孩子。跑的时候：眉毛高挑、拧在一起，眼眶发红、眼泪打转，嘴角往下撇，下唇发抖，带着抽泣大口喘气。摔进水里后：眼泪和泥水混在一起顺着脸流，下唇发抖，胸口一抽一抽，是哭出来之前的抽噎。看见红光时：眼睛瞪大，瞳孔缩紧，眼泪涌出来、滑过被红光照亮的脸颊，下巴剧烈发抖。转回头时：双眼紧闭，眼泪从眼角挤出来，整张脸皱成一团，嘴张着发出一声哽住的哭声，缩成一团发抖。镜 3 里那一声"Help!"是朝着巨脚、哭到破音的尖叫。
灰色连帽衫男子只想逃，从不回头；倒在地上后，他的眼睛离不开猎犬怪。镜 5A 里：脸上是泥水和汗，眉毛往上挤成一团，眼睛瞪到露出一圈眼白，瞳孔放大，嘴唇发抖，呼吸卡在喉咙里，只能短促地抽气，喉结往下咽了一次，下巴在抖，眼睛一眨不眨地盯着。
她出拳快、准、狠，单膝落地后完全静止；抬头很慢，站起来时从容而笃定。变身时身体顺着每一处变化流动，肩膀像呼吸一样起伏，排气口吐出蒸汽。
猎犬怪像一头有重量的猛兽：落上车顶又重又稳，伏低，盯住猎物，蓄力，张颚，然后扑出去。
首领缓慢、沉重、漠不关心；毫不犹豫地踩下去，然后一直站在原地，脚踩在那个位置上。
重锤怪保持猩猩姿态、拳头撑地，一动不动，只有呼吸的起伏和液压泄气。

物理
每台机械都有真实的重量和惯性：首领每一步都震动地面、荡开积水涟漪、震落灰尘。踩踏是一次垂直的碾压，炸起一圈紧凑的、齐膝高的灰黑色脏水和碎柏油。猎犬怪落上车顶时车顶下沉。这一拳的全部冲量把猎犬怪横着打飞；玻璃碎成落下的玻璃雨，混凝土碎块翻滚，灰尘翻涌。她单膝落地甩出一圈水花。她的变身按"变身时间表"里的机械方式进行，每个部件锁定时都带着落定的重量。

光线
阴天黄昏。街道深处的火光是唯一的暖色主光，所以每个朝街道深处看的镜头里，奔跑的人都是逆光，脸偏暗，轮廓被火光勾亮。冷蓝色的天光补光。镜 5A、镜 7、镜 8 里，她和男子面朝火光，正面是暖光。首领独眼和猎犬怪眼睛的红光按写明的时刻落在脸上和湿漉漉的表面上。白平衡 4000K。烟雾浓度 40%，火星上飘，湿柏油路面倒映火光。

色调
混凝土、玻璃和天空是低饱和的钢蓝和灰；橙色火光是主要的点缀色；红色只留给机械的眼睛；青色只留给她的眼带、装甲接缝和目镜。

声音
只要现场声，没有背景音乐。0–2.3 秒：踩水的脚步声，夹着抽泣的急促喘息，远处的火声，首领沉重的脚步；0.3 秒，一个成年人嘶哑破音地喊"Run!"。2.3 秒：最重的一步，少年扑进水里，一声带哭腔的叫声。3.5–6 秒：少年的抽泣和喘息，红光扫过时一声低沉的嗡鸣，他压不住的哭声，巨脚压下时风声被抽空。6–7.2 秒：人群跑过镜头的脚步声；6.7 秒少年哭到破音地尖叫"Help!"；巨脚落下时一股低沉的气压。7.2–9 秒：一声巨大的闷响，水花和柏油炸开，近处车窗碎裂。9–12 秒：突然寂静，只剩细细的高频耳鸣；寂静中，猎犬怪落上车顶时一声闷闷的金属重响。12 秒：尖叫、警报和火声轰然砸回。12–15.2 秒：猎犬怪的金属咆哮，男子卡在喉咙里的抽气，它扑下时的风声。15.4–17 秒：她冲进来撕开空气的声音，一记重拳，墙体塌陷、整面玻璃门面哗啦砸落，她膝盖砸进水里的闷响。17–22 秒：远处的火声和风声，零星掉落的碎块；17–19 秒男子压着的急促呼吸；19 秒她眼带亮起时一声低沉的嗡鸣，同时是男子连滚带爬的水声；底下升起一股低沉的能量嗡鸣。22–30 秒：装甲滑动、液压、伺服和机械呼吸连成一层，不断升高；反应堆攀升成高频啸叫；目镜亮起时一声低沉有共鸣的爆响。

风格
实地拍摄的真人电影长片质感：真实的火、真水、真烟，全尺寸的实体机械，金属饱经风霜、带划痕、被雨打湿。变形宽银幕，椭圆焦外，水平眩光，细腻胶片颗粒，只在写明的地方带一点手持的不完美感。

输出设置
16:9，24 fps，30.0 秒，全程实时速度，只有两次打击各停顿 2–3 帧。

锁定
开场是离地 40 厘米的贴地镜头，列车车头在 12 米外、占画面左边三分之一，五个人都还在车头后面；整场戏都发生在车头周围十几米内。
一共五个平民在跑；少年跑在最后，摔倒在空车道上、和车头同一个深度。
10.0 秒之前列车车顶一直是空的；猎犬怪只从列车后面跳上来出场。
首领踩完后一直站在踩踏点上；重锤怪一直蹲在它左后方。
猎犬怪被一拳打进街道左边那栋楼的底层。
15.0 秒到 23.0 秒，她完全是 @char_robot：1.75 米，纤细，珍珠白装甲带青色接缝，肩膀光滑，背部光滑，前臂干净、带橙色条纹，一整块光滑的黑色圆顶面罩，上面一条笔直的水平青色细线。
她的脸一直是 @char_robot 的面罩和笔直青色细线，直到 26.0–27.0 秒头盔外壳滑过来盖住它；V 形目镜在 29.5 秒之前一直是暗的。
每个战斗部件只在"变身时间表"里属于它的那一秒出现，看得到它从她身上长出来；她在 27.0 秒才完整变成 @robot-max。
她原地落地，直到 30.0 秒都站在同一个位置；镜 8 里只有镜头在动。
只在 3.5、6.0、9.0、12.0、13.2、14.2、15.2、17.0、22.0 秒硬切；镜 8 是一个连续运镜。
全程只有现场声。
```

<details>
<summary>英文版</summary>

```text
SCENE CONTEXT
A 30-second, ten-shot sequence on a wrecked futuristic avenue at overcast dusk. Five civilians flee toward the camera from a giant titanium machine; it stomps a fallen teenage boy to death. A crimson machine-hound leaps onto the front car of a derailed maglev train and pounces on a man in a grey hoodie who has fallen beside a leaning concrete slab. A white female android smashes the hound into the building on the left side of the street, lands on one knee in front of the man, lifts her head, stands, and transforms into her battle form while the camera circles her. All action happens within about twelve meters of the train's front car.

ACTIVE REFERENCES
@video1 — previz used only for camera position, framing, lens feel, camera movement, cut points, timing, and where each figure stands and travels. In shot 8 the android is a plain grey column standing in for her; it marks only where she stands and how tall she is at each second. Her look in every second comes from @char_robot, @robot-max and the TRANSFORMATION TIMELINE below. Every body, surface and material comes from the references as real photographed people, machines and places, with natural motion and full weight.
@layout_map — top-down plan used only to keep positions and directions consistent; it stays off screen.
@char_student — African American boy, about fifteen, healthy athletic build, dense black curly hair, black stand-collar zip jacket over a white T-shirt, dark grey jeans, white sneakers, carrying nothing. Young voice that cracks when he cries out. 100% matches the reference.
@char_robot — her everyday form, shown from 15.0s to 23.0s and as the base of the transformation. Female-silhouette android exactly 1.75 meters tall, slim. Rounded helmet-like head; the whole face is one smooth glossy black domed glass visor from forehead to chin, with one thin perfectly straight horizontal cyan line at eye level; white shell on the top and back of the head; white ear modules with small round lenses on both sides; black ribbed neck. Pearl-white armor panels with thin cyan seam lines, black midsection with a round abdomen plate, black segmented hands, black knees, orange stripes on both forearms, black segmented spine. Smooth bare shoulders, smooth back, plain forearms. 100% matches the reference.
@robot-max — her battle form, used only for the finished look she reaches at 27.0s. Three meters tall: black-and-white armor, crested helmet, ice-cyan V-shaped visor, tall V-shaped back wings, layered pauldrons, blue chest reactor, blue plasma blade from the right forearm, hexagonal energy shield on the left forearm. 100% matches the reference.
@char_monster_hound — crimson and black-steel four-legged panther-like machine, shoulder at a man's head height, steel jaw, two red sensor eyes. 100% matches the reference.
@char_monster_hammer — hazard orange-yellow and black-steel gorilla-like machine, as tall as two and a half people, hydraulic rams in both forearms, always in a gorilla stance on its knuckles. 100% matches the reference.
@char_monster_boss — titanium-grey upright machine as tall as three people stacked head to toe, one red cyclops eye, flat heavy chest plate, lava-red cooling fins on its back. 100% matches the reference.
@loc_scene_street — supplies only the architecture, materials, wreckage and light of the avenue seen from its near end: leaning concrete slab, angled maglev train, thick rebar wall on the right, sky bridge with a collapsed track far away, puddles everywhere. The camera stands much closer to the train than in this image; this image is a set reference, and the opening frame is the one described under FIRST FRAME. 100% matches the reference.
@loc_scene_street_reverse — the same avenue seen in the opposite direction: giant double-sided billboard tower and curved glass building with cyan light strips on the left, leaning concrete beam on the right, a second sky bridge far away. 100% matches the reference.
Other civilians: three adults in ordinary dark city clothes, and one man in his thirties in a grey hoodie and dark trousers.

LOCATION MAP
The train lies angled across the left and middle lanes, its front car nearest the camera and its rear cars slanting away to the right into the depth. The open right lane runs straight past the right side of the train toward the camera; this is the escape route. The stomp point is in that lane, just right of the front car and level with it. A thick rebar wall stands in the right midground. The leaning concrete slab stands on the left between the camera side and the front car; a multi-storey building lines the left sidewalk beyond it, its ground floor a glass shopfront facing the street. After the stomp the boss stays planted on the stomp point; the hammer machine crouches a few steps behind it on its left. Fires burn among the wrecks, smoke density 40%, haze visible from 15 meters, embers rising, the wet asphalt mirroring firelight.

FIRST FRAME / BLOCKING
The video opens on a low ground-level shot, lens 40 cm above the wet asphalt, standing in the open right lane. The train's front car is 12 meters from the lens and fills the left third of the frame, its body slanting away into the depth; the thick wall sits in the right midground; the horizon sits on the lower third line. All five civilians are still behind the front car's depth, 15 to 30 meters away, already running at full speed toward the camera along the right side of the train, spread a few steps to ten steps apart; the boy runs last. Twelve meters behind them the boss strides out of the smoke, a black silhouette rimmed by firelight. The train roof is empty.

FORMAT MODE
Timed multishot, ten shots, 30.0 seconds, hard cuts only at the stated seconds; the camera cuts only at those points. Real time throughout; each of the two impacts holds for 2–3 frames.

OPTICS
Anamorphic widescreen character, oval bokeh, horizontal flares, natural 180-degree-shutter motion blur. FOV per shot as stated; no drift mid-segment except where a lens change is written.

CAMERA
Physical camera with weight: ground-level, low, close to the action, handheld imperfection only where written. Rich highlight roll-off on fire, deep shadows that keep detail.

0.0s to 3.5s — SHOT 1, ground level, 63°. The camera pushes forward against the crowd at a steady 3 km/h, about 3 meters in total, with a faint handheld tremor. The five run at the lens through the puddles; at 0.3s an adult in the middle of the group screams "Run!" in a hoarse, cracking voice while sprinting and waving an arm, eyes forward. Front runners grow fast and brush past both sides of the lens, out of frame, their mud-streaked faces twisted in terror as they pass. Focus starts on the front runner and racks to the boy at 1.5s. At 0.5s and 1.5s the boss's footfalls jolt the ground: the camera shudders, puddles ripple, dust drops off the train roof. At 2.3s the heaviest step lands close behind the boy; the ground jumps, the camera jolts and keeps pushing; the boy's feet go out and he pitches face-first into the water, hands slapping down, with a short sobbing cry. By 3.5s the others are gone and the boy lies alone in the middle of the lane, level with the train's front car and 8 meters from the lens, the boss right behind him.
3.5s HARD CUT
3.5s to 6.0s — SHOT 2, locked-off close-up, 29°, lens 30 cm high, 2 meters in front of the boy. His head and shoulders sit right of center, facing the lens; behind him the out-of-focus road, the front car and the distant fire rim his curls with light. He pushes up on both hands, muddy water dripping from his chin, and twists to look back over his left shoulder. At 4.2s a sheet of crimson light sweeps down over him from behind and above, painting his cheek and hair red. At 4.9s he turns back toward the lens and breaks down, one hand thrown over his head, as a giant foot rises and comes down behind him, blocking first the red light, then the firelight; the rim light on his hair fades out and the frame darkens from back to front, almost black at 6.0s.
6.0s HARD CUT
6.0s to 9.0s — SHOT 3, locked-off medium, 47°, lens 30 cm high, 5 meters in front of the boy. The boy sits low in the center, filling most of the frame height; behind him only the boss's two legs fit in frame, everything above the knees beyond the top edge; deep in the background, behind and to the left of the boss, the hammer machine crouches on its knuckles, out of focus. 6.0–6.6s: the four other runners burst past both sides of the lens, the grey-hoodie man on the left and three on the right, smeared into motion blur. 6.6s: the boy half sits up, one hand over his head, face wet with tears, staring straight up; at 6.7s he screams "Help!" up at the falling foot. A giant titanium-grey mechanical foot drops vertically from the top edge, fully visible. At 7.2s it lands squarely on him and presses him into the asphalt; this frame holds 2–3 frames. 7.3–9.0s: a knee-high ring of grey-black dirty water and broken asphalt bursts out within three to four meters, a ripple runs across the water all the way to the lens, two train windows shatter off screen, the camera jolts and a few drops of mud hit the lens.
9.0s HARD CUT
9.0s to 12.0s — SHOT 4, handheld medium, 29°, lens 35 cm high, behind and to the right of the leaning slab, looking into the depth at the train's front car. The slab, two to three meters from the lens, fills the left side of the frame as a dark diagonal foreground; the train roof is empty. At 9.0s all sound drops away to a thin high-pitched ringing; dust and spray drift down in the silence. 9.0–10.0s: the grey-hoodie man runs in from frame right, panting, mouth open, eyes darting; the camera pans left with him; beside the slab he trips and slams face-down into the puddle, and the camera dips about 15 cm with the fall. 10.0–11.0s: the camera keeps a slight breathing sway and settles back on him as he rolls onto his back, head toward the lens, facing the depth; deep in the background, out of focus, a crimson and black-steel shape bounds up from behind the train and lands heavily on all fours on the front car's roof, the roof sagging, dust and water shaking off its edges. 11.0–12.0s: the hound flattens itself on the roof, its two red eyes ignite and lock on him; he freezes, mouth open with no sound, then kicks and scrabbles backward through the water on his elbows until his back hits the foot of the slab.
12.0s HARD CUT
12.0s to 13.2s — SHOT 5, over-the-shoulder medium, 47°, lens 50 cm high, right behind the man's head. His out-of-focus head and shoulder sit in the lower left; the front car's roof and the hound sit on the right third line, in focus. At 12.0s screams, sirens and roaring fire slam back in. 12.0–12.3s locked; 12.3–13.2s the camera creeps forward at 2 km/h and rises slightly over his left shoulder, his head sliding to the lower-left edge as the hound grows in frame. The hound lowers its chest, gathers its hind legs, slowly opens its steel jaw; red light glints on the wet roof; a metallic growl rolls from its throat.
13.2s HARD CUT
13.2s to 14.2s — SHOT 5A, locked-off close-up, 18°, lens 50 cm high, 1 meter in front of the man. His face fills the center, the slab soft behind him; firelight from the depth lights his face, the hound's red glow falls across it. Focus on his eyes, which stay fixed on the roof just above the lens.
14.2s HARD CUT
14.2s to 15.2s — SHOT 5B, locked-off, 47°, lens 50 cm high at the man's position, looking up at the roof against the dark sky and smoke. The hound springs off the roof straight at him and straight at the lens, growing fast, claws spread toward the glass.
15.2s HARD CUT
15.2s to 17.0s — SHOT 6, ground-level medium, 47°, lens 60 cm high, 5 meters to the right of and in front of the mid-air interception point. The hound fills the upper left, diving toward the man off frame lower left; behind it the front car, and to the left, between the front car and the slab, the glass ground floor of the building. The right edge of frame is empty. At 15.4s she blasts in from the right edge at 60 km/h, brushing past the lens less than two meters away, filling half the frame for an instant, kicking water onto the glass; she is exactly @char_robot, the slim 1.75-meter pearl-white android with the smooth black domed visor and orange forearm stripes. Seen from behind she races away toward the hound and shrinks in frame. At 15.7s she meets it in mid-air with a right fist to the side of its head; the impact holds 2–3 frames and the camera jolts. The hound flies sideways through the gap between the front car and the slab and crashes into the building's ground floor: the whole glass shopfront bursts into a rain of glass, a large hole is torn in the concrete, chunks and dust blast out; the camera whips left with it. At 16.4s the camera whips back and catches her landing on the spot with no slide, dropping hard onto one knee, one fist planted in the water, head bowed; a ring of spray pushes out across the puddle.
17.0s HARD CUT
17.0s to 22.0s — SHOT 7, low medium, lens 50 cm high, 4 meters directly in front of her, slightly looking up, standing between her and the boss, who is twelve meters behind the camera. Background is the reverse view of the avenue (@loc_scene_street_reverse), soft with fire and smoke. She sits right of center facing the lens, exactly @char_robot in every detail: smooth glossy black domed visor from forehead to chin, one thin straight horizontal cyan line, white head shell, white ear modules with small round lenses, black ribbed neck, pearl-white armor with cyan seams, round abdomen plate, black knees, orange forearm stripes. Behind her right shoulder, on the left of frame, the slab and the man are deep in soft focus. Focus stays locked on her. Firelight from behind the camera lights her front. 17.0–19.0s locked at 47°: she kneels motionless, one fist in the water, upper body leaning slightly forward, head hanging so the visor faces the ground, her eye line dark; out of focus behind her the man sits frozen against the slab, chest heaving. 19.0s onward the camera pushes in slowly and steadily, 47° easing to 29°. 19.0–20.0s: she lifts her head slowly until the visor faces forward, and the cyan line across the black visor hums alive into one cold hard thin line, its glow sliding across the wet glass; in the same second the man scrambles up on hands and feet, slips once in the water, catches himself on one hand, and starts to run. 20.0–21.0s: she begins to rise, water running off her white armor; the man stumbles away into the depth, smaller and smaller, and exits frame left. 21.0–22.0s: she stands fully upright at 1.75 meters and stares past the lens at the boss, perfectly still.
22.0s HARD CUT
22.0s to 30.0s — SHOT 8, one continuous camera move, 63°. She stands on the same spot the whole time, facing the boss, and only the camera moves; her body changes exactly as the TRANSFORMATION TIMELINE below. 22.0–23.0s: low wide from directly in front, lens 45 cm high, 4 meters away, reverse view behind her (billboard tower on the left, leaning concrete beam on the right). From 22.5s the camera eases forward and begins a smooth clockwise orbit at her waist height, about 2 meters from her, looking very slightly up, keeping her from knees to head in frame; the orbit starts gently, is fastest in the middle with motion blur in the background, and slows gently at the end. As she grows the camera rises to about 1.6 meters and widens to about 3 meters so her head stays in frame. 23.0–24.0s the camera is at her right side, background the left side of the street with the torn hole in the building still shedding debris and the leaning slab. 24.0–25.0s directly behind her, background the forward view with the train and, deep in the street, the boss standing upright with its red eye lit and the hammer machine crouched on its knuckles to its left. 25.0–26.0s her left side, background the near end of the street with the leaning concrete beam and a corner of the billboard tower. 26.0–27.0s back in front of her. 27.0–28.3s: the camera eases back to about 4.5 meters into a low-angle full-body shot. 28.3–30.0s: the camera first rises smoothly to her head height, then pushes straight in toward her face, 63° to 47° to 29°, until the V visor fills the frame. At 30.0s the image freezes on the visor.

TRANSFORMATION TIMELINE (shot 8; the previz column shows none of this, so this text is the only guide for her look)
22.0–23.0s — She is still exactly @char_robot, 1.75 meters, every part unchanged. She plants both feet, a ring of mist bursts across the water, cyan light races along every existing armor seam, steam breathes from her joints.
23.0–24.0s — Legs only. The white leg plates part along their existing seams and swing open smoothly, polished pistons extend from inside, the shins lengthen, and black battle armor slides out from under the white plates to seal the gaps. Her height rises from 1.75 to about 2.2 meters. Above the hips she is still exactly @char_robot: same smooth back, same plain shoulders, same plain forearms, same black domed visor with the straight cyan line.
24.0–25.0s — Spine and wings. The black segmented spine lengthens in a smooth ripple, vertebra by vertebra; two folded panels lift out of the spine and unfold segment by segment into tall V-shaped wings sweeping upward, flinging off a spray of water. Height reaches about 2.5 meters. Shoulders, forearms and head are still the @char_robot ones.
25.0–26.0s — Shoulders and shield. The white shoulder covers flip outward on hinges and layered pauldrons fan out from beneath them; on the left forearm the white panels split into hexagons that unfold one by one and lock into a glowing hexagonal shield. Height about 2.8 meters. The head is still the @char_robot head with the smooth black domed visor and the straight cyan line.
26.0–27.0s — Head, chest, blade. A crest rises from the white head shell, the shell slides forward over the black visor, and the straight cyan line narrows into a V-shaped visor that stays dark; the round abdomen and chest plates iris open and a blue reactor spins up, brighter and brighter; the right forearm housing opens and a blue plasma blade extends from it segment by segment. Height reaches 3 meters.
27.0s onward — She is the complete @robot-max, identical to its reference. At 29.5s the V visor ignites ice-cyan and a horizontal flare streaks across the frame.
Throughout: every part is rigid metal that slides, hinges, unfolds, extends and locks with visible motion lasting most of its second; every new part grows out of a specific existing part of her body; the change travels up her body as one continuous wave, lower parts still settling while the next parts begin. Her pearl-white armor keeps the same color and finish from start to end, with black battle armor filling the opened gaps and cyan light in the seams.

PERFORMANCE
Every face reads at skin level: pores, sweat, mud, wet hair, visible breath, living eyes with catch-lights from the fire.
The fleeing crowd shows raw panic: brows shot up and pinched together, whites showing all around the eyes, mouths wide and gasping, faces drained, cords standing out in their necks, arms flailing, stumbling, nobody helping anyone.
The boy is a terrified child on the edge of tears the whole time. Running: brows high and knotted, eyes red and swimming, mouth pulled down, lower lip trembling, sobbing gasps. Down in the water: tears mixing with mud and running down his face, lower lip shaking, chest hitching in the sob before crying. Seeing the red light: eyes stretched wide, pupils pinned, tears spilling over his red-lit cheek, jaw trembling hard. Turning back: eyes squeezed shut, tears forced from the corners, face crumpling, mouth open in a choked cry, curling into himself and shaking. In shot 3 his "Help!" is a cracked, sobbing scream straight up at the foot.
The man in the grey hoodie only wants to escape and never looks back; on the ground he cannot look away from the hound. In shot 5A: mud and sweat on his face, brows crushed upward, whites showing all around the eyes, pupils blown wide, lips trembling, breath caught in his throat in short sharp gasps, his throat moving as he swallows once, chin shaking, eyes fixed and unblinking.
She is fast, exact and brutal in the punch, then utterly still on one knee; her head lifts slowly and she rises with unhurried certainty. During the transformation her body flows with each change, shoulders rising and settling like breath, vents exhaling steam.
The hound moves like a heavy predator: it lands on the roof hard and solid, flattens, fixes on its prey, gathers, opens its jaw, then launches.
The boss is slow, heavy and indifferent; it stomps without hesitation and then stays planted, its foot on the spot.
The hammer machine holds its gorilla stance on its knuckles, motionless except for its breathing and hydraulic venting.

PHYSICS
Real weight and inertia on every machine: each boss footfall shakes the ground, ripples the puddles and drops dust. The stomp is a single vertical crush with a tight knee-high burst of grey-black water and asphalt. The hound's roof landing sags the roof. The punch transfers all its momentum into the hound's sideways flight; glass breaks into a falling rain, concrete chunks tumble, dust billows. Her one-knee landing throws a ring of spray. Her transformation follows the mechanics in the TRANSFORMATION TIMELINE, with the weight of each part settling as it locks.

LIGHTING
Overcast dusk. Firelight from the depth of the street is the only warm key, so in every shot looking down the street the runners are backlit, faces darker, outlines rimmed in fire. Cool blue skylight fill. In shots 5A, 7 and 8 she and the man face the fire, so their fronts are lit warm. Red light from the boss's eye and the hound's eyes falls on faces and wet surfaces as written. White balance 4000K. Smoke density 40%, embers rising, wet asphalt reflecting the fire.

COLOR GRADE
Desaturated steel blues and greys in the concrete, glass and sky; warm orange fire as the dominant accent; red reserved for the machines' eyes; cyan reserved for her eye line, armor seams and visor.

AUDIO
Diegetic sound only, no background music. 0–2.3s splashing footsteps, ragged breathing with sobs in it, distant fire, the boss's heavy footfalls; at 0.3s an adult's hoarse cracking "Run!". 2.3s the heaviest footfall and the boy's splash and sobbing cry. 3.5–6s the boy's sobbing breaths, a low hum as the red light sweeps, his broken cry, the wind sucked out as the foot comes down. 6–7.2s runners' footsteps past the lens; at 6.7s the boy's cracked sobbing scream "Help!"; a low pressure wave as the foot falls. 7.2–9s a huge dull impact, water and asphalt bursting, nearby windows shattering. 9–12s sudden silence with a thin high ringing; inside the silence a muffled heavy metal thud as the hound lands on the roof. 12s screams, sirens and fire crash back in. 12–15.2s the hound's metallic growl, the man's choked gasps, the rush of air as it leaps. 15.4–17s her air-tearing rush, one heavy punch, a wall caving in and a whole glass shopfront crashing down, the thud of her knee into the water. 17–22s distant fire and wind, falling debris; 17–19s the man's suppressed rapid breathing; at 19s a deep hum as her eye line lights, together with the man's splashing scramble; a low energy drone building underneath. 22–30s a continuous rising layer of armor slides, hydraulics, servos and mechanical breathing; the reactor climbing to a high whine; a deep resonant boom as the visor ignites.

STYLE
Live-action feature film photographed on location: practical fire, real water, real smoke, full-size practical machines with weathered, scratched, rain-wet metal. Anamorphic widescreen, oval bokeh, horizontal flares, fine film grain, a touch of handheld imperfection where written.

OUTPUT SETTINGS
16:9, 24 fps, 30.0 seconds, real time throughout with the two 2–3-frame impact holds.

POSITIVE LOCKS
The opening frame is a low ground-level shot from 40 cm with the train's front car 12 meters away in the left third and all five runners still behind it; the whole scene plays within about twelve meters of the front car.
Exactly five civilians run; the boy runs last and falls in the open lane level with the front car.
The train roof stays empty until 10.0s; the hound appears only by leaping up from behind the train.
The boss stays planted on the stomp spot after the stomp; the hammer machine stays crouched behind it on its left.
The hound is punched into the ground floor of the building on the left side of the street.
From 15.0s to 23.0s she is exactly @char_robot: 1.75 meters, slim, pearl-white armor with cyan seams, smooth shoulders, smooth back, plain forearms with orange stripes, and one smooth black domed visor with one thin straight horizontal cyan line.
Her face stays the @char_robot visor with the straight cyan line until the helmet shell slides over it during 26.0–27.0s; the V visor stays dark until 29.5s.
Each battle part appears only in its own second of the TRANSFORMATION TIMELINE and is seen growing out of her body; she becomes the complete @robot-max at 27.0s.
She lands on the spot and stays on that exact spot through 30.0s; in shot 8 only the camera moves.
Cuts only at 3.5, 6.0, 9.0, 12.0, 13.2, 14.2, 15.2, 17.0 and 22.0 seconds; shot 8 is one continuous move.
Diegetic sound only throughout.
```

</details>

### 第一部分 · 变身单独重做（8 秒）

单独重做第一部分最后 8 秒的变身（原片 22–30 秒）。这一版不用白模，全部篇幅只写变身，时长设 8 秒、16:9。

```text
场景概述
一段 8 秒的实拍科幻变身戏，一个连续镜头。黄昏，废墟大道。一台白色女性身形的机器人站在街上，面对十四米外的巨型机械，一件接一件、毫不停顿地变身为战斗形态，镜头贴地绕她转一圈。

启用的参考
@char_robot —— 她的起始形态，和成年男子一样高，修长健美的体型。头部：圆润光滑的头盔形头部，整张脸是一块光亮的黑色玻璃面罩，像摩托车头盔的护目镜一样鼓起，从额头到下巴；一条细细的、笔直的水平青色光线在眼睛高度横穿面罩；头顶和后脑是白色外壳；头部两侧各有一个白色耳部模块，中间有小圆镜头；黑色、一节一节的脖子。身体：光滑的珍珠白装甲板，带细细的发光青色接缝线，黑色机械腰腹，腹部一块圆形黑板，黑色分节的手，黑色膝关节，前臂外侧细细的橙色条纹，后背一条黑色分节脊椎。与参考 100% 一致。
@robot-max —— 她变身完成后的战斗形态，只在最后出现：将近两个人高，黑白装甲，带冠头盔，冰青色 V 形目镜，高耸的 V 形背翼，层叠肩甲，胸口蓝色反应堆，右前臂内置蓝色等离子光刃，左前臂内置六边形能量护盾。与参考 100% 一致。
@char_monster_boss —— 钛钢灰直立机械，三个人叠起来那么高，单只红色独眼。与参考 100% 一致。
@char_monster_hammer —— 警示橙黄的猩猩形机械，拳面撑地蹲着，双前臂内置液压撞锤。与参考 100% 一致。
@loc_scene_street —— 从大道近端朝深处看，左边是斜停的磁悬浮列车。与参考 100% 一致。
@loc_scene_street_reverse —— 同一条大道朝近端看：左边是巨型双面广告牌塔和弧形玻璃楼，右边是斜倒的混凝土构件。与参考 100% 一致。

场景布局
她站在湿漉漉的街道中间。她前方、街道深处，首领站在烟雾里，重锤怪蹲在它左后方几步，它们左边是被砸凹的列车车头。她身后是街道近端。镜头在她正前方时，背景是 @loc_scene_street_reverse ；镜头在她身后时，背景是 @loc_scene_street ，能看到首领和重锤怪。残骸间燃着火，烟雾浓度 40%，火星上飘，积水倒映火光。

格式
一个连续镜头，镜头不切。实时速度。

摄影机
一个平稳、稳定、匀速的连续运动。从她脸前的大特写开始，往后拉并降到离柏油路 40 厘米，以三米半径顺时针绕她一整圈，经过正在变化的部位时贴近过去，最后回到她正前方，升起成低角度英雄仰拍。宽容度高，高光柔和过渡。

光学
从面罩的 18° 开始，环绕时拉开到 84°，最后的低角度仰拍停在 47°。变形宽银幕质感，椭圆焦外，青光和火光产生水平眩光，180° 快门的自然动态模糊。

动作
0.0 到 1.5 秒 —— 她光亮的黑色玻璃面罩大特写，占满画面，弧形表面倒映着首领的红眼和火光。那条笔直的青色光线柔和发光，然后慢慢收紧，变成一条更细、更硬、更亮的线。
1.5 到 2.5 秒 —— 镜头往后拉并降到贴地，露出她全身，和成年男子一样高，站在积水里面对首领。她双脚踩实，一圈水雾在水面上向外炸开。青光沿每一条接缝从脚飞速亮到头，膝关节和髋关节喷出细细的蒸汽。
2.5 到 3.8 秒 —— 镜头滑过她右侧，背后是被砸凹的车厢，贴近她的双腿。白色小腿装甲沿青色接缝裂开，像门一样向两边打开，露出里面锃亮的钢活塞和转动的齿轮。活塞向外推出，小腿像望远镜一样伸长。黑色战斗装甲从大腿里滑下来，扣在打开的缝隙上，噗地喷出一股蒸汽锁定。大腿装甲滑开、变宽，再合拢在更粗壮的骨架上。双腿伸长，她整个身体随之升高，变化一路向上，毫不停顿。
3.8 到 5.1 秒 —— 镜头经过她身后，望向街道深处在烟雾里等待的首领和重锤怪。她黑色的分节脊椎一节接一节向上伸长，像一道顺滑的涟漪，把上身抬得更高。两组折叠的背翼从肩胛骨上解锁，一节接一节展开，向上扫成高耸的 V 形，甩落水珠。背部装甲板向外移开，锁定成更宽、更厚重的轮廓。
5.1 到 6.4 秒 —— 镜头经过她左侧，贴近她的肩膀和前臂。白色肩部护盖向外翻转，下面的黑色层叠肩甲一片接一片扇形展开并锁定。左前臂外壳裂开，六块六边形面板一块接一块滑出、旋转，拼成一面宽大的六边形护盾，青色能量场填满面板之间的缝隙。
6.4 到 7.4 秒 —— 镜头回到她正前方，升成低角度英雄仰拍。头冠从后脑升起；白色头盔板向前滑过黑色玻璃面罩并锁定，那条笔直的青色光线收窄成冰青色的 V 形目镜，此刻还是暗的。胸口装甲像光圈一样分开，露出蓝色反应堆，从微光转到炽亮。右前臂外壳裂开，一道蓝色等离子光刃从里面伸出到全长。
7.4 到 8.0 秒 —— 她完全变成 @robot-max ，将近两人高，背翼张开，蒸汽从装甲上翻滚下来，正对镜头，怪物在镜头身后。她抬起头，V 形目镜亮起冰青色，一道水平眩光划过画面。画面定格。

表演
她从头到尾冷静、完全掌控，目光一直锁定首领。她的身体顺着变化流动，而不是僵直站着：脊椎伸长时肩膀像深吸一口气一样抬起，双腿伸长时重心平稳转移，双臂从身侧微微张开，给护盾和光刃让出空间，排气口有节奏地吐出蒸汽。最后抬头的动作缓慢而笃定。

物理
每个部件都是有真实质量的实心金属：装甲板绕着看得见的铰链转动，活塞在套筒里滑动，齿轮转动，装甲板减速落位时有轻微回弹，卡扣锁死时噗地喷出蒸汽。每个新部件都是从她身上已有的部件里展开、滑出或旋转出来的。水从移动的装甲上流下，从边缘滴落；水雾圈在积水上扩散、消散；蒸汽随风飘；她的双脚始终牢牢踩在湿地上，接触阴影随她长高而变大。

光线
阴天黄昏，5600K。镜头正对她时，火光从街道深处照亮她的正面；镜头在她身后时，火光从背后勾亮她的轮廓。冷蓝色天光从上方补光。她的青色接缝、蓝色反应堆和冰青色目镜从内部照亮周围的金属，并倒映在积水里。镜头环绕时，高光在她白色装甲上滑动。

调色
烟雾和天空是青蓝色暗部，火光照到的金属边缘是深琥珀色，饱和的红色只来自首领的独眼，她身上是珍珠白、光亮的黑、青色和冰蓝；反差浓郁，高光柔和过渡。

音频
纯现场声，每个声音都来自她的身体或街道，声音之间是寂静。0 到 1.5 秒：远处的火声、风声，面罩发出微弱的电流嗡鸣。1.5 到 2.5 秒：水雾圈在水面上炸开的低沉呼啸，关节喷出蒸汽的嘶声。2.5 到 7.4 秒：一整片连绵的机械声，随变化从脚一路升到头：装甲解锁、铰链转动、活塞滑动、齿轮转动、装甲板锁定时沉重的金属撞击声、伺服电机的嗡鸣、液压嘶声、背翼一节节展开、六边形面板滑入到位；反应堆转速升高成越来越尖的啸叫。7.4 到 8.0 秒：目镜亮起时一声低沉、有共鸣的爆响，然后只剩火声和滴水声。

风格
实拍电影长片，所有元素实景拍摄：真实的水、真实的烟和火，全尺寸实体机械，金属饱经风霜、布满划痕、被雨打湿，每一块打开的装甲板里面都有精细的机械结构。细腻胶片颗粒，柔和光晕。原创角色设计。

输出设置
16:9，8 秒，24 fps，实时速度。

正向锁定
只有一台机器人，在原地变身，不离开她站的位置。0.0 到 2.5 秒她完全是 @char_robot ：整张脸是一块圆润光亮的黑色玻璃面罩，眼睛高度一条笔直的水平青色光线，头顶和后脑是白色外壳，头部两侧是带圆镜头的白色耳部模块。2.5 到 7.4 秒之间，她的身高从成年男子一样高稳步长到将近两人高。变化像一道连续的波浪向上传递：先是双腿，然后是脊椎和背翼，再是肩膀和护盾，最后是头盔、胸口和光刃。7.4 秒起她完全是 @robot-max ，光刃内置在右前臂，护盾内置在左前臂。
```

<details>
<summary>英文版</summary>

```text
SCENE CONTEXT
An 8-second live-action sci-fi transformation, one continuous shot, at dusk on a ruined avenue. A white female-silhouette android stands in the street facing a giant machine fourteen meters away and transforms, piece by piece and without a pause, into her battle form while the camera circles her once at ground level.

ACTIVE REFERENCES
@char_robot — her starting form, a man's height, slim athletic figure. Head: a smooth rounded helmet-shaped head whose entire face is one glossy black glass visor, domed like a motorcycle helmet visor, from forehead to chin; a single thin perfectly straight horizontal cyan light line crosses the visor at eye level; white shell on the top and back of the head; a white ear module with a small round lens on each side; black ribbed neck. Body: smooth pearl-white armor panels with thin glowing cyan seam lines, black mechanical midsection with a round black plate on the abdomen, black segmented hands, black knee joints, thin orange stripes on the outer forearms, black segmented spine down the back. 100% matches the reference.
@robot-max — her finished battle form, reached only at the end: nearly two people tall, black-and-white armor, crested helmet, ice-cyan V-shaped visor, tall V-shaped back wings, layered pauldrons, blue chest reactor, blue plasma blade built into the right forearm, hexagonal energy shield built into the left forearm. 100% matches the reference.
@char_monster_boss — titanium-grey upright machine as tall as three people stacked head to toe, one red cyclops eye. 100% matches the reference.
@char_monster_hammer — hazard orange-yellow gorilla-like machine crouched on its knuckles, hydraulic rams on both forearms. 100% matches the reference.
@loc_scene_street — the avenue seen from its near end looking into the depth, with the angled maglev train on the left. 100% matches the reference.
@loc_scene_street_reverse — the same avenue seen toward its near end: giant double-sided billboard tower and curved glass building on the left, leaning concrete beam on the right. 100% matches the reference.

LOCATION MAP
She stands in the middle of the wet street. In front of her, down the street, the boss stands in the smoke with the hammer machine crouched a few steps behind it on its left, the caved-in front car of the train to their left. Behind her lies the near end of the street. When the camera is in front of her, the background is @loc_scene_street_reverse; when it is behind her, the background is @loc_scene_street with the boss and the hammer machine. Fires burn among the wrecks, smoke density 40%, embers rising, puddles mirroring firelight.

FORMAT MODE
One continuous shot, the camera does not cut. Real time.

CAMERA
One smooth stabilized move at constant speed. It starts as an extreme close-up in front of her face, pulls back and sinks to 40 cm off the asphalt, glides one full clockwise circle around her at a radius of three meters, drifting closer to whichever part is changing, and finishes in front of her rising into a low heroic angle. Deep latitude, soft highlight roll-off.

OPTICS
Starts at 18° on her visor, opens to 84° for the orbit, settles at 47° for the final low angle. Anamorphic widescreen character, oval bokeh, horizontal flares from cyan light and fire, natural motion blur at a 180° shutter.

ACTION
0.0s to 1.5s — extreme close-up of her glossy black glass visor, filling the frame, the boss's red eye and the fires reflected in its curved surface. The straight cyan line glows soft, then slowly tightens into a thinner, harder, brighter line.
1.5s to 2.5s — the camera pulls back and sinks to ground level, revealing all of her at a man's height, standing in the puddle facing the boss. She plants her feet; a ring of mist blasts outward across the water. Cyan light races along every seam line from her feet to her head, and thin jets of steam breathe out of her knee and hip joints.
2.5s to 3.8s — the camera glides past her right side, the caved-in train car behind her, and drifts close to her legs. Her white shin panels split along their cyan seams and swing open like doors, revealing polished steel pistons and turning gears inside. The pistons drive outward and her shins telescope longer. Black battle plates slide down out of her thighs and lock over the open gaps with a puff of steam. Her thigh armor slides apart, widens and closes again over a thicker frame. Her whole body rises as her legs lengthen, the change rolling upward without a pause.
3.8s to 5.1s — the camera passes behind her, looking down the street at the boss and the hammer machine waiting in the smoke. Her black segmented spine extends upward vertebra by vertebra in one smooth ripple, lifting her torso higher. Two folded wing assemblies unlatch from her shoulder blades, unfold segment after segment and sweep up into a tall V, shedding water. Her back armor plates shift outward and lock into a broader, heavier silhouette.
5.1s to 6.4s — the camera passes her left side and drifts close to her shoulder and forearm. Her white shoulder caps roll outward and, from underneath, black layered pauldrons fan open plate by plate and lock. Her left forearm housing splits; six hexagonal panels slide out one after another, rotate and tessellate into a wide hexagonal shield, and a cyan energy field fills the gaps between them.
6.4s to 7.4s — the camera arrives back in front of her and rises into a low heroic angle. A crest lifts from the back of her head; white helmet plates slide forward over the black glass visor and lock, and the straight cyan line narrows into an ice-cyan V-shaped visor that stays dark for now. Her chest plates part like an iris, revealing a blue reactor that spins up from a dim glow to blazing. The housing on her right forearm splits and a blue plasma blade extends from it to full length.
7.4s to 8.0s — she stands complete as @robot-max, nearly two people tall, wings spread, steam rolling off her armor, facing the camera, the monsters behind the camera. She lifts her head; the V visor ignites ice-cyan and a horizontal flare streaks across the frame. The frame holds.

PERFORMANCE
She stays calm and fully in control from start to finish, her gaze fixed on the boss. Her body flows with the change instead of standing rigid: her shoulders rise as if drawing a deep breath when the spine extends, her weight shifts smoothly as her legs lengthen, her arms open slightly from her sides to make room for the shield and blade, and her vents exhale steam in rhythm. When she lifts her head at the end, it is slow and certain.

PHYSICS
Every part is solid metal with real mass: panels swing on visible hinges, pistons slide inside sleeves, gears turn, plates decelerate and settle into place with a slight recoil, latches clamp with a puff of steam. Each new part emerges by unfolding, sliding or rotating out of a part already on her body. Water runs off the moving armor and drips from her edges; the mist ring spreads across the puddle and fades; steam drifts with the wind; her feet keep firm contact with the wet ground and their contact shadows grow as she grows.

LIGHTING
Overcast dusk at 5600K. Firelight from the depth of the street lights her front when the camera faces her and rims her edges from behind when the camera is behind her. Cool blue sky fills from above. Her cyan seam lines, the blue reactor and the ice-cyan visor light the metal around them from within and reflect in the puddle. Specular highlights slide across her white armor as the camera circles.

COLOR GRADE
Teal-blue shadows in the smoke and sky, deep amber on metal edges struck by fire, saturated red only from the boss's eye, pearl white, glossy black, cyan and ice-blue on her; rich contrast with soft highlight roll-off.

AUDIO
Pure location sound, every sound coming from her body or the street, with silence between sounds. 0 to 1.5s: distant fire, wind, a faint electric hum from her visor. 1.5 to 2.5s: the mist ring bursting across the water with a low whoosh, steam hissing from her joints. 2.5 to 7.4s: one continuous rolling cascade of machinery that rises with the change from her feet to her head: panels unlatching, hinges swinging, pistons sliding, gears turning, plates locking with heavy metallic clunks, servo whirs, hydraulic hisses, wing segments unfolding, hexagonal panels sliding into place; the reactor spinning up into a rising whine. 7.4 to 8.0s: the visor igniting with a deep resonant burst, then only fire and dripping water.

STYLE
Photographed live-action feature film, every element filmed on location: practical water, real smoke and fire, a full-scale physical machine with weathered, scratched, rain-wet metal and fine mechanical detail inside every opening panel. Fine film grain, gentle halation. Original character design.

OUTPUT SETTINGS
16:9, 8 seconds, 24 fps, real time.

POSITIVE LOCKS
One android only, transforming in place without leaving the spot where she stands. From 0.0s to 2.5s she is exactly @char_robot: one rounded glossy black glass visor covering the whole face, a single straight horizontal cyan line at eye level, white shell on top and back of the head, round-lensed white ear modules on both sides. Her height grows steadily from a man's height to nearly two people tall between 2.5s and 7.4s. The change travels upward as one continuous wave: legs, then spine and wings, then shoulders and shield, then helmet, chest and blade. From 7.4s she is exactly @robot-max, with the blade built into her right forearm and the shield built into her left forearm.
```

</details>

### 第二部分（35 秒 · 20 镜）

生成时选上：白模视频 `@video1`（只作宽松参考）、两张方向参考图 `@p2_layout_map_1` 和 `@p2_layout_map_2`，以及 6 张资产图。时长设 35 秒、16:9。

```text
场景
一段 35 秒的实拍科幻打戏，20 个硬切，紧接上一段。黄昏，近未来的废墟大道。@robot-max 迎战三台机械：硬接重锤怪的重击并斩断它的腿，把猎犬怪劈成两半，冲过首领独眼的激光扫射，在列车车顶狂奔，在半空斩下首领的头。首领双脚始终不动，只原地转身。

参考
@video1 —— 粗略白模，只宽松参考机位在哪一侧、角色在画面哪边、移动路线和剪辑节奏。里面的灰色方块人和镜头都是僵硬的占位；所有身体动作和运镜按下文重新完成。
@p2_layout_map_1（0–15.9 秒）和 @p2_layout_map_2（15.9–35 秒）—— 俯视图，上方是深处，用于位置、路线和方向；不出现在画面里。
@robot-max —— 黑白女性战斗机器人，将近两人高，冰青色 V 形目镜，V 形背翼，右前臂蓝色等离子光刃，左前臂六边形能量护盾。与参考 100% 一致。
@char_monster_hammer —— 橙黄加黑的猩猩形机械，两个半人高；前臂就是液压重锤；拳面撑地行走。与参考 100% 一致。
@char_monster_hound —— 猩红加黑的四足猎豹形机械，钢颚，红眼。与参考 100% 一致。
@char_monster_boss —— 钛钢灰直立机械，三人高，单只红色独眼，熔岩红背鳍。与参考 100% 一致。
@loc_scene_street —— 正打，从近端看向深处。@loc_scene_street_reverse —— 反打，看向近端。与参考 100% 一致。

布局
磁悬浮列车斜停在左侧和中间车道：车头就在她左前方，与首领齐平、在首领左边十几米，车窗已碎；车尾在深处、靠近重锤怪。首领站在深处中间偏右的坑上。左边楼底层有一个撞穿的破洞。倾倒的混凝土板在近端左侧。露钢筋的厚墙在右侧中景。侧面镜头从厚墙一侧拍：深处和首领的激光始终在画面右边。火光，烟雾 40%，15 米外有薄雾，火星上飘，湿柏油路面反光。

第一帧
视频从这一帧开始：正打，与 @loc_scene_street 一致，机位在她身后 5 米，离地 40 厘米，63°。她背对镜头站在前景右侧三分之一，全身入画，占画面高度一大半，膝盖微曲，背翼半张，护盾收在左腰，亮着的光刃垂在右侧，被火光勾边。倾倒的板切进左边缘；列车从左到中，车头最近。深处中间偏右，首领面朝她，独眼暗亮；它左后方、靠近车尾，重锤怪拳面撑地蹲着。厚墙在右侧中景。左边楼的破洞漆黑，洞前路面空。画面只有这四个角色，都在呼吸、都是活的。

格式
定时多镜头，只在写明的秒数切。实时速度，6.45、14.4、30.4 秒各停顿两帧，27.7 到 30.4 秒三分之一速度慢动作。16:9，35 秒，24 fps。

摄影与光学
特技组摄影师，每个镜头都是活的：全景缓慢推进，近景和中景手持轻微浮动，每次撞击猛震一下、半秒内稳住，摇镜领先她的运动。大多贴地，让机械显得高耸。镜 1、2、6、8 用 63°；3B、7B 用 29°；7C 用 18°；其余 47°。变形宽银幕，椭圆焦外，水平眩光，180° 快门动态模糊。

动作质感
@robot-max 像穿动力装甲的顶尖武术家：流畅、连贯，绝不僵硬。每个动作都有蓄力、出手、收势：重心压到后腿，先转胯，再带肩，再甩臂；光刃穿过目标后绕回防守位。屈膝、重心低，动作之间有细碎调整步；头保持平稳盯着威胁；每次转身、起跳、落地背翼都弯曲张开保持平衡。动作之间从不站定。重锤怪带着巨大质量：蓄力慢，惯性带过每一击，打完会踉跄。猎犬怪奔跑时脊柱一伸一缩。首领转身缓慢，伺服迟滞，独眼修正时一顿一顿。

打斗细节
每一击都有清楚的接触点，双方都有反应，碎屑顺着受力方向飞。护盾六边形在击中点泛起涟漪、闪白。光刃留下短短的蓝色拖尾。切口熔成橙红、滴落金属；断线甩动喷火花；深色液压油喷溅；装甲开裂剥落。激光在柏油上烧出发光的沟，把积水蒸成白雾，留下小火。每次撞击在水面推出一圈冲击波。

动作
0–2.5 秒 镜 1，全景，即第一帧，缓慢推进。重锤怪猛抬头盯住她，低吼，拳面撑地以每小时 30 公里冲来，两步沉重跃步，积水跳起；她重心沉进脚跟，护盾一块块展开。2.0 秒它后腿一缩腾空，柏油被蹬裂。
2.5 秒 硬切
2.5–4.9 秒 镜 2，大全景，厚墙一侧 12 米，离地 40 厘米。她在左；腾空的重锤怪从右上压下，双臂在头顶并拢。她以左脚为轴朝镜头侧跨，背翼张开，水拍上镜头。3.4 秒双臂砸在她原来的位置：五米大坑，柏油飞起，比她还高的水墙，镜头一震。她滑成蹲姿转身；重锤怪把臂从坑里拔出转向她，她横移上前，正对它站定。
4.9 秒 硬切
4.9–6.9 秒 镜 3A，全景，正侧面 15 米，离地 60 厘米，缓慢推进，两者全身入画，相距三米。它直起身把一条锤臂高高举起，活塞嘶响；她深蹲分腿，护盾举过头顶正对锤臂。5.9 秒它像拉满的弓一样停住；6.2 秒带着全身重量砸下；6.45 秒锤头正中护盾，六边形闪白，火花和水炸开，停顿两帧。她膝盖一弯，脚下柏油碎裂；她顶住了。
6.9 秒 硬切
6.9–7.9 秒 镜 3B，近景，手持，她前侧 5 米，低角度仰拍，29°：她的盾臂和头盔，锤臂从右上压下，摩擦抖动，火花弹到目镜上，手臂发抖，液压尖啸，一块盾面裂开。她缩头，双脚往下踩。
7.9 秒 硬切
7.9–9.4 秒 镜 3C，全景，与 3A 同侧。她从双腿发力把锤掀开，它往后踉跄。8.1 秒她顺势压低、转胯，光刃贴地横扫，从膝盖斩断它撑地的腿，切口熔红，液压油喷出。它侧翻砸进水里，镜头一震。她起身，光刃绕回防守位，转向首领，红光从画面右边扫过她。
9.4 秒 硬切
9.4–11.4 秒 镜 4，全景，厚墙一侧 19 米，离地 80 厘米。一道粗红激光从画面右边轰在她举起的护盾上。她整个身体顶上去，仍被往画面左边推出十几米，双脚犁出冒火花的沟，积水蒸成白雾；镜头跟着摇。10.9 秒激光断，她往后一仰，重重摔进水里。
11.4 秒 硬切
11.4–13.4 秒 镜 5A，中景，她右侧 6 米，离地 30 厘米，朝左边的楼。她横躺在前景，破洞在她身后画面中间。她撑起手肘、甩头；洞里亮起两点红光，@char_monster_hound 冲破玻璃和混凝土，以每小时 50 公里贴地扑来，绕过混凝土板，在她面前几米蹬地腾起。
13.4 秒 硬切
13.4–14.4 秒 镜 5B，近景，她贴地仰视的主观视角，护盾边缘入画。猎犬怪直扑镜头，钢颚大张，红眼锁定，利爪张开，扑满画面。
14.4 秒 硬切
14.4–15.9 秒 镜 5C，中景，她脚下方向 9 米，离地 60 厘米，正打，首领小小地在右侧深处。她半躺着拧身往上一刀，把猎犬怪从颚到尾劈开，停顿两帧。发光的两半从她两侧分开，拖着火花和线缆翻滚进水里；她翻成单膝跪地再弹起，光刃回到防守位。
15.9 秒 硬切
15.9–16.9 秒 镜 6，大全景，首领前方 8 米，离地 20 厘米，大仰角，缓慢推进。首领占满画面；独眼亮到发白，背鳍一片片亮成熔岩红，头顶热浪扭曲。
16.9 秒 硬切
16.9–18.2 秒 镜 7A，首领左肩后的越肩全景，高 4 米，反打；它的头在右侧是一大片虚影，她在远处很小。激光射出；她已经在狂奔，猛地往右一折，爆炸追着脚后跟。
18.2 秒 硬切
18.2–19.4 秒 镜 7B，中景，以每小时 40 公里平行跟拍，距离 9 米，离地 1 米。她朝画面右边狂奔；激光砸在她身后半步，熔渣溅上后背；她外侧脚一踩，在水里滑出，压胯折返。
19.4 秒 硬切
19.4–19.9 秒 镜 7C，首领独眼大特写，镜头环一顿一顿地追她，激光根部扫向一侧。
19.9 秒 硬切
19.9–21.3 秒 镜 7D，全景，厚墙一侧 11 米，离地 40 厘米，倒地的重锤怪横在前景。她从左边冲来，一脚踩它背上跃过，收膝、张翼。20.7 秒激光从画面右边把重锤怪拦腰切断，炸成火球和碎甲，镜头一震。她落在另一边，一滚继续跑。
21.3 秒 硬切
21.3–22.5 秒 镜 7E，同 7A 机位。她已到中景，大了很多，身后火球翻滚，左折右折冲来；激光在她身边半步炸起水柱和火柱。
22.5 秒 硬切
22.5–24.1 秒 镜 7F，中景，手持，她前方 5 米，离地 50 厘米，镜头后退。齐腰激光从画面左边扫来，她后仰贴地跪滑钻过去，随即弹起。23.3 秒激光切掉她右翼尖，翼尖喷着火花旋飞，断口发光；她躯干一抖，全速继续。
24.1 秒 硬切
24.1–25.9 秒 镜 7G，全景，她路线旁 13 米，高 2 米越过冒烟的重锤怪残骸，正打，跟摇；列车车头在左侧深处。她从右往左跑；激光把她身边的废车切成两半炸开；她压低从火下穿过，护盾拍开碎片，从左边出画奔向列车。
25.9 秒 硬切
25.9–30.9 秒 镜 8，全景，列车车头上方 4 米，朝右看首领：它全身在画面右侧，已转向列车，独眼喷着激光；镜头缓慢向上向右升起跟着她。25.9–27.7 秒实时：她跳上车顶背对镜头狂奔，每步踩出凹坑，激光在她身后切出熔红的线。27.7 秒她踩实、下沉、猛地往右蹬起；三分之一速度。慢动作：车厢下沉倾斜，车窗炸开，玻璃悬空；她张开背翼飞向首领的头，在火光里收身前空翻成剪影，光刃划出一整圈蓝弧。30.4 秒蓝弧斩过首领脖子，停顿两帧，激光断，恢复实时；她从它头上翻过，落向身后。
30.9 秒 硬切
30.9–31.9 秒 镜 9，中景，她落点远侧 7 米，离地 40 厘米，反打。厚墙在左侧深处；首领在她身后右边，侧身，脖子在画外。她落下单膝砸地，一手撑地，背翼猛张刹住，水雾炸成一圈，地面开裂，镜头一震。低头，光刃垂着；断颈的火花从上方洒下。
31.9 秒 同一镜头不切，成为镜 10。
31.9–35.0 秒 首领的头掉进画面，砸进她身前的水里，滚到她手边靠镜头一侧停下；独眼闪两下熄灭。焦点移到首领：无头身体一晃，背鳍褪成灰色，朝画面右边列车旁倒下；35.0 秒轰然砸地，她身后腾起一大片水。她仍单膝跪地低头，背翼收拢，关节冒蒸汽。画面定格。

光线与色彩
黄昏 5600K。深处火光是暖色主光，冷蓝天光补光。红色激光把经过的一切染成流动的红光；熔化金属发橙光；她的光刃和护盾投下冷蓝光。青色暗部，琥珀色金属边缘，红色只来自首领和猎犬，青色只来自她。湿柏油倒映所有光源。

物理
处处有真实质量：脚步让积水泛起波纹，碎片走抛物线，断掉的部分带惯性翻滚，车顶凹陷、车厢在悬挂上下沉，每只脚和每个身体下都有接触阴影；慢动作里粒子一起变慢。

音频
只有现场声，没有音乐：液压低吼、沉重脚步、巨大撞击、金属摩擦、光刃嘶声、激光起伏的尖啸、爆炸、水声。慢动作时所有声音拉长压低，30.4 秒一声锐利的切割声。结尾只剩火声和落水声。

风格
实拍电影，真实的水、烟、火，全尺寸、饱经风霜、被雨打湿的机械，世界级特技团队，细腻胶片颗粒，原创设计。

锁定
一台机器人，每种机械各一台。光刃在右前臂，护盾在左前臂。她的动作始终流畅，有重心转移和收势。23.3 秒起右翼末端是发光断口。首领双脚始终在坑上。猎犬怪 11.4 秒前一直藏着。列车停在原地。侧面镜头深处和激光在画面右边。镜 1、5B、5C、6、7G、8 与 @loc_scene_street 一致；7A、7E、7F、9、10 与 @loc_scene_street_reverse 一致。
```

<details>
<summary>英文版</summary>

```text
SCENE
A 35-second live-action sci-fi fight, 20 hard cuts, continuing straight from the previous scene. Dusk on a ruined near-future avenue. @robot-max fights three machines: she blocks the hammer brute's smash and cuts its leg off, splits the hound in two, runs through the boss's sweeping eye laser, sprints across the train roof and beheads the boss in mid-air. The boss never moves its feet; it only turns in place.

REFERENCES
@video1 — rough blockout, used loosely for camera side, screen positions, move paths and cut rhythm only. Its grey figures and cameras are stiff placeholders; all body and camera motion is performed fresh as written below.
@p2_layout_map_1 (0–15.9s) and @p2_layout_map_2 (15.9–35s) — top-down plans, far end at the top, for positions, paths and directions; off screen.
@robot-max — white-and-black female battle android, nearly two people tall, ice-cyan V visor, V-shaped back wings, blue plasma blade in the right forearm, hexagonal energy shield in the left forearm. 100% matches the reference.
@char_monster_hammer — orange-yellow and black gorilla-like machine, two and a half people tall; its forearms are its hydraulic hammers; walks on its knuckles. 100% matches the reference.
@char_monster_hound — crimson and black four-legged panther-like machine, steel jaw, red eyes. 100% matches the reference.
@char_monster_boss — titanium-grey upright machine three people tall, one red cyclops eye, lava-red back fins. 100% matches the reference.
@loc_scene_street — forward view, from the near end into the depth. @loc_scene_street_reverse — reverse view, toward the near end. 100% match the references.

LAYOUT
The maglev train is parked diagonally across the left and center lanes: its front car is just ahead of her on her left, level with the boss a dozen meters to its left, windows shattered; its rear car is deep down the street near the hammer brute. The boss stands deep center-right on its crater. A smashed hole opens in the ground floor of the left building. A leaning concrete slab stands at the near end on the left. A thick rebar wall stands right midground. Side shots are taken from the thick-wall side: the far end and the boss's laser are always on frame right. Fires, smoke density 40%, haze from 15 m, rising embers, wet reflective asphalt.

FIRST FRAME
The video opens on this frame: forward view matching @loc_scene_street, camera 5 m behind her, 40 cm high, 63°. She stands in the right third of the foreground, back to camera, full body, filling most of the frame height, knees soft, wings half spread, shield folded at her left hip, lit blade hanging at her right side, rim-lit by fire. The leaning slab cuts the left edge; the train runs from left to center, front car nearest. Deep center-right the boss faces her, eye glowing dimly; behind and left of it, near the train's rear, the hammer brute crouches on its knuckles. The thick wall stands right midground. The left building's hole is dark and the road before it empty. Only these four figures, all breathing and alive.

FORMAT
Timed multishot; cuts only at the stated seconds. Real time, with two-frame holds at 6.45s, 14.4s and 30.4s, and one-third-speed slow motion from 27.7s to 30.4s. 16:9, 35 seconds, 24 fps.

CAMERA & OPTICS
A stunt-unit operator, every shot alive: wides push in slowly, close and medium shots are handheld with a light float, a sharp jolt on every impact settling within half a second, pans leading her motion. Mostly near ground level so the machines tower. 63° for shots 1, 2, 6, 8; 29° for 3B and 7B; 18° for 7C; 47° for all others. Anamorphic, oval bokeh, horizontal flares, 180° shutter motion blur.

MOTION
@robot-max moves like an elite martial artist in powered armor: fluid, continuous, never stiff. Every move has a wind-up, a strike and a follow-through: weight loads into the back leg, hips turn, then shoulders, then the arm whips through; the blade passes through its target and loops back to guard. Knees bent, center of gravity low, small adjusting steps between moves; her head stays level and tracks the threat; her wings flex and flare for balance on every turn, jump and landing. She never stands still between moves. The hammer brute moves with huge mass: slow wind-ups, momentum carrying it past each blow, staggering after. The hound gallops with a stretching, compressing spine. The boss turns slowly with heavy servo hesitation, its eye correcting in small jerks.

FIGHT DETAIL
Every hit has a clear contact point, both bodies react, and debris flies along the force. Shield hexagons ripple and flare white at impact. The blade leaves a short blue trail. Cuts glow molten orange and drip metal; severed cables whip and spark; dark hydraulic fluid sprays; armor cracks and peels. The laser burns a glowing groove into the asphalt, flash-boils puddles to steam and leaves small fires. Every impact throws a shock ring across the water.

ACTION
0–2.5s SHOT 1, wide, the first frame, slow push-in. The hammer brute snaps its head up at her, growls, and charges on its knuckles at 30 km/h in two heavy bounding strides, puddles jumping; she sinks into her heels as her shield unfolds panel by panel. 2.0s it coils and vaults into the air, the asphalt cracking.
2.5s HARD CUT
2.5–4.9s SHOT 2, extreme wide, thick-wall side 12 m, 40 cm high. She is on the left; the airborne brute drops from the upper right, both arms joined overhead. She pivots on her left foot and sidesteps toward camera, wings flaring, water hitting the lens. 3.4s both arms smash where she stood: a five-meter crater, flying asphalt, a water wall taller than her, the camera jolts. She slides to a crouch and turns; the brute wrenches its arm out of the crater and turns to her, and she shuffles in to stand right in front of it.
4.9s HARD CUT
4.9–6.9s SHOT 3A, wide, square side-on 15 m, 60 cm high, slow push-in, both full body, three meters apart. It rears up and lifts one hammer arm high, pistons hissing; she drops into a deep wide crouch, shield overhead squarely beneath it. 5.9s it hangs, drawn back like a bow; 6.2s it swings down with its full weight; 6.45s the hammer hits dead center on the shield, hexagons flaring white, sparks and water bursting, two-frame hold. Her knees buckle and the asphalt shatters under her feet; she holds.
6.9s HARD CUT
6.9–7.9s SHOT 3B, close, handheld, 5 m off her front side, low, looking up, 29°: her shield arm and helmet, the hammer arm pressing down from the upper right, grinding and juddering, sparks bouncing off her visor, her arm trembling, hydraulics shrieking, a shield panel cracking. She tucks her head and digs her feet in.
7.9s HARD CUT
7.9–9.4s SHOT 3C, wide, same side as 3A. She drives up from her legs and throws the hammer off; it staggers back. 8.1s in the same motion she drops low, spins her hips and sweeps the blade along the ground, slicing its supporting leg off at the knee, the cut molten, fluid spraying. It crashes sideways into the water, the camera jolts. She rises, blade looping back to guard, and turns toward the boss as red light washes over her from frame right.
9.4s HARD CUT
9.4–11.4s SHOT 4, wide, thick-wall side 19 m, 80 cm high. A thick red laser from frame right slams into her raised shield. She leans into it but is shoved a dozen meters toward frame left, feet ploughing sparking trenches, puddles boiling to steam; the camera pans with her. 10.9s the beam cuts out, she pitches back and falls hard into the water.
11.4s HARD CUT
11.4–13.4s SHOT 5A, medium, 6 m off her right side, 30 cm high, facing the left building. She lies across the foreground; the hole is mid-frame behind her. She props up on her elbows and shakes her head; two red points ignite in the hole and @char_monster_hound bursts out through glass and concrete, races at her low at 50 km/h, swings around the slab and kicks off a few meters from her.
13.4s HARD CUT
13.4–14.4s SHOT 5B, close, her low point of view looking up, her shield edge in frame. The hound flies straight at the lens, jaw wide, red eyes locked, claws spread, filling the frame.
14.4s HARD CUT
14.4–15.9s SHOT 5C, medium, 9 m beyond her feet, 60 cm high, forward view, the boss small and deep on the right. Half-lying, she twists and whips the blade up, splitting the hound from jaw to tail, two-frame hold. The glowing halves peel past both sides of her trailing sparks and cables and tumble into the puddles; she rolls to one knee and springs up, blade at guard.
15.9s HARD CUT
15.9–16.9s SHOT 6, extreme wide, 8 m in front of the boss, 20 cm high, steep up-angle, slow push-in. The boss fills the frame; its eye flares white-hot, its fins glow lava red one by one, heat rippling above it.
16.9s HARD CUT
16.9–18.2s SHOT 7A, over-the-shoulder wide behind the boss's left shoulder, 4 m high, reverse view; its head is a huge soft shape on the right, she is small in the distance. The beam fires; she is already sprinting, cuts hard right, explosions chasing her heels.
18.2s HARD CUT
18.2–19.4s SHOT 7B, medium, tracking parallel with her at 40 km/h, 9 m away, 1 m high. She sprints toward frame right; the beam hits half a step behind her, molten spatter on her back; she plants her outside foot, slides through the water, drops her hips and cuts back.
19.4s HARD CUT
19.4–19.9s SHOT 7C, extreme close-up of the boss's eye, its lens rings jerking as it tracks her, the beam's root sweeping aside.
19.9s HARD CUT
19.9–21.3s SHOT 7D, wide, thick-wall side 11 m, 40 cm high, the fallen hammer brute across the foreground. She runs in from the left, plants a foot on its back and vaults over, knees tucked, wings flared. 20.7s the beam from frame right cuts the brute in half at the waist; it explodes in a fireball of armor shards, the camera jolts. She lands beyond, rolls and keeps running.
21.3s HARD CUT
21.3–22.5s SHOT 7E, same setup as 7A. She is in the midground now, much larger, the fireball behind her, charging and cutting left and right; the beam raises columns of water and fire half a step beside her.
22.5s HARD CUT
22.5–24.1s SHOT 7F, medium, handheld, 5 m in front of her, 50 cm high, backing away as she charges at camera. A waist-high beam sweeps in from frame left; she knee-slides under it, leaning back almost flat, and springs up. 23.3s the beam shears off her right wing tip, which spins away sparking, the stump glowing; her torso jerks and she keeps full speed.
24.1s HARD CUT
24.1–25.9s SHOT 7G, wide, 13 m from her path, 2 m high over the smoking brute halves, forward view, panning; the train's front car deep left. She runs right to left; the beam cuts a wrecked car beside her in half and it explodes; she ducks under the fire, shield swatting debris, and exits left toward the train.
25.9s HARD CUT
25.9–30.9s SHOT 8, wide, above the train's front car, 4 m high, looking right at the boss, which stands full body on frame right, turned to the train, eye firing; the camera cranes slowly up and right with her. 25.9–27.7s real time: she springs onto the roof, back to camera, and sprints, each step denting the roof, the beam cutting a molten line behind her. 27.7s she plants, sinks and kicks off hard to the right; one-third speed. Slow motion: the car sinks and tilts, windows burst, shards hang in the air; she flies toward the boss's head, wings spread, tucks into a forward somersault silhouetted against the fire, her blade drawing a full blue circle. 30.4s the arc passes through the boss's neck, two-frame hold, the beam cuts out, real time resumes; she flips over its head and drops behind it.
30.9s HARD CUT
30.9–31.9s SHOT 9, medium, 7 m beyond her landing spot, 40 cm high, reverse view. The thick wall deep left; the boss stands behind her on the right, side-on, its neck above frame. She drops in and slams onto one knee, a hand on the asphalt, wings snapping open to brake, a ring of mist blasting out, cracks spreading, the camera jolts. Head down, blade hanging; sparks pour from the severed neck above.
31.9s the same shot continues with no cut as SHOT 10.
31.9–35.0s The boss's head drops into frame, splashes in front of her, rolls and stops by her hand on the camera side; its eye flickers twice and dies. Focus racks to the boss: the headless body sways, its fins fade to grey, and it topples toward frame right beside the train; 35.0s it crashes down, a huge sheet of water rising behind her. She stays kneeling, head bowed, wings folding, joints steaming. The frame holds.

LIGHT & COLOR
Dusk at 5600K. Firelight from the deep end is the warm key, cool blue sky fill. The red laser floods everything it passes with moving red light; molten metal glows orange; her blade and shield cast cold blue. Teal shadows, amber metal edges, red only from the boss and hound, cyan only from her. Wet asphalt mirrors every light.

PHYSICS
True mass everywhere: footfalls ripple the puddles, debris follows ballistic arcs, severed parts tumble with momentum, the train roof dents and the car sinks on its suspension, contact shadows under every foot and body; particles slow with the slow-motion segment.

AUDIO
Location sound only, no music: hydraulic growls, heavy footfalls, colossal impacts, metal grinding, blade hiss, the laser's rising and falling shriek, explosions, splashes. During the slow motion all sound stretches deep and low, then one sharp slicing crack at 30.4s. It ends on fire crackle and falling water.

STYLE
Live-action feature film, practical water, smoke and fire, full-scale weathered rain-wet machines, a world-class stunt team, fine film grain, original designs.

LOCKS
One android, one of each machine. Blade in her right forearm, shield in her left. Her motion stays fluid with weight shifts and follow-through. From 23.3s her right wing ends in a glowing stump. The boss's feet stay on its crater. The hound stays hidden until 11.4s. The train stays parked. In side shots the far end and the laser are on frame right. Shots 1, 5B, 5C, 6, 7G, 8 match @loc_scene_street; shots 7A, 7E, 7F, 9, 10 match @loc_scene_street_reverse.
```

</details>

## 剪辑成片

生成出来的视频不会每个镜头都好，同一段我会多生成几次。最后把这些视频都导进剪辑软件（我用的是达芬奇），按镜头挑出最好的画面，在时间线上拼成最终的成片。

<p><img src="assets/happywan-shortfilm/edit-davinci.jpg" alt="达芬奇时间线：几次生成的视频叠在不同轨道上，按镜头挑选拼接" loading="lazy"></p>
