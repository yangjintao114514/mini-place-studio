// Mini-Place <-> WPlace AutoBOT Core Bridge (Pure Cooldown, 64/256 Dynamic Palette, Live WS & Canvas Sync)
(function () {
  if (window.MiniPlaceBridge) return;

  const MASTER_PALETTE_META = [["#FFFFFF", "纯白", "Pure White", "gray"], ["#F5F5F5", "雪白", "Snow White", "gray"], ["#E0E0E0", "亮灰", "Light Gray", "gray"], ["#BDBDBD", "银灰", "Silver Gray", "gray"], ["#9E9E9E", "中灰", "Medium Gray", "gray"], ["#757575", "深灰", "Dim Gray", "gray"], ["#424242", "炭灰", "Charcoal", "gray"], ["#000000", "纯黑", "Pure Black", "gray"], ["#FFCDD2", "樱粉", "Blossom Pink", "red"], ["#FF99AA", "甜粉", "Candy Pink", "red"], ["#FF6B9D", "玫瑰粉", "Rose Pink", "red"], ["#E91E63", "玫红", "Cerise", "red"], ["#E50000", "鲜红", "Crimson Red", "red"], ["#B71C1C", "暗红", "Deep Red", "red"], ["#7F0000", "酒红", "Maroon", "red"], ["#FF4500", "朱红橙", "Orange Red", "orange"], ["#FF8A65", "珊瑚橙", "Coral Orange", "orange"], ["#FFA800", "亮橙", "Vivid Orange", "orange"], ["#FFD635", "明黄", "Bright Yellow", "yellow"], ["#FFF59D", "柠檬奶油", "Lemon Cream", "yellow"], ["#E5D900", "金丝雀黄", "Canary Yellow", "yellow"], ["#C0CA33", "青柠黄", "Pear Lime", "green"], ["#94E044", "嫩绿", "Spring Lime", "green"], ["#02BE01", "翠绿", "Emerald Green", "green"], ["#00A368", "松石绿", "Jade Green", "green"], ["#26A69A", "青碧", "Teal", "teal"], ["#00D3DD", "亮青", "Bright Cyan", "teal"], ["#51E9F4", "天青", "Aqua Sky", "teal"], ["#B2EBF2", "冰青", "Ice Cyan", "teal"], ["#3690EA", "天蓝", "Dodger Blue", "blue"], ["#0083C7", "海蓝", "Ocean Blue", "blue"], ["#2450A4", "钴蓝", "Cobalt Blue", "blue"], ["#0000EA", "纯蓝", "Ultramarine", "blue"], ["#3F51B5", "靛蓝", "Indigo", "blue"], ["#7E57C2", "堇紫", "Iris Purple", "purple"], ["#811E9F", "深紫", "Royal Purple", "purple"], ["#B44AC0", "兰紫", "Orchid", "purple"], ["#CF6EE4", "亮紫", "Light Violet", "purple"], ["#F8BBD0", "浅粉紫", "Pastel Pink", "red"], ["#FFA7D1", "泡泡糖粉", "Bubblegum", "red"], ["#FFECB3", "杏仁奶白", "Cream Buff", "skin"], ["#FFE0B2", "浅杏肤色", "Fair Peach", "skin"], ["#FFCCBC", "蜜桃腮红", "Peach Blush", "skin"], ["#D7CCC8", "暖雾灰", "Warm Mist", "earth"], ["#BCAAA4", "藕荷灰褐", "Taupe", "earth"], ["#A1887F", "浅灰褐", "Warm Umber", "earth"], ["#8D6E63", "可可褐", "Cocoa Brown", "earth"], ["#6D482F", "深栗棕", "Chestnut", "earth"], ["#FFDAB9", "柔桃肤色", "Peach Puff", "skin"], ["#F5CBA7", "暖象牙肤", "Warm Ivory", "skin"], ["#E8B48C", "自然肤色", "Sand Beige", "skin"], ["#D19A66", "小麦肤色", "Honey Tan", "skin"], ["#B07A45", "焦糖棕", "Caramel", "skin"], ["#8A5A2B", "古铜棕", "Bronze Brown", "earth"], ["#5D4037", "深咖棕", "Coffee Brown", "earth"], ["#3E2723", "黑巧棕", "Dark Espresso", "earth"], ["#E8F5E9", "薄荷雾白", "Mint Mist", "green"], ["#C8E6C9", "浅抹茶", "Tea Green", "green"], ["#A5D6A7", "粉绿", "Celadon", "green"], ["#81C784", "草木绿", "Meadow Green", "green"], ["#FFF9C4", "奶白黄", "Butter Milk", "yellow"], ["#F0F4C3", "浅芽黄", "Pale Chartreuse", "yellow"], ["#D1C4E9", "薰衣草雾", "Lavender Mist", "purple"], ["#BBDEFB", "婴儿蓝", "Baby Blue", "blue"], ["#FAFAFA", "极亮白", "Alabaster", "gray"], ["#ECEFF1", "冷云灰", "Cool Cloud", "gray"], ["#CFD8DC", "冷银灰", "Mist Slate", "gray"], ["#B0BEC5", "鸽子灰", "Pigeon Gray", "gray"], ["#90A4AE", "蓝钢灰", "Cadet Gray", "gray"], ["#78909C", "石板灰", "Slate Gray", "gray"], ["#607D8B", "青钢灰", "Blue Gray", "gray"], ["#455A64", "深石板", "Dark Slate", "gray"], ["#37474F", "铅铁灰", "Gunmetal", "gray"], ["#263238", "暗影灰", "Outer Space", "gray"], ["#1A202C", "墨蓝黑", "Ink Navy", "gray"], ["#111318", "鸦羽黑", "Raven Black", "gray"], ["#FAF6F0", "羊皮纸白", "Parchment", "gray"], ["#EFEBE4", "暖米白", "Almond White", "gray"], ["#DCD6CC", "暖石灰", "Bone Gray", "gray"], ["#B8B0A4", "暖亚麻灰", "Warm Linen", "gray"], ["#8C8275", "暖岩灰", "Stone Gray", "gray"], ["#635B51", "烟熏褐灰", "Smoky Umber", "gray"], ["#3B332B", "煤烟棕黑", "Soot Brown", "gray"], ["#211A1D", "墨紫黑线", "Lineart Plum", "gray"], ["#FFF5EE", "瓷白肌", "Porcelain Skin", "skin"], ["#FFEEE2", "冷白肤色", "Cool Fair", "skin"], ["#FFE5D4", "奶杏肤色", "Bisque Skin", "skin"], ["#FFD7BE", "柔肤浅调", "Soft Flesh", "skin"], ["#FFC8A8", "暖桃肌", "Apricot Skin", "skin"], ["#F7B794", "清透中肤", "Natural Buff", "skin"], ["#EBA07A", "珊瑚肤影", "Coral Shade", "skin"], ["#DE8B68", "血色暗部", "Subsurface Rose", "skin"], ["#C97556", "赤陶肤影", "Terracotta Skin", "skin"], ["#AD5D45", "暖红棕影", "Sienna Shadow", "skin"], ["#8C4633", "深棕肤影", "Umber Skin", "skin"], ["#693224", "浓咖肤影", "Deep Mahogany", "skin"], ["#F9E4C8", "亚麻浅金发", "Platinum Blonde", "skin"], ["#F2CE99", "香槟金发", "Champagne Hair", "skin"], ["#E0AE68", "蜂蜜金发", "Honey Blonde", "skin"], ["#C48B45", "栗金发", "Dirty Blonde", "skin"], ["#9C632E", "榛果棕发", "Hazelnut Hair", "skin"], ["#73421B", "胡桃木发", "Walnut Hair", "skin"], ["#F7D4D8", "冷调腮红", "Cool Blush", "skin"], ["#F2A7B3", "少女腮红", "Maiden Blush", "skin"], ["#E07A8C", "豆沙唇色", "Dusty Rose Lip", "skin"], ["#C25268", "莓果唇色", "Berry Lip", "skin"], ["#EAD7C5", "冷调米肤", "Oatmeal Skin", "skin"], ["#C7A78B", "橄榄麦肤", "Olive Tan", "skin"], ["#FFE4EC", "雾樱白粉", "Misty Sakura", "red"], ["#FFB3C6", "初樱粉", "Sakura Petal", "red"], ["#FF85A1", "火烈鸟粉", "Flamingo", "red"], ["#FF4D6D", "西瓜红", "Watermelon", "red"], ["#FF1E56", "霓虹玫红", "Neon Crimson", "red"], ["#D90429", "帝国红", "Imperial Red", "red"], ["#A4133C", "红宝石", "Ruby Red", "red"], ["#800F2F", "勃艮第酒红", "Burgundy", "red"], ["#590D22", "黑樱桃", "Black Cherry", "red"], ["#3B0412", "暗血红", "Blood Shadow", "red"], ["#FFD6D6", "浅珊粉", "Baby Coral", "red"], ["#FFA5A5", "鲑鱼浅红", "Light Salmon", "red"], ["#FA7070", "山茶红", "Camellia", "red"], ["#EF3B36", "朱砂红", "Cinnabar", "red"], ["#C92A2A", "石榴红", "Pomegranate", "red"], ["#991B1B", "铁锈暗红", "Carmine Dark", "red"], ["#611111", "干涸红影", "Oxblood", "red"], ["#E5989B", "干燥玫瑰", "Old Rose", "red"], ["#B56576", "烟粉紫红", "Mauvewood", "red"], ["#6D2E46", "梅子酒红", "Plum Wine", "red"], ["#FFF0E5", "蜜杏雾白", "Seashell", "orange"], ["#FFD1B3", "杏子奶昔", "Apricot Cream", "orange"], ["#FFB085", "蜜瓜橙", "Melon", "orange"], ["#FF9248", "柑橘橙", "Tangerine", "orange"], ["#FF6D00", "琥珀鲜橙", "Safety Orange", "orange"], ["#E65100", "柿子橙", "Persimmon", "orange"], ["#BF360C", "赤铁锈橙", "Burnt Orange", "orange"], ["#872308", "红炉暗橙", "Furnace Rust", "orange"], ["#4E1405", "焦糖暗褐", "Scorched Rust", "orange"], ["#FF7F50", "鲜珊瑚", "Coral", "orange"], ["#F46036", "丹霞橙", "Mandarin", "orange"], ["#D94E28", "赤陶橙", "Terracotta", "orange"], ["#B33F1E", "砖窑红橙", "Brick Kiln", "orange"], ["#E07A5F", "陶土粉橙", "Sunbaked Clay", "orange"], ["#C85A32", "赤铜色", "Copper", "orange"], ["#9A3B1E", "褐铁矿", "Ochre Rust", "orange"], ["#FFFDF0", "象牙高光", "Ivory Glow", "yellow"], ["#FFF3B0", "香草奶油", "Vanilla", "yellow"], ["#FFE66D", "向日葵浅黄", "Maize", "yellow"], ["#FFC300", "皇室金黄", "Mikado Gold", "yellow"], ["#FFAA00", "琥珀金", "Amber", "yellow"], ["#E08E00", "古董金", "Harvest Gold", "yellow"], ["#B86E00", "黄铜暗金", "Dark Goldenrod", "yellow"], ["#8A4F00", "褐琥珀", "Raw Sienna", "yellow"], ["#5C3300", "暗金阴影", "Bistre", "yellow"], ["#F4E285", "鹅黄", "Flax", "yellow"], ["#E9C46A", "沙漠金", "Sand Gold", "yellow"], ["#D4A338", "黄赭石", "Yellow Ochre", "yellow"], ["#A87C28", "青铜金", "Antique Brass", "yellow"], ["#7D5A18", "暗芥末棕", "Dark Mustard", "yellow"], ["#FFEE32", "荧光柠檬", "Cyber Yellow", "yellow"], ["#C9B800", "橄榄金", "Citrine", "yellow"], ["#F1F8E9", "露水嫩白", "Honeydew", "green"], ["#DCEDC8", "青苹果浅绿", "Sprout", "green"], ["#C5E1A5", "开心果绿", "Pistachio", "green"], ["#AED581", "抹茶亮绿", "Matcha", "green"], ["#9CCC65", "嫩芽绿", "Olivine", "green"], ["#7CB342", "苹果绿", "Apple Green", "green"], ["#558B2F", "叶绿", "Sap Green", "green"], ["#33691E", "丛林深绿", "Hunter Green", "green"], ["#1B4314", "暗林绿", "Deep Woods", "green"], ["#0D260A", "深渊森林", "Forest Abyss", "green"], ["#B9FBC0", "薄荷冰绿", "Magic Mint", "green"], ["#52B788", "高山草甸", "Mint Leaf", "green"], ["#40916C", "翡翠绿", "Viridian", "green"], ["#2D6A4F", "冷杉绿", "Pine Green", "green"], ["#1B4332", "墨绿", "Brunswick Green", "green"], ["#081C15", "鸦绿黑", "Jungle Ink", "green"], ["#D9ED92", "柳芽黄绿", "Mindaro", "green"], ["#B5E48C", "青柠抹茶", "Key Lime", "green"], ["#76C893", "碧玉绿", "Shamrock", "green"], ["#A3B18A", "鼠尾草绿", "Sage", "green"], ["#6B705C", "灰橄榄", "Artichoke", "green"], ["#588157", "蕨类绿", "Fern Green", "green"], ["#3A5A40", "苔藓暗绿", "Moss Shadow", "green"], ["#4A5D23", "军绿橄榄", "Olive Drab", "green"], ["#E0F7FA", "冰川白青", "Glacier Cyan", "teal"], ["#80DEEA", "浅湖青", "Sky Aqua", "teal"], ["#26C6DA", "马尔代夫青", "Turquoise", "teal"], ["#00ACC1", "孔雀青", "Pacific Cyan", "teal"], ["#00838F", "深海青", "Teal Blue", "teal"], ["#006064", "暗孔雀绿", "Deep Petrol", "teal"], ["#00363A", "深海墨青", "Abyssal Teal", "teal"], ["#99E2B4", "海泡石绿", "Seafoam", "teal"], ["#64DFDF", "荧光碧蓝", "Electric Tiffany", "teal"], ["#48BFE3", "晴空青蓝", "Aero Cyan", "teal"], ["#00F5D4", "赛博薄荷", "Cyber Mint", "teal"], ["#00BBF9", "霓虹天青", "Capri Cyan", "teal"], ["#0A9396", "青瓷色", "Celadon Teal", "teal"], ["#005F73", "蓝绿暗影", "Midnight Petrol", "teal"], ["#5F9EA0", "卡其青蓝", "Cadet Teal", "teal"], ["#2F4F4F", "暗岩青灰", "Dark Slate Teal", "teal"], ["#E3F2FD", "晴云白蓝", "Alice Blue", "blue"], ["#90CAF9", "勿忘我浅蓝", "Forget-Me-Not", "blue"], ["#64B5F6", "矢车菊亮蓝", "Cornflower", "blue"], ["#42A5F5", "蔚蓝", "Azure", "blue"], ["#1E88E5", "晴空蓝", "Cerulean", "blue"], ["#1565C0", "宝石蓝", "Sapphire", "blue"], ["#0D47A1", "皇家深蓝", "Royal Navy", "blue"], ["#072A60", "普鲁士蓝", "Prussian Blue", "blue"], ["#031536", "午夜深蓝", "Midnight Blue", "blue"], ["#A2D2FF", "冰晶蓝", "Uranian Blue", "blue"], ["#4361EE", "电光蓝", "Neon Royal", "blue"], ["#3A0CA3", "深宙靛蓝", "Zaffre", "blue"], ["#1D3557", "海军制服蓝", "Space Cadet", "blue"], ["#457B9D", "钢青蓝", "Steel Blue", "blue"], ["#A8DADC", "粉雾冰蓝", "Powder Blue", "blue"], ["#5C6BC0", "风信子靛", "Hyacinth", "blue"], ["#3949AB", "群青靛", "Celtic Indigo", "blue"], ["#283593", "暮色深靛", "Twilight Indigo", "blue"], ["#1A237E", "星空暗靛", "Cosmic Indigo", "blue"], ["#748CAB", "牛仔雾蓝", "Denim Mist", "blue"], ["#3E5C76", "风暴海蓝", "Storm Blue", "blue"], ["#0D1B2A", "深渊蓝黑", "Abyss Navy", "blue"], ["#F3E5F5", "丁香雾白", "Lilac Mist", "purple"], ["#E1BEE7", "浅丁香紫", "Thistle", "purple"], ["#CE93D8", "紫藤花", "Wisteria", "purple"], ["#BA68C8", "紫罗兰", "Amethyst", "purple"], ["#AB47BC", "木槿紫", "Heliotrope", "purple"], ["#8E24AA", "拜占庭紫", "Byzantine", "purple"], ["#6A1B9A", "帝国深紫", "Eminence", "purple"], ["#4A148C", "暗夜巫紫", "Mardi Gras", "purple"], ["#28064F", "虚空暗紫", "Void Violet", "purple"], ["#B388FF", "星云亮紫", "Mauve Glow", "purple"], ["#7C4DFF", "电光紫", "Electric Violet", "purple"], ["#651FFF", "紫外光", "Ultraviolet", "purple"], ["#311B92", "深渊靛紫", "Deep Indigo", "purple"], ["#FF70A6", "霓虹粉紫", "Tickle Pink", "purple"], ["#FF007F", "赛博洋红", "Bright Rose", "purple"], ["#F72585", "激光品红", "Neon Magenta", "purple"], ["#B5179E", "桑葚品红", "Fandango", "purple"], ["#7209B7", "霓虹暗紫", "Grape", "purple"], ["#480CA8", "暗影电紫", "Dark Violet", "purple"], ["#3C096C", "波斯暗紫", "Persian Night", "purple"], ["#F5EBE0", "亚麻白沙", "Linen Sand", "earth"], ["#E3D5CA", "石灰华", "Travertine", "earth"], ["#D5BDAF", "浅驼色", "Desert Khaki", "earth"], ["#C6AC8F", "卡其砂岩", "Sandstone", "earth"], ["#9C6644", "马鞍皮革", "Saddle Leather", "earth"], ["#7F5539", "雪松木", "Cedar Wood", "earth"], ["#582F0E", "红木棕", "Russet Wood", "earth"], ["#3D1E05", "树皮暗棕", "Bark Shadow", "earth"], ["#24140E", "焦木黑棕", "Charred Oak", "earth"], ["#E5E7EB", "亮铬银", "Chrome Silver", "earth"], ["#9CA3AF", "拉丝铝灰", "Brushed Steel", "earth"], ["#6B7280", "铸铁灰", "Cast Iron", "earth"], ["#D4AF37", "纯金箔", "Metallic Gold", "earth"], ["#CD7F32", "古青铜", "Metallic Bronze", "earth"]];
  const HEX_META_LOOKUP = new Map();
  MASTER_PALETTE_META.forEach((item, idx) => {
    HEX_META_LOOKUP.set(item[0].toUpperCase(), { index: idx, hex: item[0].toUpperCase(), zh: item[1], en: item[2], category: item[3] });
  });

  function ensureExternalStyles() {
    if (!document.getElementById('mp-autobot-fa')) {
      const link = document.createElement('link');
      link.id = 'mp-autobot-fa';
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    }
    if (!document.getElementById('mp-autobot-fonts')) {
      const gfont = document.createElement('link');
      gfont.id = 'mp-autobot-fonts';
      gfont.rel = 'stylesheet';
      gfont.href = 'https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap';
      document.head.appendChild(gfont);
    }
  }
  ensureExternalStyles();

  function hexToRgbArr(hex) {
    const h = String(hex || '#FFFFFF').replace('#', '').trim();
    if (h.length === 3) {
      return [parseInt(h[0]+h[0], 16), parseInt(h[1]+h[1], 16), parseInt(h[2]+h[2], 16)];
    }
    return [
      parseInt(h.slice(0, 2), 16) || 0,
      parseInt(h.slice(2, 4), 16) || 0,
      parseInt(h.slice(4, 6), 16) || 0
    ];
  }

  const MP = {
    getW() { try { return typeof W !== 'undefined' ? W : 1000; } catch { return 1000; } },
    getH() { try { return typeof H !== 'undefined' ? H : 1000; } catch { return 1000; } },
    getCooldownSec() { try { return typeof COOLDOWN_SEC !== 'undefined' ? COOLDOWN_SEC : 1; } catch { return 1; } },
    getPalette() {
      try {
        if (typeof PALETTE !== 'undefined' && Array.isArray(PALETTE) && PALETTE.length > 0) return PALETTE;
      } catch {}
      return MASTER_PALETTE_META.slice(0, 64).map(x => x[0]);
    },
    getBoardData() { try { return typeof boardData !== 'undefined' ? boardData : null; } catch { return null; } },
    getBoardCanvas() { try { return typeof boardCanvas !== 'undefined' ? boardCanvas : null; } catch { return null; } },
    getViewportCtx() { try { return typeof ctx !== 'undefined' ? ctx : null; } catch { return null; } },
    getCamera() {
      try {
        return {
          camX: typeof camX !== 'undefined' ? camX : 500,
          camY: typeof camY !== 'undefined' ? camY : 500,
          zoom: typeof zoom !== 'undefined' ? zoom : 1,
          viewW: typeof viewW !== 'undefined' ? viewW : window.innerWidth,
          viewH: typeof viewH !== 'undefined' ? viewH : window.innerHeight
        };
      } catch {
        return { camX: 500, camY: 500, zoom: 1, viewW: window.innerWidth, viewH: window.innerHeight };
      }
    },
    getWS() { try { return typeof ws !== 'undefined' ? ws : null; } catch { return null; } },
    getNextAllowedAt() { try { return typeof nextAllowedAt !== 'undefined' ? nextAllowedAt : 0; } catch { return 0; } },
    setNextAllowedAt(v) { try { if (typeof nextAllowedAt !== 'undefined') nextAllowedAt = v; } catch {} },
    getNick() {
      try { if (typeof nickname !== 'undefined' && nickname) return nickname; } catch {}
      return localStorage.getItem('mp_nick') || '群友';
    },
    getToken() {
      try { if (typeof token !== 'undefined' && token) return token; } catch {}
      return localStorage.getItem('mp_token') || 'mp-local-token';
    },
    requestRender() { try { if (typeof requestRender === 'function') requestRender(); } catch {} },
    setPixelLocal(x, y, c) { try { if (typeof setPixelLocal === 'function') setPixelLocal(x, y, c); } catch {} },
    selectColor(c) { try { if (typeof selectColor === 'function') selectColor(c); } catch {} },
    updatePlaceButton() { try { if (typeof updatePlaceButton === 'function') updatePlaceButton(); } catch {} },
    showToast(msg, ms) { try { if (typeof showToast === 'function') showToast(msg, ms); } catch {} }
  };

  let currentColorMap = {};
  let lastPaletteSig = '';

  function syncPaletteBridge() {
    const pal = MP.getPalette();
    const sig = pal.length + ':' + (pal[0] || '') + ':' + (pal[pal.length - 1] || '');
    if (sig === lastPaletteSig && Object.keys(currentColorMap).length > 1) return currentColorMap;
    lastPaletteSig = sig;

    const map = {};
    let hiddenHost = document.getElementById('mp-wplace-palette-bridge');
    if (!hiddenHost && document.body) {
      hiddenHost = document.createElement('div');
      hiddenHost.id = 'mp-wplace-palette-bridge';
      hiddenHost.style.cssText = 'display:none !important; position:fixed; pointer-events:none; width:0; height:0; overflow:hidden;';
      document.body.appendChild(hiddenHost);
    }
    let html = '<div class="tooltip"><button id="color-0" data-color-id="0" style="background-color: transparent;"></button></div>';

    for (let i = 0; i < pal.length; i++) {
      const hex = String(pal[i] || '#FFFFFF').toUpperCase();
      const [r, g, b] = hexToRgbArr(hex);
      const meta = HEX_META_LOOKUP.get(hex) || (MASTER_PALETTE_META[i] && {
        zh: MASTER_PALETTE_META[i][1],
        en: MASTER_PALETTE_META[i][2],
        category: MASTER_PALETTE_META[i][3]
      });
      const displayName = meta ? `${meta.zh}` : `色号#${i} ${hex}`;
      const wplaceId = i + 1;
      map[i] = {
        id: wplaceId,
        mpIndex: i,
        hex: hex,
        zh: meta ? meta.zh : `#${i}`,
        en: meta ? meta.en : `Color ${i}`,
        category: meta ? meta.category : 'other',
        name: displayName,
        rgb: { r, g, b }
      };
      html += `<div class="tooltip"><button id="color-${wplaceId}" class="color-option" data-color-id="${wplaceId}" style="background-color: rgb(${r}, ${g}, ${b});"></button></div>`;
    }
    map[pal.length] = { id: 0, mpIndex: 0, name: '透明', rgb: null };
    if (hiddenHost) hiddenHost.innerHTML = html;

    currentColorMap = map;
    window.MP_COLOR_MAP = map;
    window.MP_MASTER_PALETTE_META = MASTER_PALETTE_META;

    if (window.CONFIG && window.CONFIG.COLOR_MAP) window.CONFIG.COLOR_MAP = map;
    if (window.ART_EXTRACTOR_CONFIG) window.ART_EXTRACTOR_CONFIG.COLOR_MAP = map;
    return map;
  }

  function getCooldownStatus() {
    const cdMs = Math.max(200, MP.getCooldownSec() * 1000);
    const rem = Math.max(0, MP.getNextAllowedAt() - Date.now());
    return {
      ready: rem <= 0 ? 1 : 0,
      cooldownMs: cdMs,
      nextMs: rem <= 0 ? cdMs : rem
    };
  }

  function ensureLocalSessionProfile() {
    try {
      const tok = MP.getToken();
      const nick = MP.getNick();
      const st = getCooldownStatus();
      localStorage.setItem('accounts', JSON.stringify([{
        name: nick,
        displayName: nick,
        Username: nick,
        ID: tok,
        token: tok,
        Charges: st.ready,
        Max: 1,
        Droplets: 0,
        active: true
      }]));
    } catch {}
  }

  class LocalSessionTokenManager {
    constructor() {
      this.turnstileToken = 'mini-place-session';
      this.tokenExpiryTime = Number.MAX_SAFE_INTEGER;
      this.TOKEN_LIFETIME = 86400000;
      this.tokenPromise = Promise.resolve('mini-place-session');
      this.turnstileLoaded = true;
    }
    setTurnstileToken(t) { this.turnstileToken = t || 'mini-place-session'; }
    isTokenValid() { return true; }
    invalidateToken() { this.turnstileToken = 'mini-place-session'; }
    async ensureToken() { return 'mini-place-session'; }
    async handleCaptchaFallback() { return 'mini-place-session'; }
    async loadTurnstile() { return true; }
    ensureTurnstileContainer() { return document.createElement('div'); }
    ensureTurnstileOverlayContainer() { return document.createElement('div'); }
    async executeTurnstile() { return 'mini-place-session'; }
    async createTurnstileWidget() { return 'mini-place-session'; }
    async createTurnstileWidgetInteractive() { return 'mini-place-session'; }
    cleanupTurnstile() {}
    async obtainSitekeyAndToken() { return { sitekey: 'mini-place', token: 'mini-place-session' }; }
    _randStr(len = 32) {
      const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
      let out = '';
      for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
      return out;
    }
  }

  const localTokenMgr = new LocalSessionTokenManager();
  window.TokenManager = LocalSessionTokenManager;
  window.WPlaceTokenManager = localTokenMgr;
  window.globalTokenManager = localTokenMgr;

  function getBoardPixelRGBA(tileX, tileY, pixelX, pixelY) {
    const wx = tileX * 1000 + pixelX;
    const wy = tileY * 1000 + pixelY;
    const w = MP.getW(), h = MP.getH();
    if (wx < 0 || wx >= w || wy < 0 || wy >= h) return null;
    const bd = MP.getBoardData();
    const pal = MP.getPalette();
    if (bd && bd.length >= w * h) {
      const idx = bd[wy * w + wx] || 0;
      const [r, g, b] = hexToRgbArr(pal[idx] || pal[0] || '#FFFFFF');
      return [r, g, b, 255];
    }
    const bc = MP.getBoardCanvas();
    if (bc) {
      const d = bc.getContext('2d').getImageData(wx, wy, 1, 1).data;
      return [d[0], d[1], d[2], d[3]];
    }
    return null;
  }

  async function getTilePngBlob(tileX, tileY) {
    const bc = MP.getBoardCanvas();
    const w = MP.getW(), h = MP.getH();
    const sx = tileX * 1000, sy = tileY * 1000;
    if (!bc || sx >= w || sy >= h || sx < 0 || sy < 0) {
      const empty = new OffscreenCanvas(1000, 1000);
      return await empty.convertToBlob({ type: 'image/png' });
    }
    const sw = Math.min(1000, w - sx);
    const sh = Math.min(1000, h - sy);
    if (tileX === 0 && tileY === 0 && w === 1000 && h === 1000 && bc.toBlob) {
      return await new Promise((resolve) => bc.toBlob(resolve, 'image/png'));
    }
    const off = new OffscreenCanvas(sw, sh);
    const octx = off.getContext('2d');
    octx.imageSmoothingEnabled = false;
    octx.drawImage(bc, sx, sy, sw, sh, 0, 0, sw, sh);
    return await off.convertToBlob({ type: 'image/png' });
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function sendSinglePixelConfirmed(sock, wx, wy, mpColor, cdMs) {
    return new Promise((resolve) => {
      let done = false;
      const finish = (res) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        try { sock.removeEventListener('message', onMsg); } catch {}
        resolve(res);
      };

      const onMsg = (ev) => {
        if (ev.data instanceof ArrayBuffer) {
          if (ev.data.byteLength >= 5 && ev.data.byteLength % 5 === 0) {
            const dv = new DataView(ev.data);
            for (let off = 0; off < ev.data.byteLength; off += 5) {
              const bx = dv.getUint16(off, false);
              const by = dv.getUint16(off + 2, false);
              const bc = dv.getUint8(off + 4);
              if (bx === wx && by === wy && bc === mpColor) {
                finish({ status: 'ok' });
                return;
              }
            }
          }
          return;
        }
        if (typeof ev.data === 'string') {
          try {
            const msg = JSON.parse(ev.data);
            if (msg.type === 'cooldown') {
              finish({ status: 'cooldown', remainingMs: Math.ceil((msg.remaining || 0.25) * 1000) });
            } else if (msg.type === 'error') {
              finish({ status: 'error', message: msg.message || 'error' });
            }
          } catch {}
        }
      };

      const timer = setTimeout(() => {
        finish({ status: 'timeout' });
      }, 2400);

      sock.addEventListener('message', onMsg);
      try {
        sock.send(JSON.stringify({
          type: 'place',
          x: wx,
          y: wy,
          color: mpColor,
          nick: MP.getNick()
        }));
      } catch (err) {
        finish({ status: 'closed' });
      }
    });
  }

  async function sendPixelsToMiniPlace(regionX, regionY, coords, colors) {
    const count = Math.min(Math.floor(coords.length / 2), colors.length);
    if (count <= 0) return 0;

    const w = MP.getW(), h = MP.getH();
    const items = [];
    let skippedOutOfBounds = 0;
    for (let i = 0; i < count; i++) {
      const wx = regionX * 1000 + coords[i * 2];
      const wy = regionY * 1000 + coords[i * 2 + 1];
      const cid = Number(colors[i]) || 0;
      const mpColor = cid <= 0 ? 0 : Math.max(0, cid - 1);
      if (wx >= 0 && wx < w && wy >= 0 && wy < h) {
        items.push({ wx, wy, mpColor });
      } else {
        skippedOutOfBounds++;
      }
    }
    if (items.length === 0) return skippedOutOfBounds;

    let painted = skippedOutOfBounds;
    for (let i = 0; i < items.length; i++) {
      if (window.state?.stopFlag) break;
      const { wx, wy, mpColor } = items[i];
      const bd = MP.getBoardData();
      if (bd && bd[wy * w + wx] === mpColor) {
        painted++;
        continue;
      }

      let pixelPlaced = false;
      for (let attempt = 0; attempt < 4 && !pixelPlaced; attempt++) {
        if (window.state?.stopFlag) return painted;

        let waitWs = 0;
        while ((!MP.getWS() || MP.getWS().readyState !== WebSocket.OPEN) && waitWs < 8000) {
          if (window.state?.stopFlag) return painted;
          await sleep(150);
          waitWs += 150;
        }
        const activeSock = MP.getWS();
        if (!activeSock || activeSock.readyState !== WebSocket.OPEN) return painted;

        while (true) {
          if (window.state?.stopFlag) return painted;
          const st = getCooldownStatus();
          if (st.ready >= 1) break;
          await sleep(Math.min(80, Math.max(20, st.nextMs)));
        }

        const cdMs = Math.max(200, MP.getCooldownSec() * 1000);
        const res = await sendSinglePixelConfirmed(activeSock, wx, wy, mpColor, cdMs);

        if (res.status === 'ok') {
          // Anchor next cooldown to server-confirmed arrival time (+60ms safety buffer)
          MP.setNextAllowedAt(Date.now() + cdMs + 60);
          MP.setPixelLocal(wx, wy, mpColor);
          MP.updatePlaceButton();
          pixelPlaced = true;
          painted++;
        } else if (res.status === 'cooldown') {
          const waitExtra = Math.max(120, (res.remainingMs || 250) + 85);
          MP.setNextAllowedAt(Date.now() + waitExtra);
          MP.updatePlaceButton();
          await sleep(waitExtra);
        } else if (res.status === 'timeout') {
          MP.setNextAllowedAt(Date.now() + cdMs + 80);
          MP.setPixelLocal(wx, wy, mpColor);
          MP.updatePlaceButton();
          pixelPlaced = true;
          painted++;
        } else {
          await sleep(300);
        }
      }
    }
    return painted;
  }

  const nativeFetch = window.fetch.bind(window);
  window.fetch = async function (...args) {
    const raw = args[0];
    const url = raw instanceof Request ? raw.url : String(raw || '');
    const opts = args[1] || (raw instanceof Request ? raw : {});

    if (url.includes('backend.wplace.live/me')) {
      syncPaletteBridge();
      const st = getCooldownStatus();
      const tok = MP.getToken();
      const nick = MP.getNick();
      ensureLocalSessionProfile();
      return new Response(JSON.stringify({
        id: tok,
        name: nick,
        username: nick,
        language: 'zh-CN',
        charges: {
          count: st.ready,
          max: 1,
          cooldownMs: st.cooldownMs,
          next: st.nextMs
        }
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }

    if (url.includes('backend.wplace.live/files/s0/tiles/')) {
      const m = url.match(/tiles\/(-?\d+)\/(-?\d+)\.png/);
      const tx = m ? parseInt(m[1], 10) : 0;
      const ty = m ? parseInt(m[2], 10) : 0;
      const blob = await getTilePngBlob(tx, ty);
      return new Response(blob, { status: 200, headers: { 'Content-Type': 'image/png' } });
    }

    if (url.includes('backend.wplace.live/s0/pixel/') || (url.includes('/s0/pixel/') && url.includes('wplace.live'))) {
      const headers = opts?.headers || {};
      const isSyntheticPos = headers['x-mp-synthetic-pos'] === '1' || (headers.get && headers.get('x-mp-synthetic-pos') === '1');
      if (isSyntheticPos) {
        return new Response(JSON.stringify({ painted: 1 }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      const m = url.match(/\/pixel\/(-?\d+)\/(-?\d+)/);
      const rx = m ? parseInt(m[1], 10) : 0;
      const ry = m ? parseInt(m[2], 10) : 0;
      let bodyObj = {};
      try {
        bodyObj = typeof opts.body === 'string' ? JSON.parse(opts.body) : (opts.body || {});
      } catch {}
      const paintedCount = await sendPixelsToMiniPlace(rx, ry, bodyObj.coords || [], bodyObj.colors || []);
      return new Response(JSON.stringify({ painted: paintedCount }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }

    if (url.includes('backend.wplace.live/purchase')) {
      return new Response(JSON.stringify({ ok: false }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    return nativeFetch(...args);
  };

  // Handle extension-style postMessage queries in built-in web mode (fixes getAccounts() hang!)
  window.addEventListener('message', (event) => {
    if (event.source !== window) return;
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.source === 'my-userscript' && data.type === 'getAccounts') {
      ensureLocalSessionProfile();
      let accounts = [];
      try { accounts = JSON.parse(localStorage.getItem('accounts') || '[]'); } catch {}
      window.postMessage({
        source: 'extension',
        type: 'accountsData',
        accounts
      }, '*');
    } else if (data.source === 'my-userscript' && data.type === 'setCookie') {
      window.postMessage({ type: 'cookieSet' }, '*');
    }
  });

  let cachedBM = { bitmap: null, canvas: null };
  function getBlueMarbleCanvas(bitmap) {
    if (cachedBM.bitmap === bitmap && cachedBM.canvas) return cachedBM.canvas;
    const iw = bitmap.width, ih = bitmap.height;
    const srcC = document.createElement('canvas');
    srcC.width = iw; srcC.height = ih;
    const sctx = srcC.getContext('2d', { willReadFrequently: true });
    sctx.imageSmoothingEnabled = false;
    sctx.drawImage(bitmap, 0, 0);
    const srcData = sctx.getImageData(0, 0, iw, ih).data;

    const bmC = document.createElement('canvas');
    bmC.width = iw * 3;
    bmC.height = ih * 3;
    const bctx = bmC.getContext('2d');
    const outImg = bctx.createImageData(iw * 3, ih * 3);
    const out = outImg.data;

    for (let y = 0; y < ih; y++) {
      for (let x = 0; x < iw; x++) {
        const si = (y * iw + x) * 4;
        const a = srcData[si + 3];
        if (a < 10) continue;
        const dx = x * 3 + 1;
        const dy = y * 3 + 1;
        const di = (dy * (iw * 3) + dx) * 4;
        out[di] = srcData[si];
        out[di + 1] = srcData[si + 1];
        out[di + 2] = srcData[si + 2];
        out[di + 3] = a;
      }
    }
    bctx.putImageData(outImg, 0, 0);
    cachedBM = { bitmap, canvas: bmC };
    return bmC;
  }

  function renderCanvasOverlays() {
    const vctx = MP.getViewportCtx();
    if (!vctx) return;
    const { camX, camY, zoom, viewW, viewH } = MP.getCamera();

    const om = window.autoImageOverlayManager || window.globalOverlayManager;
    if (om && om.isEnabled && om.imageBitmap && om.startCoords) {
      const rx = om.startCoords.region?.x || 0;
      const ry = om.startCoords.region?.y || 0;
      const px = om.startCoords.pixel?.x || 0;
      const py = om.startCoords.pixel?.y || 0;
      const wx = rx * 1000 + px;
      const wy = ry * 1000 + py;
      const iw = om.imageBitmap.width;
      const ih = om.imageBitmap.height;

      const ox = (wx - camX) * zoom + viewW / 2;
      const oy = (wy - camY) * zoom + viewH / 2;
      const sw = iw * zoom;
      const sh = ih * zoom;

      const alpha = window.state?.overlayOpacity ?? 0.65;
      const useBM = !!(window.state?.blueMarbleEnabled && zoom >= 3);

      vctx.save();
      vctx.imageSmoothingEnabled = false;
      vctx.globalAlpha = useBM ? Math.min(1, alpha + 0.25) : alpha;
      const drawSource = useBM ? getBlueMarbleCanvas(om.imageBitmap) : om.imageBitmap;
      vctx.drawImage(drawSource, ox, oy, sw, sh);

      if (document.getElementById('moveArtworkPanel') || window.state?.paintingMode === 'assist') {
        vctx.globalAlpha = 0.9;
        vctx.strokeStyle = '#00f2fe';
        vctx.lineWidth = 1.5;
        vctx.setLineDash([6, 4]);
        vctx.strokeRect(ox - 0.5, oy - 0.5, sw + 1, sh + 1);
      }
      vctx.restore();
    }

    const ae = window.ART_EXTRACTOR_STATE;
    if (ae && (ae.isCapturing || ae.selectionArea)) {
      vctx.save();
      if (ae.capturedPixels && ae.capturedPixels.length > 0) {
        ae.capturedPixels.forEach((pt) => {
          const sx = (pt.x - camX) * zoom + viewW / 2;
          const sy = (pt.y - camY) * zoom + viewH / 2;
          vctx.strokeStyle = '#FFD600';
          vctx.lineWidth = 2.5;
          vctx.strokeRect(sx - 2, sy - 2, Math.max(zoom, 6) + 4, Math.max(zoom, 6) + 4);
        });
      }
      if (ae.selectionArea) {
        const a = ae.selectionArea;
        const wx = (a.regionX || 0) * 1000 + a.x;
        const wy = (a.regionY || 0) * 1000 + a.y;
        const sx = (wx - camX) * zoom + viewW / 2;
        const sy = (wy - camY) * zoom + viewH / 2;
        const sw = a.width * zoom;
        const sh = a.height * zoom;
        vctx.fillStyle = 'rgba(50, 200, 50, 0.22)';
        vctx.fillRect(sx, sy, sw, sh);
        vctx.strokeStyle = '#00ff41';
        vctx.lineWidth = 2;
        vctx.strokeRect(sx, sy, sw, sh);
      }
      vctx.restore();
    }
  }

  function getAssistModeColorAt(wx, wy) {
    const st = window.state;
    if (!st || st.paintingMode !== 'assist' || !st.imageData || !st.startPosition) return null;
    const startX = (st.region?.x || 0) * 1000 + st.startPosition.x;
    const startY = (st.region?.y || 0) * 1000 + st.startPosition.y;
    const ix = wx - startX;
    const iy = wy - startY;
    const { width, height, pixels } = st.imageData;
    if (!pixels || ix < 0 || ix >= width || iy < 0 || iy >= height) return null;
    const idx = (iy * width + ix) * 4;
    if (pixels[idx + 3] < (st.customTransparencyThreshold || 100)) return null;
    const r = pixels[idx], g = pixels[idx + 1], b = pixels[idx + 2];
    const pal = MP.getPalette();
    let bestIdx = 0, bestDist = Infinity;
    for (let i = 0; i < pal.length; i++) {
      const [pr, pg, pb] = hexToRgbArr(pal[i]);
      const d = (r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2;
      if (d < bestDist) { bestDist = d; bestIdx = i; }
    }
    return bestIdx;
  }

  function installMiniPlaceHooks() {
    if (typeof window.draw === 'function' && !window.draw._mpHooked) {
      const origDraw = window.draw;
      const wrappedDraw = function () {
        origDraw.apply(this, arguments);
        renderCanvasOverlays();
      };
      wrappedDraw._mpHooked = true;
      window.draw = wrappedDraw;
    }

    if (typeof window.buildPaletteUI === 'function' && !window.buildPaletteUI._mpHooked) {
      const origBuild = window.buildPaletteUI;
      const wrappedBuild = function () {
        const res = origBuild.apply(this, arguments);
        syncPaletteBridge();
        return res;
      };
      wrappedBuild._mpHooked = true;
      window.buildPaletteUI = wrappedBuild;
    }

    if (typeof window.selectPixel === 'function' && !window.selectPixel._mpHooked) {
      const origSelect = window.selectPixel;
      const wrappedSelect = function (x, y) {
        const w = MP.getW(), h = MP.getH();
        if (x >= 0 && x < w && y >= 0 && y < h) {
          if (window.state && window.state.selectingPosition) {
            const rx = Math.floor(x / 1000), ry = Math.floor(y / 1000);
            const px = x % 1000, py = y % 1000;
            window.fetch(`https://backend.wplace.live/s0/pixel/${rx}/${ry}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'x-mp-synthetic-pos': '1' },
              body: JSON.stringify({ coords: [px, py], colors: [1] })
            }).then(() => MP.requestRender());
            MP.showToast(`🎯 已锁定起始坐标 (${x}, ${y})`);
            return origSelect.apply(this, arguments);
          }

          if (window.ART_EXTRACTOR_STATE && window.ART_EXTRACTOR_STATE.isCapturing) {
            const rx = Math.floor(x / 1000), ry = Math.floor(y / 1000);
            const px = x % 1000, py = y % 1000;
            window.fetch(`https://backend.wplace.live/s0/pixel/${rx}/${ry}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'x-mp-synthetic-pos': '1' },
              body: JSON.stringify({ coords: [px, py], colors: [1] })
            }).then(() => setTimeout(() => MP.requestRender(), 120));
            MP.showToast(`📐 已捕获选区角点 (${x}, ${y})`);
            return origSelect.apply(this, arguments);
          }

          const assistColor = getAssistModeColorAt(x, y);
          if (assistColor !== null) {
            MP.selectColor(assistColor);
            const meta = MASTER_PALETTE_META[assistColor];
            MP.showToast(`🎯 辅助取色: #${assistColor} ${meta ? meta[1] : ''}`, 1200);
          }
        }
        return origSelect.apply(this, arguments);
      };
      wrappedSelect._mpHooked = true;
      window.selectPixel = wrappedSelect;
    }
  }

  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
      e.stopPropagation();
      return;
    }
    const movePanel = document.getElementById('moveArtworkPanel');
    if (movePanel && tag !== 'INPUT') {
      const step = e.shiftKey ? 5 : 1;
      let btnId = null;
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') btnId = 'moveUp';
      else if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') btnId = 'moveDown';
      else if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') btnId = 'moveLeft';
      else if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') btnId = 'moveRight';
      if (btnId) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const btn = document.getElementById(btnId);
        if (btn) {
          for (let i = 0; i < step; i++) btn.click();
        }
      }
    }
  }, true);

  setInterval(() => {
    installMiniPlaceHooks();
    syncPaletteBridge();
  }, 400);

  installMiniPlaceHooks();
  syncPaletteBridge();
  ensureLocalSessionProfile();

  window.MiniPlaceBridge = {
    MP,
    ensureLocalSessionProfile,
    syncPaletteBridge,
    getCooldownStatus,
    getBoardPixelRGBA,
    getTilePngBlob,
    sendPixelsToMiniPlace,
    renderCanvasOverlays,
    requestRender: () => MP.requestRender(),
    getCooldownMs: () => Math.max(200, MP.getCooldownSec() * 1000),
    MASTER_PALETTE_META
  };
})();
