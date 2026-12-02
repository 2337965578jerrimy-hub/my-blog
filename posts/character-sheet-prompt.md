做 AI 短片或 AI 漫剧，人物最容易"变脸"。解决办法是先给每个角色出一张**角色设定图**：正面、侧面、背面、面部特写、俯视，再加一排发质、眼睛、嘴、服装面料的微距细节。之后每个镜头都拿这张图当参考，人物才稳。

这里提供三样东西：**一张版式模版图**、**一个填空生成器**、**四份完整提示词**。想省事就用生成器填空，想自己改就直接复制完整提示词。

<p>
<a href="files/character-sheet-prompt.html" target="_blank" rel="noopener">打开填空生成器</a>
　·　
<a href="files/character-sheet-template.jpg" download="角色设定图模版.jpg">下载模版图（JPG）</a>
</p>

> 先定人，再拍戏。

## 两种用法

| | 模式一：文字描述人物 | 模式二：用参考照片 |
|---|---|---|
| **适合** | 凭空设计一个新角色 | 已经有一张人物照片，想让 AI 照着这个人出设定图 |
| **上传** | 只传模版图 | 图1 模版图 + 图2 人物照片（换衣服可以再传图3） |
| **要写** | 外貌 + 服装 + 细节 | 服装 + 细节（长相以照片为准） |

模版图**只提供排版**，提示词里已经写明"不要复制模版里的人"，所以每次都能出新的人物。

## 用填空生成器

1. 打开 [填空生成器](files/character-sheet-prompt.html)，选模式一或模式二，再选中文或英文提示词。
2. 按表格填人物、服装、下排细节格。不会写可以先点「填入示例」看看每一项写多细。
3. 右边会实时拼出完整提示词，没填的项会高亮成 `[ ]`。
4. 点「复制提示词」，连同模版图（模式二再加人物照片）一起发给 ChatGPT、Gemini、即梦、Higgsfield 等支持参考图的生图工具，比例选 **16:9**。

填写的内容会保存在你自己的浏览器里，下次打开还在。

## 生图工具怎么选

| 工具 | 说明 |
|---|---|
| **ChatGPT（GPT-Image）** | 排版和图上文字最准，推荐首选 |
| **Gemini（Nano Banana）** | 人脸保持得好，适合模式二 |
| **即梦 / 可灵** | 用中文提示词，上传参考图时选"主体参考" |
| **Midjourney** | 图上小字容易乱码，人脸还原一般 |

## 完整提示词：直接复制

下面四份是不带填空的完整版，`[ ]` 里的内容换成你自己的。

### 模式一 · 中文

```
参考图仅作为【版式模板】使用：严格复制它的整体布局、画面数量、各画面位置和比例、浅灰色摄影棚背景、标题字体、身高标尺、下排细节格排列和底部信息栏样式。不要复制参考图中人物的长相、发型和服装，新人物的长相必须与参考图人物明显不同。

重要：上排前两个画面（FRONT (NO HEAD)、SIDE (NO HEAD)）的画面上沿裁切在锁骨上方的脖子位置，下巴、嘴巴和头发都不能出现在画面中。

【新人物】
[年龄]岁[国籍/人种][性别]，职业[职业]，身高[ ]cm，体重[ ]kg，[体型]，[肤色]，[发型发色]，[眼睛颜色]，[面部特征]，[纹身/穿孔]，保留自然皮肤瑕疵。

【服装】
- 上衣：[颜色 + 款式 + 面料 + 细节]
- 下装：[ ]
- 鞋子：[ ]
- 配饰：[ ]
- 手持道具：[ ]
服装合身自然，有真实的褶皱和垂坠感，所有画面中服装完全一致。

整体风格：写实摄影风格角色设定展板，横版16:9，浅灰色（#D9D9D9）摄影棚背景，四周留白边，像印刷出来的服装设计展板。柔和均匀的棚拍布光，高端时尚画册摄影质感，真实相机拍摄效果。

【上排，从左到右5个画面】
1. FRONT (NO HEAD)：正面全身，从脖子处裁切，头部不入画，只拍到脖子到脚，双臂自然下垂。
2. SIDE (NO HEAD)：右侧面全身，从脖子处裁切，头部不入画，只拍到脖子到脚。
3. BACK：背面全身，包含头部，展示后脑头发和服装背面细节。
4. FRONT CLOSE-UP：大尺寸正面胸像特写，宽度约为全身图的两倍，从头顶到锁骨，清晰展示五官、皮肤特征、配饰和发型。
5. TOP-DOWN VIEW：从正上方俯拍全身，人物微微低头，能看到头顶、肩膀、道具和鞋尖。
画面最右侧有一把竖向身高标尺，刻度0–180，顶端和底端标注"CM"。
每个画面上方有小号无衬线英文大写标题。

【下排，一排小方格微距细节图，每格上方有小号英文大写标签】
面部细节图要保留足够的周围区域，能一眼看出是哪个部位，不要只拍局部纹理。
- HAIR TEXTURE：发丝微距，展示真实发质、发色、光泽和发尾走向
- [面部特征] DETAIL：[描述]
- [纹身/穿孔] DETAILS：[描述]
- SKIN TEXTURE：皮肤微距，真实毛孔和自然肤色不均
- EYE COLOR：单只眼睛微距，虹膜纹理清晰，睫毛自然
- MOUTH DETAIL：嘴部区域特写，取景从鼻尖下方到下巴，横向构图，完整展示双唇、人中和嘴角，嘴唇自然闭合
- [上衣名称] DETAIL：[面料/细节描述]
- [下装名称] DETAIL：[面料/细节描述]
- SHOES DETAIL：[鞋子特写]
- [配饰/道具名称] DETAIL：[特写描述]
- COLOR PALETTE：4个纯色方块，取自人物和服装的主色，下方分别标注小字 "[颜色1]"、"[颜色2]"、"[颜色3]"、"[颜色4]"

【底部信息栏】一条细横线下方，小号无衬线英文大写文字，左右分散排列：
HEIGHT: [ ] CM    WEIGHT: [ ] KG    NATIONALITY: [ ]    OCCUPATION: [ ]    NOTES: [ ]

要求：所有画面是同一个人、同一套服装；整洁的网格排版；细节图都是真实微距摄影，有景深和质感，不要纯色块；超高细节，8K，真实皮肤毛孔，不要美颜，不要插画风格化，不要水印。
```

### 模式一 · English

```
Use the reference image ONLY as a LAYOUT TEMPLATE: exactly replicate its overall layout, number of panels, panel positions and proportions, light grey studio background, title typography, height ruler, bottom row of detail swatches and footer style. Do NOT copy the face, hairstyle or outfit of the person in the reference — the new character must look clearly different from them.

IMPORTANT: in the first two top panels (FRONT (NO HEAD), SIDE (NO HEAD)) the top edge of the frame cuts at the base of the neck just above the collarbones — no chin, no mouth, no hair visible.

NEW CHARACTER:
a [age]-year-old [nationality/ethnicity] [gender], [occupation], [ ] cm, [ ] kg, [body type], [skin tone], [hairstyle & color], [eye color], [facial features], [tattoos/piercings], natural skin imperfections.

OUTFIT:
- Top: [color + style + fabric + details]
- Bottoms: [ ]
- Shoes: [ ]
- Accessories: [ ]
- Handheld prop: [ ]
Clothing fits naturally with realistic folds and drape, identical in every panel.

STYLE: photorealistic character reference sheet, landscape 16:9, light grey (#D9D9D9) studio background with clean white margins, looks like a printed fashion design presentation board. Soft even studio lighting, high-end fashion catalog photography, shot on a real camera.

TOP ROW, five panels, left to right:
1. "FRONT (NO HEAD)": full-body front view, cropped at the neck, head out of frame, neck to feet only, arms relaxed at sides.
2. "SIDE (NO HEAD)": full-body right profile, cropped at the neck, head out of frame, neck to feet only.
3. "BACK": full-body back view WITH head, showing back of hair and back details of the outfit.
4. "FRONT CLOSE-UP": large front bust portrait, about twice the width of the body panels, from top of head to collarbones, clearly showing facial features, skin details, accessories and hairstyle.
5. "TOP-DOWN VIEW": overhead shot from directly above, person slightly looking down, showing top of head, shoulders, prop and shoe tips.
A vertical height ruler on the far right, marked 0–180, labeled "CM" at top and bottom.
Small uppercase sans-serif title above each panel.

BOTTOM ROW, a strip of small square macro detail photos, each with a small uppercase label above.
Facial detail swatches include enough surrounding area to clearly recognize the body part, not just abstract texture.
- HAIR TEXTURE: macro of hair strands showing real texture, color, sheen and ends
- [FACIAL FEATURE] DETAIL: [description]
- [TATTOO / PIERCING] DETAILS: [description]
- SKIN TEXTURE: skin macro with real pores and natural tone variation
- EYE COLOR: macro of one eye, detailed iris texture, natural lashes
- MOUTH DETAIL: mouth area framed from just below the nose tip to the chin, horizontal crop, full lips, philtrum and mouth corners, lips naturally closed
- [TOP NAME] DETAIL: [fabric/detail description]
- [BOTTOMS NAME] DETAIL: [fabric/detail description]
- SHOES DETAIL: [shoe close-up]
- [ACCESSORY / PROP NAME] DETAIL: [close-up description]
- COLOR PALETTE: four solid swatches taken from the character and outfit, with tiny labels below: "[color 1]", "[color 2]", "[color 3]", "[color 4]"

FOOTER: below a thin horizontal line, small uppercase sans-serif text spread evenly across the width:
HEIGHT: [ ] CM    WEIGHT: [ ] KG    NATIONALITY: [ ]    OCCUPATION: [ ]    NOTES: [ ]

Same person and same outfit in every panel. Clean grid layout. All detail swatches are real macro photographs with depth of field and texture, not flat color blocks. Ultra-detailed, 8K, realistic skin pores, no beautification, no stylization, no watermark.
```

### 模式二 · 中文

```
图1仅作为【版式模板】：严格复制它的整体布局、画面数量、各画面位置和比例、浅灰色摄影棚背景、标题字体、身高标尺、下排细节格排列和底部信息栏样式。不要使用图1中人物的长相、发型和服装。

图2是【人物参考】：严格保持图2人物的面部五官、脸型、发型发色、肤色、体型，以及痣、雀斑、纹身等身份特征完全不变。所有画面必须是图2中的同一个人，人脸与图2保持100%一致。

重要：上排前两个画面（FRONT (NO HEAD)、SIDE (NO HEAD)）的画面上沿裁切在锁骨上方的脖子位置，下巴、嘴巴和头发都不能出现在画面中。

【人物信息】[年龄]岁，[国籍]，职业[职业]，身高[ ]cm，体重[ ]kg。

【服装】忽略图2中人物原本的穿着，换成以下服装：
- 上衣：[颜色 + 款式 + 面料 + 细节]
- 下装：[ ]
- 鞋子：[ ]
- 配饰：[ ]
- 手持道具：[ ]
服装合身自然，有真实的褶皱和垂坠感，所有画面中服装完全一致。

整体风格：写实摄影风格角色设定展板，横版16:9，浅灰色（#D9D9D9）摄影棚背景，四周留白边，像印刷出来的服装设计展板。柔和均匀的棚拍布光，高端时尚画册摄影质感，真实相机拍摄效果。

【上排，从左到右5个画面】
1. FRONT (NO HEAD)：正面全身，从脖子处裁切，头部不入画，只拍到脖子到脚，双臂自然下垂。
2. SIDE (NO HEAD)：右侧面全身，从脖子处裁切，头部不入画，只拍到脖子到脚。
3. BACK：背面全身，包含头部，展示后脑头发和服装背面细节。
4. FRONT CLOSE-UP：大尺寸正面胸像特写，宽度约为全身图的两倍，从头顶到锁骨，清晰展示五官、皮肤特征、配饰和发型。
5. TOP-DOWN VIEW：从正上方俯拍全身，人物微微低头，能看到头顶、肩膀、道具和鞋尖。
画面最右侧有一把竖向身高标尺，刻度0–180，顶端和底端标注"CM"。
每个画面上方有小号无衬线英文大写标题。

【下排，一排小方格微距细节图，每格上方有小号英文大写标签】
面部细节图要保留足够的周围区域，能一眼看出是哪个部位，不要只拍局部纹理。人物相关的细节严格依据图2人物的真实特征生成。
- HAIR TEXTURE：发丝微距，展示图2人物的真实发质、发色和光泽
- [人物最明显的面部特征] DETAIL：[描述]
- SKIN TEXTURE：皮肤微距，真实毛孔和自然肤色不均
- EYE COLOR：单只眼睛微距，虹膜纹理清晰，睫毛自然
- MOUTH DETAIL：嘴部区域特写，取景从鼻尖下方到下巴，横向构图，完整展示双唇、人中和嘴角，嘴唇自然闭合
- [上衣名称] DETAIL：[面料/细节描述]
- [下装名称] DETAIL：[面料/细节描述]
- SHOES DETAIL：[鞋子特写]
- [配饰名称] DETAIL：[特写描述]
- [道具名称] DETAIL：[特写描述；没有道具则删掉这一行]
- COLOR PALETTE：4个纯色方块，取自人物和服装的主色，下方分别标注小字 "[颜色1]"、"[颜色2]"、"[颜色3]"、"[颜色4]"

【底部信息栏】一条细横线下方，小号无衬线英文大写文字，左右分散排列：
HEIGHT: [ ] CM    WEIGHT: [ ] KG    NATIONALITY: [ ]    OCCUPATION: [ ]    NOTES: [ ]

要求：所有画面是图2中的同一个人、同一套服装；整洁的网格排版；细节图都是真实微距摄影，有景深和质感，不要纯色块；超高细节，8K，真实皮肤毛孔，不要美颜，不要插画风格化，不要水印。
```

### 模式二 · English

```
Image 1 is ONLY a LAYOUT TEMPLATE: exactly replicate its overall layout, number of panels, panel positions and proportions, light grey studio background, title typography, height ruler, bottom row of detail swatches and footer style. Do NOT use the face, hairstyle or outfit of the person in Image 1.

Image 2 is the CHARACTER REFERENCE: keep the person's facial features, face shape, hairstyle and hair color, skin tone, body type, and identifying marks (moles, freckles, tattoos) exactly the same. Every panel must show the same person from Image 2, with the face matching Image 2 exactly.

IMPORTANT: in the first two top panels (FRONT (NO HEAD), SIDE (NO HEAD)) the top edge of the frame cuts at the base of the neck just above the collarbones — no chin, no mouth, no hair visible.

CHARACTER INFO: [age] years old, [nationality], [occupation], [ ] cm, [ ] kg.

OUTFIT: ignore the original clothing in Image 2 and dress the person in:
- Top: [color + style + fabric + details]
- Bottoms: [ ]
- Shoes: [ ]
- Accessories: [ ]
- Handheld prop: [ ]
Clothing fits naturally with realistic folds and drape, identical in every panel.

STYLE: photorealistic character reference sheet, landscape 16:9, light grey (#D9D9D9) studio background with clean white margins, looks like a printed fashion design presentation board. Soft even studio lighting, high-end fashion catalog photography, shot on a real camera.

TOP ROW, five panels, left to right:
1. "FRONT (NO HEAD)": full-body front view, cropped at the neck, head out of frame, neck to feet only, arms relaxed at sides.
2. "SIDE (NO HEAD)": full-body right profile, cropped at the neck, head out of frame, neck to feet only.
3. "BACK": full-body back view WITH head, showing back of hair and back details of the outfit.
4. "FRONT CLOSE-UP": large front bust portrait, about twice the width of the body panels, from top of head to collarbones, clearly showing facial features, skin details, accessories and hairstyle.
5. "TOP-DOWN VIEW": overhead shot from directly above, person slightly looking down, showing top of head, shoulders, prop and shoe tips.
A vertical height ruler on the far right, marked 0–180, labeled "CM" at top and bottom.
Small uppercase sans-serif title above each panel.

BOTTOM ROW, a strip of small square macro detail photos, each with a small uppercase label above.
Facial detail swatches include enough surrounding area to clearly recognize the body part, not just abstract texture. Character details must be based strictly on the real features of the person in Image 2.
- HAIR TEXTURE: macro of hair strands showing the real texture, color and sheen of the person in Image 2
- [MOST DISTINCTIVE FACIAL FEATURE] DETAIL: [description]
- SKIN TEXTURE: skin macro with real pores and natural tone variation
- EYE COLOR: macro of one eye, detailed iris texture, natural lashes
- MOUTH DETAIL: mouth area framed from just below the nose tip to the chin, horizontal crop, full lips, philtrum and mouth corners, lips naturally closed
- [TOP NAME] DETAIL: [fabric/detail description]
- [BOTTOMS NAME] DETAIL: [fabric/detail description]
- SHOES DETAIL: [shoe close-up]
- [ACCESSORY NAME] DETAIL: [close-up description]
- [PROP NAME] DETAIL: [close-up description; delete this line if no prop]
- COLOR PALETTE: four solid swatches taken from the character and outfit, with tiny labels below: "[color 1]", "[color 2]", "[color 3]", "[color 4]"

FOOTER: below a thin horizontal line, small uppercase sans-serif text spread evenly across the width:
HEIGHT: [ ] CM    WEIGHT: [ ] KG    NATIONALITY: [ ]    OCCUPATION: [ ]    NOTES: [ ]

Same person from Image 2 and same outfit in every panel. Clean grid layout. All detail swatches are real macro photographs with depth of field and texture, not flat color blocks. Ultra-detailed, 8K, realistic skin pores, no beautification, no stylization, no watermark.
```

### 模式二的服装换法

模式二的【服装】那一段，按情况换成下面一句：

- **保留照片里的衣服**：`【服装】保持图2人物身上的服装完全不变，包括颜色、款式、面料、图案和Logo位置。具体为：[上衣]，[下装]，[鞋子]，[配饰]。图2中看不到的部分按以上描述补全。`
- **用第三张图的衣服**（再上传图3）：`【服装】让图2人物穿上图3中的服装，严格还原图3服装的颜色、款式、面料、图案和细节，不要使用图3中模特的长相。`

## 出图不理想怎么办

- **前两格还是带头**：先出完整图，再用局部编辑（ChatGPT 选区编辑、即梦局部重绘）对前两格说"向下裁切，去掉头部，只保留脖子以下"。
- **人脸跑偏**：把面部特写单独生成一次，或者拆开生成：先出正面全身，满意后拿它去生成其他视图，最后自己拼版。
- **新人物长得像模版里的人**：在开头再强调一次"新人物长相必须与参考图人物明显不同"。
- **图上文字乱码**：换 ChatGPT 或 Gemini；或者出图后在 PS、Canva 里补标签。
- **被美颜**：加"不要美颜，保留皮肤瑕疵"。

## 注意

只用你自己或已经同意的人的照片。很多平台不允许拿他人照片生成写实形象。
