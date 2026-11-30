(() => {
  'use strict';
  if (globalThis.__NAI_HELPER_BOOTED__) return;
  globalThis.__NAI_HELPER_BOOTED__ = true;

  const NAI_ZH_CSS = "html[data-nai-zh] button,\nhtml[data-nai-zh] [role='button'],\nhtml[data-nai-zh] [role='menuitem'],\nhtml[data-nai-zh] a {\n  line-height: 1.5;\n  overflow: visible;\n}\n\nhtml[data-nai-zh] .ProseMirror,\nhtml[data-nai-zh] [contenteditable='true'] {\n  font-family: inherit;\n}\n";
const NAI_ZH_STORAGE_KEY = 'novelai-zh-enabled-v2';
const NAI_ZH_CHROME_KEY = 'enabledV2';
try {
  localStorage.removeItem('novelai-zh-enabled');
  localStorage.removeItem('nai_prompt_helper_locale_v1');
  localStorage.removeItem('nai_prompt_helper_locale_time_v1');
} catch (_) { }

function naiBrowserLocale() {
  const candidates = [];
  try {
    if (typeof chrome !== 'undefined' && chrome.i18n && typeof chrome.i18n.getUILanguage === 'function') {
      candidates.push(chrome.i18n.getUILanguage());
    }
  } catch (_) { }
  try { if (navigator.language) candidates.push(navigator.language); } catch (_) { }
  try {
    if (Array.isArray(navigator.languages)) {
      for (const lang of navigator.languages) candidates.push(lang);
    }
  } catch (_) { }
  try { if (navigator.userLanguage) candidates.push(navigator.userLanguage); } catch (_) { }
  try { if (navigator.browserLanguage) candidates.push(navigator.browserLanguage); } catch (_) { }
  for (const raw of candidates) {
    const lang = String(raw || '').toLowerCase().replace(/_/g, '-');
    if (!lang) continue;
    if (lang.startsWith('zh')) return 'zh';
    if (lang.startsWith('en')) return 'en';
  }
  return 'en';
}

function naiZhReadEnabled() {
  try {
    const value = localStorage.getItem(NAI_ZH_STORAGE_KEY);
    if (value !== null) return value !== '0' && value !== 'false';
  } catch (_) { }
  return naiBrowserLocale() === 'zh';
}

function naiZhWriteEnabled(enabled) {
  const value = enabled !== false;
  try { localStorage.setItem(NAI_ZH_STORAGE_KEY, value ? '1' : '0'); } catch (_) { }
  try { chrome.storage.local.set({ [NAI_ZH_CHROME_KEY]: value }); } catch (_) { }
}

function naiZhInjectStyle(css) {
  if (typeof GM_addStyle === 'function') {
    GM_addStyle(css);
    return;
  }

  const install = () => {
    const root = document.head || document.documentElement;
    if (!root) return false;
    const style = document.createElement('style');
    style.id = 'nai-zh-style';
    style.textContent = css;
    root.appendChild(style);
    return true;
  };

  if (!install()) {
    document.addEventListener('DOMContentLoaded', install, { once: true });
  }
}

naiZhInjectStyle(NAI_ZH_CSS);

try {
  for (const host of ['https://danbooru.donmai.us', 'https://gelbooru.com']) {
    const preconnect = document.createElement('link');
    preconnect.rel = 'preconnect';
    preconnect.href = host;
    preconnect.crossOrigin = 'anonymous';
    (document.head || document.documentElement).appendChild(preconnect);
  }
} catch (_) { }

const NAI_ZH_FIX_CSS = `
html[data-nai-zh] h1,
html[data-nai-zh] h2,
html[data-nai-zh] h3,
html[data-nai-zh] h4,
html[data-nai-zh] h5,
html[data-nai-zh] h6,
html[data-nai-zh] [role='heading'] {
  line-height: 1.5 !important;
  overflow: visible !important;
}
`;
naiZhInjectStyle(NAI_ZH_FIX_CSS);

if (naiZhReadEnabled()) {
  try { document.documentElement.classList.add('nai-zh-booting'); } catch (_) { }
  naiZhInjectStyle('html.nai-zh-booting body{visibility:hidden!important}');
  setTimeout(() => {
    try {
      document.documentElement.classList.remove('nai-zh-booting');
      document.dispatchEvent(new Event('nai-zh-revealed'));
    } catch (_) { }
  }, 3000);
}

globalThis.NAI_ZH_DICT = Object.freeze({
  "To activate the free trial, please verify your email.": "请先验证邮箱，以激活免费试用。",
  "IP Limit Reached": "已达到 IP 限制",
  "The limit of anonymous generations for your IP address has been reached. Create an account to continue with another 50 free actions.": "此 IP 地址的匿名生成次数已达上限。创建账户后可再获得 50 次免费操作。",
  "The inkwell’s run dry.": "墨水用完了。",
  "The paint’s run dry.": "颜料用完了。",
  "You need a subscription to continue.\nCompare and pick the right plan for you.": "你需要订阅才能继续。\n比较并选择适合你的方案。",
  "You need a subscription or to purchase Anlas to continue.\nCompare and pick the right plan for you.": "你需要订阅或购买 Anlas 才能继续。\n比较并选择适合你的方案。",
  "Take me to the Pricing": "前往定价页面",
  "Subscribe": "订阅",
  "Purchase Anlas": "购买 Anlas",
  "No thanks.": "不用了，谢谢。",
  "Free": "免费",
  "[0]/[1] image generations remaining.": "剩余 [0]/[1] 次图像生成。",
  "Pay As You Go": "按量付费",
  "Welcome to NovelAI!": "欢迎来到 NovelAI！",
  "AI-Powered Anime Image Generation": "AI 驱动的动漫图像生成",
  "Create high-quality anime art easily with NovelAI’s powerful creative tools.": "借助 NovelAI 强大的创作工具，轻松生成高质量动漫图像。",
  "Your ": "你的 ",
  "Free Trial": "免费试用",
  " includes:": " 包含：",
  "30 free high quality image generations": "30 次免费高质量图像生成",
  "Full access to our latest model": "完整使用我们最新的模型",
  "No credit card required": "无需信用卡",
  "Start Free Trial": "开始免费试用",
  "Tier": "会员等级",
  "Other": "其他",
  "Help": "帮助",
  "Logout": "退出登录",
  "End Session": "结束会话",
  "Login": "登录",
  "Version": "版本",
  "Sign In": "登录",
  "Sign Up": "注册",
  "Log In": "登录",
  "Note:": "注意：",
  "Welcome back!": "欢迎回来！",
  "Loading...": "加载中…",
  "Registering...": "正在注册…",
  "Redirecting...": "正在跳转…",
  "Authenticating...": "正在验证…",
  "Deleting...": "正在删除…",
  "Uploading...": "正在上传…",
  "Manage": "管理",
  "Change": "更改",
  "Request": "请求",
  "Confirm": "确认",
  "Cancel": "取消",
  "Save": "保存",
  "Upgrade": "升级",
  "OK": "确定",
  "Yes": "是",
  "Got it!": "知道了！",
  "Read More": "阅读更多",
  "Manage Subscription": "管理订阅",
  "Overwrite": "覆盖",
  "Start Writing": "开始写作",
  "Register": "注册",
  "Submit": "提交",
  "Click Here": "点击这里",
  "Delete": "删除",
  "Default: [0]": "默认：[0]",
  "Apply & Save": "应用并保存",
  "Import": "导入",
  "Export": "导出",
  "Anonymous Trial": "匿名试用",
  "Processing": "处理中",
  "Not Subscribed": "未订阅",
  "Something went wrong!": "出了点问题！",
  "Copy": "复制",
  "Hide": "隐藏",
  "Reveal": "显示",
  "Unknown": "未知",
  "Back": "返回",
  "Gift Key": "礼品码",
  "(optional)": "（可选）",
  "File type not supported.": "不支持此文件类型。",
  "Maximum allowed file size is [0]MB.": "最大允许文件大小为 [0]MB。",
  "Expand": "展开",
  "Collapse": "收起",
  "Don't show this again.": "不再显示此提示。",
  "Learn More": "了解更多",
  "Blog Post": "博客文章",
  "Skip": "跳过",
  "Fix": "修复",
  "Select an option to continue.": "请选择一个选项以继续。",
  "Storyteller": "故事讲述者",
  "Text Adventure": "文字冒险",
  "Shuffle": "随机排列",
  "Stories": "故事",
  "Generate Inline": "行内生成",
  "Memory": "记忆",
  "Author's Note": "作者注记",
  "Undo": "撤销",
  "Redo": "重做",
  "Lorebook": "世界书",
  "Token Probabilities": "Token 概率",
  "Apply": "应用",
  "Send": "发送",
  "Reload": "重新加载",
  "Close Modal": "关闭弹窗",
  "Select All": "全选",
  "Deselect": "取消选择",
  "Search": "搜索",
  "Enabled": "已启用",
  "Disabled": "已禁用",
  "Generate": "生成",
  "Story": "故事",
  "[0] Tokens": "[0] 个 Token",
  "[0] tokens": "[0] 个 token",
  "Tokens": "Token",
  "I changed my mind.": "我改变主意了。",
  "No Story selected.": "未选择故事。",
  "Ignore": "忽略",
  "disable": "禁用",
  "enable": "启用",
  "Characters": "角色",
  "Accept": "接受",
  "Settings": "设置",
  "Done": "完成",
  "Copied to clipboard.": "已复制到剪贴板。",
  " [Reset to default]": " [恢复默认值]",
  "Reset": "重置",
  "Copied link to clipboard.": "链接已复制到剪贴板。",
  "Error": "错误",
  "Show Details": "显示详情",
  "Hide Details": "隐藏详情",
  "Continue": "继续",
  "Finish": "完成",
  "or": "或",
  "Edit": "编辑",
  "Close": "关闭",
  "Upload": "上传",
  "Create": "创建",
  "Clear": "清除",
  "Your Stories": "你的故事",
  "Filters": "筛选器",
  "Display": "显示",
  "Compact View": "紧凑视图",
  "Show On Top": "置顶显示",
  "Shelves": "书架",
  "Favorites": "收藏",
  "Local Stories": "本地故事",
  "Sort By": "排序方式",
  "Most Recent": "最近修改",
  "Alphabetical": "按字母顺序",
  "Creation Date": "创建日期",
  "Search your stories": "搜索你的故事",
  "Search this shelf": "搜索此书架",
  "Duplicate Story": "复制故事",
  "Download Story": "下载故事",
  "Delete Story": "删除故事",
  "Edit Information": "编辑信息",
  "Uses Editor V2": "使用编辑器 V2",
  "New Story": "新建故事",
  "New Shelf": "新建书架",
  "Import File": "导入文件",
  "[0]/[1] text generations remaining.": "剩余 [0]/[1] 次文本生成。",
  "You're getting [0] tokens of AI context. Equivalent to our [1].": "你将获得 [0] 个 token 的 AI 上下文，相当于我们的 [1]。",
  "Scroll tier": "Scroll 套餐",
  "Seen enough?": "看够了吗？",
  "Check out our plans": "查看我们的方案",
  "Create an account": "创建账户",
  "Quickly Access Your Favorites": "快速访问你的收藏",
  "Click the Heart icon next to your stories to view them here!": "点击故事旁的心形图标，即可在此查看！",
  "Desktop-only": "仅限桌面端",
  "User Settings": "用户设置",
  "AI Modules": "AI 模块",
  "Story Settings": "故事设置",
  "Context Viewer": "上下文查看器",
  "Image Generation": "图像生成",
  "Text Generation": "文本生成",
  "AI Module Training": "AI 模块训练",
  "Tokenizer": "分词器",
  "GLM Tokenizer": "GLM 分词器",
  "Before your text is sent to the AI, it gets turned into numbers in a process called tokenization. These tokens are how the AI reads and interprets text.": "在文本发送给 AI 之前，会通过名为“分词”的过程转换成数字。AI 通过这些 token 来读取和理解文本。",
  "The average token is around 4 characters long, but many common words are their own token.": "平均每个 token 约 4 个字符长，但许多常见单词本身就是独立 token。",
  "The tokenizer for your currently selected model is the": "当前所选模型使用的分词器是",
  "Text Input": "文本输入",
  "ID Input": "ID 输入",
  "Type something here and the tokenized version will be shown below.": "在此输入内容，分词结果将显示在下方。",
  "Text": "文本",
  "Token IDs": "Token ID",
  "Tokens:": "Token 数：",
  "Characters:": "字符数：",
  "Interactive Tutorials": "交互式教程",
  "Tutorial": "教程",
  "Tips": "提示",
  "Documentation": "文档",
  "Quick Start Gallery": "快速入门画廊",
  "Inspect Image Metadata": "检查图像元数据",
  "Explore": "探索",
  "User Scripts": "用户脚本",
  "Remove BG": "移除背景",
  "Declutter": "清理杂物",
  "Declutter (Keep Bubbles)": "清理杂物（保留对话框）",
  "Line Art": "线稿",
  "Sketch": "草图",
  "Colorize": "上色",
  "Emotion": "表情",
  "Neutral": "平淡",
  "Happy": "开心",
  "Sad": "难过",
  "Angry": "生气",
  "Scared": "害怕",
  "Surprised": "惊讶",
  "Tired": "疲惫",
  "Excited": "兴奋",
  "Nervous": "紧张",
  "Thinking": "思考",
  "Confused": "困惑",
  "Shy": "害羞",
  "Disgusted": "厌恶",
  "Smug": "得意",
  "Bored": "无聊",
  "Laughing": "大笑",
  "Irritated": "烦躁",
  "Aroused": "动情",
  "Embarrassed": "尴尬",
  "Worried": "担心",
  "Love": "爱意",
  "Determined": "坚定",
  "Hurt": "心痛",
  "Playful": "调皮",
  "Upscale": "放大",
  "Pixel Snap": "像素吸附",
  "Remove backgrounds from images, leaving only the characters. ": "移除图像背景，只保留角色。",
  "Removes clutter like text, speech bubbles or other things drawn on top of the image.": "移除文字、对话气泡或叠加在图像上的其他杂物。",
  "ダミー": "清理杂物，但保留文字对话框。",
  "Draw an outline of your image.": "提取图像的轮廓线稿。",
  "Revert your image to a sketch stage.": "将图像还原为草图阶段。",
  "Turn your sketch or line art picture into something colorful. You can also guide your colorization with a prompt and even make slight modifications to the image.": "为草图或线稿上色。你也可以用提示词引导上色，甚至对图像做轻微修改。",
  "Change the expression of any given character.": "改变指定角色的表情。",
  "Clean up AI-generated pixel art.": "清理 AI 生成的像素画。",
  "Prompt (Optional)": "提示词（可选）",
  "Defry": "去脆化",
  "Palettize": "转换为调色板",
  "Off": "关",
  "Auto": "自动",
  "Custom": "自定义",
  "Colors": "颜色数",
  "Avoid Over-Refining": "避免过度细化",
  "The detected pixel size is always kept.": "始终保留检测到的像素尺寸。",
  "A finer pixel size may be used when it matches the image better.": "若更细的像素尺寸更贴合图像，则可能会采用该尺寸。",
  "The result is scaled back up to roughly the input size.": "结果会被缩放回接近输入图像的大小。",
  "The result is kept at its snapped pixel size.": "结果保持吸附后的像素尺寸。",
  "Pixel Snap is not supported in this browser.": "此浏览器不支持像素吸附。",
  "Transform": "变换",
  "Masked": "蒙版区域",
  "Generated": "生成结果",
  "Blend": "混合",
  "Blended": "已混合",
  "Raw Result": "原始结果",
  "Overlay": "叠加",
  "Keep Text Bubbles": "保留文字对话框",
  "The selected image is too large. The maximum resolution is 1536 * 2048 pixels.": "所选图像过大，最大分辨率为 1536×2048 像素。",
  "The selected image is too large to upscale. The maximum resolution is 1536 * 2048 pixels.": "所选图像过大，无法放大。最大分辨率为 1536×2048 像素。",
  "Emotion Strength": "表情强度",
  "Normal": "标准",
  "Slightly Weak": "稍弱",
  "Weak": "弱",
  "Even Weaker": "更弱",
  "Very Weak": "很弱",
  "Weakest": "最弱",
  "Anime Only. Start with a neutral emotion image.": "仅支持动漫风格。请从一张中性表情的图像开始。",
  "Metadata": "元数据",
  "Title": "标题",
  "Description": "描述",
  "Generation Time": "生成时间",
  "Software": "软件",
  "Source": "来源",
  "Parameters": "参数",
  "Simplified": "简化版",
  "Raw Parameters": "原始参数",
  "Request Type": "请求类型",
  "Unknown Request Type": "未知请求类型",
  "Text to Image": "文生图",
  "Image to Image": "图生图",
  "Inpainting": "局部重绘",
  "This image contains no metadata.": "这张图像不包含元数据。",
  "Click the upload button or drag an image into the window to check its metadata.": "点击上传按钮，或将图像拖入窗口，即可检查其元数据。",
  "Skip Tutorial": "跳过教程",
  "Congratulations!": "恭喜！",
  "You've successfully generated your first NovelAI image!": "你已成功生成第一张 NovelAI 图像！",
  "Now let's explore how to customize and improve your creations with a quick ": "现在，让我们通过一个简短的 ",
  "tutorial": "教程",
  ".": "。",
  "Start Tutorial": "开始教程",
  "Create an account and start for free": "创建账户，免费开始",
  "Confirm your email": "验证你的邮箱",
  "We’ve updated our Terms of Service to explain how we temporarily cache encrypted input images to improve performance.": "我们更新了服务条款，说明了我们如何临时缓存加密的输入图像以提升性能。",
  "Learn more": "了解更多",
  "View Terms": "查看条款",
  "Get Started": "开始使用",
  "Repeat Email": "确认邮箱",
  "Repeat Password": "确认密码",
  "Email cannot be empty": "邮箱不能为空",
  "Email and Password cannot be empty": "邮箱和密码不能为空",
  "Remember me": "记住我",
  "Login is remembered for 30 days": "在 30 天内保持登录",
  "Login will not be remembered": "不保持登录",
  "Please take good care of your login credentials. Due to local encryption, losing your email or password results in permanently losing access to your remotely stored stories.": "请妥善保管登录凭据。由于内容在本地加密，一旦丢失邮箱或密码，你将永久无法访问远程存储的故事。",
  "This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply": "本站受 reCAPTCHA 保护，并适用 Google 隐私政策与服务条款。",
  "By registering, you agree to consent to the NovelAI ": "注册即表示你同意 NovelAI 的 ",
  "Privacy Policy": "隐私政策",
  " and ": "和",
  "Terms of Service": "服务条款",
  "This site is protected by reCAPTCHA and the Google": "本站受 reCAPTCHA 保护，并适用 Google 的",
  "apply.": "适用。",
  "Would you like to receive emails about updates from us in the future?": "你希望以后接收我们的更新邮件吗？",
  "NOTE": "注意",
  "Your account is not eligible for the free trial. Please purchase a subscription or Anlas to use NovelAI.": "你的账户不符合免费试用条件。请购买订阅或 Anlas 后使用 NovelAI。",
  "The account is already verified or the token is invalid. Try logging in or resending the verification email.": "账户已验证，或令牌无效。请尝试登录或重新发送验证邮件。",
  "Like what you see?\nCreate an account to start.": "喜欢看到的效果吗？\n创建账户即可开始。",
  "Boom.": "砰。",
  "It’s been sent!": "已发送！",
  "A confirmation email has been sent to your email address.": "确认邮件已发送到你的邮箱。",
  "Resend email": "重新发送邮件",
  "Check your inbox to verify your email. Or, copy and paste the code that was sent below.": "请查看收件箱以验证邮箱，或在下方粘贴收到的验证码。",
  "Passwords do not match": "两次输入的密码不一致",
  "Email must be in email format": "邮箱格式不正确",
  "Password must be 8 characters or more": "密码至少需要 8 个字符",
  "Account already exists.": "账户已存在。",
  "Hide or Expand Gift Key Input": "隐藏或展开礼品码输入框",
  "Already have an account?": "已经有账户了？",
  "Email Confirmed.": "邮箱已验证。",
  "You're all set!": "一切就绪！",
  "Welcome to NovelAI": "欢迎来到 NovelAI",
  "Ready to create your first masterpiece?": "准备好创作你的第一幅杰作了吗？",
  "Register for free and unlock ": "免费注册并解锁 ",
  "30 high quality": "30 次高质量",
  " generations.": " 生成。",
  "Register for free and unlock 50 text generation actions.": "免费注册并解锁 50 次文本生成操作。",
  "Start Creating!": "开始创作！",
  "reCAPTCHA not loaded. Please disable any extensions that might be blocking it and try again.": "reCAPTCHA 未加载。请禁用可能拦截它的扩展后重试。",
  "Please login using your email and password.": "请使用邮箱和密码登录。",
  "Last used": "上次使用",
  "If an account with that email exists, we will send an email to [0]. Please note that you cannot use our account recovery for accounts created via our \"Sign in with Google\" button.": "如果该邮箱对应的账户存在，我们会向 [0] 发送一封邮件。请注意，通过“使用 Google 登录”创建的账户无法使用账户恢复功能。",
  "Select a language": "选择语言",
  "Locked Settings": "锁定设置",
  "Locked settings are not changed by history clicks or image imports.": "锁定后的设置不会因点击历史记录或导入图像而改变。",
  "Model": "模型",
  "Model Mode (Anime/Furry)": "模型模式（动漫/兽人）",
  "Prompt": "提示词",
  "Undesired Content": "负面提示词",
  "Character Prompts": "角色提示词",
  "Character Coordinates": "角色坐标",
  "Vibe Transfer": "氛围转移",
  "Resolution": "分辨率",
  "Image Count": "图像数量",
  "Steps": "步数",
  "Prompt Guidance (CFG)": "提示词引导（CFG）",
  "Prompt Guidance Rescale": "提示词引导重缩放",
  "Variety+ / CFG Delay": "多样性+ / CFG 延迟",
  "Sampler": "采样器",
  "Noise Schedule": "噪声调度",
  "Seed": "种子",
  "Decrisper": "去脆化",
  "UC Preset": "负面预设",
  "Quality Tags": "质量标签",
  "Legacy UC": "旧版负面模式",
  "Strength (img2img)": "强度（图生图）",
  "Noise (img2img)": "噪声（图生图）",
  "Reference Strength": "参考强度",
  "Overlay Original Image": "叠加原图",
  "Recommended": "推荐",
  "Paint New Image": "绘制新图像",
  "Upload Image": "上传图像",
  "Model-Specific Settings": "模型专属设置",
  "Steps: The number of iterations to refine the image for.": "步数：用于细化图像的迭代次数。",
  "Scale: At high scale the prompt will be followed more closely, with finer detail and sharpness. Low scale often results in greater creative freedom, but reduced definition.": "缩放：数值越高，生成结果越严格遵循提示词，细节和锐度也越丰富；数值较低通常更有创作自由，但清晰度会下降。",
  "Portrait": "竖图",
  "Landscape": "横图",
  "Square": "方形",
  "Small": "小",
  "Large": "大",
  "Large+": "特大",
  "Wallpaper": "壁纸",
  "[0] tokens out of [1] tokens used": "已使用 [0] / [1] 个 token",
  "This prompt is using [0] of the currently used [1] tokens. Max total tokens: [2]": "本提示词使用了当前 [1] 个 token 中的 [0] 个。最大 token 总数：[2]",
  "Base Prompt": "基础提示词",
  "Write what you want removed from the generation.": "填写你希望从生成结果中排除的内容。",
  "Write your prompt here. Use tags to sculpt your outputs.": "在此输入提示词，用标签塑造画面。",
  "Low Quality + Bad Anatomy": "低质量 + 人体结构错误",
  "Low Quality": "低质量",
  "Light": "轻度",
  "Heavy": "重度",
  "Test UC": "测试负面提示词",
  "Dummy": "占位",
  "Heavy+DeAI": "重度 + 去 AI",
  "Human Focus": "人物侧重",
  "Furry Focus": "兽人侧重",
  "Bad Anatomy": "人体结构错误",
  "None": "无",
  "Add Quality Tags": "添加质量标签",
  "The prompt will be used unmodified.": "提示词将保持原样使用。",
  "Tags to increase quality will be prepended to the prompt.": "用于提升质量的标签会前置到提示词中。",
  "Disable Tag Suggestions": "禁用标签建议",
  "Prompt Guidance": "提示词引导",
  "Undesired Content Strength": "负面提示词强度",
  "Values other than 100% will increase generation time and Anlas cost.": "非 100% 的数值会增加生成时间与 Anlas 消耗。",
  "Guidance": "引导强度",
  "Scale": "缩放",
  "Enter a seed": "输入种子",
  "Advanced: Sampler": "高级：采样器",
  "Number of Images": "生成数量",
  "Mode": "模式",
  "Effort": "生成档位",
  "Medium": "中",
  "High": "高",
  "Medium effort generations cost fewer Anlas and use less of your Opus Usage Limit. Some settings are unavailable on medium effort.": "中档位生成消耗的 Anlas 更少，占用的 Opus 使用额度也更低；部分设置在中档位下不可用。",
  "Random": "随机",
  "History": "历史记录",
  "Ctrl+Click on an image to set your settings to the ones used to generate it (except for any init image).": "按住 Ctrl 点击图像，即可套用该图生成时的设置（初始图像除外）。",
  "One of our original models trained on an expanded dataset. No longer recommended for use.": "我们的早期模型之一，基于扩展数据集训练。现已不再推荐使用。",
  "One of our original models. No longer recommended for use.": "我们的早期模型之一。现已不再推荐使用。",
  "Beta model for furry and other non-human content. No longer recommended for use.": "面向兽人及其他非人类内容的测试模型。现已不再推荐使用。",
  "One of our older models. No longer recommended for use.": "我们的较旧模型之一。现已不再推荐使用。",
  "Our previous model. No longer recommended for use.": "我们的上一代模型。现已不再推荐使用。",
  "Our V4.5 model trained on a curated subset of images. No longer recommended for use.": "我们的 V4.5 模型，基于精选图像子集训练。现已不再推荐使用。",
  "Our V4 model trained on a curated subset of images. No longer recommended for use.": "我们的 V4 模型，基于精选图像子集训练。现已不再推荐使用。",
  "Our V4 model. No longer recommended for use.": "我们的 V4 模型。现已不再推荐使用。",
  "Our V4.5 model. No longer recommended for use.": "我们的 V4.5 模型。现已不再推荐使用。",
  "Our newest model, trained on a curated subset of images.  Recommended for streaming.": "我们的最新模型，基于精选图像子集训练。推荐开启流式生成。",
  "Our newest and best model.": "我们目前最新、效果最好的模型。",
  "Faster and cheaper, with some settings unavailable.": "速度更快、消耗更低，但部分设置不可用。",
  "Sends generations to a custom model URL, added and selected below.": "将生成请求发送到下方添加并选择的自定义模型 URL。",
  "Download ZIP": "下载 ZIP",
  "Selected:": "已选择：",
  "W": "宽",
  "H": "高",
  "Swap width and height": "交换宽高",
  "Draw": "画笔",
  "Erase": "橡皮",
  "Fill": "填充",
  "Select": "选择",
  "Lasso": "套索",
  "Color Picker": "颜色选择器",
  "Pen Size": "笔刷大小",
  "Pressure Sensitivity": "压感",
  "Resize Canvas": "调整画布大小",
  "Auto nai_smea": "自动 nai_smea",
  "nai_smea will be used automatically at high resolutions.": "在高分辨率下将自动使用 nai_smea。",
  "nai_smea will not be used automatically.": "不会自动使用 nai_smea。",
  "Use smea": "使用 SMEA",
  "Smea versions of samplers are modified to perform better at high resolutions.": "采样器的 SMEA 版本经过调整，在高分辨率下表现更好。",
  "SMEA style sampling is not available for this sampler.": "此采样器不支持 SMEA 风格采样。",
  "High resolution samplers will automatically be used above a certain image size.": "当图像尺寸超过一定值后，会自动使用高分辨率采样器。",
  "Dyn variant": "Dyn 变体",
  "SMEA Dyn variants of samplers are optimized to increase the coherence of higher resolution images without introducing the characteristic SMEA look. The effective range of resolutions is smaller than for regular SMEA.": "采样器的 SMEA Dyn 变体经过优化，可提升高分辨率图像的连贯性，同时避免出现典型的 SMEA 风格；其有效分辨率范围比普通 SMEA 更小。",
  "Enhance!": "增强！",
  "Enhance Image": "增强图像",
  "Invalid": "无效",
  "Upscale Amount": "放大倍数",
  "Max": "最大",
  "Strength": "强度",
  "Noise": "噪声",
  "Advanced": "高级",
  "Magnitude": "幅度",
  "Show Advanced": "显示高级选项",
  "Hide Advanced": "隐藏高级选项",
  "AI Settings": "AI 设置",
  "Advanced Settings": "高级设置",
  "Image2Image": "图生图",
  "Transform your image.": "以现有图像为基础进行转换。",
  "Did you mean?": "你是不是想输入？",
  "Value Threshold": "数值阈值",
  "Dist Threshold": "距离阈值",
  "Generate 1 Image": "生成 1 张图像",
  "Generate [0] Images": "生成 [0] 张图像",
  "Decrisp": "去脆化",
  "Variety+": "多样性+",
  "Enhance": "增强",
  "Variations": "变体",
  "Use as Base": "设为基础图",
  "Use as Base Image": "设为基础图像",
  "Generate Variations": "生成变体",
  "Edit Image": "编辑图像",
  "Inpaint Image": "局部重绘",
  "Undesired Content Preset": "负面提示词预设",
  "Quality Preset": "质量预设",
  "Standard": "标准",
  "Draw Mask": "绘制蒙版",
  "Erase Mask": "擦除蒙版",
  "Focused Area\nSelection": "聚焦区域\n选择",
  "Save & Close": "保存并关闭",
  "Remove Inpainting Mask": "移除重绘蒙版",
  "Use the seed of the displayed image": "使用当前显示图像的种子",
  "Reset all settings to default?": "要将所有设置恢复为默认值吗？",
  "Image with Metadata found!": "发现带元数据的图像！",
  "Import the Image or import Settings and Prompt?": "要导入图像，还是导入设置与提示词？",
  "Import Image": "导入图像",
  "Imports an image to edit or use as reference.": "导入图像以进行编辑或用作参考。",
  "Clean Imports": "清理导入内容",
  "Remove [] / {}, add spaces after commas": "移除 [] / {}，并在逗号后添加空格",
  "Import Settings + Seed": "导入设置 + 种子",
  "Upscale the generated image.": "放大生成后的图像。",
  "Reduce artifacts caused by high prompt guidance values.": "减少高提示词引导值造成的画面伪影。",
  "Enable guidance only after body has been formed, to improve diversity and saturation of samples. May reduce relevance.": "在画面主体成型后才启用引导，以提升样本的多样性与饱和度；可能会降低提示词相关性。",
  "Copy to Clipboard": "复制到剪贴板",
  "Pin Image": "钉住图像",
  "Download Image": "下载图像",
  "Upload to Explore": "上传到探索",
  "Copy to Seed": "将种子填入设置",
  "Detach Undesired Content": "分离负面提示词",
  "Reattach Undesired Content": "重新附加负面提示词",
  "Prompt Chunks": "提示词片段",
  "Reset Settings": "重置设置",
  "Remove Pinned Image": "取消固定图像",
  "Go to Image": "转到图像",
  "OLD": "旧",
  "NEW": "新",
  "Image Settings": "图像设置",
  "Regenerate": "重新生成",
  "Change Size": "更改尺寸",
  "Crop to closest valid generation size": "裁剪到最接近的有效生成尺寸",
  "Shift Edges": "平移边缘",
  "Resize": "调整大小",
  "Image is larger than 1536x2048.": "图像尺寸大于 1536×2048。",
  "Compare with Original": "与原图对比",
  "Edit Inpainting Mask": "编辑重绘蒙版",
  "Prevents the existing image from changing, but can introduce seams along the edge of the mask.": "防止现有图像发生变化，但可能在蒙版边缘产生接缝。",
  "Prevents seams along the edge of the mask, but means the existing image may change slightly.": "可防止蒙版边缘出现接缝，但现有图像可能发生轻微变化。",
  "Inpaint": "局部重绘",
  "Change part of an image.": "修改图像的局部内容。",
  "Mask": "蒙版",
  "Quality Tags Enabled": "已启用质量标签",
  "UC Preset Enabled": "已启用负面预设",
  "Our new and much improved image generation model is here: NovelAI Diffusion V4.5 Curated!": "我们全新且大幅改进的图像生成模型来了：NovelAI Diffusion V4.5 Curated！",
  "Your model has automatically been set to this new model, though you can change it back in the model dropdown if you like.": "你的模型已自动切换到这一新模型；如果愿意，也可以在下拉菜单中改回原模型。",
  "Our new and much improved image generation model is here: NovelAI Diffusion V5!": "我们全新且大幅改进的图像生成模型来了：NovelAI Diffusion V5！",
  "Notice: Prompts don't always carry over cleanly between model versions. Try adjusting tag strength or reordering tags, and test a few prompt variations to see what works best.": "注意：提示词在不同模型版本之间不一定能完美迁移。可以尝试调整标签权重或重新排序，并多试几种提示词写法，找到最佳效果。",
  "CFG Rescale": "CFG 重缩放",
  "Randomize": "随机化",
  "Random Prompt": "随机提示词",
  "Outdated legacy prompt import detected: ": "检测到旧版提示词导入方式：",
  "For image reproduction purposes a flag has been set to use old behavior. Changing any settings or prompt will reset this flag.": "为复现图像，已设置一个标志来沿用旧行为。更改任何设置或提示词都会重置该标志。",
  "Automatic Download": "自动下载",
  "Images will automatically download after generation.": "生成完成后将自动下载图像。",
  "Images will not automatically download after generation.": "生成完成后不会自动下载图像。",
  "These settings would take too long to generate.": "当前设置生成所需时间过长。",
  "Image": "图像",
  "Change the image, keep the vision.": "改变画面，保留氛围。",
  "Information Extracted": "已提取信息",
  "Vibe Transfer is not supported for this model.": "当前模型不支持氛围转移。",
  "Made with NAI Diffusion V5": "由 NAI Diffusion V5 生成",
  "What do you want to do with this image?": "你想用这张图像做什么？",
  "Import for": "导入用途",
  "Vibes": "氛围参考",
  "This image has metadata!": "这张图像带有元数据！",
  "Did you want to import that instead?": "要改为导入这些元数据吗？",
  "Import Metadata": "导入元数据",
  "Your session has expired. Please log in again.": "你的会话已过期，请重新登录。",
  "Send to Director Tools": "发送到导演工具",
  "Cannot copy history settings from this image.": "无法从这张图像复制历史设置。",
  "Copied settings from image.": "已复制图像设置。",
  "Copied seed from image.": "已复制图像种子。",
  "Copied settings and seed from image.": "已复制图像设置与种子。",
  "Director Tools": "导演工具",
  "Use a variety of AI tools to edit your images.": "使用多种 AI 工具编辑图像。",
  "Maximum prompt mixes of [0] exceeded. Extra \"[1]\" will be ignored.": "提示词混合数量超过上限 [0]。多余的“[1]”将被忽略。",
  "In order to use NovelAI Diffusion, you must first read and agree with the Stable Diffusion license:": "使用 NovelAI Diffusion 前，你必须先阅读并同意 Stable Diffusion 许可证：",
  "This model will be removed soon.": "此模型即将被移除。",
  "This image is from a deprecated model. Settings import not available.": "这张图像来自已弃用的模型，无法导入设置。",
  "Char Prompts": "角色提示词",
  "Click to edit a character.": "点击以编辑角色。",
  "Create a separate prompt for characters in your scene.": "为画面中的每个角色分别撰写提示词。",
  "Add Character": "添加角色",
  "Character [0]": "角色 [0]",
  "Random Character [0]": "随机角色 [0]",
  "Position": "位置",
  "AI’s Choice": "AI 自动选择",
  "Adjust": "调整",
  "Finish Editing Positions": "完成位置编辑",
  "A panel will minimize to make room": "面板会自动收起以腾出空间",
  "Show Grid": "显示网格",
  "Thirds": "三分法",
  "Phi": "黄金比例",
  "Grid": "网格",
  "Columns": "列",
  "Rows": "行",
  "Set Character [0]’s Position": "设置角色 [0] 的位置",
  "Clear Random Prompt Characters": "清除随机提示词角色",
  "Image Generation Basic Tutorial": "图像生成基础教程",
  "Read this Tutorial in text form": "以文本形式阅读本教程",
  "I know what I’m doing, skip this!": "我已经会了，跳过本教程！",
  "Inpainting is not yet supported for this model. NovelAI Diffusion V3 will be used instead. Character prompts will be ignored.": "当前模型尚不支持局部重绘，将改用 NovelAI Diffusion V3。角色提示词会被忽略。",
  "Character [0] Prompt": "角色 [0] 提示词",
  "Character [0] UC": "角色 [0] 负面提示词",
  "A generation is currently in progress. Download will start when generation is complete.": "当前正在生成图像，生成完成后将开始下载。",
  "Payment Processor Update": "支付服务商更新",
  "To enjoy our other image generation models you are required to update your subscription with our new payment processor.": "若要继续使用我们的其他图像生成模型，你需要通过新的支付服务商更新订阅。",
  "We are sunsetting our current payment provider as they are no longer supporting generative AI products (": "我们正在停用当前的支付服务商，因为他们不再支持生成式 AI 产品（",
  "Learn more here": "在此了解更多",
  "). Users who do not manually update their billing info will eventually be switched to our new payment processor at a later date. However, for users who manually update their billing info now, we will credit ": "）。未手动更新账单信息的用户后续会被切换到新的支付服务商。不过，如果用户现在手动更新账单信息，我们将赠送 ",
  "bonus Anlas": "额外 Anlas",
  " as a Thank You.": " 作为感谢。",
  "You will be awarded 5000 Anlas if you use a credit card, and 2000 Anlas if you use PayPal.": "使用信用卡支付可获得 5000 Anlas，使用 PayPal 支付可获得 2000 Anlas。",
  "Rest assured, ": "请放心，",
  "you will not be charged right now": "你现在不会被扣款",
  " and your billing schedule will remain unchanged. Your next payment will occur on your original subscription renewal date on [0].": "，账单周期也保持不变。下一次付款将在你原本的订阅续费日 [0] 进行。",
  "If you have any questions or need customer support, please contact us at support@novelai.net.": "如有疑问或需要客服支持，请通过 support@novelai.net 联系我们。",
  "Thank You!": "感谢你！",
  "You have successfully completed the migration! You won’t be double charged, your next billing date is on [0]": "迁移已成功完成！你不会被重复扣款，下一次账单日期为 [0]",
  "Thanks for taking the time to switch to our new payment processor. As a thank you gift, we have deposited the bonus Anlas to your account.": "感谢你抽时间切换到新的支付服务商。作为答谢，我们已将额外 Anlas 存入你的账户。",
  "We are switching to a new payment processor, to read more, ": "我们正在切换新的支付服务商，如需了解更多，",
  "click here": "请点击这里",
  "No Migration Needed": "无需迁移",
  "You do not have a renewing Paddle subscription and do not need to migrate.": "你没有正在续订的 Paddle 订阅，无需迁移。",
  "Some card providers (Discover) card processing currently doesn’t work. We’re actively working on a fix.": "部分发卡机构（如 Discover）目前无法处理支付，我们正在积极修复。",
  "Minimum Context Area": "最小上下文区域",
  "Your browser is interfering with canvas api functionality in a way that prevents us from scaling images properly.\nImages may appear blurry or otherwise not as intended.\nUsing a different browser or disabling these features when using NovelAI is recommended.": "你的浏览器正在干扰 Canvas API 的功能，导致我们无法正确缩放图像。\n图像可能显得模糊或不符合预期。\n建议换用其他浏览器，或在访问 NovelAI 时关闭相关隐私保护功能。",
  "Legacy Prompt Conditioning Mode (Not Recommended)": "旧版提示词条件模式（不推荐）",
  "LPC Mode": "LPC 模式",
  "Your prompt guidance is too high, your images may become overly saturated and blurry.": "提示词引导值过高，图像可能会过度饱和并变得模糊。",
  "Your prompt guidance is too low, your images may become incoherent and nonsensical.": "提示词引导值过低，图像可能会缺乏连贯性、变得不知所云。",
  "Male": "男性",
  "Female": "女性",
  "Highlight Emphasis": "高亮强调",
  "Vibe Transfer reference image not found in storage. Try removing the image and re-adding it.": "在存储中找不到氛围转移参考图。请尝试移除该图像后重新添加。",
  "Vibe Transfer reference image had no image defined on a model that requires it. Try removing the image and re-adding it.": "当前模型需要氛围转移参考图，但未指定图像。请尝试移除后重新添加。",
  "Vibe Transfer encoding failed. Please try again.": "氛围转移编码失败，请重试。",
  "Vibe Transfer encoding not supported for this model.": "当前模型不支持氛围转移编码。",
  "An already encoded image was used on a model that does not support it. Please remove the Vibe Transfer reference image before generating.": "已将一张编码后的图像用于不支持它的模型。请在生成前移除该氛围转移参考图。",
  "Failed to encode the Vibe Transfer reference image as no image was found. Please try removing the image and re-adding it.": "找不到图像，无法对氛围转移参考图进行编码。请尝试移除后重新添加。",
  "Failed to access the indexeddb Vibe Transfer storage. Please ensure indexeddb functions in your browser.": "无法访问 IndexedDB 中的氛围转移存储。请确认浏览器允许使用 IndexedDB。",
  " Learn more here.": " 在此了解更多。",
  "Failed to export Vibe Transfer file.": "导出氛围转移文件失败。",
  "Append": "追加",
  "Importing image failed. Invalid image.": "导入图像失败：图像无效。",
  "Vibe Transfer import failed.": "氛围转移导入失败。",
  "Vibe Transfer reference image imported.": "氛围转移参考图已导入。",
  "Imported [0] Vibe Transfer reference image(s).": "已导入 [0] 张氛围转移参考图。",
  "Only one copy of a Vibe Transfer reference image is allowed. Image not added.": "同一张氛围转移参考图只能添加一次，未添加图像。",
  "embedded": "已嵌入",
  "This Vibe Transfer reference image is for a different model and will be ignored when generating.": "这张氛围转移参考图属于其他模型，生成时将被忽略。",
  "Actual Prompt": "实际提示词",
  "When importing prompt/uc will import with the actual randomized values used for the randomized section of the prompt.": "导入提示词/负面提示词时，会使用提示词随机部分实际生效的随机值。",
  "Enable/Disable Vibe Transfer Reference Image": "启用/禁用氛围转移参考图",
  "Export Bundle": "导出捆绑包",
  "Embed Into Image": "嵌入图像",
  "You can only download a bundle of the Vibe Transfer reference images if all the images are encoded.": "只有当所有图像都完成编码后，才能下载氛围转移参考图捆绑包。",
  "Export as Encodings": "导出为编码",
  "Encoding exports don't include the original image and can't be reencoded for other models or Information Extracted values.": "导出编码不会包含原始图像，也无法为其他模型重新编码或保留“已提取信息”的数值。",
  "Embed the Vibe Transfer files into a selected image.": "将氛围转移文件嵌入选中的图像。",
  "Each Vibe Transfer reference image after the fourth costs an additional [0] (currently [1]).": "第 4 张之后的每张氛围转移参考图会额外消耗 [0]（当前为 [1]）。",
  "Vibe Transfer is not currently supported for inpainting.": "局部重绘目前不支持氛围转移。",
  "Maximum characters is [0]. [1] character(s) will be imported.": "最多允许 [0] 个字符，将导入 [1] 个字符。",
  "Normalize Reference Strength Values": "归一化参考强度值",
  "When using multiple reference images, Reference Strength values will be scaled to prevent going over recommended values.": "使用多张参考图时，会按比例缩放参考强度，以免超过推荐值。",
  "skip_cfg_above_sigma value is unexpected for this model. To fix turn Variety+ it off and on again.": "当前模型的 skip_cfg_above_sigma 值不符合预期。要修复此问题，请将“多样性+”关闭后再重新开启。",
  "At \"[0]\", the space is preventing the number from being used as the emphasis value, you may want to remove it (e.g. \"[1]\").": "在“[0]”处，空格导致数字无法作为强调值使用，建议删除该空格（例如“[1]”）。",
  "At \"[0]\", the number must be placed directly before the :: (e.g. \"[1]\"), not after it.": "在“[0]”处，数字必须直接放在 :: 之前（例如“[1]”），不能放在其后。",
  "At \"[0]\", the emphasis value is extremely high. Did you mean to put a space between the number and :: (e.g. \"[1]\")?": "在“[0]”处，强调值极高。你是不是想在数字与 :: 之间加一个空格（例如“[1]”）？",
  "+ [0] more not shown.": "还有 [0] 条错误未显示。",
  "You are currently using [0] mode.\nThe mode changes the tag suggestions and adds a dataset tag to the prompt. You can click the icon to switch.": "你当前使用的是 [0] 模式。\n模式会改变标签建议，并在提示词中加入数据集标签。点击图标即可切换。",
  "Anime": "动漫",
  "Furry": "兽人",
  "Model mode switched to [0].": "模型模式已切换为 [0]。",
  "Image [0] failed with error: [1]": "第 [0] 张图像生成失败：[1]",
  "Did not receive a final image.": "未收到最终图像。",
  "Error: Generation finished but there were no images.": "错误：生成已结束，但没有产生任何图像。",
  "Disable ": "如果此错误持续出现，请禁用 ",
  "Streamed Generations": "流式生成",
  " if this error persists.": "。",
  "Get Inspiration from our quick start gallery!": "从快速入门画廊中获取灵感！",
  "Click an image to copy the prompt.": "点击图像即可复制提示词。",
  "Prompt and settings imported.": "提示词与设置已导入。",
  "Copied!": "已复制！",
  "Added to the beginning of the prompt:\n[0]": "已添加到提示词开头：\n[0]",
  "Added to the end of the prompt:\n[0]": "已添加到提示词末尾：\n[0]",
  "Added to the beginning of the UC:\n[0]": "已添加到负面提示词开头：\n[0]",
  "Transparent BG": "透明背景",
  "Adds \"transparent background\" to the prompt.": "在提示词中加入“transparent background（透明背景）”。",
  "Images generated are not saved and you must download any you want to keep. Are you sure you want to exit?": "生成的图像不会被保存，想保留的图像必须手动下载。确定要退出吗？",
  "reCAPTCHA token creation failed.": "reCAPTCHA 令牌创建失败。",
  "Failed to copy settings from history.": "无法从历史记录复制设置。",
  "Image not found in storage. Please try reloading the page.": "存储中找不到图像，请尝试重新加载页面。",
  "This board has reached its pin limit. Unpin an image to make room or create a new board.": "此钉图板已达到钉图上限。请取消钉住某张图像来腾出空间，或创建新的钉图板。",
  "Overlapping characters can cause low quality results. Please adjust the positions of your characters or enable AI's Choice.": "角色位置重叠可能导致生成质量下降。请调整角色位置，或启用“AI 自动选择”。",
  "reCAPTCHA Check Failed": "reCAPTCHA 验证失败",
  "You have failed the bot detection we use for the free trial. Please try using a different browser/device or disabling any VPN you may be using. Alternatively, you can subscribe or purchase Anlas.": "免费试用的机器人检测未通过。请尝试更换浏览器或设备，或关闭正在使用的 VPN。你也可以订阅会员或购买 Anlas。",
  "You have failed the bot detection we use for the free trial. Please try using a different browser/device or disabling any VPN you may be using. Alternatively, you can subscribe to continue using NovelAI.": "免费试用的机器人检测未通过。请尝试更换浏览器或设备，或关闭正在使用的 VPN。你也可以订阅会员以继续使用 NovelAI。",
  "Precise Reference": "精确参考",
  "Precise Ref": "精确参考",
  "Add a reference image for a character or style.": "为角色或风格添加参考图。",
  "Select a description...": "选择描述…",
  "Character": "角色",
  "Style": "风格",
  "Costume": "服装",
  "Character & Style": "角色与风格",
  "Outfit": "服装",
  "Outfit Reference": "服装参考",
  "Character Reference": "角色参考",
  "Style Reference": "风格参考",
  "Character & Style Reference": "角色与风格参考",
  "Add a reference image for a character, style, or outfit.": "为角色、风格或服装添加参考图。",
  "Choose what the model should take from the reference.": "选择模型应从参考图中借鉴的内容。",
  "Reference Type": "参考类型",
  "Add Reference": "添加参考图",
  "Add a Reference": "添加参考图",
  "Remove Reference": "移除参考图",
  "Prefer same outfit": "优先沿用参考服装",
  "Each Precise Reference costs [0] Anlas per generated image.": "每张精确参考图都会让每次生成额外消耗 [0] Anlas。",
  "Using Precise Reference adds [0] Anlas per reference image to every generation.": "使用精确参考时，每张参考图会让每次生成额外消耗 [0] Anlas。",
  "Precise Reference is only available on V4.5 and V5 models.": "精确参考仅适用于 V4.5 和 V5 模型。",
  "Precise Reference is not available on this model.": "当前模型不支持精确参考。",
  "Outfit Reference is only available on V5.": "服装参考仅适用于 V5 模型。",
  "Prefer same outfit is only available on V5.": "“优先沿用参考服装”仅适用于 V5 模型。",
  "Fidelity is only available on V4.5.": "保真度滑块仅适用于 V4.5 模型。",
  "The Fidelity slider has been removed on V5. Strength is the only slider that controls how closely the generation follows your reference.": "V5 已移除保真度滑块，现在仅由强度滑块控制生成结果与参考图的接近程度。",
  "Inpainting with Precise References is not yet supported on V5.": "V5 尚不支持在局部重绘中使用精确参考。",
  "Vibe Transfer is incompatible with Precise Reference.": "氛围转移与精确参考不能同时使用。",
  "Multiple character references will be blended together.": "多张角色参考图会融合在一起。",
  "Strength controls how strongly the AI emulates the reference image.": "强度用于控制 AI 模仿参考图的程度。",
  "Lower values give the AI more creative freedom.": "数值越低，AI 的发挥空间越大。",
  "Higher values hold the generation closer to your reference image.": "数值越高，生成结果越接近参考图。",
  "In V5 the Strength slider goes up to 5.0.": "在 V5 中，强度滑块最高可调节到 5.0。",
  "Click the number to enter a negative Strength value.": "点击数字可输入负的强度值。",
  "Style Reference often works best with Strength set fairly high.": "风格参考通常把强度设得较高时效果更好。",
  "Base prompt": "基础提示词",
  "Character prompts": "角色提示词",
  "Name your character": "为角色命名",
  "Character Positioning": "角色定位",
  "Show grid": "显示网格",
  "Grid lines": "网格线",
  "Prop open": "固定展开",
  "Multiple pinned images": "多张固定图像",
  "Pin more than one image at a time.": "可以同时钉住多张图像。",
  "Max✨": "最高画质✨",
  "Enhance": "增强",
  "Upscale": "放大",
  "Alpha Transparency": "Alpha 透明",
  "Comic Generation": "漫画生成",
  "Full multi-panel pages": "完整多分镜页面",
  "Text:": "文字：",
  "Quote text to let the frontend prepare the Text block automatically.": "用引号包裹文字，前端会自动生成 Text 区块。",
  "Fill tool": "填充工具",
  "Blur tool": "模糊工具",
  "Clone stamp tool": "仿制图章工具",
  "Lasso tool": "套索工具",
  "Import 3D Model": "导入 3D 模型",
  "3D Model": "3D 模型",
  "Pose 3D Model": "摆放 3D 模型",
  "Mask Border": "蒙版边框",
  "Delta": "差异",
  "Style Aware": "风格感知",
  "Load a previous session?": "加载之前的会话？",
  "Load": "加载",
  "New Session": "新会话",
  "[0] Images": "[0] 张图像",
  "Last Saved On: [0]": "上次保存：[0]",
  "Sessions are stored temporarily in your browser and may be cleared at any time.": "会话临时保存在浏览器中，可能随时被清除。",
  "Custom Models": "自定义模型",
  "Manage model URLs": "管理模型 URL",
  "Inpainting Model URL": "局部重绘模型 URL",
  "Select an Inpainting Model URL to inpaint with a custom model.": "选择一个局部重绘模型 URL，才能使用自定义模型进行重绘。",
  "+ Add model": "+ 添加模型",
  "Name": "名称",
  "None Selected": "未选择",
  "No custom models added.": "尚未添加自定义模型。",
  "Grid Generation": "网格生成",
  "Generate Grid": "生成网格",
  "Configure": "配置",
  "Configure ⚠": "配置 ⚠",
  "Configure ([0])": "配置（[0]）",
  "X axis (columns)": "X 轴（列）",
  "Y axis (rows)": "Y 轴（行）",
  "+ Add parameter": "+ 添加参数",
  "No parameters varied.": "没有变化的参数。",
  "Select a parameter": "选择参数",
  "e.g. 1,2,5-9 or 0.5-2:0.25": "例如 1,2,5-9 或 0.5-2:0.25",
  "e.g. 123,456 or r3 for 3 new random seeds each generation": "例如 123,456，或 r3 表示每次生成 3 个新的随机种子",
  "One value per line": "每行一个值",
  "+ Add fixed random seed": "+ 添加固定随机种子",
  "On": "开",
  "Stop": "停止",
  "Stopping after this image…": "完成当前图像后停止…",
  "[0] images ([1]×[2])": "[0] 张图像（[1]×[2]）",
  "1 image ([0]×[1])": "1 张图像（[0]×[1]）",
  "Invalid range \"[0]\"": "无效范围“[0]”",
  "Range \"[0]\" produces too many values": "范围“[0]”产生的值过多",
  "Invalid number \"[0]\"": "无效数字“[0]”",
  "Invalid random seed count \"[0]\"": "无效的随机种子数量“[0]”",
  "[0] is used more than once on the same axis.": "[0] 在同一轴上使用了多次。",
  "[0] is used on both axes.": "[0] 同时用于两个轴。",
  "Select a parameter and values for at least one axis.": "至少为一个轴选择参数和值。",
  "Grid would generate [0] images (maximum [1]).": "网格将生成 [0] 张图像（上限 [1] 张）。",
  "Width": "宽度",
  "Height": "高度",
  "Passthrough Testing": "透传测试",
  "Manage ([0])": "管理（[0]）",
  "+ Add variable": "+ 添加变量",
  "+ Add child": "+ 添加子项",
  "+ Add item": "+ 添加项目",
  "Item type": "项目类型",
  "Key": "键",
  "No variables defined.": "未定义变量。",
  "Upload image": "上传图像",
  "Image does not persist, upload it again.": "图像不会持久保存，请重新上传。",
  "Fill background": "填充背景",
  "Fill color": "填充颜色",
  "Sizes": "尺寸",
  "+ Add size": "+ 添加尺寸",
  "Invalid passthrough definitions file.": "无效的透传定义文件。",
  "String": "字符串",
  "Number": "数字",
  "Slider": "滑块",
  "Checkbox": "复选框",
  "Object": "对象",
  "Array": "数组",
  "Min": "最小值",
  "Step": "步长",
  "Firefox Canvas Bug Detected": "检测到 Firefox Canvas 错误",
  "Your browser appears to be experiencing an issue with the canvas element common in Firefox.": "你的浏览器似乎遇到了 Firefox 中常见的 Canvas 元素问题。",
  "The bug results in the canvas not rendering properly and becoming entirely black. This will cause thumbnails in the history to appear black as well as affect the results of image generations that rely on the canvas.": "该错误会导致 Canvas 无法正常渲染，并完全变黑；这会使历史记录中的缩略图变黑，也会影响依赖 Canvas 的图像生成结果。",
  "Proper canvas functionality can typically be restored by restarting the browser.": "通常重启浏览器即可恢复 Canvas 的正常功能。",
  "Inpainting is not supported while using a precise reference. The precise reference image will be ignored.": "使用精确参考时不支持局部重绘，精确参考图将被忽略。",
  "This image was generated using [0] cannot be reproduced from its metadata.": "这张图像在生成时使用了 [0]，无法根据其元数据复现。",
  "This image was generated using Precise Reference and cannot be reproduced from its metadata.": "这张图像在生成时使用了精确参考，无法根据其元数据复现。",
  "This image was generated using Image2Image and cannot be reproduced from its metadata.": "这张图像在生成时使用了图生图，无法根据其元数据复现。",
  "This image was generated using Inpainting and cannot be reproduced from its metadata.": "这张图像在生成时使用了局部重绘，无法根据其元数据复现。",
  "This image was generated using Vibe Transfer and contains no encodings, it cannot be reproduced from its metadata.": "这张图像在生成时使用了氛围转移，且不含编码，因此无法根据其元数据复现。",
  "Image2Image and": "图生图以及",
  "Inpainting and": "局部重绘以及",
  "Vibe Transfer and contains no encodings, it": "氛围转移，且不含编码，因此",
  "Precise Reference and": "精确参考以及",
  "Fidelity": "保真度",
  "Edit Prompt Chunk": "编辑提示词片段",
  "New Prompt Chunk": "新建提示词片段",
  "Color": "颜色",
  "Content": "内容",
  "Prompt chunk saved.": "提示词片段已保存。",
  "Failed to save prompt chunk.": "保存提示词片段失败。",
  "Prompt chunk deleted.": "提示词片段已删除。",
  "Failed to delete prompt chunk.": "删除提示词片段失败。",
  "Click in a prompt field first, then click a chunk to insert it.": "请先点击提示词输入框，再点击片段将其插入。",
  "Official": "官方",
  "Edit Chunk": "编辑片段",
  "No custom prompt chunks yet. Click + to add one.": "还没有自定义提示词片段。点击 + 添加一个。",
  "All prompt chunks deleted.": "已删除所有提示词片段。",
  "Failed to delete all prompt chunks.": "删除所有提示词片段失败。",
  "Delete All Prompt Chunks": "删除所有提示词片段",
  "Are you sure you want to delete all prompt chunks? This action cannot be undone.": "确定要删除所有提示词片段吗？此操作无法撤销。",
  "Delete All Prompt Chunks?": "删除所有提示词片段？",
  "Delete All": "全部删除",
  "e.g., My Style Tags": "例如：我的风格标签",
  "Enter the tags/content this chunk will expand to...": "输入该片段将展开成的标签/内容…",
  "Download All Precise References as ZIP": "将所有精确参考下载为 ZIP",
  "Import [0] Images": "导入 [0] 张图像",
  "What would you like to do with these images?": "你想用这些图像做什么？",
  "No prompt chunks found.": "未找到提示词片段。",
  "Having Style References during Inpaint with too much Strength may lead to distortion.": "局部重绘时使用风格参考且强度过高，可能导致画面失真。",
  "You have exceeded the maximum number of allowed Precise References ([0]). Please remove or disable some before generating.": "精确参考数量已超过上限（[0]）。请在生成前移除或禁用一些参考图。",
  "Clear Image History": "清除图像历史记录",
  "Clear Image History?": "清除图像历史记录？",
  "Are you sure you want to clear your image history? This action cannot be undone.": "确定要清除图像历史记录吗？此操作无法撤销。",
  "Clear History": "清除历史记录",
  "No, Keep History": "不，保留历史记录",
  "Clear Selection": "清除选择",
  "Delete Selected Images": "删除所选图像",
  "Delete Selected Images?": "删除所选图像？",
  "Are you sure you want to delete the [0] selected generation(s) from your image history? This action cannot be undone.": "确定要从图像历史记录中删除选中的 [0] 次生成吗？此操作无法撤销。",
  "Delete Selected": "删除所选",
  "No, Keep Them": "不，保留它们",
  "Download All Images?": "下载所有图像？",
  "Downloading could take a while, or fail entirely, with large numbers of images.": "图像数量较多时，下载可能需要较长时间，甚至可能失败。",
  "Never Mind": "算了",
  "Download Selected as ZIP": "将所选内容下载为 ZIP",
  "Download Selected Images?": "下载所选图像？",
  "This will download the [0] selected generation(s) as a ZIP file.": "将把选中的 [0] 次生成打包为 ZIP 文件下载。",
  "Delete this image?": "要删除这张图像吗？",
  "Delete it!": "删除！",
  "No, keep it!": "不，保留！",
  "Delete?": "删除？",
  "Downloading [0] images in [1] zip files...": "正在将 [0] 张图像打包为 [1] 个 ZIP 文件下载…",
  "Images downloaded": "图像已下载",
  "Pins": "钉图板",
  "Add note": "添加便签",
  "Draw arrow (drag between items)": "绘制箭头（在项目间拖动）",
  "New board": "新建钉图板",
  "Note": "便签",
  "Drag to resize, double-click to auto-size": "拖动调整大小，双击自动适配",
  "Board": "钉图板",
  "Open Explore": "打开探索",
  "New": "最新",
  "Hot": "热门",
  "Use prompt": "使用提示词",
  "View post": "查看帖子",
  "Back to generations": "返回生成结果",
  "Back to top": "回到顶部",
  "Lock scroll position (disable auto-scroll)": "锁定滚动位置（禁用自动滚动）",
  "Reference Images": "参考图",
  "Chunks": "片段",
  "Tap to add a prompt...": "点按以添加提示词…",
  "Mask Color": "蒙版颜色",
  "Mask Opacity": "蒙版不透明度",
  "Border": "边框",
  "Mask Pattern": "蒙版图案",
  "Solid": "纯色",
  "Lines": "线条",
  "Dots": "圆点",
  "Crosshatch": "交叉线",
  "Checker": "棋盘格",
  "Hearts": "爱心",
  "Transparency Background": "透明背景",
  "Theme Checkerboard": "主题棋盘格",
  "Light Checkerboard": "浅色棋盘格",
  "Dark Checkerboard": "深色棋盘格",
  "Black": "黑色",
  "White": "白色",
  "Gray": "灰色",
  "Red": "红色",
  "Green": "绿色",
  "Blue": "蓝色",
  "Custom Color": "自定义颜色",
  "Model\nTransform": "模型\n变换",
  "Pose": "姿势",
  "HSV Adjustment": "HSV 调整",
  "Hue": "色相",
  "Saturation": "饱和度",
  "Brightness": "亮度",
  "Projection": "投影",
  "Perspective": "透视",
  "Orthographic": "正交",
  "FOV": "视野（FOV）",
  "Lighting": "光照",
  "Ambient": "环境光",
  "Direct": "直射光",
  "Light Direction": "光照方向",
  "Front": "正面",
  "Front-Top": "正面偏上",
  "Top": "顶部",
  "Left": "左侧",
  "Right": "右侧",
  "Shadows": "阴影",
  "Quality": "质量",
  "Very Low": "极低",
  "Low": "低",
  "Very High": "极高",
  "Show Bones": "显示骨骼",
  "Physics": "物理",
  "Bone List": "骨骼列表",
  "No bones found": "未找到骨骼",
  "Expressions": "表情",
  "Morph Targets": "变形目标",
  "No morph targets found": "未找到变形目标",
  "Blur": "模糊",
  "Clone": "克隆",
  "Edit Category": "编辑分类",
  "New Category": "新建分类",
  "Category name...": "分类名称…",
  "Category": "分类",
  "Uncategorized": "未分类",
  "Failed to move prompt chunk to category.": "无法将提示词片段移动到分类。",
  "Failed to reorder prompt chunks.": "无法重新排序提示词片段。",
  "Failed to reorder categories.": "无法重新排序分类。",
  "Category saved.": "分类已保存。",
  "Failed to save category.": "保存分类失败。",
  "Category deleted.": "分类已删除。",
  "Failed to delete category.": "删除分类失败。",
  "Add Category": "添加分类",
  "Empty category": "空分类",
  "Add Prompt Chunk": "添加提示词片段",
  "Used": "已使用",
  "Remaining": "剩余",
  "B2B Account": "企业账户（B2B）",
  "Opus Generation Usage Limit": "Opus 生成使用额度",
  "Opus Usage Limit": "Opus 使用额度",
  "[0]% of Opus Generations remaining": "Opus 生成额度剩余 [0]%",
  "[0]% of Opus Generations remaining, +[1]% Extra Usage": "Opus 生成额度剩余 [0]%，另有 +[1]% 额外额度",
  "Your Opus subscription includes free NovelAI Diffusion V5 generations at normal resolutions and up to 28 steps.\nThis allowance is limited and refills automatically over time. When it runs out, you can still generate images by spending Anlas.": "你的 Opus 订阅包含免费的 NovelAI Diffusion V5 生成额度，适用于常规分辨率、最多 28 步。\n该额度有限，会随时间自动恢复；用完后仍可消耗 Anlas 继续生成图像。",
  "[0]% remaining (~[1] images)": "剩余 [0]%（约 [1] 张图像）",
  "[0]% remaining, +[1]% Extra Usage (~[2] images)": "剩余 [0]%，另有 +[1]% 额外额度（约 [2] 张图像）",
  "Currently refills at [0]% per day (~[1] images).": "目前每天恢复 [0]%（约 [1] 张图像）。",
  "Recovery is paused above 100%.": "超过 100% 时暂停恢复。",
  "Your Opus Generations allowance is used up. Generations will cost Anlas until it refills.": "你的 Opus 生成额度已用完；在额度恢复前，生成将消耗 Anlas。",
  "More Info": "更多信息",
  "Always Show Usage Limit Bar": "始终显示额度进度条",
  "Usage Override": "覆盖使用量",
  "Percent": "百分比",
  "Sec / %": "秒 / %",
  "Negative": "负数",
  "Purchased": "已购买",
  "Text To Speech": "文本转语音",
  "Defaults": "默认值",
  "Default": "默认",
  "Hotkeys": "快捷键",
  "Support": "支持",
  "Change Log": "更新日志",
  "AI Responses": "AI 回复",
  "Experimental": "实验性功能",
  "Text Settings": "文本设置",
  "Interaction Settings": "交互设置",
  "Other Settings": "其他设置",
  "Special": "特殊",
  "Confetti": "彩纸动画",
  "Gift Keys": "礼品码",
  "Date Created": "创建日期",
  "Status": "状态",
  "No Gift Keys yet!": "还没有礼品码！",
  "Gift Key copied to clipboard.": "礼品码已复制到剪贴板。",
  "Redeemed": "已兑换",
  "Available": "可用",
  "Gift key purchases are currently disabled.": "礼品码购买目前已停用。",
  "Gift key purchases have been removed indefinitely due to abuse.": "由于滥用，礼品码购买已被无限期移除。",
  "Gift Key (Purchasing Disabled)": "礼品码（购买已停用）",
  "Local storage is currently unavailable and disabled.": "本地存储当前不可用，已禁用。",
  "Download All Stories": "下载所有故事",
  "Downloading all stories...": "正在下载所有故事…",
  "Download all failed.": "下载全部内容失败。",
  "Failed to get persistent token.": "获取持久 API 令牌失败。",
  "Get Persistent API Token": "获取持久 API 令牌",
  "Persistent API Token": "持久 API 令牌",
  "Below is a persistent API token that can be used to access the API.": "以下是一个可用于访问 API 的持久令牌。",
  "Show Full Token": "显示完整令牌",
  "Copied token to clipboard.": "令牌已复制到剪贴板。",
  "Note: You can only have a single persistent token at a time. Creating a new one will invalidate the old one. You will not be able to view this token again after closing this window.": "注意：同一时间只能拥有一个持久令牌。创建新令牌会使旧令牌失效。关闭此窗口后，你将无法再次查看该令牌。",
  "Overwrite Persistent API Token": "覆盖持久 API 令牌",
  "You have an existing persistent API token. Creating a new one will invalidate the old one.": "你已经有一个持久 API 令牌。创建新令牌会使旧令牌失效。",
  "Are you sure you want to overwrite it?": "确定要覆盖它吗？",
  "You need to enter your existing email and password.": "你需要输入当前邮箱和密码。",
  "You need to enter a new email or a new password.": "你需要输入新邮箱或新密码。",
  "Email must be in email format.": "邮箱格式不正确。",
  "Password must be 8 characters or more.": "密码至少需要 8 个字符。",
  "Passwords do not match.": "两次输入的密码不一致。",
  "Failed to change details.": "更改账户信息失败。",
  "Details changed! A confirmation email has been sent to your new email address.": "账户信息已更改！确认邮件已发送到你的新邮箱。",
  "Details changed!": "账户信息已更改！",
  "Incorrect username and password combination.": "用户名和密码组合不正确。",
  "Resent confirmation email!": "确认邮件已重新发送！",
  " Refresh the page after confirming your email to claim your 50 free actions.": " 确认邮箱后请刷新页面，以领取 50 次免费操作。",
  "Sent account deletion confirmation email!": "账户删除确认邮件已发送！",
  " Follow the link in your email to confirm the deletion of your account.": " 请按邮件中的链接确认删除账户。",
  "Old Email": "旧邮箱",
  "New Email": "新邮箱",
  "Current Email": "当前邮箱",
  "Current Password": "当前密码",
  "New Password": "新密码",
  "Confirm New Password": "确认新密码",
  "Enter your email address below to receive an account deletion confirmation email.": "在下方输入邮箱地址，以接收账户删除确认邮件。",
  "Be aware that the deletion of your account results in the permanent loss of your stories and other content! Make sure to export the content you want to keep available beforehand; For example by using the \"Export all Stories\" option in the Account Settings. Keep in mind that trained AI Modules and some other content are not exportable and will be lost if not saved beforehand.": "请注意，删除账户会导致你的故事及其他内容永久丢失！请务必提前导出想保留的内容，例如使用账户设置中的“导出所有故事”功能。已训练的 AI 模块及其他部分内容无法导出，若未提前保存将会丢失。",
  "Send Deletion Confirmation Email": "发送删除确认邮件",
  "Verify your email to gain 50 free actions.": "验证邮箱以获得 50 次免费操作。",
  "Change Password": "更改密码",
  "Invalid theme file.": "主题文件无效。",
  "Theme imported to theme editor.": "主题已导入主题编辑器。",
  "Apply & Save Theme": "应用并保存主题",
  "Import Theme File": "导入主题文件",
  "Export Theme File": "导出主题文件",
  "Default Themes": "默认主题",
  "Theme Editor": "主题编辑器",
  "Header": "标题",
  "Paragraph": "正文",
  "Warning/Error": "警告 / 错误",
  "Foreground": "前景",
  "Background": "背景",
  "Dark Background": "深色背景",
  "Input Background": "输入框背景",
  "Header Font": "标题字体",
  "Paragraph Font": "正文字体",
  "Low Intensity Color": "低强度颜色",
  "Mid Intensity Color": "中强度颜色",
  "High Intensity Color": "高强度颜色",
  "NovelAI Dark": "NovelAI 深色",
  "NovelAI Light": "NovelAI 浅色",
  "Slate": "石板灰",
  "Midnight Doll": "午夜人偶",
  "Subtle Terminal": "低调终端",
  "Ink": "墨色",
  "Wine": "酒红",
  "Vibrowave": "霓虹波",
  "Sand": "沙色",
  "Grubbox Dark": "复古暗色",
  "Gruvbox Dark": "复古暗色",
  "Gruvbox Light": "复古亮色",
  "Monkey": "猴子",
  "Bubblegum": "泡泡糖",
  "Matrix": "矩阵",
  "Purple Noir": "紫夜",
  "Sagiri": "纱雾",
  "Counter Militant": "反制武装",
  "Amber": "琥珀",
  "Frog": "青蛙",
  "NovelAI Dark (Old)": "NovelAI 深色（旧版）",
  "NovelAI Dark (Legacy)": "NovelAI 深色（旧版）",
  "NovelAI Dark (Classic)": "NovelAI 深色（旧版）",
  "NovelAI Light (Old)": "NovelAI 浅色（旧版）",
  "NovelAI Light (Legacy)": "NovelAI 浅色（旧版）",
  "This is paragraph text. Nice!": "这是正文文本。不错！",
  "This is a prompt.": "这是提示词。",
  "This is AI text.": "这是 AI 文本。",
  "This is edited text.": "这是编辑过的文本。",
  "This is new user text.": "这是新的用户文本。",
  "This is highlighted text.": "这是高亮文本。",
  "New & imported stories will be saved locally only.": "新建和导入的故事只会保存在本地。",
  "New & imported stories will be saved locally and stored encrypted remotely.": "新建和导入的故事会保存在本地，并加密存储到远程服务器。",
  "Exporting and backing up your stories is highly recommended, should your browser cache get cleared, or if you lose access to your account.": "强烈建议导出并备份故事，以防浏览器缓存被清除或你失去账户访问权限。",
  "Default AI Model": "默认 AI 模型",
  "New stories will use this model by default.": "新故事默认使用此模型。",
  "Select an AI Model": "选择一个 AI 模型",
  "Default Preset": "默认预设",
  "New Stories will use the selected preset as a default.": "新故事默认使用所选预设。",
  "Default AI Module": "默认 AI 模块",
  "New Stories will use the selected Module as a default.": "新故事默认使用所选模块。",
  "The selected AI Model does not support Modules.": "所选 AI 模型不支持模块。",
  "Lorebook Generation Settings": "世界书生成设置",
  "Change the Model and settings preset used by the Lorebook Generator.": "更改世界书生成器使用的模型和设置预设。",
  "Lorebook Generation Model": "世界书生成模型",
  "Select an AI Model for lorebook generation": "选择用于世界书生成的 AI 模型",
  "Lore Generation Preset": "世界书生成预设",
  "Legacy Lore Generation": "旧版世界书生成",
  "The less consistent fewshot prompt based Lore Generator will be used.": "将使用一致性较低的 fewshot 提示词世界书生成器。",
  "The module of the selected story will be used for generation if available for the selected model. Arbitrary generation types are not supported.": "如果所选模型支持，将使用所选故事的模块进行生成；不支持任意生成类型。",
  "A bespoke module will be used for Lore Generator.": "世界书生成器将使用专用模块。",
  "Story not found in story list.": "故事列表中找不到该故事。",
  "Story deleted.": "故事已删除。",
  "Story deletion failed.": "删除故事失败。",
  "Story deletion failed: [0]": "删除故事失败：[0]",
  "Story download failed.": "下载故事失败。",
  "Story download failed: [0]": "下载故事失败：[0]",
  "Story is not remote.": "该故事不在远程存储中。",
  "Story clone failed: [0]": "克隆故事失败：[0]",
  "Story with id [0] cloned.": "已克隆 ID 为 [0] 的故事。",
  "Hide Debug Settings": "隐藏调试设置",
  "Remove All Account Scripts": "移除所有账户脚本",
  "This permanently deletes every account script, including ones that failed to load. Story scripts are not affected. This cannot be undone.": "这会永久删除所有账户脚本，包括加载失败的脚本。故事脚本不受影响。此操作无法撤销。",
  "All account scripts removed.": "所有账户脚本已移除。",
  "Removing account scripts failed: [0]": "移除账户脚本失败：[0]",
  "Stories & Storage": "故事与存储",
  "Raw Settings": "原始设置",
  "Editor": "编辑器",
  "Editor Input Trace": "编辑器输入追踪",
  "Recording keyboard events, DOM mutations and transactions.": "正在记录键盘事件、DOM 变更和事务。",
  "Not recording.": "未在记录。",
  "Copy Trace": "复制追踪记录",
  "Clear Trace": "清除追踪记录",
  "Trace copied to clipboard.": "追踪记录已复制到剪贴板。",
  "Trace is empty.": "追踪记录为空。",
  "Debug Story Download": "调试：下载故事",
  "Enter a story id and click \"Download\".": "输入故事 ID，然后点击“下载”。",
  "Debug Story Deletion": "调试：删除故事",
  "Enter a story id and click \"Delete\". Cannot be undone.": "输入故事 ID，然后点击“删除”。此操作无法撤销。",
  "Logprobs Count": "Logprobs 数量",
  "Debug": "调试",
  "Max Context Size": "最大上下文长度",
  "No Limit": "无限制",
  "Default: No Limit": "默认：无限制",
  "Note: The actual limit will depend on subscription tier and model. This setting exists to artificially limit the maximum context size.": "注意：实际上限取决于订阅档位和模型。此设置用于人为限制最大上下文长度。",
  "Use Editor V2 for New Stories": "新故事使用编辑器 V2",
  "New stories will use the new document editor.": "新故事将使用新的文档编辑器。",
  "The new document editor supports dynamic loading of sections for increased performance, text formatting, a mobile context menu and additional features. Stories will continue using the editor they were created with.": "新的文档编辑器支持分区动态加载以提升性能、文本格式化、移动端上下文菜单及更多功能。已有故事会继续使用创建时所用的编辑器。",
  "Using Editor V2 is recommended, as now that it has reached feature parity it will entirely replace Editor V1 at some time in the future.": "建议使用编辑器 V2；它现已具备完整功能，未来会在某个时间完全取代编辑器 V1。",
  "Prevent Module Override": "防止模块覆盖",
  "The selected module will always be used for generation.": "生成时将始终使用所选模块。",
  "The selected module will be overridden in specific situations.": "所选模块会在特定情况下被覆盖。",
  "Prevent Preamble": "禁用前言",
  "The context will never have a preamble prepended. This can cause problems or incorrect behaviour.": "上下文中永远不会添加前言。这可能导致问题或异常行为。",
  "The context will have a preamble prepended depending on various factors.": "上下文会根据多种因素添加前言。",
  "Trim Excess Whitespace": "裁剪多余空白",
  "Excess whitespace will be trimmed from context before it is sent to the AI.": "在发送给 AI 前，会从上下文中裁剪多余空白。",
  "Excess whitespace will not be trimmed from context before it is sent to the AI. Excess whitespace can significantly degrade output quality.": "不会从上下文中裁剪多余空白。多余空白可能会显著降低输出质量。",
  "Excess whitespace includes trailing spaces and repeated newline characters.": "多余空白包括行尾空格和重复的换行符。",
  "Ignore Remote Story Conflicts": "忽略远程故事冲突",
  "Remote storage conflicts will be ignored, local changes always override remote saves.": "忽略远程存储冲突，本地更改始终覆盖远程保存。",
  "Remote storage conflicts will be detected.": "将检测远程存储冲突。",
  "Disable Genre & Tags Popup for New Stories": "禁用新故事的类型与标签弹窗",
  "The genre and tags popup will not be shown when starting a new story.": "开始新故事时不会显示类型和标签弹窗。",
  "The genre and tags popup will be shown when starting a new story without genre or tags set.": "开始未设置类型或标签的新故事时，会显示类型和标签弹窗。",
  "Debug Remote Story Clone": "调试：克隆远程故事",
  "Creates an identical remote story with same ID": "创建一个 ID 相同的远程故事副本",
  "Enter a story id and click \"Clone\".": "输入故事 ID，然后点击“克隆”。",
  "Download Raw Remote Meta": "下载远程原始元数据",
  "Download Raw Remote Content": "下载远程原始内容",
  "Inspect Image Results": "检查图像生成结果",
  "A button will appear to inspect image generation results.": "会显示一个用于检查图像生成结果的按钮。",
  "No button will appear to inspect image generation results.": "不会显示用于检查图像生成结果的按钮。",
  "Persist Image Generation History": "持久保存图像生成历史",
  "Image generation history will be persisted across sessions in indexeddb. Experimental and potentially unreliable.": "图像生成历史会通过 IndexedDB 跨会话保存。此功能为实验性，可能不稳定。",
  "Image generation history will not be persisted across sessions.": "图像生成历史不会跨会话保存。",
  "Use Legacy Image Generation Request Format": "使用旧版图像生成请求格式",
  "Image generation requests will be sent as JSON (pre-multipart-form format).": "图像生成请求将以 JSON 发送（multipart/form 之前的格式）。",
  "Image generation requests will be sent as multipart form data.": "图像生成请求将以 multipart 表单数据发送。",
  "Show System Prompt Settings": "显示系统提示词设置",
  "System prompt settings will be shown.": "将显示系统提示词设置。",
  "System prompt settings will be hidden.": "将隐藏系统提示词设置。",
  "Alternate Image Generation Endpoint": "备用图像生成端点",
  "Use an alternate endpoint for image generation requests.": "使用备用端点处理图像生成请求。",
  "Enable Experimental Scripting API": "启用实验性脚本 API",
  "Scripts can use experimental APIs (should any currently exist) that are subject to change without warning.": "脚本可以使用实验性 API（如果当前存在），这些 API 可能随时更改且不会提前通知。",
  "Scripts cannot use experimental APIs.": "脚本不能使用实验性 API。",
  "Use Legacy Context with New Models": "新模型使用旧版上下文",
  "Legacy context building will be used with new models.": "新模型将使用旧版上下文构建方式。",
  "New models will use updated context building logic.": "新模型将使用更新后的上下文构建逻辑。",
  "Text entered here will be used for the test/download buttons.": "此处输入的文本将用于测试/下载按钮。",
  "Text to Speech Source": "文本转语音来源",
  "Local TTS uses your browsers available speech synthesis capabilities.": "本地 TTS 使用浏览器提供的语音合成能力。",
  "Streamed TTS is higher quality, uses a model hosted by NovelAI, and requires an active subscription. 100 free generations given for trial purposes.": "流式 TTS 质量更高，使用 NovelAI 托管的模型，需要有效订阅。试用期提供 100 次免费生成。",
  "Your browser does not support local TTS.": "你的浏览器不支持本地 TTS。",
  "Streamed": "流式",
  "Local": "本地",
  "TTS will use the browsers Speech Synthesis API.": "TTS 将使用浏览器的语音合成 API。",
  "TTS will use NovelAI's remote TTS service.": "TTS 将使用 NovelAI 的远程 TTS 服务。",
  "Your browser does not support MediaSource. Streamed TTS will still work, but you may notice higher latency.": "你的浏览器不支持 MediaSource。流式 TTS 仍可使用，但延迟可能较高。",
  "Your browser does not support 'audio/mpeg' as a MediaSource type. Streamed TTS will still work, but you may notice slightly higher latency.": "你的浏览器不支持将“audio/mpeg”作为 MediaSource 类型。流式 TTS 仍可使用，但延迟可能略高。",
  "Text to speech is turned off.": "文本转语音已关闭。",
  "Speak Outputs": "朗读输出",
  "Outputs will be read by TTS.": "输出内容将由 TTS 朗读。",
  "Outputs will not be read.": "输出内容不会被朗读。",
  "Speak Inputs": "朗读输入",
  "In addition to outputs, Inputs will be read by TTS.": "除输出外，输入内容也将由 TTS 朗读。",
  "Inputs will not be read.": "输入内容不会被朗读。",
  " Has no effect if speak outputs is disabled": " 如果未启用朗读输出，此设置无效",
  "Speak HypeBot Comments": "朗读 HypeBot 评论",
  "HypeBot comments will be read by TTS.": "HypeBot 评论将由 TTS 朗读。",
  "HypeBot comments will not be read.": "HypeBot 评论不会被朗读。",
  " But HypeBot is disabled.": " HypeBot 已禁用。",
  " HypeBot is disabled.": " HypeBot 已禁用。",
  "Local TTS Settings": "本地 TTS 设置",
  "Select a voice": "选择声音",
  "Testing...": "正在测试…",
  "Test Voice": "测试声音",
  "Volume": "音量",
  "Speed": "速度",
  "Pitch": "音调",
  "Streamed TTS Settings": "流式 TTS 设置",
  "Voice": "声音",
  "unknown voice": "未知声音",
  "Use a voice based on the given seed.": "使用基于给定种子生成的声音。",
  "Streamed Text to Speech Seed": "流式文本转语音种子",
  "Enter a seed here": "在此输入种子",
  "Randomize Seed": "随机化种子",
  "Note: Starting with a common first name will have a relevant influence on pitch and intonation. The voice for any given seed is liable to change in the future as we continue to develop the TTS.": "注意：使用常见的名字作为开头会影响音调和语调。随着 TTS 的持续开发，任何种子的声音都可能在未来发生变化。",
  "Story Voice": "故事声音",
  "HypeBot Voice": "HypeBot 声音",
  "Saved Voices": "已保存的声音",
  "Select a voice to edit": "选择要编辑的声音",
  "No saved voices. Add one first.": "没有已保存的声音，请先添加一个。",
  "unnamed voice": "未命名声音",
  "Save Voice": "保存声音",
  "Delete Voice": "删除声音",
  "Are you sure you want to delete the voice \"[0]\"?": "确定要删除声音“[0]”吗？",
  "This cannot be reversed.": "此操作无法撤销。",
  "Note: Will not affect the speed of downloaded audio.": "注意：不会影响已下载音频的播放速度。",
  "Interface": "界面",
  "Theme": "主题",
  "Stream Image Generation": "流式图像生成",
  "Intermediates of generating images will be streamed.": "生成图像的中间过程将以流式方式显示。",
  "Intermediates of generating images will not be streamed.": "生成图像的中间过程不会以流式方式显示。",
  "Show Streamed Images Unprocessed": "显示未处理的流式图像",
  "All streamed images will be shown unprocessed.": "所有流式图像都会以未处理状态显示。",
  "In progress streamed images will be blurred and the first few steps will not be shown.": "进行中的流式图像会被模糊处理，且前几步不会显示。",
  "Simple Output Viewer": "简洁输出视图",
  "Only the current generation is shown, without decorations. Only applies on desktop.": "仅显示当前生成结果，不带装饰效果。仅在桌面端生效。",
  "The output view shows recent generations with decorations. Only applies on desktop.": "输出视图会显示最近的生成结果及装饰效果。仅在桌面端生效。",
  "Reduced Motion": "减少动态效果",
  "The output viewer will move without animations.": "输出视图移动时不会播放动画。",
  "Output viewer movement will be animated.": "输出视图移动时会播放动画。",
  "Lock Output Viewer Camera": "锁定输出视图相机",
  "Panning and zooming the output viewer is disabled.": "禁用输出视图的平移和缩放。",
  "The output viewer can be panned and zoomed.": "输出视图可以平移和缩放。",
  "Explore Shelf": "探索侧栏",
  "Recent images from the Explore gallery are shown to the right of generations.": "在生成结果右侧显示探索画廊中的近期图像。",
  "No Explore gallery images are shown in the output viewer.": "输出视图中不显示探索画廊的图像。",
  "Page Layout": "页面布局",
  "How the image generation page arranges its panels.": "图像生成页面各面板的排列方式。",
  "Hide Quickstart Gallery": "隐藏快速入门画廊",
  "The quickstart gallery will be hidden on the image generation page.": "图像生成页将隐藏快速入门画廊。",
  "The quickstart gallery will be shown on the image generation page.": "图像生成页将显示快速入门画廊。",
  "Alpha Mode for Transparent Images": "透明图像的 Alpha 模式",
  "Straight": "直通",
  "Premultiplied": "预乘",
  "WebP (Lossless)": "WebP（无损）",
  "Image Format for Generated Images": "生成图像的文件格式",
  "Custom File Name Template": "自定义文件名模板",
  "Downloaded images are named using the template.": "下载的图像将按模板命名。",
  "Downloaded images are named with the default prompt and seed format.": "下载的图像将使用默认的提示词与种子格式命名。",
  "Preview": "预览",
  "Invalid template": "模板无效",
  "File Name Template Syntax": "文件名模板语法",
  "Tokens are written as {token} and can be passed through filters with |, for example {prompt|first:40|pre:-}. Tokens without a value render as nothing, and their pre/suf affixes are skipped with them. Filters chain left to right, so {prompt|tags:4|tags:-2} skips the first two tags and keeps the next two.": "Token 写作 {token}，并可通过 | 传递过滤器，例如 {prompt|first:40|pre:-}。没有值的 token 会渲染为空，其 pre/suf 前后缀也会一并跳过。过滤器从左到右依次执行，因此 {prompt|tags:4|tags:-2} 会跳过前两个标签，保留接下来的两个。",
  "Character List Filters (before text filters)": "角色列表过滤器（在文本过滤器之前执行）",
  "Image Generation Confetti Animation": "图像生成彩纸动画",
  "Confetti will be shown when generating images.": "生成图像时会显示彩纸动画。",
  "Confetti will not be shown when generating images.": "生成图像时不会显示彩纸动画。",
  "Keyboard Displaces Content": "键盘顶起页面",
  "The onscreen keyboard of some mobile devices will displace the content of the page.": "部分移动设备的屏幕键盘会顶起页面内容。",
  "The onscreen keyboard of some mobile devices will overlay the content of the page.": "部分移动设备的屏幕键盘会覆盖页面内容。",
  "UI Language": "界面语言",
  "Show Tips": "显示提示",
  "Tips will be shown below the editor.": "提示将显示在编辑器下方。",
  "Tips will not be shown.": "不显示提示。",
  "Tips are temporarily disabled for this session.": "本次会话中已暂时禁用提示。",
  "Button Scale": "按钮缩放",
  "Interface Font Size": "界面字号",
  "Line Spacing": "行间距",
  "Paragraph Spacing": "段落间距",
  "Max Line Width": "最大行宽",
  "Output Font Size": "输出字号",
  "Paragraph Indent": "段落缩进",
  "Your subscription ends on [0] and does not renew.": "你的订阅将于 [0] 到期，且不会自动续订。",
  "Your subscription expired on [0].": "你的订阅已于 [0] 过期。",
  "Change Pen Name": "更改笔名",
  "Change Email": "更改邮箱",
  "Request to Delete Account": "申请删除账户",
  "Send Confirmation Email": "发送确认邮件",
  "Account ID": "账户 ID",
  "Default Storage Location": "默认存储位置",
  "Server": "服务器",
  "Inventory": "物品栏",
  "You do not own any items yet.": "你还没有任何物品。",
  "Select an item to see its details.": "选择一个物品以查看详情。",
  "Empty slot": "空栏位",
  "Expired": "已过期",
  "Not available": "不可用",
  "Use": "使用",
  "The item could not be used. Please try again.": "无法使用该物品，请重试。",
  "Prev": "上一页",
  "Used Item History": "已使用物品记录",
  "Used Items": "已使用物品",
  "You have not used any items yet.": "你还没有使用过任何物品。",
  "Obtained [0]": "获得于 [0]",
  "Unknown Item": "未知物品",
  "Use this item?": "要使用这个物品吗？",
  "This will consume the item and cannot be undone.": "这会消耗该物品，且无法撤销。",
  "Opus Usage Boost": "Opus 额度加成",
  "Use an Opus Usage Boost?": "要使用 Opus 额度加成吗？",
  "Usage Boosts Owned": "已拥有的额度加成",
  "Buy": "购买",
  "Usage Boosts can only be used with an active Opus subscription.": "只有拥有有效的 Opus 订阅时才能使用额度加成。",
  "Buy an Opus Usage Boost": "购买 Opus 额度加成",
  "Your Opus Usage Boost has been added to your inventory.": "Opus 额度加成已添加到你的物品栏。",
  "Open Inventory": "打开物品栏",
  "You are already holding the maximum number of Usage Boosts.": "你已持有最大数量的额度加成。",
  "Out of Opus Generations": "Opus 生成额度已用完",
  "Your V5 Opus usage limit is used up. Use one of your Usage Boosts?": "你的 V5 Opus 使用额度已用完。要使用一个额度加成吗？",
  "Buy a Boost": "购买额度加成",
  "No Thanks": "不用了，谢谢",
  "Inventory Override": "物品栏调试",
  "Items": "物品数量",
  "Image Generation - NovelAI": "图像生成 - NovelAI",
  "There are issues connecting to the backend right now, please check your connection or try again...": "目前连接后端时出现问题，请检查网络连接后重试……",
  "Anlas:": "Anlas：",
  "Author": "作者",
  "V5 Curated": "V5 精选",
  "V5 Full": "V5 完整",
  "V5 Full Turbo": "V5 完整 Turbo",
  "V4.5 Curated": "V4.5 精选",
  "V4.5 Full": "V4.5 完整",
  "V4 Curated": "V4 精选",
  "V4 Full": "V4 完整",
  "V3 Curated": "V3 精选",
  "V3 Full": "V3 完整",
  "OTHER": "其他",
  "English": "英语",
  "Japanese": "日语",
  "Chinese": "中文",
  "deselect image": "取消选择图像",
  "menu": "菜单",
  "collapse History": "收起历史记录",
  "expand History": "展开历史记录",
  "Select the Model": "选择模型",
  "Select a Resolution Category": "选择分辨率分类",
  "Select a sampler": "选择采样器",
  "Notifications Alt+T": "通知 Alt+T",
  "Opens in a new window": "在新窗口打开",
  "Opens an external website": "打开外部网站",
  "Opens an external website in a new window": "在新窗口打开外部网站",
  "Cookie Consent Banner": "Cookie 同意横幅",
  "Close this consent banner": "关闭此同意横幅",
  "This website utilizes technologies such as cookies to enable essential site functionality, as well as for analytics, personalization, and targeted advertising. You may change your settings at any time or accept the default settings. You may close this banner to continue with only essential cookies.": "本网站使用 Cookie 等技术来实现基本网站功能，并用于分析、个性化和定向广告。你可以随时更改设置或接受默认设置；也可以关闭此横幅，仅使用必要的 Cookie 继续浏览。",
  "This website utilizes technologies such as cookies to enable essential site functionality, as well as for analytics, personalization, and targeted advertising.": "本网站使用 Cookie 等技术来实现基本网站功能，并用于分析、个性化和定向广告。",
  "You may change your settings at any time or accept the default settings.": "你可以随时更改设置或接受默认设置。",
  "You may close this banner to continue with only essential cookies.": "你也可以关闭此横幅，仅使用必要的 Cookie 继续浏览。",
  "Storage Preferences": "存储偏好",
  "Targeted Advertising": "定向广告",
  "Personalization": "个性化",
  "Analytics": "分析",
  "Accept All": "全部接受",
  "Reject Non-Essential": "拒绝非必要",
  "Powered by Osano": "由 Osano 提供支持",
  "Cookie Preferences": "Cookie 偏好",
  "Close Cookie Preferences": "关闭 Cookie 偏好",
  "Manage Preferences": "管理偏好",
  "Essential": "必要",
  "Required to enable basic website functionality. You may not disable essential cookies.": "用于启用基本网站功能。必要 Cookie 无法禁用。",
  "View Cookies": "查看 Cookie",
  "To learn more, view the following link:": "如需了解更多，请查看以下链接：",
  "Behold, Your Canvas!": "看，这就是你的画布！",
  "Strengthening & Weakening": "加强与削弱",
  "Image Generation Basics +1": "图像生成基础 +1",
  "Think of tags as the elements that make up images.": "把标签看作构成图像的各个元素。",
  "When you type the AI will suggest you ": "输入时，AI 会为你推荐 ",
  "Can’t think of anything to generate?": "想不出要生成什么？",
  "Return to the Quick Start Gallery by clicking the NovelAI Logo in the top left!": "点击左上角的 NovelAI 标志，返回快速入门画廊！",
  "Want to learn more basics of Image Generation?": "想了解更多图像生成基础知识？",
  "Get inspiration from our quick start gallery.": "从快速入门画廊获取灵感。",
  "We’ve got a handy starter Tutorial Video for you!": "我们为你准备了一段实用的入门教程视频！",
  "You can find these handy resources at any time under the Hamburger menu": "你随时可以在汉堡菜单下找到这些实用资源",
  "See the little circle next to each tag? This shows how well the AI": "看到每个标签旁边的小圆圈了吗？它表示 AI 对该标签的",
  "This works well for things like make-up that can sometimes turn out a little too extreme.": "对于妆容等有时会过于夸张的元素，这种方法很有效。",
  "Creating Consistent Characters": "创建一致的角色",
  "Official NovelAI Docs Page!": "NovelAI 官方文档页面！",
  "Happy creating!": "创作愉快！",
  "That’s it for now!": "暂时就到这里！",
  "Goose Tip:": "小贴士：",
  "natural language": "自然语言",
  "strengthen": "增强",
  "weaken": "削弱",
  "brighter": "更亮",
  "You can edit the ": "你可以编辑 ",
  "Brackets are used to ": "括号用于 ",
  "You can even combine ": "你甚至可以组合 ",
  "Make sure you use the same amount on both sides!": "请确保两侧使用相同数量的括号！",
  "lower-case": "小写",
  "comma and a space": "逗号和空格",
  "You can also ": "你还可以 ",
  "Later, you can use the ": "之后，你可以使用 ",
  "For example, you can add ": "例如，你可以添加 ",
  "Example:": "示例：",
  "YouTube video player": "YouTube 视频播放器",
  "Expires": "到期",
  "Expiration": "到期时间",
  "Renews": "续费",
  "Account Settings": "账户设置",
  "Account": "账户",
  "Subscription": "订阅",
  "Current Tier": "当前套餐",
  "Manage Account": "管理账户",
  "Account Status": "账户状态",
  "Payment Method": "支付方式",
  "Billing Information": "账单信息",
  "Billing Address": "账单地址",
  "Billing": "账单",
  "Next Payment": "下次付款",
  "Payment Due": "付款到期",
  "Credit Card": "信用卡",
  "Card Number": "卡号",
  "Expiry Date": "有效期",
  "CVV/CVC": "CVV/CVC",
  "First Name": "名",
  "Last Name": "姓",
  "Address Line 1": "地址第一行",
  "Address Line 2": "地址第二行",
  "City": "城市",
  "State": "州/省",
  "Country": "国家",
  "Zip/Postal Code": "邮编",
  "Email": "邮箱",
  "Tier Pricing": "套餐价格",
  "Checkout has been disable due to ongoing maintenance, please stay tuned for further updates.": "结账功能因维护暂时关闭，请留意后续更新。",
  "Subscriptions already purchased might take longer than expected to activate.": "已购买的订阅可能需要比预期更长的时间才能生效。",
  "Your payment was successful but processing it on our side is taking a bit longer... It can take up to 30+ minutes to process in some circumstances. If the issue continues for more than 24–48 hours, please contact us at support@novelai.net": "付款成功，但我们这边处理还需要一点时间……某些情况下最多可能需要 30 分钟以上。如果超过 24–48 小时仍未解决，请联系 support@novelai.net。",
  "Processing your gift key is taking longer than expected...": "礼品码处理时间比预期更长……",
  "Processing your request is taking longer than expected...": "请求处理时间比预期更长……",
  "Could not reactivate subscription.": "无法重新激活订阅。",
  "Cannot use a subscription gift key when already subscribed unless the current subscription came from a gift key.": "已经订阅时不能使用订阅礼品码，除非当前订阅也是通过礼品码获得的。",
  "Cannot use a subscription gift key when already subscribed.": "已经订阅时不能使用订阅礼品码。",
  "You need a subscription to do this!": "你需要订阅才能执行此操作！",
  "You are not subscribed!": "你还没有订阅！",
  "Upgrade your subscription?": "升级你的订阅？",
  "Take me there": "前往",
  "No, take me back!": "不，返回",
  "You are subscribed to the [0] tier!": "你订阅的是 [0] 套餐！",
  "Your subscription renews around [0].": "你的订阅续费时间大约为 [0]。",
  "Your subscription is currently classified as high risk by our payment provider, this can take up to a day to clear up.": "你的订阅目前被支付服务商标记为高风险，通常最多需要一天才能解除。",
  "Unsubscribe": "取消订阅",
  "Reactivate Subscription": "重新激活订阅",
  "Upgrade Subscription Tier": "升级订阅套餐",
  "Update Payment Method": "更新支付方式",
  "Replace Subscription": "更换订阅",
  "Activate a Gift Key": "激活礼品码",
  "Activate": "激活",
  "Success!": "成功！",
  "Ta-da! Your [0] subscription has been activated.": "太棒了！你的 [0] 订阅已激活。",
  "Ta-da! your [0] Anlas have been redeemed.": "太棒了！你的 [0] Anlas 已兑换。",
  "Ta-da! Your [0] subscription has been activated and [1] Anlas have been redeemed.": "太棒了！你的 [0] 订阅已激活，[1] Anlas 已兑换。",
  "Upgrade Subscription": "升级订阅",
  "Payment Method Required": "需要支付方式",
  "Add Payment Method": "添加支付方式",
  "Confirm Purchase": "确认购买",
  "Purchase failed.": "购买失败。",
  "Failed to load 3DS handler. Please ensure that your browser is not blocking scripts.": "无法加载 3DS 处理程序，请确认浏览器没有拦截脚本。",
  "No payment method exists. Please add a payment method to your account and try again.": "没有可用的支付方式，请先添加支付方式后重试。",
  "You need to update your billing information and add a payment method before you can purchase Anlas.": "购买 Anlas 前，你需要更新账单信息并添加支付方式。",
  "Your Subscription Anlas:": "订阅 Anlas：",
  "Your Paid Anlas:": "付费 Anlas：",
  "Anlas/USD": "Anlas/美元",
  "Purchase": "购买",
  "Do you really want to": "你确定要",
  "purchase the following?": "购买以下内容？",
  "Purchased Successful!\nIt may take up to 30+ minutes to for the Anlas to be credited to your account. If it takes longer than expected please contact us at support@novelai.net": "购买成功！\nAnlas 最多可能需要 30 分钟以上才会到账；如果超过预期时间，请联系 support@novelai.net。",
  "Here you can purchase additional Anlas for Image Generation.": "你可以在这里购买额外 Anlas 用于图像生成。",
  "Subscription Anlas will be refilled according to your subscription every month.": "订阅 Anlas 每月会根据你的套餐补充。",
  "*The discounted Anlas pricing does not apply to accounts with canceled or non-renewing subscriptions.": "*折扣 Anlas 价格不适用于已取消或不会续订的订阅账户。",
  "Your subscription transaction is marked as high-risk with our payment provider. You won't be able to purchase Anlas until this status is cleared, which usually happens within 24 hours.": "你的订阅交易被支付服务商标记为高风险；在该状态解除前无法购买 Anlas，通常会在 24 小时内解除。",
  "You're signed up to our newsletter.": "你已订阅我们的新闻邮件。",
  "You'll receive emails from us when we release new updates and other news.": "当我们发布新更新和其他消息时，你会收到邮件。",
  "Manage Cookie Preferences": "管理 Cookie 偏好",
  "Opus Tier": "Opus 套餐",
  "Scroll Tier": "Scroll 套餐",
  "Tablet Tier": "Tablet 套餐",
  "View Invoices": "查看发票",
  "Update Payment Details": "更新支付详情",
  "Your subscription renews around": "你的订阅续费时间大约为",
  "Your subscription renews on": "你的订阅续费时间：",
  "Your subscription will renew on": "你的订阅将于",
  "Your subscription renews in": "你的订阅续费还剩",
  "Your subscription ends on": "你的订阅到期时间：",
  "Your subscription expired on": "你的订阅过期时间：",
  "Renews on": "续费日期：",
  "Next payment": "下次付款：",
  "Next payment on": "下次付款：",
  "Payment due": "付款到期：",
  "Payment due on": "付款到期：",
  "Expires on": "到期时间：",
  "You are subscribed to the": "你订阅的是",
  "Stay Informed.": "保持关注。",
  "Stay informed.": "保持关注。",
  "Stay Informed": "保持关注",
  "Subscribe to our newsletter.": "订阅我们的新闻邮件。",
  "Subscribe to our newsletter": "订阅我们的新闻邮件",
  "Billing History": "账单历史",
  "Invoice": "发票",
  "Invoices": "发票",
  "Date": "日期",
  "Amount": "金额",
  "Download": "下载",
  "No invoices yet.": "暂无发票。",
  "Failed to load invoices.": "加载发票失败。",
  "Failed to download invoice.": "下载发票失败。",
  "Retry": "重试",
  "Previous": "上一页",
  "Next": "下一页",
  "Page [0] of [1]": "第 [0] / [1] 页",
  "Payment method updated.": "支付方式已更新。",
  "Payment method update not needed.": "无需更新支付方式。",
  "Update Billing Information": "更新账单信息",
  "Add Billing Address": "添加账单地址",
  "Saved Card Deleted": "已删除保存的银行卡",
  "Delete Saved Card": "删除保存的银行卡",
  "Are you sure you want to delete your saved card? You will need to enter your card details again the next time you make a purchase.": "确定要删除保存的银行卡吗？下次购买时需要重新输入卡信息。",
  "Your account has no associated billing address. Please add one.": "你的账户还没有关联账单地址，请添加一个。",
  "Your subscription renewal payment has failed. Please update your payment method to not lose access.": "订阅续费付款失败。请更新支付方式，以免失去访问权限。",
  "Your subscription is already paid for. You do not need to update your payment method, though you can do so through manage subscription.": "你的订阅已经支付，无需更新支付方式；仍可通过“管理订阅”修改。",
  "The AI": "AI",
  "Extra Goodies": "额外内容",
  "Best Value": "最超值",
  "For the Enthusiast": "适合爱好者",
  "Advanced AI": "高级 AI",
  "Unlimited": "无限",
  "Unlimited Text Generations": "无限文本生成",
  "Free Text Generations": "免费文本生成",
  "Unlimited** normal and small sized generations.": "普通和小尺寸图像的生成次数不限**。",
  "Access to our advanced image generation models.": "可使用我们先进的图像生成模型。",
  "Access to new Experimental Features": "可使用新的实验性功能",
  "You’ll get access to the latest and coolest new stuff before everyone else.": "你会比其他用户更早体验最新、最酷的功能。",
  "Access to Clio, our smaller but fastest proof of concept AI Storyteller.": "可使用 Clio，我们体积更小但速度最快的概念验证型 AI 故事讲述器。",
  "Access to Kayra, our top of the line AI Storyteller.": "可使用 Kayra，我们顶级的 AI 故事生成器。",
  "Including all our other AI Storytellers": "包含我们所有其他 AI 故事生成器",
  "Bring your stories to life with the soothing sound of our generated Text-to-Speech voices.": "用我们生成的舒缓语音，让你的故事栩栩如生。",
  "100 Free TTS Generations": "100 次免费 TTS 生成",
  "TTS Generations": "TTS 生成",
  "Characters of Memory": "记忆字符数",
  "The number of characters the AI can remember. (~4 characters = 1 token)": "AI 可记住的字符数。（约 4 个字符 = 1 个 token）",
  "That’s about ~[0] characters that the AI can remember.": "也就是 AI 大约能记住 ~[0] 个字符。",
  "Currency for Image Generations, refilled every month.": "用于图像生成的货币，每月补充。",
  "SOTA image model capable of generating Anime imagery": "可生成动漫图像的 SOTA 图像模型",
  "SOTA image model capable of generating Furry imagery": "可生成兽人图像的 SOTA 图像模型",
  "* For images of up to 1024x1024 pixels and up to 28 steps when generating a single image. Additional usage limits apply to NovelAI Diffusion V5": "* 单张图像最高 1024x1024 像素、最多 28 步。NovelAI Diffusion V5 还适用额外使用限制。",
  "† At the default resolution and settings.": "† 在默认分辨率和设置下。",
  "Please check again in a few minutes.": "请过几分钟再检查。",
  "You already purchased a subscription, but it is taking longer than expected to be processed.": "你已经购买了订阅，但处理时间比预期更长。",
  "[0] Tokens of Memory": "[0] 记忆 Token",
  "~[0] characters": "~[0] 个字符",
  "Pen Name": "笔名",
  "Email Unverified": "邮箱未验证",
  "Show Account ID": "显示账户 ID",
  "Delete Account": "删除账户",
  "Not possible while subscribed.": "订阅期间无法执行此操作。",
  "Password Required": "需要密码",
  "Password required": "需要密码",
  "You must enter your password to access this.": "你必须输入密码才能访问此内容。",
  "You must enter your password to access this": "你必须输入密码才能访问此内容",
  "You must enter your password to access your stories.": "你必须输入密码才能访问你的故事。",
  "You must enter your password to access your stories": "你必须输入密码才能访问你的故事",
  "Enter Password": "输入密码",
  "Enter your password": "输入你的密码",
  "Forgot Password": "忘记密码",
  "Password": "密码",
  "Incorrect password.": "密码错误。",
  "Wrong password.": "密码错误。",
  "This story is password protected.": "这个故事受密码保护。",
  "You must enter your password to access": "你必须输入密码才能访问",
  "this.": "此内容。",
  "We value your privacy and security.": "我们重视你的隐私和安全。",
  "Your stories, settings presets, and other remotely stored content is encrypted locally on your computer.": "你的故事、设置预设和其他远程存储内容都会在你自己的电脑上本地加密。",
  "In order to decrypt your content and maintain your privacy you must enter the password you set previously.": "为了解密你的内容并保护隐私，你必须输入之前设置的密码。",
  "We value your privacy and security. Your stories, settings presets, and other remotely stored content is encrypted locally on your computer. In order to decrypt your content and maintain your privacy you must enter the password you set previously.": "我们重视你的隐私和安全。你的故事、设置预设和其他远程存储内容都会在你自己的电脑上本地加密。为了解密你的内容并保护隐私，你必须输入之前设置的密码。",
  "Encoding required.": "需要编码。",
  "Encoding required. This will cost": "需要编码。下次生成将消耗",
  "This will cost": "将消耗",
  "on the next generation.": "。",
  "on the next generation": "。",
  "Anlas on the next generation.": "Anlas。",
  "Encoding required. This will cost [0] Anlas on the next generation.": "需要编码。下次生成将消耗 [0] Anlas。",
  "Encoding required. This will cost [0] on the next generation.": "需要编码。下次生成将消耗 [0]。",
});

(() => {
  'use strict';

  if (window.__NAI_ZH_CONTENT_LOADED__) return;
  window.__NAI_ZH_CONTENT_LOADED__ = true;

  const DICT = globalThis.NAI_ZH_DICT;
  if (!DICT || typeof DICT !== 'object') {
    console.warn('[NovelAI 汉化] 词典未加载，扩展可能不完整。');
    return;
  }

  const TEXT_NODE = 3;
  const ELEMENT_NODE = 1;
  const DOCUMENT_NODE = 9;
  const DOCUMENT_FRAGMENT_NODE = 11;

  const SKIP_TAGS = new Set([
    'SCRIPT',
    'STYLE',
    'NOSCRIPT',
    'TEMPLATE',
    'CANVAS',
    'SVG',
    'PATH',
    'CODE',
    'PRE',
    'KBD',
    'SAMP',
    'TITLE',
  ]);

  const PROTECTED_SELECTOR = [
    'textarea',
    'input',
    '[contenteditable="true"]',
    '[contenteditable=""]',
    '[contenteditable="plaintext-only"]',
    '[role="textbox"]',
    '.ProseMirror',
    '.cm-editor',
    '.monaco-editor',
    '[data-lexical-editor]',
    '.notranslate',
    '[translate="no"]',
    '[data-nai-zh-skip]',
    '.autocomplete-container',
    '.tag-context-menu',
    '.suggestion-item',
  ].join(',');

  const PROTECTED_CLASS_RE =
    /(?:^|[\s_-])(?:tag[-_]?suggest(?:ion)?s?|tag[-_]?list|autocomplete|prompt[-_]?(?:text|value|display|content|body)|token[-_]?(?:editor|list)|prosemirror|monaco|cm[-_]editor)(?:$|[\s_-])/i;

  const ATTRIBUTES = ['placeholder', 'title', 'aria-label', 'alt', 'data-placeholder', 'value'];
  const CJK_RE = /[\u3400-\u9fff]/;

  const normalize = (value) =>
    String(value)
      .replace(/[\u00a0\u200b]/g, ' ')
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, ' ')
      .trim();

  const EXACT = new Map();
  for (const [english, chinese] of Object.entries(DICT)) {
    if (typeof chinese !== 'string' || !chinese || chinese === english) continue;
    const key = normalize(english);
    if (!key) continue;
    if (!EXACT.has(key)) EXACT.set(key, chinese);
  }

  const LOOKUP_CACHE = new Map();
  const LOOKUP_CACHE_LIMIT = 4000;

  const option = (word) => {
    const key = normalize(word);
    return EXACT.get(key) || word;
  };

  const RULES = [
    [
      /^(?:Grubbox|Gruvbox)[\s_-]*Dark$/i,
      () => '复古暗色',
    ],
    [
      /^Default: (.+)$/i,
      (m) => `默认：${option(m[1])}`,
    ],
    [
      /^(.+) Tokenizer$/i,
      (m) => `${m[1]} 分词器`,
    ],
    [
      /^The average token is around 4 characters long, but many common words are their own token\. The tokenizer for your currently selected model is the$/i,
      () => '平均每个 token 约 4 个字符长，但许多常见单词本身就是独立 token。当前所选模型使用的分词器是',
    ],
    [
      /^The average token is around 4 characters long, but many common words are their own token\. The tokenizer for your currently selected model is the (.+)\.$/i,
      (m) => `平均每个 token 约 4 个字符长，但许多常见单词本身就是独立 token。当前所选模型使用的分词器是 ${m[1].replace(/\s+Tokenizer$/i, ' 分词器')}。`,
    ],
    [
      /^Image Generation(.*?) - NovelAI$/i,
      (m) => `图像生成${m[1]} - NovelAI`,
    ],
    [
      /^Generating(.*?) - NovelAI$/i,
      (m) => `正在生成${m[1]} - NovelAI`,
    ],
    [
      /^Loading(.*?) - NovelAI$/i,
      (m) => `加载中${m[1]} - NovelAI`,
    ],
    [
      /^Generate (\d+) Images?$/i,
      (m) => `生成 ${m[1]} 张图像`,
    ],
    [
      /^(\d+) Images?$/i,
      (m) => `${m[1]} 张图像`,
    ],
    [
      /^\(([\d,]+) Images?\)$/i,
      (m) => `（${m[1]} 张图像）`,
    ],
    [
      /^History \(([\d,]+) Images?\)$/i,
      (m) => `历史记录（${m[1]} 张图像）`,
    ],
    [
      /^(\d+) image \(([^)]+)\)$/i,
      (m) => `${m[1]} 张图像（${m[2]}）`,
    ],
    [
      /^([\d,]+) tokens? out of ([\d,]+) tokens? used$/i,
      (m) => `已使用 ${m[1]} / ${m[2]} 个 token`,
    ],
    [
      /^This prompt is using ([\d,]+) of the currently used ([\d,]+) tokens\. Max total tokens: ([\d,]+)$/i,
      (m) => `本提示词使用了当前 ${m[2]} 个 token 中的 ${m[1]} 个。最大 token 总数：${m[3]}`,
    ],
    [
      /^Character (\d+)$/i,
      (m) => `角色 ${m[1]}`,
    ],
    [
      /^Character (\d+) Prompt$/i,
      (m) => `角色 ${m[1]} 提示词`,
    ],
    [
      /^Character (\d+) UC$/i,
      (m) => `角色 ${m[1]} 负面提示词`,
    ],
    [
      /^Random Character (\d+)$/i,
      (m) => `随机角色 ${m[1]}`,
    ],
    [
      /^Set Character (\d+)['’]s Position$/i,
      (m) => `设置角色 ${m[1]} 的位置`,
    ],
    [
      /^(Model|Quality Tags|UC Preset|Undesired Content Preset|Quality Preset): (.+)$/i,
      (m) => {
        const labels = {
          model: '模型',
          'quality tags': '质量标签',
          'uc preset': '负面预设',
          'undesired content preset': '负面预设',
          'quality preset': '质量预设',
        };
        return `${labels[m[1].toLowerCase()] || m[1]}：${option(m[2])}`;
      },
    ],
    [
      /^Last Saved On: (.+)$/i,
      (m) => `上次保存：${m[1]}`,
    ],
    [
      /^Version (.+)$/i,
      (m) => `版本 ${m[1]}`,
    ],
    [
      /^([\d,]+)% of Opus Generations remaining(?:, \+([\d,]+)% Extra Usage)?$/i,
      (m) =>
        `Opus 生成额度剩余 ${m[1]}%${m[2] ? `，另有 +${m[2]}% 额外额度` : ''}`,
    ],
    [
      /^([\d,]+)% remaining(?:, \+([\d,]+)% Extra Usage)? \(~([\d,]+) images?\)$/i,
      (m) =>
        `剩余 ${m[1]}%${m[2] ? `，另有 +${m[2]}% 额外额度` : ''}（约 ${m[3]} 张图像）`,
    ],
    [
      /^Currently refills at ([\d.]+)% per day \(~([\d,]+) images?\)\.$/i,
      (m) => `目前每天恢复 ${m[1]}%（约 ${m[2]} 张图像）。`,
    ],
    [
      /^Imported ([\d,]+) Vibe Transfer reference image\(s\)\.$/i,
      (m) => `已导入 ${m[1]} 张氛围转移参考图。`,
    ],
    [
      /^Maximum characters is ([\d,]+)\. ([\d,]+) character\(s\) will be imported\.$/i,
      (m) => `最多允许 ${m[1]} 个字符，将导入 ${m[2]} 个字符。`,
    ],
    [
      /^Each Vibe Transfer reference image after the fourth costs an additional ([\d,.]+) \(currently ([\d,.]+)\)\.$/i,
      (m) => `第 4 张之后的每张氛围转移参考图会额外消耗 ${m[1]}（当前为 ${m[2]}）。`,
    ],
    [
      /^Image (\d+) failed with error: (.+)$/i,
      (m) => `第 ${m[1]} 张图像生成失败：${m[2]}`,
    ],
    [
      /^Grid would generate ([\d,]+) images \(maximum ([\d,]+)\)\.$/i,
      (m) => `网格将生成 ${m[1]} 张图像（上限 ${m[2]} 张）。`,
    ],
    [
      /^(\d+) selected generation\(s\)$/i,
      (m) => `已选择 ${m[1]} 次生成`,
    ],
    [
      /^Added to the beginning of the prompt: ?(.+)$/i,
      (m) => `已添加到提示词开头：${m[1]}`,
    ],
    [
      /^Added to the end of the prompt: ?(.+)$/i,
      (m) => `已添加到提示词末尾：${m[1]}`,
    ],
    [
      /^Added to the beginning of the UC: ?(.+)$/i,
      (m) => `已添加到负面提示词开头：${m[1]}`,
    ],
    [
      /^Device ([\d,]+) of ([\d,]+)$/i,
      (m) => `设备 ${m[1]} / ${m[2]}`,
    ],
    [
      /^Your subscription ends on (.+) and does not renew\.$/i,
      (m) => `你的订阅将于 ${m[1]} 到期，且不会自动续订。`,
    ],
    [
      /^Your subscription expired on (.+)\.$/i,
      (m) => `你的订阅已于 ${m[1]} 过期。`,
    ],
    [
      /^([\d,]+)\/([\d,]+) image generations? remaining\.$/i,
      (m) => `剩余 ${m[1]}/${m[2]} 次图像生成。`,
    ],
    [
      /^([\d,]+)\/([\d,]+) text generations? remaining\.$/i,
      (m) => `剩余 ${m[1]}/${m[2]} 次文本生成。`,
    ],
    [
      /^Expires (?:on )?(.+)$/i,
      (m) => `到期时间：${m[1]}`,
    ],
    [
      /^(\d{4})\/(\d{1,2})\/(\d{1,2}) @ (\d{1,2}):(\d{2})(am|pm)\.?$/i,
      (m) => `${m[1]}/${m[2]}/${m[3]} ${m[4]}:${m[5]}${m[6].toLowerCase()}`,
    ],
    [
      /^Your subscription renews around (.+)\.$/i,
      (m) => `你的订阅续费时间大约为 ${m[1]}。`,
    ],
    [
      /^Your subscription renews on (.+)\.$/i,
      (m) => `你的订阅将于 ${m[1]} 续费。`,
    ],
    [
      /^Your subscription will renew on (.+)\.$/i,
      (m) => `你的订阅将于 ${m[1]} 续费。`,
    ],
    [
      /^Your subscription renews in (.+)\.$/i,
      (m) => `你的订阅将在 ${m[1]} 后续费。`,
    ],
    [
      /^Renews (?:on )?(.+)$/i,
      (m) => `续费日期：${m[1]}`,
    ],
    [
      /^Next payment(?: is| on)? (.+)$/i,
      (m) => `下次付款：${m[1]}`,
    ],
    [
      /^Payment due(?: on)? (.+)$/i,
      (m) => `付款到期：${m[1]}`,
    ],
    [
      /^You are subscribed to the (.+) tier!$/i,
      (m) => `你订阅的是 ${m[1]} 套餐！`,
    ],
    [
      /^Purchased ([\d,]+) Anlas!$/i,
      (m) => `已购买 ${m[1]} Anlas！`,
    ],
    [
      /^Page ([\d,]+) of ([\d,]+)$/i,
      (m) => `第 ${m[1]} / ${m[2]} 页`,
    ],
    [
      /^\$([\d.]+) USD$/i,
      (m) => `${m[1]} 美元`,
    ],
    [
      /^Adds ([\d.]+)% to your Opus Usage Limit\.$/i,
      (m) => `使 Opus 使用额度增加 ${m[1]}%。`,
    ],
    [
      /^This will add ([\d.]+)% to your Opus Usage Limit and cannot be undone\.$/i,
      (m) => `这会使 Opus 使用额度增加 ${m[1]}%，且无法撤销。`,
    ],
    [
      /^An Opus Usage Boost adds 100% your V5 Opus usage limit\. Boosts are kept in your inventory until you choose to use one, and you can hold up to ([\d,]+) at a time\.$/i,
      (m) => `Opus 额度加成会使你的 V5 Opus 使用额度增加 100%。加成会保存在物品栏中，直到你选择使用；最多可同时持有 ${m[1]} 个。`,
    ],
    [
      /^Your V5 Opus usage limit is used up\. A Usage Boost gives you an extra 100%\. Boosts are kept in your inventory until you choose to use one, and you can hold up to ([\d,]+) at a time\.$/i,
      (m) => `你的 V5 Opus 使用额度已用完。额度加成可额外增加 100% 额度。加成会保存在物品栏中，直到你选择使用；最多可同时持有 ${m[1]} 个。`,
    ],
    [
      /^You have too much usage from Opus Usage Boosts to use this\. The maximum is ([\d.]+)%\.$/i,
      (m) => `你通过 Opus 额度加成获得的使用量过多，无法使用此物品。上限为 ${m[1]}%。`,
    ],
    [
      /^Using the one that expires soonest, on (.+)\.$/i,
      (m) => `将使用最早到期的一个，作用于 ${m[1]}。`,
    ],
    [
      /^Obtained (.+)$/i,
      (m) => `获得于 ${m[1]}`,
    ],
    [
      /^Story deletion failed: (.+)$/i,
      (m) => `删除故事失败：${m[1]}`,
    ],
    [
      /^Story download failed: (.+)$/i,
      (m) => `下载故事失败：${m[1]}`,
    ],
    [
      /^Story clone failed: (.+)$/i,
      (m) => `克隆故事失败：${m[1]}`,
    ],
    [
      /^Story with id (.+) cloned\.$/i,
      (m) => `已克隆 ID 为 ${m[1]} 的故事。`,
    ],
    [
      /^Removing account scripts failed: (.+)$/i,
      (m) => `移除账户脚本失败：${m[1]}`,
    ],
    [
      /^Couldn't save settings: (.+)$/i,
      (m) => `无法保存设置：${m[1]}`,
    ],
    [
      /^Are you sure you want to delete the voice "(.+)"\?$/i,
      (m) => `确定要删除声音“${m[1]}”吗？`,
    ],
  ];

  const state = {
    enabled: false,
    started: false,
    observer: null,
    observerRoot: null,
    titleObserver: null,
    titleNode: null,
    scanTimer: 0,
    originalLang: '',
    pendingRoots: new Set(),
    flushScheduled: false,
    records: new Map(),
    attrRecords: new Map(),
    titleRecord: null,
    lastChineseTitle: '',
    translatedCount: 0,
  };

  function isImagePage() {
    return location.pathname === '/image' || location.pathname.startsWith('/image/');
  }

  function isTextProtected(node) {
    const parent = node.parentElement;
    if (!parent) return true;
    if (parent.closest(PROTECTED_SELECTOR)) return true;

    for (let el = parent; el && el !== document.documentElement; el = el.parentElement) {
      if (SKIP_TAGS.has(el.tagName)) return true;
      const className = typeof el.className === 'string' ? el.className : '';
      if (className && PROTECTED_CLASS_RE.test(className)) return true;
      if (el.id && PROTECTED_CLASS_RE.test(el.id)) return true;
    }
    return false;
  }

  function isAttributeProtected(el) {
    return Boolean(el.closest('.notranslate, [translate="no"], [data-nai-zh-skip]'));
  }

  const markedTextContainers = new WeakSet();
  function markTranslatedText(node) {
    let el = node && node.parentElement;
    for (let i = 0; el && i < 2 && el !== document.body; i++, el = el.parentElement) {
      if (markedTextContainers.has(el)) continue;
      markedTextContainers.add(el);
      try { el.setAttribute('data-nai-zh-text', ''); } catch (_) { }
    }
  }

  const FORCED_LABELS = new Map([
    ['Enter Password', '输入密码'],
    ['Submit', '提交'],
    ['Create Password', '创建密码'],
    ['Reset Password', '重置密码'],
    ['Change Password', '修改密码'],
  ]);
  function forceKnownLabels(root) {
    const inputIsButton = (el) => el.tagName === 'INPUT' && /^(button|submit|reset)$/i.test(el.type || '');
    const visit = (node) => {
      if (!node) return;
      if (node.nodeType === TEXT_NODE) {
        const raw = node.nodeValue;
        const key = raw && raw.trim();
        const chinese = key && FORCED_LABELS.get(key);
        if (!chinese) return;
        const parent = node.parentElement;
        if (parent && parent.closest('.ProseMirror, [contenteditable="true"], [role="textbox"]')) return;
        node.nodeValue = raw.replace(key, chinese);
        return;
      }
      if (node.nodeType === ELEMENT_NODE) {
        if (inputIsButton(node)) {
          const value = node.value || node.getAttribute('value') || '';
          const chinese = FORCED_LABELS.get(value.trim());
          if (chinese && value.trim() !== chinese) {
            node.value = chinese;
            node.setAttribute('value', chinese);
          }
        }
        const role = node.getAttribute && node.getAttribute('role');
        if ((node.tagName === 'BUTTON' || node.tagName === 'A' || role === 'button') && node.childElementCount === 0) {
          const raw = (node.textContent || '').trim();
          const chinese = FORCED_LABELS.get(raw);
          if (chinese) node.textContent = chinese;
        }
        if (node.shadowRoot) visit(node.shadowRoot);
      }
      if (node.nodeType === ELEMENT_NODE || node.nodeType === DOCUMENT_NODE || node.nodeType === DOCUMENT_FRAGMENT_NODE) {
        for (let child = node.firstChild; child; child = child.nextSibling) visit(child);
      }
    };
    visit(root);
  }

  function lookup(text) {
    const key = normalize(text);
    if (!key || key.length > 3000) return null;
    if (CJK_RE.test(key)) {
      const historyCount = key.match(/^历史记录\s*\(([\d,]+)\s+Images?\)$/i);
      if (historyCount) return `历史记录（${historyCount[1]} 张图像）`;
      const copyCount = key.match(/^(?:History|历史记录)\s*\((副本|导入)\)\s*\(([\d,]+)\s+Images?\)$/i);
      if (copyCount) return `历史记录（${copyCount[1]}）（${copyCount[2]} 张图像）`;
      const copyName = key.match(/^(?:History|历史记录)\s*\((副本|导入)\)$/i);
      return copyName ? `历史记录（${copyName[1]}）` : null;
    }
    if (LOOKUP_CACHE.has(key)) return LOOKUP_CACHE.get(key);

    let result = EXACT.get(key) || null;
    if (!result) {
      for (const [regex, build] of RULES) {
        const match = regex.exec(key);
        if (match) {
          result = build(match);
          break;
        }
      }
    }
    if (LOOKUP_CACHE.size >= LOOKUP_CACHE_LIMIT) {
      LOOKUP_CACHE.delete(LOOKUP_CACHE.keys().next().value);
    }
    LOOKUP_CACHE.set(key, result);
    return result;
  }

  function keepWhitespace(raw, body) {
    const leading = (raw.match(/^\s*/) || [''])[0];
    const trailing = (raw.match(/\s*$/) || [''])[0];
    return leading + body + trailing;
  }

  function repairPasswordText(node) {
    if (!node || !node.parentElement) return false;
    let el = node.parentElement;
    for (let i = 0; el && i < 3 && el !== document.body; i++, el = el.parentElement) {
      const text = el.textContent || '';
      if (text.length <= 320 && /password/i.test(text) && translateCompositeText(el)) return true;
    }
    return false;
  }

  function translateTextNode(node) {
    if (!state.enabled || !node || node.nodeType !== TEXT_NODE) return false;
    const raw = node.nodeValue;
    if (!raw || !raw.trim() || raw.length > 6000) return false;
    if (isTextProtected(node)) return false;

    const record = state.records.get(node);
    if (record && raw === record.translated) return false;

    if (/password/i.test(raw) && repairPasswordText(node)) return true;

    const chinese = lookup(raw);
    if (!chinese) return false;

    const next = keepWhitespace(raw, chinese);
    if (next === raw) return false;

    state.records.set(node, { original: raw, translated: next });
    node.nodeValue = next;
    markTranslatedText(node);
    return true;
  }

  function translateAttribute(el, name) {
    if (!state.enabled || !el || el.nodeType !== ELEMENT_NODE) return false;
    if (isAttributeProtected(el)) return false;
    if (name === 'value') {
      const isButtonInput = el.tagName === 'INPUT' && /^(button|submit|reset)$/i.test(el.type || '');
      if (!isButtonInput) return false;
    }

    let raw = el.getAttribute(name);
    if (!raw && name === 'value' && el.tagName === 'INPUT') raw = el.value;
    if (!raw || !raw.trim() || raw.length > 3000) return false;

    let byName = state.attrRecords.get(el);
    const record = byName && byName.get(name);
    if (record && raw === record.translated) return false;

    const chinese = lookup(raw);
    if (!chinese) return false;

    const next = keepWhitespace(raw, chinese);
    if (next === raw) return false;

    if (!byName) {
      byName = new Map();
      state.attrRecords.set(el, byName);
    }
    byName.set(name, { original: raw, translated: next });
    el.setAttribute(name, next);
    if (name === 'value' && el.tagName === 'INPUT') {
      try { el.value = next; } catch (_) { }
    }
    return true;
  }

  function translateElementAttributes(el) {
    for (const name of ATTRIBUTES) {
      if (el.hasAttribute(name)) translateAttribute(el, name);
    }
    if (el.tagName === 'INPUT' && /^(button|submit|reset)$/i.test(el.type || '')) {
      translateAttribute(el, 'value');
    }
  }

  function translateCompositeText(el) {
    if (!el || el.nodeType !== ELEMENT_NODE || el.isContentEditable) return false;
    if (el === document.body || el === document.documentElement) return false;
    if (el.closest('.notranslate, [translate="no"], [data-nai-zh-skip]')) return false;
    const childCount = el.childElementCount;
    if (childCount < 1 || childCount > 6) return false;

    const textNodes = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    let current;
    while ((current = walker.nextNode())) {
      if (!current.nodeValue) continue;
      if (isTextProtected(current)) continue;
      const parent = current.parentElement;
      if (parent && parent.closest('button, svg, a, script, style')) continue;
      textNodes.push(current);
    }
    const nonEmpty = textNodes.filter((node) => node.nodeValue.trim());
    if (nonEmpty.length < 2) return false;
    const text = textNodes.map((node) => {
      const record = state.records.get(node);
      return record ? record.original : node.nodeValue;
    }).join('');
    if (!text || text.length > 500) return false;
    const chinese = lookup(text);
    if (!chinese) return false;

    const first = nonEmpty[0];
    const firstRaw = first.nodeValue;
    const firstNext = (firstRaw.match(/^\s*/) || [''])[0] + chinese;
    state.records.set(first, { original: firstRaw, translated: firstNext });
    first.nodeValue = firstNext;
    markTranslatedText(first);
    for (const node of textNodes) {
      if (node === first) continue;
      const raw = node.nodeValue;
      state.records.set(node, { original: raw, translated: '' });
      node.nodeValue = '';
    }
    return true;
  }

  function scanNode(node) {
    if (!state.enabled || !node) return;

    if (node.nodeType === TEXT_NODE) {
      translateTextNode(node);
      return;
    }

    if (
      node.nodeType !== ELEMENT_NODE &&
      node.nodeType !== DOCUMENT_NODE &&
      node.nodeType !== DOCUMENT_FRAGMENT_NODE
    ) {
      return;
    }

    if (node.nodeType === ELEMENT_NODE) {
      if (SKIP_TAGS.has(node.tagName)) return;
      translateElementAttributes(node);
    }

    if (node.shadowRoot) scanNode(node.shadowRoot);

    for (let child = node.firstChild; child; child = child.nextSibling) {
      scanNode(child);
    }
  }

  function translateTitleText(value) {
    const text = String(value || '');
    if (!text) return text;

    const leading = text.match(/^([^\p{L}\p{N}\s]+)(\s*)/u);
    const prefix = leading ? leading[1] + leading[2] : '';
    const body = prefix ? text.slice(prefix.length) : text;
    if (!body) return text;
    const withPrefix = (translated) => prefix + translated;

    const chinese = lookup(body);
    if (chinese) {
      const next = keepWhitespace(body, chinese);
      state.lastChineseTitle = next;
      return withPrefix(next);
    }
    if (/\bgenerating\b/i.test(body)) {
      const next = '正在生成图像 - NovelAI';
      state.lastChineseTitle = next;
      return withPrefix(next);
    }
    if (/\bloading\b|\bplease wait\b/i.test(body)) {
      const next = '加载中 - NovelAI';
      state.lastChineseTitle = next;
      return withPrefix(next);
    }
    if (/image generation/i.test(body)) {
      const next = '图像生成 - NovelAI';
      state.lastChineseTitle = next;
      return withPrefix(next);
    }
    if (/^NovelAI(\s*[-–—].*)?$/i.test(body)) {
      const next = 'NovelAI 图像生成';
      state.lastChineseTitle = next;
      return withPrefix(next);
    }
    if (isImagePage() && /[A-Za-z]/.test(body) && !/[\u3400-\u9fff]/.test(body)) {
      return withPrefix(state.lastChineseTitle || 'NovelAI 图像生成');
    }
    return text;
  }

  function syncTitle() {
    if (!state.enabled) return;
    const current = document.title;
    if (!current) return;
    if (state.titleRecord && current === state.titleRecord.translated) return;

    const next = translateTitleText(current);
    if (next === current) return;

    state.titleRecord = { original: current, translated: next };
    document.title = next;
  }

  function schedule(node) {
    if (!state.enabled || !node) return;
    state.pendingRoots.add(node);
    if (state.flushScheduled) return;
    state.flushScheduled = true;
    setTimeout(flush, 40);
  }

  let themeLayoutTimer = null;
  const THEME_EDITOR_LABELS = ['标题', '正文', '警告 / 错误', '警告/错误', '前景', '背景', '深色背景', '输入框背景'];

  function findThemeLabel(scope, text) {
    if (!scope) return null;
    return Array.from(scope.querySelectorAll('div,span,label,p')).find(
      (el) => el.childElementCount === 0 && (el.textContent || '').trim() === text,
    ) || null;
  }

  function repairThemeEditorLayout() {
    if (!state.enabled) return;
    const heading = Array.from(document.querySelectorAll('div,span,h1,h2,h3')).find(
      (el) => el.childElementCount === 0 && (el.textContent || '').trim() === '主题编辑器',
    );
    if (!heading) return;
    let scope = heading.parentElement;
    for (let i = 0; i < 6 && scope; i += 1, scope = scope.parentElement) {
      const found = THEME_EDITOR_LABELS.filter((text) => findThemeLabel(scope, text)).length;
      if (found >= 5) break;
    }
    if (!scope) return;
    const labels = THEME_EDITOR_LABELS.map((text) => findThemeLabel(scope, text)).filter(Boolean);
    if (labels.length < 5) return;
    let panel = labels[0].parentElement;
    while (panel && !labels.every((label) => panel.contains(label))) panel = panel.parentElement;
    if (!panel || panel === document.body || panel === document.documentElement) return;
    const width = panel.getBoundingClientRect().width;
    if (width < 40 || width > 320 || panel.dataset.naiThemeLayoutFixed === '1') return;
    panel.style.minWidth = '420px';
    panel.style.width = '420px';
    panel.style.flex = '0 0 420px';
    panel.dataset.naiThemeLayoutFixed = '1';
  }

  function repairTokenizerDescription() {
    const heading = Array.from(document.querySelectorAll('div,span,h1,h2,h3')).find(
      (el) => el.childElementCount === 0 && (el.textContent || '').trim() === '分词器',
    );
    if (!heading) return;
    let scope = heading.parentElement;
    for (let i = 0; i < 6 && scope; i += 1, scope = scope.parentElement) {
      if (scope.querySelector('select')) break;
    }
    if (!scope) return;
    const select = scope.querySelector('select');
    if (!select || !select.options.length) return;
    const selected = select.options[select.selectedIndex];
    if (!selected) return;
    const rawName = (selected.textContent || '').trim();
    if (!rawName) return;
    const name = rawName.replace(/\s+Tokenizer$/i, ' 分词器');
    const paragraph = Array.from(scope.querySelectorAll('p,div,span')).find((el) => {
      const text = (el.textContent || '').trim();
      return text.includes('当前所选模型使用的分词器是') && text.length < 300;
    });
    if (!paragraph) return;
    const next = `当前所选模型使用的分词器是 ${name}。`;
    if ((paragraph.textContent || '').trim() === next) return;
    paragraph.textContent = next;
    if (select.dataset.naiTokenizerSync !== '1') {
      select.dataset.naiTokenizerSync = '1';
      select.addEventListener('change', () => setTimeout(repairTokenizerDescription, 0));
    }
  }

  function repairUserSettingsTitle() {
    const title = Array.from(document.querySelectorAll('div,span,h1,h2,h3,strong')).find(
      (el) => el.childElementCount === 0 && (el.textContent || '').trim() === '用户设置',
    );
    if (!title) return;
    title.style.whiteSpace = 'nowrap';
    title.style.overflow = 'visible';
    title.style.textOverflow = 'clip';
    title.style.maxWidth = 'none';
    title.style.paddingRight = '2px';
    const holder = title.parentElement;
    if (holder && holder.getBoundingClientRect().width < 420) {
      holder.style.overflow = 'visible';
    }
  }

  function scheduleThemeEditorLayoutFix() {
    if (themeLayoutTimer) clearTimeout(themeLayoutTimer);
    themeLayoutTimer = setTimeout(() => {
      themeLayoutTimer = null;
      try { repairThemeEditorLayout(); } catch (_) { }
      try { repairTokenizerDescription(); } catch (_) { }
      try { repairUserSettingsTitle(); } catch (_) { }
    }, 260);
  }

  function flush() {
    state.flushScheduled = false;
    if (!state.enabled) {
      state.pendingRoots.clear();
      return;
    }
    const roots = Array.from(state.pendingRoots);
    state.pendingRoots.clear();

    for (const root of roots) {
      if (root === document || root.isConnected) {
        try {
          scanNode(root);
          if (/password|submit/i.test(root.textContent || '')) forceKnownLabels(root);
        } catch (error) {
          console.debug('[NovelAI 汉化] 跳过异常节点', error);
        }
      }
    }
    syncTitle();
    scheduleThemeEditorLayoutFix();
  }

  function updateCount() {
    let count = 0;
    for (const node of state.records.keys()) {
      if (node.isConnected) count += 1;
    }
    for (const [el, attrs] of state.attrRecords) {
      if (el.isConnected) count += attrs.size;
    }
    state.translatedCount = count;
  }

  function onMutations(mutations) {
    if (!state.enabled) return;
    const cachedTitle = state.titleNode;
    const titleNode = cachedTitle && cachedTitle.isConnected
      ? cachedTitle
      : (state.titleNode = document.querySelector('title'));
    for (const mutation of mutations) {
      if (titleNode && (mutation.target === titleNode || mutation.target.parentElement === titleNode)) {
        syncTitle();
      }
      if (mutation.type === 'characterData') {
        if (mutation.target && !isTextProtected(mutation.target)) {
          translateTextNode(mutation.target);
        }
      } else if (mutation.type === 'attributes') {
        translateAttribute(mutation.target, mutation.attributeName);
      } else {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === TEXT_NODE) {
            translateTextNode(node);
            continue;
          }
          const nodeText = node.textContent || '';
          const textLength = nodeText.length;
          if (textLength <= 10000 || /password/i.test(nodeText)) {
            try {
              scanNode(node);
              if (/password|submit/i.test(nodeText)) forceKnownLabels(node);
            } catch (error) {
              console.debug('[NovelAI 汉化] 跳过异常节点', error);
            }
          } else {
            schedule(node);
          }
        }
      }
    }
    syncTitle();
    if (!state.flushScheduled && mutations.length) {
      state.flushScheduled = true;
      setTimeout(flush, 40);
    }
  }

  function startObserver() {
    if (state.observer) state.observer.disconnect();
    state.observerRoot = document.documentElement || document;
    state.observer = new MutationObserver(onMutations);
    state.observer.observe(state.observerRoot, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRIBUTES,
    });

    if (state.titleObserver) state.titleObserver.disconnect();
    const head = document.head || document.documentElement;
    if (head) {
      state.titleObserver = new MutationObserver(() => syncTitle());
      state.titleObserver.observe(head, { childList: true, subtree: true, characterData: true });
    }
  }

  function enable() {
    if (!state.started || state.enabled) return;
    state.enabled = true;

    const root = document.documentElement;
    if (root) {
      if (!state.originalLang) state.originalLang = root.lang || '';
      root.setAttribute('data-nai-zh', '');
      root.lang = 'zh-CN';
    }

    startObserver();
    scanNode(document.documentElement || document);
    forceKnownLabels(document.documentElement || document);
    syncTitle();
    setTimeout(() => {
      if (!state.enabled) return;
      scanNode(document.body || document.documentElement);
      syncTitle();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          root.classList.remove('nai-zh-booting');
          document.dispatchEvent(new Event('nai-zh-revealed'));
        } catch (_) { }
      }));
    }, 900);

    clearInterval(state.scanTimer);
    const periodicScan = () => {
      if (!state.enabled || document.visibilityState !== 'visible') return;
      scanNode(document.body || document.documentElement);
      syncTitle();
    };
    state.scanTimer = setInterval(() => {
      if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(periodicScan, { timeout: 2000 });
      } else {
        periodicScan();
      }
    }, 30000);
  }

  function restoreAll() {
    for (const [node, record] of state.records) {
      if (node.isConnected && node.nodeValue === record.translated) {
        node.nodeValue = record.original;
      }
    }
    state.records.clear();

    for (const [el, attrs] of state.attrRecords) {
      for (const [name, record] of attrs) {
        if (el.isConnected && el.getAttribute(name) === record.translated) {
          el.setAttribute(name, record.original);
        }
      }
    }
    state.attrRecords.clear();

    if (
      state.titleRecord &&
      document.title === state.titleRecord.translated
    ) {
      document.title = state.titleRecord.original;
    }
    state.titleRecord = null;
  }

  function disable() {
    if (!state.enabled) return;
    state.enabled = false;
    state.pendingRoots.clear();
    clearInterval(state.scanTimer);
    state.scanTimer = 0;
    if (state.observer) {
      state.observer.disconnect();
      state.observer = null;
    }
    if (state.titleObserver) {
      state.titleObserver.disconnect();
      state.titleObserver = null;
    }

    restoreAll();

    const root = document.documentElement;
    if (root) {
      root.removeAttribute('data-nai-zh');
      root.classList.remove('nai-zh-booting');
      if (state.originalLang) root.lang = state.originalLang;
    }
    state.translatedCount = 0;
  }

  function setEnabled(value) {
    if (!state.started) start();
    if (value) enable();
    else disable();
  }

  function status() {
    updateCount();
    return {
      enabled: state.enabled,
      started: state.started,
      count: state.translatedCount,
      dictionarySize: EXACT.size,
      url: location.href,
    };
  }

  function rescan() {
    if (!state.enabled) return;
    scanNode(document.body || document.documentElement);
    syncTitle();
  }

  function listenToStorage() {
    try {
      if (!chrome.storage || !chrome.storage.onChanged) return;
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local' || !changes[NAI_ZH_CHROME_KEY]) return;
        setEnabled(changes[NAI_ZH_CHROME_KEY].newValue !== false);
      });
    } catch {
    }
  }

  function listenToMessages() {
    try {
      if (!chrome.runtime || !chrome.runtime.onMessage) return;
      chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
        if (!message || typeof message.type !== 'string') return;
        if (message.type === 'NAI_ZH_STATUS') {
          sendResponse(status());
        } else if (message.type === 'NAI_ZH_SET_ENABLED') {
          setEnabled(message.enabled !== false);
          sendResponse(status());
        } else if (message.type === 'NAI_ZH_TOGGLE') {
          setEnabled(!state.enabled);
          sendResponse(status());
        } else if (message.type === 'NAI_ZH_RESCAN') {
          rescan();
          sendResponse(status());
        }
      });
    } catch {
    }
  }

  function readEnabled() {
    return new Promise((resolve) => {
      try {
        if (localStorage.getItem(NAI_ZH_STORAGE_KEY) !== null) {
          resolve(naiZhReadEnabled());
          return;
        }
      } catch (_) { }
      try {
        if (!chrome.storage || !chrome.storage.local) {
          resolve(naiBrowserLocale() === 'zh');
          return;
        }
        chrome.storage.local.get({ [NAI_ZH_CHROME_KEY]: null }, (value) => {
          const stored = value && value[NAI_ZH_CHROME_KEY];
          if (stored === true || stored === false) resolve(stored);
          else resolve(naiBrowserLocale() === 'zh');
        });
      } catch {
        resolve(naiBrowserLocale() === 'zh');
      }
    });
  }

  function installTitleInterceptor() {
    try {
      const descriptor = Object.getOwnPropertyDescriptor(Document.prototype, 'title');
      if (!descriptor || !descriptor.get || !descriptor.set) return;
      Object.defineProperty(document, 'title', {
        configurable: true,
        get() { return descriptor.get.call(document); },
        set(value) {
          let next = String(value);
          if (state.enabled) next = translateTitleText(next);
          descriptor.set.call(document, next);
        },
      });
    } catch (_) { }
  }

  function start() {
    if (state.started) return;
    state.started = true;
    installTitleInterceptor();
    listenToStorage();
    listenToMessages();
    const restoreTitle = () => {
      if (!state.enabled) return;
      syncTitle();
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') restoreTitle();
    });
    window.addEventListener('focus', restoreTitle);
    window.addEventListener('pageshow', restoreTitle);
    readEnabled().then((enabled) => {
      if (enabled) enable();
    });
  }

  if (isImagePage()) {
    if (document.readyState === 'loading') {
      document.addEventListener(
        'DOMContentLoaded',
        () => setTimeout(start, 180),
        { once: true }
      );
    } else {
      setTimeout(start, 180);
    }
  } else {
    const pathTimer = setInterval(() => {
      if (!isImagePage()) return;
      clearInterval(pathTimer);
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(start, 180), {
          once: true,
        });
      } else {
        setTimeout(start, 180);
      }
    }, 1000);
  }

  const api = { status, enable, disable, rescan, setEnabled };
  try {
    Object.defineProperty(window, '__NAI_ZH__', {
      configurable: true,
      value: api,
    });
  } catch {
  }
  try {
    globalThis.__NAI_ZH_API__ = api;
  } catch {
  }
})();

(function () {
    'use strict';
    if (typeof window.__NAIWeightAdjusting !== 'boolean') {
        window.__NAIWeightAdjusting = false;
    }
    if (typeof window.__NAIWeightAdjustingUntil !== 'number') {
        window.__NAIWeightAdjustingUntil = 0;
    }
    const LOCALE_KEY = 'nai_prompt_helper_locale_v2';
    const ZH_SUGGEST_KEY = 'nai_prompt_helper_zh_suggest_v1';
    const AUTOFORMAT_KEY = 'nai_prompt_helper_autoformat_enabled_v1';
    const PROMPT_COLOR_KEY = 'nai_prompt_helper_prompt_color_enabled_v2';
    const FLOAT_ANIM_KEY = 'nai_prompt_helper_float_anim_v1';
    const FLOAT_ANIM_IN_MS = 200;
    const FLOAT_ANIM_OUT_MS = 150;
    const FLOAT_ANIM_TRAVEL = 32;
    const FIRST_RUN_TIP_KEY = 'nai_prompt_helper_first_run_tip_v1';
    const UI_SCALE_KEY = 'nai_prompt_helper_ui_scale_v1';
    const UI_SCALE_MIN = 50;
    const UI_SCALE_MAX = 200;
    const UI_SCALE_DEFAULT = 100;
    const FONT_SCALE_KEY = 'nai_prompt_helper_font_scale_v1';
    const FONT_SCALE_MIN = 75;
    const FONT_SCALE_MAX = 150;
    const FONT_SCALE_DEFAULT = 100;
    const UI_OPACITY_KEY = 'nai_prompt_helper_ui_opacity_v1';
    const UI_OPACITY_MIN = 20;
    const UI_OPACITY_MAX = 100;
    const UI_OPACITY_DEFAULT = 100;
    GM_addStyle(`
      :root { --nai-plugin-opacity: 1; }
      .nai-settings-panel,
      .nai-feature-fab,
      #nai-header-menu-button,
      #nai-first-run-tip,
      #nsm-host,
      #nsm-viewer-host,
      .autocomplete-container,
      .tag-detail-card,
      .tag-context-menu,
      .nai-context-menu,
      #nai-zh-toast,
      .nai-zh-toast { filter: opacity(var(--nai-plugin-opacity, 1)); }
    `);
    const NAI_NATIVE_FONT_CANDIDATES = [
        '.image-gen-panel', '.image-gen-main', '.image-gen-navbar',
        '.image-gen-page', '[data-layout-panel="true"]', '[role="dialog"]', 'body',
    ];
    const FAVORITES_KEY = 'nai_prompt_helper_favorites_v1';
    const EXCLUDED_KEY = 'nai_prompt_helper_excluded_v1';
    const LOCALE_MESSAGES = {
        zh: {
            infoTitle: '标签联想',
            searchPlaceholder: '搜索提示词',
            contextMenuFavorite: '收藏',
            contextMenuExclude: '排除',
            contextMenuRemoveFavorite: '取消收藏',
            contextMenuRemoveExclude: '取消排除',
            reverseTitle: '图片反推标签',
            reverseDesc: '上传图片，用 WD14 识别标签与评级',
            reverseDrop: '拖入图片或点击选择',
            reverseStart: '开始反推',
            reverseIdle: '等待选择图片',
            reverseSelect: '选择图片',
            reverseReplace: '更换',
            reverseEmpty: '没有识别到标签，换个图片试试',
            reverseCopy: '复制',
            reverseWake: '服务正在启动，可能需要几十秒',
            reverseFail: '反推失败，请稍后重试',
            reverseRate: '请求过于频繁，请稍后再试',
            reverseNetwork: '网络连接失败',
            tabReverse: '反推',
            tabHistory: '历史',
            historySearch: '搜索标签或评级',
            historyEmpty: '还没有反推记录，先识别一张图片吧',
            historyFav: '只看收藏',
            historyFavOn: '已收藏',
            historyClear: '清空历史',
            historyClearConfirm: '确定清空全部反推历史？此操作不可撤销。',
        },
        en: {
            infoTitle: 'Tag suggestions',
            searchPlaceholder: 'Search tags',
            contextMenuFavorite: 'Add to favorites',
            contextMenuExclude: 'Exclude tag',
            contextMenuRemoveFavorite: 'Remove from favorites',
            contextMenuRemoveExclude: 'Stop excluding',
            reverseTitle: 'Reverse image tags',
            reverseDesc: 'Upload an image to detect tags and ratings with WD14',
            reverseDrop: 'Drop an image or click to browse',
            reverseStart: 'Detect tags',
            reverseIdle: 'No image selected',
            reverseSelect: 'Choose an image',
            reverseReplace: 'Replace image',
            reverseEmpty: 'No tags found. Try another image.',
            reverseCopy: 'Copy',
            reverseWake: 'The service is starting up; this may take a while',
            reverseFail: 'Detection failed. Please try again.',
            reverseRate: 'Too many requests. Try again later.',
            reverseNetwork: 'Network connection failed',
            tabReverse: 'Reverse',
            tabHistory: 'History',
            historySearch: 'Search tags or ratings',
            historyEmpty: 'No history yet. Detect an image first.',
            historyFav: 'Favorites only',
            historyFavOn: 'Favorited',
            historyClear: 'Clear history',
            historyClearConfirm: 'Clear all reverse history? This cannot be undone.',
        }
    };
    const SUPPORTED_LOCALES = Object.keys(LOCALE_MESSAGES);
    const LOCALE_TIME_KEY = 'nai_prompt_helper_locale_time_v2';
    function readStoredLocale() {
        const candidates = [];
        try {
            if (typeof GM_getValue === 'function') {
                const stored = GM_getValue(LOCALE_KEY);
                if (stored && SUPPORTED_LOCALES.includes(stored)) {
                    const at = Number(GM_getValue(LOCALE_TIME_KEY));
                    candidates.push({ locale: stored, at: Number.isFinite(at) ? at : 0 });
                }
            }
        } catch (error) { }
        try {
            const stored = localStorage.getItem(LOCALE_KEY);
            if (stored && SUPPORTED_LOCALES.includes(stored)) {
                const at = Number(localStorage.getItem(LOCALE_TIME_KEY));
                candidates.push({ locale: stored, at: Number.isFinite(at) ? at : 1 });
            }
        } catch (error) { }
        if (!candidates.length) return null;
        candidates.sort((a, b) => b.at - a.at);
        return candidates[0].locale;
    }
    function writeStoredLocale(locale) {
        const at = Date.now();
        try {
            if (typeof GM_setValue === 'function') {
                GM_setValue(LOCALE_KEY, locale);
                GM_setValue(LOCALE_TIME_KEY, at);
            }
        } catch (error) { }
        try {
            localStorage.setItem(LOCALE_KEY, locale);
            localStorage.setItem(LOCALE_TIME_KEY, String(at));
        } catch (error) { }
    }
    function detectInitialLocale() {
        const stored = readStoredLocale();
        if (stored) return stored;
        return naiBrowserLocale();
    }
    let currentLocale = detectInitialLocale();
    try {
        document.documentElement.dataset.naiLocale = currentLocale;
        globalThis.__NAI_UI_LOCALE__ = () => currentLocale;
    } catch (_) { }
    let autoFormatEnabled = true;
    let promptColorEnabled = false;
    let floatAnimEnabled = false;
    let zhSuggestEnabled = currentLocale === 'zh';
    let zhSuggestUserPref = null;
    let uiScale = 1;
    let fontScale = 1;
    let pluginOpacity = 1;
    let nativeFontPx = 14;
    let pageFontStyleEl = null;
    let pageFontObserver = null;
    let pageFontPending = [];
    let pageFontFrame = 0;
    let pageFontScanWalker = null;
    let favoriteTags = new Set();
    let excludedTags = new Set();
    try {
        if (typeof GM_getValue === 'function') {
            const storedValue = GM_getValue(AUTOFORMAT_KEY);
            if (typeof storedValue === 'boolean') {
                autoFormatEnabled = storedValue;
            } else {
                GM_setValue(AUTOFORMAT_KEY, true);
            }
            const storedPromptColor = GM_getValue(PROMPT_COLOR_KEY);
            if (typeof storedPromptColor === 'boolean') {
                promptColorEnabled = storedPromptColor;
            } else {
                GM_setValue(PROMPT_COLOR_KEY, false);
            }
            const storedFloatAnim = GM_getValue(FLOAT_ANIM_KEY);
            if (typeof storedFloatAnim === 'boolean') {
                floatAnimEnabled = storedFloatAnim;
            } else {
                GM_setValue(FLOAT_ANIM_KEY, false);
            }
            const storedZhSuggest = GM_getValue(ZH_SUGGEST_KEY);
            if (typeof storedZhSuggest === 'boolean') {
                zhSuggestUserPref = storedZhSuggest;
                zhSuggestEnabled = storedZhSuggest;
            }
            const storedUiScale = Number(GM_getValue(UI_SCALE_KEY, 1));
            if (Number.isFinite(storedUiScale) && storedUiScale >= UI_SCALE_MIN / 100 && storedUiScale <= UI_SCALE_MAX / 100) {
                uiScale = storedUiScale;
            }
            const storedFontScale = Number(GM_getValue(FONT_SCALE_KEY, 1));
            if (Number.isFinite(storedFontScale) && storedFontScale >= FONT_SCALE_MIN / 100 && storedFontScale <= FONT_SCALE_MAX / 100) {
                fontScale = storedFontScale;
            }
            const storedUiOpacity = Number(GM_getValue(UI_OPACITY_KEY, 1));
            if (Number.isFinite(storedUiOpacity) && storedUiOpacity >= UI_OPACITY_MIN / 100 && storedUiOpacity <= UI_OPACITY_MAX / 100) {
                pluginOpacity = Math.round(storedUiOpacity * 100) / 100;
            }
            const storedFavorites = GM_getValue(FAVORITES_KEY);
            if (Array.isArray(storedFavorites)) {
                favoriteTags = new Set(storedFavorites);
            }
            const storedExcluded = GM_getValue(EXCLUDED_KEY);
            if (Array.isArray(storedExcluded)) {
                excludedTags = new Set(storedExcluded);
            }
        }
    } catch (e) { }
    function saveFavorites() {
        try { if (typeof GM_setValue === 'function') GM_setValue(FAVORITES_KEY, Array.from(favoriteTags)); } catch (e) { }
    }
    function saveExcluded() {
        try { if (typeof GM_setValue === 'function') GM_setValue(EXCLUDED_KEY, Array.from(excludedTags)); } catch (e) { }
    }
    function applyFloatAnimRoot() {
        try { document.documentElement.classList.toggle('nai-float-anim', floatAnimEnabled); } catch (_) { }
    }
    applyFloatAnimRoot();
    function applyPluginOpacity() {
        try { document.documentElement.style.setProperty('--nai-plugin-opacity', String(pluginOpacity)); } catch (_) { }
    }
    applyPluginOpacity();
    function setPluginOpacity(raw) {
        const percent = Math.max(UI_OPACITY_MIN, Math.min(UI_OPACITY_MAX, Math.round(Number(raw) || UI_OPACITY_DEFAULT)));
        pluginOpacity = percent / 100;
        try { GM_setValue(UI_OPACITY_KEY, pluginOpacity); } catch (_) { }
        applyPluginOpacity();
        return percent;
    }
    function setFloatAnimEnabled(enabled) {
        floatAnimEnabled = Boolean(enabled);
        try { GM_setValue(FLOAT_ANIM_KEY, floatAnimEnabled); } catch (_) { }
        applyFloatAnimRoot();
    }
    const floatAnimTimers = new WeakMap();
    function cancelFloatAnim(el) {
        if (!el) return;
        const timer = floatAnimTimers.get(el);
        if (timer) { clearTimeout(timer); floatAnimTimers.delete(el); }
        el.classList.remove('is-anim-in', 'is-closing');
    }
    function floatAnimActive() {
        if (!floatAnimEnabled) return false;
        try {
            if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
        } catch (_) { }
        return true;
    }
    function setFloatAnimVector(el, origin) {
        if (!el) return;
        let cx = parseFloat(el.style.left);
        let cy = parseFloat(el.style.top);
        if (!Number.isFinite(cx) || !Number.isFinite(cy)) {
            const rect = el.getBoundingClientRect();
            cx = rect.left;
            cy = rect.top;
        }
        cx += el.offsetWidth / 2;
        cy += el.offsetHeight / 2;
        let dx = origin ? origin.x - cx : 0;
        let dy = origin ? origin.y - cy : 0;
        const distance = Math.hypot(dx, dy);
        if (distance > 1) {
            const factor = Math.min(distance, FLOAT_ANIM_TRAVEL) / distance;
            dx *= factor;
            dy *= factor;
        } else {
            dx = 0;
            dy = 8;
        }
        el.style.setProperty('--nai-float-x', `${Math.round(dx)}px`);
        el.style.setProperty('--nai-float-y', `${Math.round(dy)}px`);
    }
    function beginFloatOpen(el, origin) {
        if (!el || !floatAnimActive()) return;
        const timer = floatAnimTimers.get(el);
        if (timer) { clearTimeout(timer); floatAnimTimers.delete(el); }
        setFloatAnimVector(el, origin);
        el.classList.remove('is-closing');
        el.classList.add('is-anim-in');
        floatAnimTimers.set(el, setTimeout(() => {
            el.classList.remove('is-anim-in');
            floatAnimTimers.delete(el);
        }, FLOAT_ANIM_IN_MS + 30));
    }
    function beginFloatClose(el, finalize, origin) {
        if (!el || !floatAnimActive() || !el.isConnected || el.style.display === 'none') {
            finalize();
            return;
        }
        const timer = floatAnimTimers.get(el);
        if (timer) { clearTimeout(timer); floatAnimTimers.delete(el); }
        setFloatAnimVector(el, origin);
        el.classList.remove('is-anim-in');
        el.classList.add('is-closing');
        floatAnimTimers.set(el, setTimeout(() => {
            el.classList.remove('is-closing');
            floatAnimTimers.delete(el);
            finalize();
        }, FLOAT_ANIM_OUT_MS + 30));
    }
    function toggleFavorite(tagName) {
        if (favoriteTags.has(tagName)) {
            favoriteTags.delete(tagName);
        } else {
            favoriteTags.add(tagName);
            excludedTags.delete(tagName);
            saveExcluded();
        }
        saveFavorites();
    }
    function toggleExcluded(tagName) {
        if (excludedTags.has(tagName)) {
            excludedTags.delete(tagName);
        } else {
            excludedTags.add(tagName);
            favoriteTags.delete(tagName);
            saveFavorites();
        }
        saveExcluded();
    }
    let isChineseLocale = currentLocale === 'zh';
    function zhSuggestActive() {
        return isChineseLocale && zhSuggestEnabled;
    }
    function t(key) {
        const bundle = LOCALE_MESSAGES[currentLocale] || LOCALE_MESSAGES.en;
        return bundle[key] ?? LOCALE_MESSAGES.en[key] ?? key;
    }
    function formatPromptText(text) {
        text = text.replace(/，/g, ',');
        const structure = WeightShortcuts.parsePromptStructure(text);
        WeightShortcuts.normalizeTree(structure);
        return WeightShortcuts.serializeTree(structure);
    }
    let popupScale = 1;
    const TagAssist = (() => {
        const SCALE_MIN = 0.7;
        const SCALE_MAX = 1.35;
        const POPUP_BASE_W = 880;
        const POPUP_BASE_H = 450;
        const POPUP_MAX_W = POPUP_BASE_W;
        const POPUP_MAX_H = POPUP_BASE_H;
        const POPUP_MIN_W = 620;
        const POPUP_MIN_H = 315;
        function defaultPopupSize() {
            const viewW = Math.max(320, innerWidth - 16);
            const viewH = Math.max(240, innerHeight - 16);
            const availW = Math.max(Math.min(POPUP_MIN_W, viewW), viewW - 32);
            const availH = Math.max(Math.min(POPUP_MIN_H, viewH), viewH - 32);
            const scale = Math.min(1, availW / POPUP_BASE_W, availH / POPUP_BASE_H);
            return {
                width: Math.round(Math.min(viewW, Math.max(Math.min(POPUP_MIN_W, viewW), Math.min(POPUP_MAX_W, POPUP_BASE_W * scale)))),
                height: Math.round(Math.min(viewH, Math.max(Math.min(POPUP_MIN_H, viewH), Math.min(POPUP_MAX_H, POPUP_BASE_H * scale)))),
            };
        }
        function applyDefaultPopupSize() {
            if (!popup) return;
            const size = defaultPopupSize();
            popup.style.width = `${size.width}px`;
            popup.style.height = `${size.height}px`;
            popup.dataset.autoSized = '1';
        }
        function computeScaleFromPopup() {
            if (!popup) return 1;
            const rect = popup.getBoundingClientRect();
            const width = rect.width || POPUP_BASE_W;
            const height = rect.height || POPUP_BASE_H;
            const raw = Math.min(width / POPUP_BASE_W, height / POPUP_BASE_H);
            return Math.max(SCALE_MIN, Math.min(SCALE_MAX, Math.round(raw * 100) / 100));
        }
        function applyScale() {
            popupScale = computeScaleFromPopup();
            const value = String(popupScale);
            if (popup) popup.style.setProperty('--nai-scale', value);
            document.documentElement.style.setProperty('--nai-scale', value);
            if (tagDetailCard) tagDetailCard.style.setProperty('--nai-scale', value);
            if (contextMenu) contextMenu.style.setProperty('--nai-scale', value);
            if (settingsPanel) settingsPanel.style.setProperty('--nai-pn', String(settingsPanelScale()));
            if (reversePanel) reversePanel.style.setProperty('--nai-pn', String(settingsPanelScale()));
            syncDockedDetailPanel();
        }
        function getMaxSuggestions() {
            if (!popup || !popup.offsetWidth || !popup.offsetHeight) return 36;
            const rect = popup.getBoundingClientRect();
            const listMode = popup.dataset.viewMode === 'list';
            const columns = listMode ? 1 : Math.max(1, Math.floor((rect.width - 10) / (185 * popupScale)));
            const rows = Math.max(1, Math.floor((rect.height - 110) / (listMode ? 35 * popupScale : 70 * popupScale)));
            return Math.max(36, Math.min(200, columns * rows * 2));
        }
        const DEBOUNCE_DELAY = 50;
        const DEBOUNCE_DELAY_EMOTICON = 500;
        const SEARCH_BOX_DELAY = 220;
        const POPUP_STATE_KEY = 'nai_popup_state_v1';
        const DETAIL_DOCK_KEY = 'nai_tag_detail_dock_v1';
        const GELBOORU_API_URL = 'https://gelbooru.com/index.php';
        const DANBOORU_API_URL = 'https://danbooru.donmai.us';
        const API_TIMEOUT_MS = 1200;
        const SUGGESTION_CACHE_TTL = 5 * 60 * 1000;
        const SUGGESTION_CACHE_LIMIT = 80;
        const REMOTE_CACHE_KEY = 'danbooru_cloud_translations_v7';
        const REMOTE_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
        const REMOTE_MIN_ENTRIES = 1000;
        const REMOTE_DICT_SOURCES = [
            {
                name: 'general',
                urls: [
                    'https://raw.githubusercontent.com/amenorira/danbooru-tags-data-zh/main/tags/general.csv',
                    'https://cdn.jsdelivr.net/gh/amenorira/danbooru-tags-data-zh@main/tags/general.csv',
                    'https://huggingface.co/datasets/ame-la/danbooru-tags-data-zh/resolve/main/tags/general.csv',
                ],
            },
            {
                name: 'artist',
                urls: [
                    'https://raw.githubusercontent.com/amenorira/danbooru-tags-data-zh/main/tags/artist.csv',
                    'https://cdn.jsdelivr.net/gh/amenorira/danbooru-tags-data-zh@main/tags/artist.csv',
                    'https://huggingface.co/datasets/ame-la/danbooru-tags-data-zh/resolve/main/tags/artist.csv',
                ],
            },
            {
                name: 'character',
                urls: [
                    'https://raw.githubusercontent.com/amenorira/danbooru-tags-data-zh/main/tags/character.csv',
                    'https://cdn.jsdelivr.net/gh/amenorira/danbooru-tags-data-zh@main/tags/character.csv',
                    'https://huggingface.co/datasets/ame-la/danbooru-tags-data-zh/resolve/main/tags/character.csv',
                ],
            },
            {
                name: 'copyright',
                urls: [
                    'https://raw.githubusercontent.com/amenorira/danbooru-tags-data-zh/main/tags/copyright.csv',
                    'https://cdn.jsdelivr.net/gh/amenorira/danbooru-tags-data-zh@main/tags/copyright.csv',
                    'https://huggingface.co/datasets/ame-la/danbooru-tags-data-zh/resolve/main/tags/copyright.csv',
                ],
            },
            {
                name: 'meta',
                urls: [
                    'https://raw.githubusercontent.com/amenorira/danbooru-tags-data-zh/main/tags/meta.csv',
                    'https://cdn.jsdelivr.net/gh/amenorira/danbooru-tags-data-zh@main/tags/meta.csv',
                    'https://huggingface.co/datasets/ame-la/danbooru-tags-data-zh/resolve/main/tags/meta.csv',
                ],
            },
        ];
        const SHORT_QUERY_PREFIX_LENGTH = 2;
        const ALLOWED_CHARS_REGEX = /^[a-zA-Z\d_\-\s'\^=@()\u4e00-\u9fa5\u3040-\u309F\u30A0-\u30FF]+$/;
        const BREAK_CHARS = ',{}[]:.';
        let popup = null;
        function headerMenuOrigin() {
            const button = headerMenuButton;
            if (!button || !button.isConnected) return null;
            try {
                const rect = button.getBoundingClientRect();
                if (rect && (rect.width || rect.height)) {
                    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
                }
            } catch (_) { }
            return null;
        }
        function promptCaretOrigin() {
            try {
                const rect = popup && popup.__naiCaretRect;
                if (rect && (rect.width || rect.height)) {
                    return { x: rect.left, y: rect.top + rect.height / 2 };
                }
                const input = lastInput || getActiveInputElement();
                if (input) {
                    const caret = getCaretAnchorRect(input);
                    if (caret) return { x: caret.left, y: caret.top + caret.height / 2 };
                }
            } catch (_) { }
            return null;
        }
        let popupPinned = false;
        let selectedIndex = -1;
        let currentMatches = [];
        let popupManualPosition = null;
        let popupPositionLock = null;
        let currentCountOrder = 'desc';
        let ignoreOutsideUntil = 0;
        let isPopupActive = false;
        let isKeyboardNavigation = false;
        let apiAbortController = null;
        let requestSequence = 0;
        let lastKnownRange = null;
        let translations = new Map();
        let translationMeta = new Map();
        let tagCatalog = new Map();
        let aliasEntries = [];
        let cjkAliasEntries = [];
        let aliasCategoryIndex = new Map();
        let translationsLoading = false;
        let translationsError = null;
        let remoteTranslationsAt = 0;
        const suggestionCache = new Map();
        let contextMenu = null;
        let tagDetailCard = null;
        let tagDetailShowTimer = null;
        let tagDetailHideTimer = null;
        let tagDetailTag = null;
        let tagDetailItem = null;
        let tagDetailPointer = false;
        let tagDetailDocked = false;
        let tagDetailLocked = false;
        let itemHoverTimer = null;
        let hoveredItem = null;
        let lastSelectedItem = null;
        let suggestionRowsCache = null;
        const suggestionNodeCache = new Map();
        const tagWikiCache = new Map();
        const relatedTagCache = new Map();
        const relatedPending = new Map();
        const fuzzySuggestCache = new Map();
        let keepPopupUntil = 0;
        let lastQuery = '';
        let lastInput = null;
        let lastPromptContainer = null;
        let activeView = 'suggest';
        let lastSuggestionMatches = [];
        let lastSuggestionQuery = '';
        let lastSuggestionHint = null;
        let lastSuggestionInput = null;
        let searchBoxValue = '';
        let searchBoxCaret = 0;
        let searchBoxFocused = false;
        let searchBoxComposing = false;
        let searchBoxTimer = null;
        let searchModeActive = false;
        const STAR_SVG = '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
        const CROSS_SVG = '<svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>';
        const EXTERNAL_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.41l-8.29 8.3-1.42-1.41 8.3-8.29H14zM5 5h6v2H7v10h10v-4h2v6H5z"/></svg>';
        const LIST_VIEW_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>';
        const PIN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"/></svg>';
        const PIN_TILTED_SVG = '<svg viewBox="-3 -3 30 30" aria-hidden="true"><g transform="rotate(45 12 12)"><path d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"/></g></svg>';
        const CARD_VIEW_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/></svg>';
        const DETAIL_DOCK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3V5zm2 2v10h9V7H5zm11 0v10h3V7h-3z"/></svg>';
        const SEARCH_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"/></svg>';
        const SETTINGS_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.14 12.94a7.5 7.5 0 0 0 .06-.94 7.5 7.5 0 0 0-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7 7 0 0 0-1.62-.94L14.4 3.81a.5.5 0 0 0-.5-.41h-3.8a.5.5 0 0 0-.5.41l-.36 2.5a7 7 0 0 0-1.62.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 9.84a.5.5 0 0 0 .12.64l2.03 1.58a7.5 7.5 0 0 0 0 1.88l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96a7 7 0 0 0 1.62.94l.36 2.5a.5.5 0 0 0 .5.41h3.8a.5.5 0 0 0 .5-.41l.36-2.5a7 7 0 0 0 1.62-.94l2.39.96a.5.5 0 0 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/></svg>';
        const REVERSE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>';
        const HISTORY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3a9 9 0 1 0 8.49 6h-2.12A7 7 0 1 1 13 5a6.96 6.96 0 0 1 4.2 1.4L14.5 9H22V2.5l-3.05 3.05A8.96 8.96 0 0 0 13 3z"/><path d="M12.5 7.5h1.5v5l4 2.4-.75 1.3-4.75-2.85V7.5z"/></svg>';
        const NOVELAI_LOGO_SVG = '<svg viewBox="0 0 24 24" fill-rule="evenodd" aria-hidden="true"><path d="M5.861 18.918c-.829-1.368-1.838-2.504-3.04-3.289a.74.74 0 01-.18-1.045C4.817 11.764 8.199 4.378 9.97.359c.264-.601 1.17-.4 1.17.256v10.71a2.719 2.719 0 00-1.35 3.611l-3.935 3.982h.006zm.871 1.678c.415.924.763 1.92 1.04 2.948a.605.605 0 00.582.456h7.748a.61.61 0 00.583-.456 19.585 19.585 0 011.039-2.948l-2.06-2.085-1.718 1.738c.042.158.066.323.066.493 0 .997-.799 1.805-1.784 1.805a1.795 1.795 0 01-1.784-1.805c0-.997.799-1.806 1.784-1.806.15 0 .3.019.438.055l1.736-1.757-.979-.99a2.68 2.68 0 01-2.378 0l-4.3 4.352h-.013zm11.863-1.678c.829-1.368 1.838-2.504 3.04-3.289a.74.74 0 00.18-1.045C19.64 11.764 16.257 4.378 14.485.359c-.264-.601-1.17-.4-1.17.256v10.71a2.719 2.719 0 011.35 3.611l3.935 3.982h-.006z"/></svg>';
        const NAI_TAG_ALIASES = {
            'v': 'peace sign',
            'double_v': 'double peace',
            '|_|': 'bar eyes',
            '\\||/': 'open \\m/',
            ':|': 'neutral face',
            ';|': 'neutral face',
            '<|>_<|>': 'neco-arc eyes',
            'eyepatch_bikini': 'square bikini',
            'tachi-e': 'character image',
            'vivian_banshee': 'vivian (zenless zone zero)'
        };
        const NAI_ALIAS_REVERSE = {};
        for (const [original, nai] of Object.entries(NAI_TAG_ALIASES)) {
            const naiKey = nai.toLowerCase().replace(/\s+/g, '_');
            if (!NAI_ALIAS_REVERSE[naiKey]) NAI_ALIAS_REVERSE[naiKey] = [];
            NAI_ALIAS_REVERSE[naiKey].push(original);
        }
        GM_addStyle(`                .autocomplete-container {
                    --nai-scale: 1;
                    position: fixed;
                    z-index: 100000;
                    width: 880px;
                    height: 450px;
                    min-width: min(620px, calc(100vw - 16px));
                    min-height: min(315px, calc(100vh - 16px));
                    max-width: calc(100vw - 16px);
                    max-height: calc(100vh - 16px);
                    resize: none;
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                    border: 1px solid var(--nai-popup-border, #3d3f5c);
                    border-radius: 12px;
                    background: var(--nai-popup-bg, rgba(25, 26, 46, 0.98));
                    box-shadow: var(--nai-popup-shadow, 0 18px 48px rgba(0, 0, 0, 0.55));
                    font-family: var(--nai-popup-font, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif);
                    color: var(--nai-popup-text, #e8e8f2);
                    opacity: 0;
                    pointer-events: none;
                }
                .autocomplete-container.is-open {
                    opacity: 1;
                    pointer-events: auto;
                }
                select option {
                    background-color: var(--nai-popup-bg, #1a1c30) !important;
                    color: var(--nai-popup-text, #e8e8f2) !important;
                }
                [role="listbox"] {
                    max-height: min(320px, 60vh) !important;
                    overflow-y: auto !important;
                    overflow-x: hidden !important;
                    background-color: var(--nai-popup-bg, #1a1c30) !important;
                }
                .nai-resize-zone {
                    position: absolute;
                    z-index: 4;
                    touch-action: none;
                }
                .nai-resize-n, .nai-resize-s { left: 0; width: 100%; height: 6px; cursor: ns-resize; }
                .nai-resize-e, .nai-resize-w { top: 0; height: 100%; width: 6px; cursor: ew-resize; }
                .nai-resize-n { top: 0; }
                .nai-resize-s { bottom: 0; }
                .nai-resize-e { right: 0; }
                .nai-resize-w { left: 0; }
                .nai-resize-ne, .nai-resize-nw, .nai-resize-se, .nai-resize-sw {
                    width: 14px;
                    height: 14px;
                    opacity: 0.7;
                    background: linear-gradient(135deg, transparent 45%, var(--nai-popup-border, #50547d) 45%, var(--nai-popup-border, #50547d) 55%, transparent 55%, transparent 68%, var(--nai-popup-border, #50547d) 68%, var(--nai-popup-border, #50547d) 78%, transparent 78%);
                }
                .nai-resize-ne { top: 0; right: 0; cursor: nesw-resize; }
                .nai-resize-nw { top: 0; left: 0; cursor: nwse-resize; }
                .nai-resize-se { bottom: 0; right: 0; cursor: nwse-resize; }
                .nai-resize-sw { bottom: 0; left: 0; cursor: nesw-resize; }
                .nai-resize-ne:hover, .nai-resize-nw:hover, .nai-resize-se:hover, .nai-resize-sw:hover { opacity: 1; }
                .autocomplete-container,
                .autocomplete-container *,
                .autocomplete-container *,
                .tag-context-menu,
                .tag-context-menu * {
                    font-family: var(--nai-popup-font, inherit) !important;
                    box-sizing: border-box;
                }
                .suggestion-header {
                    display: flex;
                    align-items: center;
                    min-width: 0;
                    gap: 6px;
                    padding: 7px 10px;
                    border-bottom: 1px solid var(--nai-popup-border-soft, #2b2d46);
                    background: var(--nai-popup-surface, rgba(255, 255, 255, 0.03));
                    cursor: grab;
                    user-select: none;
                    touch-action: none;
                }
                .suggestion-header:active { cursor: grabbing; }
                .suggestion-header button { cursor: pointer; }
                .suggestion-note {
                    padding: 5px 10px;
                    border-bottom: 1px solid var(--nai-popup-border-soft, #2b2d46);
                    color: var(--nai-popup-muted, #8f92ad);
                    font-size: calc(12px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.4;
                }
                .suggestion-alias {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 5px 10px;
                    border-bottom: 1px solid var(--nai-popup-border-soft, #2b2d46);
                    color: var(--nai-popup-muted, #8f92ad);
                    font-size: calc(12px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.4;
                }
                .suggestion-alias-text {
                    flex: 1;
                    min-width: 0;
                }
                .suggestion-alias-text b {
                    color: var(--nai-popup-text, #e7e8f5);
                    font-weight: 600;
                }
                .suggestion-alias-apply,
                .tag-detail-alias button {
                    flex: none;
                    padding: 2px 9px;
                    border: 1px solid var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
                    border-radius: 999px;
                    background: transparent;
                    color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
                    font: inherit;
                    font-size: calc(11.5px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.4;
                    cursor: pointer;
                    opacity: 0.85;
                }
                .suggestion-alias-apply:hover,
                .tag-detail-alias button:hover {
                    background: var(--nai-popup-hover, rgba(255, 255, 255, 0.08));
                    opacity: 1;
                }
                .suggestion-tabs {
                    display: flex;
                    flex: 0 0 auto;
                    min-width: 0;
                    gap: 2px;
                    padding: 2px;
                    border: 1px solid var(--nai-popup-border-soft, #2b2d46);
                    border-radius: 7px;
                    background: var(--nai-popup-hint, #141527);
                }
                .suggestion-tab {
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    padding: 3px 7px;
                    border: 1px solid transparent;
                    border-radius: 5px;
                    background: transparent;
                    color: var(--nai-popup-muted, #8f92ad);
                    font-family: inherit;
                    font-size: calc(14px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.4;
                    white-space: nowrap;
                    cursor: pointer;
                }
                .suggestion-tab:hover {
                    background: var(--nai-popup-hover, #262946);
                    color: var(--nai-popup-text, #f1f1fa);
                }
                .suggestion-tab.active {
                    border-color: var(--nai-popup-accent-border, #424563);
                    background: var(--nai-popup-accent-soft, rgba(227, 204, 120, 0.07));
                    color: var(--nai-popup-accent, #e3cc78);
                    font-weight: 600;
                    box-shadow: inset 0 -2px var(--nai-popup-accent, #e3cc78), 0 2px 8px rgba(0, 0, 0, 0.12);
                }
                .suggestion-empty {
                    padding: 16px 12px;
                    color: var(--nai-popup-muted, #8f92ad);
                    font-size: calc(12px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.6;
                    text-align: center;
                }
                .suggestion-search {
                    flex: 0 1 calc(340px * var(--nai-scale, 1));
                    width: calc(340px * var(--nai-scale, 1));
                    min-width: calc(90px * var(--nai-scale, 1));
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    height: 24px;
                    padding: 0 9px;
                    border: 1px solid var(--nai-popup-border, #3d3f5c);
                    border-radius: 999px;
                    background: var(--nai-popup-hint, #141527);
                    color: var(--nai-popup-muted, #8e91ab);
                    transition: border-color 0.15s ease, background 0.15s ease;
                }
                .suggestion-search:focus-within {
                    border-color: var(--nai-popup-accent, #e3cc78);
                    background: var(--nai-popup-surface, #20223a);
                }
                .suggestion-search svg { width: calc(13px * var(--nai-scale)); height: calc(13px * var(--nai-scale)); flex: none; fill: currentColor; }
                .suggestion-search input {
                    flex: 1;
                    min-width: 0;
                    padding: 0;
                    border: 0;
                    outline: 0;
                    background: transparent;
                    color: var(--nai-popup-text, #e7e8f5);
                    font: inherit;
                    font-size: calc(12px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.4;
                }
                .suggestion-search input::placeholder { color: var(--nai-popup-muted, #8e91ab); opacity: 1; }
                .suggestion-search input:disabled { cursor: not-allowed; opacity: 0.55; }
                .suggestion-spacer { flex: 1; }
                .suggestion-close {
                    width: 24px;
                    height: 24px;
                    flex: none;
                    display: grid;
                    place-items: center;
                    padding: 0;
                    border: 1px solid transparent;
                    border-radius: 5px;
                    background: transparent;
                    color: var(--nai-popup-muted, #8e91ab);
                    font-size: calc(18px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1;
                    transform: translateY(-2px);
                    cursor: pointer;
                }
                .suggestion-close:hover {
                    border-color: var(--nai-popup-border, #424563);
                    background: var(--nai-popup-hover, #262946);
                    color: var(--nai-popup-text, #fff);
                }
                .suggestion-view-toggle {
                    width: 24px;
                    height: 24px;
                    flex: none;
                    display: grid;
                    place-items: center;
                    padding: 0;
                    border: 1px solid transparent;
                    border-radius: 6px;
                    background: transparent;
                    color: var(--nai-popup-muted, #8e91ab);
                    cursor: pointer;
                }
                .suggestion-view-toggle svg { width: calc(14px * var(--nai-scale)); height: calc(14px * var(--nai-scale)); fill: currentColor; }
                .suggestion-view-toggle:hover {
                    border-color: var(--nai-popup-accent, #e3cc78);
                    color: var(--nai-popup-accent, #e3cc78);
                }
                .suggestion-pin {
                    width: 24px;
                    height: 24px;
                    flex: none;
                    display: grid;
                    place-items: center;
                    padding: 0;
                    border: 1px solid transparent;
                    border-radius: 6px;
                    background: transparent;
                    color: var(--nai-popup-muted, #8e91ab);
                    cursor: pointer;
                }
                .suggestion-pin svg { width: calc(14px * var(--nai-scale)); height: calc(14px * var(--nai-scale)); fill: currentColor; }
                .suggestion-pin:hover {
                    border-color: var(--nai-popup-accent, #e3cc78);
                    color: var(--nai-popup-accent, #e3cc78);
                }
                .suggestion-pin.active {
                    border-color: var(--nai-popup-accent-border, #424563);
                    background: var(--nai-popup-accent-soft, rgba(227, 204, 120, 0.08));
                    color: var(--nai-popup-accent, #e3cc78);
                }
                .suggestion-detail-dock {
                    width: 24px;
                    height: 24px;
                    flex: none;
                    display: grid;
                    place-items: center;
                    padding: 0;
                    border: 1px solid transparent;
                    border-radius: 6px;
                    background: transparent;
                    color: var(--nai-popup-muted, #8e91ab);
                    cursor: pointer;
                }
                .suggestion-detail-dock svg { width: calc(14px * var(--nai-scale)); height: calc(14px * var(--nai-scale)); fill: currentColor; }
                .suggestion-detail-dock:hover {
                    border-color: var(--nai-popup-accent, #e3cc78);
                    color: var(--nai-popup-accent, #e3cc78);
                }
                .suggestion-detail-dock.active {
                    border-color: var(--nai-popup-accent-border, #424563);
                    background: var(--nai-popup-accent-soft, rgba(227, 204, 120, 0.08));
                    color: var(--nai-popup-accent, #e3cc78);
                }
                .autocomplete-container button.suggestion-detail-dock,
                .autocomplete-container button.suggestion-pin,
                .autocomplete-container button.suggestion-view-toggle,
                .autocomplete-container button.suggestion-close {
                    box-sizing: border-box !important;
                    display: inline-flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    flex: none !important;
                    width: 24px !important;
                    height: 24px !important;
                    min-width: 24px !important;
                    min-height: 24px !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    border: 1px solid transparent !important;
                    border-radius: 6px !important;
                    background: transparent !important;
                    color: var(--nai-popup-muted, #8e91ab) !important;
                    font: inherit !important;
                    font-size: calc(12px * var(--nai-font-unit, 1) * var(--nai-scale)) !important;
                    line-height: 1 !important;
                    text-align: center !important;
                    vertical-align: middle !important;
                    transform: none !important;
                    cursor: pointer !important;
                }
                .autocomplete-container button.suggestion-detail-dock svg,
                .autocomplete-container button.suggestion-pin svg,
                .autocomplete-container button.suggestion-view-toggle svg,
                .autocomplete-container button.suggestion-close svg {
                    display: block !important;
                    flex: none !important;
                    margin: auto !important;
                    width: calc(14px * var(--nai-scale)) !important;
                    height: calc(14px * var(--nai-scale)) !important;
                    fill: currentColor !important;
                }
                .autocomplete-container button.suggestion-detail-dock:hover,
                .autocomplete-container button.suggestion-pin:hover,
                .autocomplete-container button.suggestion-view-toggle:hover {
                    border-color: var(--nai-popup-accent, #e3cc78) !important;
                    color: var(--nai-popup-accent, #e3cc78) !important;
                }
                .autocomplete-container button.suggestion-close:hover {
                    border-color: var(--nai-popup-border, #424563) !important;
                    background: var(--nai-popup-hover, #262946) !important;
                    color: var(--nai-popup-text, #fff) !important;
                }
                .autocomplete-container button.suggestion-pin.active,
                .autocomplete-container button.suggestion-detail-dock.active {
                    border-color: var(--nai-popup-accent-border, #424563) !important;
                    background: var(--nai-popup-accent-soft, rgba(227, 204, 120, 0.08)) !important;
                    color: var(--nai-popup-accent, #e3cc78) !important;
                }
                .suggestion-scroll-wrapper {
                    flex: 1 1 auto;
                    min-height: 0;
                    padding: 5px;
                    overflow-y: auto;
                    scrollbar-width: thin;
                    scrollbar-color: var(--nai-popup-scroll, #424563) transparent;
                }
                .suggestion-scroll-wrapper::-webkit-scrollbar { width: 8px; }
                .suggestion-scroll-wrapper::-webkit-scrollbar-thumb {
                    background: var(--nai-popup-scroll, #333651);
                    border: 2px solid transparent;
                    background-clip: padding-box;
                    border-radius: 999px;
                }
                .suggestion-list {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(calc(150px * var(--nai-scale)), 1fr));
                    align-content: start;
                    gap: calc(3px * var(--nai-scale));
                }
                .suggestion-list.is-empty {
                    display: flex;
                    min-height: 100%;
                }
                .suggestion-list.is-empty .suggestion-empty {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }
                .suggestion-list.reverse-x { direction: rtl; justify-content: flex-end; }
                .suggestion-list.reverse-x .suggestion-item { direction: ltr; }
                .suggestion-list.single-item { direction: ltr; justify-content: flex-start; }
                .suggestion-item {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: calc(2px * var(--nai-scale));
                    width: 100%;
                    min-width: 0;
                    height: calc(66px * var(--nai-scale));
                    min-height: calc(66px * var(--nai-scale));
                    max-height: calc(66px * var(--nai-scale));
                    overflow: hidden;
                    padding: calc(12px * var(--nai-scale)) calc(4px * var(--nai-scale)) calc(8px * var(--nai-scale));
                    border: 1px solid var(--nai-popup-border-soft, #2b2d46);
                    border-radius: 7px;
                    background: var(--nai-popup-surface, rgba(255, 255, 255, 0.03));
                    cursor: pointer;
                    white-space: normal;
                    text-align: center;
                }
                .suggestion-main {
                    display: flex;
                    flex-wrap: nowrap;
                    width: 100%;
                    align-items: center;
                    justify-content: center;
                    gap: calc(5px * var(--nai-scale));
                    max-width: 100%;
                    min-width: 0;
                    padding: 0 calc(8px * var(--nai-scale));
                }
                .suggestion-item:hover,
                .suggestion-item.selected {
                    border-color: var(--nai-popup-border, #50547d);
                    background: var(--nai-popup-hover, #262946);
                }
                .suggestion-item.selected {
                    border-color: var(--nai-popup-accent, #e3cc78);
                    background: var(--nai-popup-selected, #30345a);
                    box-shadow: inset 3px 0 var(--nai-popup-accent, #e3cc78), 0 0 0 1px var(--nai-popup-accent, #e3cc78);
                }
                .suggestion-icon {
                    position: absolute;
                    top: calc(5px * var(--nai-scale));
                    right: calc(5px * var(--nai-scale));
                    width: calc(14px * var(--nai-scale));
                    height: calc(14px * var(--nai-scale));
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .suggestion-icon svg { width: calc(12px * var(--nai-scale)); height: calc(12px * var(--nai-scale)); }
                .suggestion-icon.fav-icon svg { fill: var(--nai-popup-accent, #ffd76a); }
                .suggestion-icon.excl-icon svg { fill: var(--nai-popup-danger, #ff7b7b); }
                .suggestion-remove {
                    padding: 0;
                    border: 1px solid var(--nai-popup-border, #3a3d58);
                    border-radius: 4px;
                    background: var(--nai-popup-hint, #141527);
                    color: var(--nai-popup-muted, #9da0bb);
                    font: 700 calc(13px * var(--nai-scale))/1 var(--nai-popup-font, inherit);
                    cursor: pointer;
                }
                .suggestion-remove:hover { border-color: var(--nai-popup-danger, #ff7b7b); color: var(--nai-popup-danger, #ff7b7b); }
                .suggestion-en {
                    display: block;
                    width: 100%;
                    min-width: 0;
                    max-width: 100%;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    overflow-wrap: normal;
                    padding: 0 calc(42px * var(--nai-scale));
                    color: var(--nai-popup-text, #f1f1fa);
                    font-size: calc(16px * var(--nai-font-unit, 1) * var(--nai-scale));
                    font-weight: 700;
                    line-height: 1.3;
                    text-align: center;
                    letter-spacing: 0.1px;
                }
                .suggestion-item[data-category="0"] { --nai-tag-color: #0075f8; }
                .suggestion-item[data-category="1"] { --nai-tag-color: #f90000; }
                .suggestion-item[data-category="3"] { --nai-tag-color: #a800ff; }
                .suggestion-item[data-category="4"] { --nai-tag-color: #00a800; }
                .suggestion-item[data-category="5"] { --nai-tag-color: #ffa500; }
                .suggestion-item[data-category] .suggestion-en {
                    color: var(--nai-tag-color, var(--nai-popup-text, #f1f1fa));
                }
                .suggestion-category {
                    position: absolute;
                    top: calc(4px * var(--nai-scale));
                    left: calc(6px * var(--nai-scale));
                    z-index: 1;
                    flex: none;
                    display: inline-flex;
                    align-items: center;
                    overflow: visible;
                    padding: 0 calc(4px * var(--nai-scale));
                    border: 1px solid var(--nai-popup-border, #3a3d58);
                    border-radius: 3px;
                    background: var(--nai-popup-hint, #141527);
                    color: var(--nai-popup-muted, #9da0bb);
                    font-size: calc(10px * var(--nai-font-unit, 1) * var(--nai-scale));
                    font-weight: 700;
                    line-height: calc(14px * var(--nai-scale));
                    white-space: nowrap;
                }
                .suggestion-item[data-category] .suggestion-category {
                    color: var(--nai-tag-color, var(--nai-popup-muted, #9da0bb));
                    border-color: var(--nai-tag-color, var(--nai-popup-border, #3a3d58));
                }
                .suggestion-item[data-category="0"] .suggestion-category { background: rgba(0, 117, 248, 0.16); }
                .suggestion-item[data-category="1"] .suggestion-category { background: rgba(249, 0, 0, 0.14); }
                .suggestion-item[data-category="3"] .suggestion-category { background: rgba(168, 0, 255, 0.16); }
                .suggestion-item[data-category="4"] .suggestion-category { background: rgba(0, 168, 0, 0.16); }
                .suggestion-item[data-category="5"] .suggestion-category { background: rgba(255, 165, 0, 0.16); }
                .suggestion-zh {
                    display: block;
                    width: 100%;
                    min-width: 0;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    overflow-wrap: normal;
                    padding: 0 calc(34px * var(--nai-scale));
                    text-align: center;
                    color: var(--nai-popup-muted, #a8abc4);
                    font-size: calc(12.5px * var(--nai-font-unit, 1) * var(--nai-scale));
                    font-weight: 500;
                    line-height: 1.25;
                }
                .suggestion-item[data-category] .suggestion-zh {
                    color: var(--nai-tag-color, var(--nai-popup-muted, #a8abc4));
                }
                .suggestion-official {
                    position: absolute;
                    left: calc(6px * var(--nai-scale));
                    bottom: calc(3px * var(--nai-scale));
                    z-index: 1;
                    display: inline-flex;
                    align-items: center;
                    padding: 0 4px;
                    border: 1px solid var(--nai-popup-accent-border, #424563);
                    border-radius: 3px;
                    background: var(--nai-popup-accent-soft, rgba(227, 204, 120, 0.08));
                    color: var(--nai-popup-accent, #e3cc78);
                    font-size: calc(10px * var(--nai-font-unit, 1) * var(--nai-scale));
                    font-weight: 700;
                    line-height: calc(14px * var(--nai-scale));
                    white-space: nowrap;
                    pointer-events: none;
                }
                .suggestion-zh.missing {
                    color: var(--nai-popup-muted-soft, #70738c);
                    font-style: italic;
                }
                .suggestion-count {
                    position: absolute;
                    bottom: calc(4px * var(--nai-scale));
                    right: calc(6px * var(--nai-scale));
                    min-width: 0;
                    overflow: visible;
                    color: var(--nai-popup-muted, #7f829c);
                    font-size: calc(11px * var(--nai-font-unit, 1) * var(--nai-scale));
                    font-weight: 600;
                    font-variant-numeric: tabular-nums;
                    text-align: right;
                    white-space: nowrap;
                }
                .autocomplete-container[data-view-mode="list"] .suggestion-list {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(calc(340px * var(--nai-scale)), 1fr));
                    gap: calc(3px * var(--nai-scale)) calc(5px * var(--nai-scale));
                }
                .autocomplete-container[data-view-mode="list"] .suggestion-item {
                    display: grid;
                    height: auto;
                    max-height: none;
                    grid-template-columns: calc(14px * var(--nai-scale)) calc(46px * var(--nai-scale)) minmax(0, 1fr) minmax(0, 1.15fr) calc(32px * var(--nai-scale)) calc(42px * var(--nai-scale));
                    grid-template-areas: "icon cat en zh off heat";
                    align-items: center;
                    gap: calc(6px * var(--nai-scale));
                    min-height: calc(32px * var(--nai-scale));
                    padding: calc(3px * var(--nai-scale)) calc(7px * var(--nai-scale));
                    border-radius: 6px;
                    text-align: left;
                }
                .autocomplete-container[data-locale="en"][data-view-mode="list"] .suggestion-item {
                    grid-template-columns: calc(14px * var(--nai-scale)) calc(46px * var(--nai-scale)) minmax(0, 1fr) calc(32px * var(--nai-scale)) calc(42px * var(--nai-scale));
                    grid-template-areas: "icon cat en off heat";
                }                .autocomplete-container[data-view-mode="list"] .suggestion-main { display: contents; }
                .autocomplete-container[data-view-mode="list"] .suggestion-icon {
                    position: static;
                    grid-area: icon;
                    width: calc(14px * var(--nai-scale));
                    height: calc(14px * var(--nai-scale));
                }
                .autocomplete-container[data-view-mode="list"] .suggestion-category {
                    position: static;
                    grid-area: cat;
                    justify-self: start;
                    padding: 0 calc(4px * var(--nai-scale));
                    font-size: calc(10px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: calc(15px * var(--nai-scale));
                }
                .autocomplete-container[data-view-mode="list"] .suggestion-en {
                    grid-area: en;
                    text-align: left;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    padding: 0;
                    font-size: calc(15px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.2;
                }
                .autocomplete-container[data-view-mode="list"] .suggestion-official {
                    position: static;
                    grid-area: off;
                    justify-self: start;
                    align-self: center;
                }
                .autocomplete-container[data-view-mode="list"] .suggestion-zh {
                    grid-area: zh;
                    padding: 0;
                    text-align: left;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    color: var(--nai-popup-muted, #bcbdd4);
                    font-size: calc(12.5px * var(--nai-font-unit, 1) * var(--nai-scale));
                }
                .autocomplete-container[data-view-mode="list"] .suggestion-count {
                    position: static;
                    grid-area: heat;
                    justify-self: end;
                    font-size: calc(12px * var(--nai-font-unit, 1) * var(--nai-scale));
                }
                .suggestion-footer {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 5px 10px;
                    padding: 7px 10px;
                    border-top: 1px solid var(--nai-popup-border-soft, #2b2d46);
                    background: var(--nai-popup-hint, #141527);
                    color: var(--nai-popup-muted, #7f829c);
                    font-size: calc(11px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.5;
                }
                .suggestion-footer span {
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    white-space: nowrap;
                }
                .suggestion-footer svg {
                    width: calc(12px * var(--nai-scale));
                    height: calc(12px * var(--nai-scale));
                    flex: none;
                    fill: currentColor;
                    opacity: 0.85;
                }
                .suggestion-footer kbd {
                    display: inline-block;
                    min-width: 17px;
                    padding: 0 5px;
                    border: 1px solid var(--nai-popup-border, #3e415d);
                    border-bottom-width: 2px;
                    border-radius: 4px;
                    background: var(--nai-popup-surface, #20223a);
                    color: var(--nai-popup-text, #c9cbe0);
                    font-family: ui-monospace, Consolas, monospace;
                    font-size: calc(10px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 15px;
                    text-align: center;
                }
                .tag-context-menu {
                    --nai-scale: 1;
                    position: fixed;
                    z-index: 100001;
                    min-width: 108px;
                    padding: 2px;
                    border: 1px solid var(--nai-popup-border, #3d3f5c);
                    border-radius: 8px;
                    background: var(--nai-popup-bg, #1a1c30);
                    box-shadow: var(--nai-popup-shadow, 0 10px 28px rgba(0, 0, 0, 0.5));
                    color: var(--nai-popup-text, #e8e8f2);
                    font-family: var(--nai-popup-font, sans-serif);
                    opacity: 0;
                    pointer-events: none;
                }
                .tag-context-menu.is-open {
                    opacity: 1;
                    pointer-events: auto;
                }
                .tag-context-menu-item {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    padding: 4px 8px;
                    border-radius: 5px;
                    color: var(--nai-popup-text, #e8e8f2);
                    font-size: calc(12px * var(--nai-font-unit, 1) * var(--nai-scale));
                    cursor: pointer;
                }
                .tag-context-menu-item:hover { background: var(--nai-popup-hover, #2b2e4b); }
                .tag-context-menu-item svg { width: calc(12px * var(--nai-scale)); height: calc(12px * var(--nai-scale)); flex: none; }
                .tag-context-menu-item.fav-item svg { fill: var(--nai-popup-accent, #ffd76a); }
                .tag-context-menu-item.excl-item svg { fill: var(--nai-popup-danger, #ff7b7b); }
                .tag-detail-card {
                    --nai-scale: 1;
                    position: fixed;
                    z-index: 100002;
                    width: min(calc(320px * var(--nai-scale)), calc(100vw - 16px));
                    max-height: min(380px, calc(100vh - 16px));
                    overflow: auto;
                    padding: 12px;
                    border: 1px solid var(--nai-popup-border, #3d3f5c);
                    border-radius: 10px;
                    background: var(--nai-popup-bg, #1a1c30);
                    box-shadow: var(--nai-popup-shadow, 0 12px 32px rgba(0, 0, 0, 0.55));
                    color: var(--nai-popup-text, #e8e8f2);
                    font-family: var(--nai-popup-font, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif);
                    opacity: 0;
                    transform: translateY(4px);
                    pointer-events: none;
                    transition: opacity 0.12s ease, transform 0.12s ease;
                }
                .tag-detail-card.is-open {
                    opacity: 1;
                    transform: none;
                    pointer-events: auto;
                }
                .tag-detail-card.is-docked {
                    position: fixed;
                    top: 8px;
                    left: 8px;
                    right: auto;
                    display: flex;
                    flex-direction: column;
                    width: 380px;
                    height: 420px;
                    min-height: 0;
                    max-height: calc(100vh - 16px);
                    opacity: 1;
                    transform: none;
                    pointer-events: auto;
                }
                .tag-detail-card.is-docked .tag-detail-desc {
                    flex: 1 1 auto;
                    min-height: 0;
                    max-height: none;
                }
                .tag-detail-empty {
                    color: var(--nai-popup-muted, #8f92ad);
                    font-size: calc(13px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.6;
                }
                .tag-detail-head {
                    text-align: center;
                }
                .tag-detail-headmain { min-width: 0; }
                .tag-detail-name {
                    color: var(--nai-popup-text, #f1f1fa);
                    font-size: calc(18px * var(--nai-font-unit, 1) * var(--nai-scale));
                    font-weight: 800;
                    line-height: 1.35;
                    text-align: center;
                    overflow-wrap: anywhere;
                }
                .tag-detail-zh {
                    margin-top: calc(6px * var(--nai-scale));
                    color: var(--nai-popup-muted, #a8abc4);
                    font-size: calc(14px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.5;
                    text-align: center;
                    overflow-wrap: anywhere;
                }
                .tag-detail-alias {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-top: calc(8px * var(--nai-scale));
                    color: var(--nai-popup-muted, #8f92ad);
                    font-size: calc(12px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.45;
                    text-align: left;
                }
                .tag-detail-alias[hidden] { display: none; }
                .tag-detail-alias-text {
                    flex: 1;
                    min-width: 0;
                }
                .tag-detail-alias-text b {
                    color: var(--nai-popup-text, #e7e8f5);
                    font-weight: 600;
                }
                .tag-detail-meta {
                    margin-top: 8px;
                    color: var(--nai-popup-muted, #8f92ad);
                    font-size: calc(13px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.6;
                    text-align: center;
                }
                .tag-detail-meta-line { white-space: pre-wrap; }
                .tag-detail-desc {
                    max-height: 108px;
                    margin-top: 8px;
                    padding-top: 8px;
                    overflow: auto;
                    border-top: 1px solid var(--nai-popup-border-soft, #2b2d46);
                    color: var(--nai-popup-muted, #9da0bb);
                    font-size: calc(13px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.55;
                    white-space: pre-wrap;
                }
                .tag-detail-actions {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 6px;
                    margin-top: 10px;
                }
                .tag-detail-actions button {
                    width: auto;
                    flex: 0 0 auto;
                    min-width: calc(72px * var(--nai-scale));
                    padding: 5px 12px;
                    text-align: center;
                    border: 1px solid var(--nai-popup-border-soft, #2b2d46);
                    border-radius: 5px;
                    background: var(--nai-popup-surface, rgba(255, 255, 255, 0.04));
                    color: var(--nai-popup-text, #e8e8f2);
                    font: inherit;
                    font-size: calc(11px * var(--nai-font-unit, 1) * var(--nai-scale));
                    white-space: nowrap;
                    cursor: pointer;
                }
                .tag-detail-actions button:hover {
                    border-color: var(--nai-popup-accent, #e3cc78);
                    color: var(--nai-popup-accent, #e3cc78);
                }
                .tag-detail-related {
                    margin-top: 8px;
                    padding-top: 8px;
                    border-top: 1px solid var(--nai-popup-border-soft, #2b2d46);
                }
                .tag-detail-related[hidden] { display: none; }
                .tag-detail-related-title {
                    color: var(--nai-popup-muted, #8f92ad);
                    font-size: calc(12px * var(--nai-font-unit, 1) * var(--nai-scale));
                }
                .tag-detail-related-sub {
                    margin-top: calc(8px * var(--nai-scale));
                    color: var(--nai-popup-muted, #8f92ad);
                    font-size: calc(11.5px * var(--nai-font-unit, 1) * var(--nai-scale));
                    opacity: 0.75;
                }
                .tag-detail-related-list {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 6px;
                    margin-top: 8px;
                }
                .tag-detail-related-note {
                    display: block;
                    width: 100%;
                    margin-top: calc(6px * var(--nai-scale));
                    padding: 0;
                    border: 0;
                    background: none;
                    color: var(--nai-popup-muted, #8f92ad);
                    font: inherit;
                    font-size: calc(11px * var(--nai-font-unit, 1) * var(--nai-scale));
                    text-align: left;
                    opacity: 0.6;
                    cursor: pointer;
                }
                .tag-detail-related-note:hover {
                    opacity: 0.9;
                }
                .tag-detail-chip {
                    max-width: 100%;
                    padding: 5px 11px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    border: 1px solid var(--nai-popup-border-soft, #2b2d46);
                    border-radius: 999px;
                    background: var(--nai-popup-surface, rgba(255, 255, 255, 0.04));
                    color: var(--nai-popup-text, #e8e8f2);
                    font: inherit;
                    font-size: calc(12.5px * var(--nai-font-unit, 1) * var(--nai-scale));
                    line-height: 1.5;
                    cursor: pointer;
                }
                .tag-detail-chip:hover {
                    border-color: var(--nai-popup-accent, #e3cc78);
                    color: var(--nai-popup-accent, #e3cc78);
                }
                .tag-detail-chip.is-added {
                    opacity: 0.45;
                    cursor: default;
                }
                .tag-detail-chip.is-added:hover {
                    border-color: var(--nai-popup-border-soft, #2b2d46);
                    color: var(--nai-popup-text, #e8e8f2);
                }
                .tag-detail-chip.is-loading {
                    opacity: 0.6;
                    cursor: default;
                }
                .tag-detail-chip.is-empty {
                    border-style: dashed;
                    opacity: 0.6;
                    cursor: default;
                }
                .tag-detail-chip.is-retry {
                    border-style: dashed;
                    border-color: var(--nai-popup-border, #3d3f5c);
                    color: var(--nai-popup-muted, #8f92ad);
                }
                .nai-settings-panel {
                    --nai-pn: 1;
                    box-sizing: border-box;
                    position: fixed;
                    z-index: 2147483000;
                    width: calc(368px * var(--nai-pn));
                    max-width: calc(100vw - 20px);
                    max-height: calc(100vh - 20px);
                    display: none;
                    flex-direction: column;
                    overflow: hidden;
                    border: 1px solid var(--nai-popup-border, #3d3f5c);
                    border-radius: 12px;
                    background: var(--nai-popup-bg, rgba(25, 26, 46, 0.98));
                    box-shadow: var(--nai-popup-shadow, 0 18px 48px rgba(0, 0, 0, 0.55));
                    font-family: var(--nai-popup-font, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif);
                    color: var(--nai-popup-text, #e8e8f2);
                }
                .nai-settings-panel.is-open { display: flex; }
                html.nai-float-anim .autocomplete-container.is-anim-in,
                html.nai-float-anim .nai-settings-panel.is-anim-in {
                    animation: nai-float-in .2s cubic-bezier(.22,.8,.28,1) both;
                    will-change: transform, opacity;
                }
                html.nai-float-anim .autocomplete-container.is-closing,
                html.nai-float-anim .nai-settings-panel.is-closing {
                    animation: nai-float-out .15s ease-in both;
                    will-change: transform, opacity;
                }
                html.nai-float-anim .nai-settings-panel.is-closing { display: flex; pointer-events: none; }
                @keyframes nai-float-in {
                    from { opacity: 0; transform: translate(var(--nai-float-x, 0px), var(--nai-float-y, 8px)) scale(.96); }
                    to { opacity: 1; transform: none; }
                }
                @keyframes nai-float-out {
                    from { opacity: 1; transform: none; }
                    to { opacity: 0; transform: translate(var(--nai-float-x, 0px), var(--nai-float-y, 8px)) scale(.96); }
                }
                @media (prefers-reduced-motion: reduce) {
                    html.nai-float-anim .autocomplete-container.is-anim-in,
                    html.nai-float-anim .nai-settings-panel.is-anim-in,
                    html.nai-float-anim .autocomplete-container.is-closing,
                    html.nai-float-anim .nai-settings-panel.is-closing { animation: none; will-change: auto; }
                }
                .nai-reverse-panel { width: calc(420px * var(--nai-pn)); max-height: calc(100vh - 20px); }
                .nai-settings-head {
                    position: relative;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: calc(10px * var(--nai-pn)) calc(12px * var(--nai-pn));
                    border-bottom: 1px solid var(--nai-popup-border-soft, #2b2d46);
                    background: var(--nai-popup-surface, rgba(255, 255, 255, 0.03));
                    cursor: grab;
                    touch-action: none;
                    user-select: none;
                }
                .nai-settings-head.is-dragging { cursor: grabbing; }
                .nai-settings-head::after {
                    content: '';
                    position: absolute;
                    left: calc(12px * var(--nai-pn));
                    right: calc(12px * var(--nai-pn));
                    bottom: -1px;
                    height: calc(2px * var(--nai-pn));
                    border-radius: 2px;
                    background: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
                    opacity: 0.5;
                }
                .nai-settings-title {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    gap: calc(8px * var(--nai-pn));
                    font-size: calc(15.5px * var(--nai-font-unit, 1));
                    font-weight: 600;
                }
                .nai-settings-title::before {
                    content: '';
                    width: calc(7px * var(--nai-pn));
                    height: calc(7px * var(--nai-pn));
                    flex: none;
                    border-radius: 50%;
                    background: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
                    box-shadow: 0 0 0 calc(3px * var(--nai-pn)) var(--nai-fab-accent-soft, rgba(227, 204, 120, 0.16));
                }
                .nai-settings-close {
                    width: calc(26px * var(--nai-pn));
                    height: calc(26px * var(--nai-pn));
                    flex: none;
                    display: grid;
                    place-items: center;
                    padding: 0;
                    border: 0;
                    border-radius: 6px;
                    background: transparent;
                    color: var(--nai-popup-muted, #8e91ab);
                    font-size: calc(19px * var(--nai-font-unit, 1));
                    line-height: 1;
                    cursor: pointer;
                }
                .nai-settings-close:hover {
                    background: var(--nai-popup-hover, #262946);
                    color: var(--nai-popup-text, #f1f1fa);
                }
                .nai-settings-body {
                    flex: 1 1 auto;
                    overflow-y: auto;
                    padding: calc(2px * var(--nai-pn)) calc(12px * var(--nai-pn)) calc(8px * var(--nai-pn));
                }
                .nai-settings-section { padding-top: calc(8px * var(--nai-pn)); }
                .nai-settings-section.is-titleless { padding-top: calc(2px * var(--nai-pn)); }
                .nai-settings-section.is-titleless .nai-settings-section-body { padding-top: 0; }
                .nai-settings-section.is-titleless .nai-settings-row { padding: calc(4px * var(--nai-pn)) 0; }
                .nai-settings-section.is-titleless + .nai-settings-section.is-titleless { margin-top: calc(5px * var(--nai-pn)); border-top: 1px solid var(--nai-popup-border-soft, #2b2d46); }
                .nai-settings-section-title {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: calc(8px * var(--nai-pn));
                    width: 100%;
                    padding: 0 0 calc(2px * var(--nai-pn));
                    border: 0;
                    background: transparent;
                    color: var(--nai-popup-muted, #8e91ab);
                    font: inherit;
                    font-size: calc(11.5px * var(--nai-font-unit, 1));
                    font-weight: 600;
                    letter-spacing: 0.06em;
                    text-align: left;
                }
                .nai-settings-section-title.is-foldable {
                    cursor: pointer;
                    border-radius: 6px;
                    transition: color 0.15s;
                }
                .nai-settings-section-title.is-foldable:hover { color: var(--nai-popup-text, #e8e8f2); }
                .nai-settings-section-title.is-foldable:hover .nai-settings-chevron { color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); }
                .nai-settings-section-label { min-width: 0; }
                .nai-settings-section-extra {
                    display: inline-flex;
                    align-items: center;
                    gap: calc(5px * var(--nai-pn));
                    color: var(--nai-popup-muted-soft, #6d7089);
                    font-weight: 400;
                    letter-spacing: 0;
                }
                .nai-settings-chevron {
                    width: calc(14px * var(--nai-pn));
                    height: calc(14px * var(--nai-pn));
                    flex: none;
                    color: var(--nai-popup-muted, #8e91ab);
                    transition: transform 0.18s ease;
                }
                .nai-settings-section-title.is-collapsed .nai-settings-chevron { transform: rotate(-90deg); }
                .nai-settings-section-body { padding-top: 0; }
                .nai-settings-section.is-collapsed .nai-settings-section-body { display: none; }
                .nai-settings-foot {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    justify-content: space-between;
                    gap: calc(4px * var(--nai-pn)) calc(10px * var(--nai-pn));
                    padding-top: calc(5px * var(--nai-pn));
                    color: var(--nai-popup-muted, #8e91ab);
                    font-size: calc(10.5px * var(--nai-font-unit, 1));
                    line-height: 1.4;
                }
                .nai-settings-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: calc(12px * var(--nai-pn));
                    padding: calc(7px * var(--nai-pn)) 0;
                    border-bottom: 1px solid var(--nai-popup-border-soft, #2b2d46);
                }
                .nai-settings-row:last-child { border-bottom: 0; }
                .nai-settings-label {
                    min-width: 0;
                    font-size: calc(14px * var(--nai-font-unit, 1));
                    line-height: 1.35;
                }
                .nai-settings-icon {
                    display: inline-flex;
                    vertical-align: calc(-2.5px * var(--nai-pn));
                    margin-left: calc(6px * var(--nai-pn));
                    color: currentColor;
                    opacity: 0.72;
                }
                .nai-settings-icon svg {
                    width: calc(16px * var(--nai-pn));
                    height: calc(16px * var(--nai-pn));
                    display: block;
                }
                .nai-settings-hint {
                    display: block;
                    margin-top: calc(2px * var(--nai-pn));
                    color: var(--nai-popup-muted, #9a9db8);
                    font-size: calc(12px * var(--nai-font-unit, 1));
                    line-height: 1.45;
                }
                .nai-settings-switch {
                    position: relative;
                    width: calc(36px * var(--nai-pn));
                    height: calc(20px * var(--nai-pn));
                    flex: none;
                    padding: 0;
                    border: 1px solid var(--nai-popup-border, #3d3f5c);
                    border-radius: 999px;
                    background: var(--nai-popup-hint, #141527);
                    cursor: pointer;
                }
                .nai-settings-switch::after {
                    content: '';
                    position: absolute;
                    top: calc(2px * var(--nai-pn));
                    left: calc(2px * var(--nai-pn));
                    width: calc(14px * var(--nai-pn));
                    height: calc(14px * var(--nai-pn));
                    border-radius: 50%;
                    background: var(--nai-popup-muted, #8e91ab);
                    transition: transform 0.15s;
                }
                .nai-settings-switch[aria-checked="true"] {
                    border-color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
                    background: var(--nai-fab-accent-soft, var(--nai-popup-accent-soft, rgba(227, 204, 120, 0.12)));
                }
                .nai-settings-switch[aria-checked="true"]::after {
                    transform: translateX(calc(16px * var(--nai-pn)));
                    background: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
                }
                .nai-settings-switch:disabled { cursor: default; opacity: 0.65; }
                .nai-settings-range {
                    display: flex;
                    align-items: center;
                    gap: calc(9px * var(--nai-pn));
                    flex: none;
                }
                .nai-range {
                    position: relative;
                    width: calc(112px * var(--nai-pn));
                    height: calc(18px * var(--nai-pn));
                    flex: none;
                }
                .nai-range-rail {
                    position: absolute;
                    top: 50%;
                    left: calc(7px * var(--nai-pn));
                    right: calc(7px * var(--nai-pn));
                    height: calc(4px * var(--nai-pn));
                    margin-top: calc(-2px * var(--nai-pn));
                    border-radius: 999px;
                    background: var(--nai-popup-hover, rgba(255, 255, 255, 0.1));
                }
                .nai-range-fill {
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    left: 0;
                    width: var(--nai-range-fill, 33.33%);
                    border-radius: inherit;
                    background: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
                }
                .nai-range-default {
                    position: absolute;
                    top: calc(-2px * var(--nai-pn));
                    bottom: calc(-2px * var(--nai-pn));
                    left: var(--nai-range-default, 33.33%);
                    width: calc(1.5px * var(--nai-pn));
                    margin-left: calc(-0.75px * var(--nai-pn));
                    border-radius: 999px;
                    background: var(--nai-popup-text, #e8e8f2);
                    opacity: 0.28;
                }
                .nai-range-knob {
                    position: absolute;
                    top: 50%;
                    left: var(--nai-range-fill, 33.33%);
                    width: calc(12px * var(--nai-pn));
                    height: calc(12px * var(--nai-pn));
                    margin: calc(-6px * var(--nai-pn)) 0 0 calc(-6px * var(--nai-pn));
                    border-radius: 50%;
                    background: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
                    box-shadow: 0 0 0 calc(2px * var(--nai-pn)) var(--nai-popup-bg, #1b1c33);
                    pointer-events: none;
                }
                .nai-range input[type="range"] {
                    -webkit-appearance: none;
                    appearance: none;
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    margin: 0;
                    padding: 0;
                    border: 0;
                    background: transparent;
                    opacity: 0;
                    cursor: pointer;
                }
                .nai-range:focus-within .nai-range-knob {
                    box-shadow: 0 0 0 calc(2px * var(--nai-pn)) var(--nai-popup-bg, #1b1c33), 0 0 0 calc(5px * var(--nai-pn)) var(--nai-fab-accent-soft, rgba(227, 204, 120, 0.22));
                }
                .nai-settings-range-value {
                    min-width: calc(36px * var(--nai-pn));
                    text-align: right;
                    font-size: calc(12.5px * var(--nai-font-unit, 1));
                    font-variant-numeric: tabular-nums;
                    color: var(--nai-popup-muted, #8e91ab);
                }
                .nai-settings-select,
                .nai-settings-action {
                    padding: calc(5px * var(--nai-pn)) calc(10px * var(--nai-pn));
                    border: 1px solid var(--nai-popup-border, #3d3f5c);
                    border-radius: 7px;
                    background: var(--nai-popup-surface, rgba(255, 255, 255, 0.04));
                    color: var(--nai-popup-text, #e8e8f2);
                    font: inherit;
                    font-size: calc(12.5px * var(--nai-font-unit, 1));
                    white-space: nowrap;
                    cursor: pointer;
                }
                .nai-settings-action:hover,
                .nai-settings-select:hover {
                    border-color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
                    color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
                }
                .nai-settings-action:disabled { opacity: 0.5; cursor: default; }
                .nai-settings-note {
                    padding-top: calc(9px * var(--nai-pn));
                    color: var(--nai-popup-muted, #8e91ab);
                    font-size: calc(11.5px * var(--nai-font-unit, 1));
                    line-height: 1.5;
                }
                .nai-reverse { display: flex; flex-direction: column; gap: calc(9px * var(--nai-pn)); padding: calc(4px * var(--nai-pn)) 0 calc(6px * var(--nai-pn)); }
                .nai-reverse-drop {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-sizing: border-box;
                    width: 100%;
                    min-height: 88px;
                    padding: calc(8px * var(--nai-pn));
                    border: 1px dashed var(--nai-popup-border, #3d3f5c);
                    border-radius: 10px;
                    background: var(--nai-popup-surface, rgba(255, 255, 255, 0.03));
                    color: var(--nai-popup-muted, #8e91ab);
                    font: inherit;
                    font-size: calc(12px * var(--nai-font-unit, 1));
                    cursor: pointer;
                    overflow: hidden;
                }
                .nai-reverse-drop:hover,
                .nai-reverse-drop.is-dragover { border-color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); }
                .nai-reverse-drop.has-image { padding: 0; border-style: solid; }
                .nai-reverse-thumb { display: block; max-width: 100%; max-height: 200px; object-fit: contain; }
                .nai-reverse-meta { display: flex; align-items: center; gap: calc(8px * var(--nai-pn)); min-width: 0; }
                .nai-reverse-name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--nai-popup-muted, #8e91ab); font-size: calc(11.5px * var(--nai-font-unit, 1)); }
                .nai-reverse-clear { border: 0; background: none; color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); font: inherit; font-size: calc(11.5px * var(--nai-font-unit, 1)); cursor: pointer; padding: 0; }
                .nai-reverse-start { width: 100%; text-align: center; }
                .nai-reverse-status { font-size: calc(11.5px * var(--nai-font-unit, 1)); line-height: 1.5; }
                .nai-reverse-status.is-error { color: var(--nai-popup-danger, #e88); }
                .nai-reverse-tags { display: flex; flex-wrap: wrap; gap: calc(5px * var(--nai-pn)); max-height: calc(160px * var(--nai-pn)); overflow-y: auto; }
                .nai-reverse-tag {
                    display: inline-flex;
                    align-items: center;
                    gap: calc(5px * var(--nai-pn));
                    padding: calc(3px * var(--nai-pn)) calc(7px * var(--nai-pn));
                    border: 1px solid var(--nai-popup-border, #3d3f5c);
                    border-radius: 6px;
                    background: var(--nai-popup-surface, rgba(255, 255, 255, 0.04));
                    color: var(--nai-popup-muted, #8e91ab);
                    font: inherit;
                    font-size: calc(11.5px * var(--nai-font-unit, 1));
                    cursor: pointer;
                }
                .nai-reverse-tag.is-selected { border-color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); background: var(--nai-fab-accent-soft, rgba(227, 204, 120, 0.12)); }
                .nai-reverse-tag-score { opacity: 0.65; font-variant-numeric: tabular-nums; }
                .nai-reverse-actions { display: flex; align-items: center; justify-content: flex-end; gap: calc(8px * var(--nai-pn)); }
                .nai-workbench-tabs { display: flex; gap: calc(4px * var(--nai-pn)); padding-bottom: calc(9px * var(--nai-pn)); border-bottom: 1px solid var(--nai-popup-border, #3d3f5c); }
                .nai-workbench-tab { flex: 1; padding: calc(6px * var(--nai-font-unit, 1)) 0; border: 1px solid transparent; border-radius: 7px; background: transparent; color: var(--nai-popup-muted, #8e91ab); font: inherit; font-size: calc(12.5px * var(--nai-font-unit, 1)); cursor: pointer; }
                .nai-workbench-tab:hover { color: var(--nai-popup-text, #e8e8f2); }
                .nai-workbench-tab.is-active { border-color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); background: var(--nai-fab-accent-soft, rgba(227, 204, 120, 0.12)); }
                .nai-workbench-view { padding-top: calc(9px * var(--nai-pn)); }
                .nai-history { display: flex; flex-direction: column; gap: calc(9px * var(--nai-pn)); }
                .nai-history-tools { display: flex; align-items: center; gap: calc(6px * var(--nai-pn)); }
                .nai-history-search { flex: 1; min-width: 0; padding: calc(5px * var(--nai-font-unit, 1)) calc(9px * var(--nai-font-unit, 1)); border: 1px solid var(--nai-popup-border, #3d3f5c); border-radius: 7px; background: var(--nai-popup-surface, rgba(255, 255, 255, 0.04)); color: var(--nai-popup-text, #e8e8f2); font: inherit; font-size: calc(12px * var(--nai-font-unit, 1)); }
                .nai-history-favfilter { display: inline-flex; align-items: center; justify-content: center; width: calc(30px * var(--nai-pn)); height: calc(30px * var(--nai-pn)); padding: 0; border: 1px solid var(--nai-popup-border, #3d3f5c); border-radius: 7px; background: var(--nai-popup-surface, rgba(255, 255, 255, 0.04)); color: var(--nai-popup-muted, #8e91ab); cursor: pointer; }
                .nai-history-favfilter svg { width: calc(14px * var(--nai-pn)); height: calc(14px * var(--nai-pn)); fill: currentColor; }
                .nai-history-favfilter.is-active { border-color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); }
                .nai-history-list { display: flex; flex-direction: column; gap: calc(6px * var(--nai-pn)); max-height: calc(300px * var(--nai-pn)); overflow-y: auto; }
                .nai-history-item { display: flex; align-items: center; gap: calc(8px * var(--nai-pn)); padding: calc(6px * var(--nai-pn)); border: 1px solid var(--nai-popup-border, #3d3f5c); border-radius: 8px; cursor: pointer; }
                .nai-history-item:hover { border-color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); }
                .nai-history-thumb { width: calc(44px * var(--nai-pn)); height: calc(44px * var(--nai-pn)); flex: none; object-fit: cover; border-radius: 5px; background: var(--nai-popup-surface, rgba(255, 255, 255, 0.04)); }
                .nai-history-info { flex: 1; min-width: 0; }
                .nai-history-line { display: flex; align-items: center; gap: calc(8px * var(--nai-pn)); }
                .nai-history-date { color: var(--nai-popup-muted, #8e91ab); font-size: calc(11px * var(--nai-font-unit, 1)); font-variant-numeric: tabular-nums; }
                .nai-history-rating { color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); font-size: calc(11px * var(--nai-font-unit, 1)); }
                .nai-history-tags { margin-top: calc(3px * var(--nai-font-unit, 1)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--nai-popup-muted, #8e91ab); font-size: calc(11px * var(--nai-font-unit, 1)); }
                .nai-history-fav, .nai-history-del { display: inline-flex; align-items: center; justify-content: center; width: calc(24px * var(--nai-pn)); height: calc(24px * var(--nai-pn)); flex: none; padding: 0; border: 0; background: none; color: var(--nai-popup-muted, #8e91ab); cursor: pointer; }
                .nai-history-fav svg, .nai-history-del svg { width: calc(14px * var(--nai-pn)); height: calc(14px * var(--nai-pn)); fill: currentColor; }
                .nai-history-fav:hover, .nai-history-del:hover { color: var(--nai-popup-text, #e8e8f2); }
                .nai-history-fav.is-fav { color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); }
                .nai-history-empty { padding: calc(18px * var(--nai-font-unit, 1)) 0; text-align: center; color: var(--nai-popup-muted, #8e91ab); font-size: calc(12px * var(--nai-font-unit, 1)); }
                .nai-history-clear { align-self: flex-end; }
                .nai-nsfw { margin-top: calc(12px * var(--nai-pn)); padding-top: calc(12px * var(--nai-pn)); border-top: 1px solid var(--nai-popup-border, #3d3f5c); }
                .nai-ratings-lead { margin-top: calc(10px * var(--nai-font-unit, 1)); text-align: center; font-size: calc(20px * var(--nai-font-unit, 1)); font-weight: 600; color: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); }
                .nai-ratings-lead-track { height: calc(8px * var(--nai-pn)); margin-top: calc(7px * var(--nai-pn)); border-radius: 999px; background: var(--nai-popup-border, #3d3f5c); overflow: hidden; }
                .nai-ratings-lead-fill { height: 100%; border-radius: 999px; background: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); }
                .nai-ratings-rows { display: grid; gap: calc(8px * var(--nai-pn)); margin-top: calc(12px * var(--nai-pn)); }
                .nai-ratings-row { position: relative; display: flex; align-items: center; justify-content: space-between; padding-bottom: calc(6px * var(--nai-font-unit, 1)); font-size: calc(11.5px * var(--nai-font-unit, 1)); color: var(--nai-popup-text, #e8e8f2); }
                .nai-ratings-value { font-variant-numeric: tabular-nums; color: var(--nai-popup-muted, #8e91ab); }
                .nai-ratings-track { position: absolute; left: 0; right: 0; bottom: 0; height: calc(3px * var(--nai-pn)); border-radius: 999px; background: repeating-linear-gradient(90deg, var(--nai-popup-border, #3d3f5c) 0 2px, transparent 2px 5px); overflow: hidden; }
                .nai-ratings-fill { height: 100%; border-radius: 999px; background: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78)); }
                .nai-settings-keys {
                    display: grid;
                    gap: calc(4px * var(--nai-pn));
                    padding: calc(3px * var(--nai-pn)) 0 calc(5px * var(--nai-pn));
                }
                .nai-settings-key-row {
                    display: flex;
                    align-items: center;
                    gap: calc(5px * var(--nai-pn));
                    color: var(--nai-popup-muted, #9a9db8);
                    font-size: calc(12px * var(--nai-font-unit, 1));
                    line-height: 1.4;
                }
                .nai-settings-key-row kbd {
                    min-width: calc(19px * var(--nai-pn));
                    padding: calc(1px * var(--nai-pn)) calc(5px * var(--nai-pn));
                    border: 1px solid var(--nai-popup-border, #3d3f5c);
                    border-bottom-width: 2px;
                    border-radius: 4px;
                    background: var(--nai-popup-hint, #141527);
                    color: var(--nai-popup-text, #e8e8f2);
                    font-family: inherit;
                    font-size: calc(11px * var(--nai-font-unit, 1));
                    line-height: 1.5;
                    text-align: center;
                }
                .nai-settings-key-label {
                    margin-left: calc(2px * var(--nai-pn));
                }
                @media (prefers-reduced-motion: reduce) {
                    .autocomplete-container,
                    .suggestion-tab,
                    .suggestion-close,
                    .suggestion-item,
                    .tag-context-menu,
                    .tag-context-menu-item {
                        transition: none !important;
                        animation: none !important;
                    }
                }
                @media (max-width: 520px) {
                    .autocomplete-container {
                        width: calc(100vw - 16px);
                        min-width: 0;
                    }
                }
        `);
        const normalizeQuery = (query) => query.trim().replace(/\s+/g, '_');
        function hideContextMenu(immediate = false) {
            const menu = contextMenu;
            contextMenu = null;
            if (!menu) return;
            menu.remove();
        }
        function restorePromptSelection() {
            const input = lastInput || getActiveInputElement();
            if (!input) return;
            try { input.focus({ preventScroll: true }); } catch (_) { try { input.focus(); } catch (__) { } }
            if (!lastKnownRange) return;
            try {
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(lastKnownRange);
            } catch (_) { }
        }

        function promptHasFocus(input) {
            if (!input) return false;
            if (searchBoxFocused || popupPinned) return true;
            try {
                const active = document.activeElement;
                if (!active) return false;
                if (active === input || input.contains(active)) return true;
                const container = resolvePromptContainer(input);
                return !!(container && (container === active || container.contains(active)));
            } catch (_) { return false; }
        }

        function refreshPopupAfterFavoriteChange() {
            suggestionRowsCache = null;
            if (!popup || !isPopupActive || !popup.classList.contains('is-open') || popup.style.display === 'none') return;
            const rect = popup && popup.style.display !== 'none' ? popup.getBoundingClientRect() : null;
            if (!rect || !rect.width || !rect.height) {
                if (activeView === 'favorites') {
                    updatePopup(lastInput, getFavoriteItems(), null, '', 'favorites', currentCountOrder);
                } else if (activeView === 'excluded') {
                    updatePopup(lastInput, getExcludedItems(), null, '', 'excluded', currentCountOrder);
                } else if (lastQuery && lastInput && currentMatches.length > 0) {
                    updatePopup(lastInput, currentMatches, null, lastQuery, 'suggest', currentCountOrder);
                }
                return;
            }
            popupPositionLock = {
                left: rect.left,
                top: rect.top,
                placement: popup.dataset.naiPlacement || 'above',
                side: popup.dataset.naiPopupSide || 'right',
            };
            try {
                if (activeView === 'favorites') {
                    updatePopup(lastInput, getFavoriteItems(), null, '', 'favorites', currentCountOrder);
                } else if (activeView === 'excluded') {
                    updatePopup(lastInput, getExcludedItems(), null, '', 'excluded', currentCountOrder);
                } else if (lastQuery && lastInput && currentMatches.length > 0) {
                    updatePopup(lastInput, currentMatches, null, lastQuery, 'suggest', currentCountOrder);
                }
            } finally {
                popupPositionLock = null;
            }
        }

        function showContextMenu(tagName, x, y) {
            hideContextMenu(true);
            contextMenu = document.createElement('div');
            contextMenu.className = 'tag-context-menu';
            contextMenu.style.setProperty('--nai-scale', String(popupScale));
            const isFavorite = favoriteTags.has(tagName);
            const isExcluded = excludedTags.has(tagName);
            const favItem = document.createElement('div');
            favItem.className = 'tag-context-menu-item fav-item';
            favItem.innerHTML = `${STAR_SVG}<span>${isFavorite ? t('contextMenuRemoveFavorite') : t('contextMenuFavorite')}</span>`;
            favItem.addEventListener('mousedown', (e) => {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                ignoreOutsideUntil = performance.now() + 300;
                restorePromptSelection();
                toggleFavorite(tagName);
                hideContextMenu();
                refreshPopupAfterFavoriteChange();
            });
            const exclItem = document.createElement('div');
            exclItem.className = 'tag-context-menu-item excl-item';
            exclItem.innerHTML = `${CROSS_SVG}<span>${isExcluded ? t('contextMenuRemoveExclude') : t('contextMenuExclude')}</span>`;
            exclItem.addEventListener('mousedown', (e) => {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                ignoreOutsideUntil = performance.now() + 300;
                restorePromptSelection();
                toggleExcluded(tagName);
                hideContextMenu();
                refreshPopupAfterFavoriteChange();
            });
            contextMenu.appendChild(favItem);
            contextMenu.appendChild(exclItem);
            contextMenu.style.left = `${x}px`;
            contextMenu.style.top = `${y}px`;
            document.body.appendChild(contextMenu);
            contextMenu.classList.add('is-open');
        }
        function wikiToPlainText(body) {
            return String(body || '')
                .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
                .replace(/\[\[([^\]]+)\]\]/g, '$1')
                .replace(/\[\/?(?:b|i|u|s|spoiler|quote|code)\]/gi, '')
                .replace(/^h[1-6]\.\s*/gmi, '')
                .replace(/\{\{[^}]*\}\}/g, '')
                .replace(/\[([^\]]+)\]/g, '$1')
                .replace(/<[^>]*>/g, '')
                .replace(/(^|\n)\s*[#*\-]+\s*/g, '$1')
                .replace(/\n{2,}/g, '\n')
                .replace(/[ \t]+/g, ' ')
                .trim();
        }

        function keepTagDetailOpen() {
            tagDetailPointer = true;
            clearTimeout(tagDetailHideTimer);
            clearTimeout(itemHoverTimer);
            if (tagDetailItem && tagDetailItem.dataset.index !== undefined) {
                const index = Number(tagDetailItem.dataset.index);
                if (Number.isFinite(index) && selectedIndex !== index) {
                    selectedIndex = index;
                    updateSelectionUI();
                }
            }
        }

        function getTagDetailCard() {
            if (tagDetailCard) return tagDetailCard;
            tagDetailCard = document.createElement('div');
            tagDetailCard.className = 'tag-detail-card';
            tagDetailCard.addEventListener('mouseenter', keepTagDetailOpen);
            tagDetailCard.addEventListener('mouseleave', () => {
                tagDetailPointer = false;
                hideTagDetail();
            });
            document.body.appendChild(tagDetailCard);
            tagDetailCard.style.setProperty('--nai-scale', String(popupScale));
            return tagDetailCard;
        }

        function syncDockedDetailPanel() {
            if (!tagDetailDocked || !tagDetailCard || !popup) return;
            if (!tagDetailCard.classList.contains('is-docked')) return;
            if (!popup.classList.contains('is-open') || popup.style.display === 'none') {
                tagDetailCard.style.display = 'none';
                return;
            }
            const rect = popup.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const gap = 8;
            const width = Math.round(rect.width / 2);
            const height = Math.round(rect.height);
            let left = Math.round(rect.right + gap);
            if (left + width > window.innerWidth - 6) {
                left = Math.round(rect.left - width - gap);
            }
            if (left < 6) left = Math.max(6, window.innerWidth - width - 6);
            const top = Math.round(Math.max(6, Math.min(rect.top, window.innerHeight - height - 6)));
            tagDetailCard.style.display = '';
            tagDetailCard.style.left = `${left}px`;
            tagDetailCard.style.top = `${top}px`;
            tagDetailCard.style.width = `${width}px`;
            tagDetailCard.style.height = `${height}px`;
        }

        function readDetailDockPreference() {
            try {
                if (typeof GM_getValue === 'function') {
                    return GM_getValue(DETAIL_DOCK_KEY, false) === true;
                }
            } catch (_) { }
            return false;
        }
        function saveDetailDockPreference() {
            try {
                if (typeof GM_setValue === 'function') GM_setValue(DETAIL_DOCK_KEY, tagDetailDocked);
            } catch (_) { }
        }
        function hideTagDetail(immediate = false) {
            clearTimeout(tagDetailShowTimer);
            clearTimeout(tagDetailHideTimer);
            tagDetailShowTimer = null;
            tagDetailHideTimer = null;
            if (tagDetailDocked) return;
            if (!tagDetailCard) return;
            if (immediate) {
                tagDetailCard.classList.remove('is-open');
                tagDetailCard.innerHTML = '';
                tagDetailTag = null;
                tagDetailItem = null;
                tagDetailPointer = false;
                return;
            }
            tagDetailHideTimer = setTimeout(() => {
                if (!tagDetailCard) return;
                tagDetailCard.classList.remove('is-open');
                tagDetailTag = null;
                tagDetailItem = null;
            }, 160);
        }

        const TAG_WIKI_BODY_TTL = 30 * 60 * 1000;
        const tagWikiBodyCache = new Map();
        const tagWikiBodyPending = new Map();
        function loadTagWikiBody(name) {
            const key = normalizeAliasKey(name);
            if (!key) return Promise.resolve({ ok: false, body: '' });
            const cached = tagWikiBodyCache.get(key);
            if (cached && Date.now() - cached.timestamp < TAG_WIKI_BODY_TTL) {
                return Promise.resolve({ ok: true, body: cached.body });
            }
            const pending = tagWikiBodyPending.get(key);
            if (pending) return pending;
            const url = `${DANBOORU_API_URL}/wiki_pages.json?${new URLSearchParams({
                'search[title]': name,
                limit: '1',
            }).toString()}`;
            const promise = gmFetchText(url)
                .then((text) => {
                    let body = '';
                    try {
                        const data = JSON.parse(text);
                        body = Array.isArray(data) && data[0] && typeof data[0].body === 'string' ? data[0].body : '';
                    } catch (_) { body = ''; }
                    tagWikiBodyCache.set(key, { body, timestamp: Date.now() });
                    return { ok: true, body };
                }, () => ({ ok: false, body: '' }))
                .then((result) => { tagWikiBodyPending.delete(key); return result; });
            tagWikiBodyPending.set(key, promise);
            return promise;
        }
        function loadTagWiki(tag, card) {
            const desc = card.querySelector('[data-role="desc"]');
            if (!desc) return;
            const emptyText = settingsText('暂无简介，可点击 Danbooru 查看。', 'No summary yet — open Danbooru to read more.');
            const failText = settingsText('简介加载失败，可点击 Danbooru 查看。', 'Failed to load the summary — open Danbooru to read more.');
            const cached = tagWikiCache.get(tag.en);
            if (cached !== undefined) {
                desc.textContent = cached || emptyText;
                return;
            }
            loadTagWikiBody(tag.en)
                .then((result) => {
                    if (!result.ok) throw new Error('wiki');
                    const plain = wikiToPlainText(result.body);
                    const summary = plain.length > 420 ? `${plain.slice(0, 420).trim()}…` : plain;
                    tagWikiCache.set(tag.en, summary);
                    if (card.dataset.tag === tag.en) {
                        desc.textContent = summary || emptyText;
                    }
                })
                .catch(() => {
                    if (card.dataset.tag === tag.en) desc.textContent = failText;
                });
        }

        const RELATED_TAG_TTL = 30 * 60 * 1000;
        const RELATED_TAG_FAIL_TTL = 60 * 1000;
        const RELATED_TAG_MAX = 8;
        function relatedTagEntry(raw, score) {
            if (!raw) return null;
            const name = typeof raw.name === 'string' ? raw.name : '';
            if (!name) return null;
            return {
                en: name,
                count: Number(raw.post_count) || undefined,
                category: typeof raw.category === 'number' ? raw.category : null,
                score: Number.isFinite(score) ? score : 0,
            };
        }
        function parseRelatedList(list) {
            const tags = [];
            const seen = new Set();
            for (const item of Array.isArray(list) ? list : []) {
                if (!item) continue;
                const wrapped = item.tag && item.tag.name ? item.tag : item;
                const score = Number(item.jaccard_similarity ?? item.cosine_similarity ?? item.frequency);
                const tag = relatedTagEntry(wrapped, score);
                if (!tag || seen.has(tag.en)) continue;
                seen.add(tag.en);
                tags.push(tag);
            }
            tags.sort((a, b) => b.score - a.score || (b.count || 0) - (a.count || 0));
            return tags;
        }
        function parseRelatedTagResponse(text) {
            const data = JSON.parse(text);
            const list = Array.isArray(data)
                ? data
                : (data && (Array.isArray(data.related_tags) ? data.related_tags
                    : (Array.isArray(data.related) ? data.related : [])));
            const wikiList = !Array.isArray(data) && data && Array.isArray(data.wiki_page_tags) ? data.wiki_page_tags : [];
            return { tags: parseRelatedList(list), wikiTags: parseRelatedList(wikiList) };
        }
        const GENERIC_RELATED_TAGS = new Set([
            '1girl', '1boy', '2girls', '2boys', '3girls', 'multiple_girls', 'multiple_boys',
            'solo', 'solo_focus', 'couple', 'looking_at_viewer', 'blush', 'smile',
            'open_mouth', 'closed_mouth', 'parted_lips', 'teeth',
            'breasts', 'large_breasts', 'medium_breasts', 'small_breasts', 'cleavage',
            'simple_background', 'white_background', 'grey_background', 'gradient_background',
            'highres', 'absurdres', 'commentary', 'commentary_request', 'translation_request',
            'english_commentary', 'official_art', 'artist_name', 'signature', 'watermark',
        ]);
        function relatedPlan(tag) {
            const category = resolveSuggestionCategory(tag);
            if (category === 4) {
                return [
                    { key: 'general', category: 'general', take: 4, title: settingsText('外观特征', 'Appearance') },
                    { key: 'character', category: 'character', take: 4, title: settingsText('同作品角色', 'From the same series') },
                ];
            }
            if (category === 3) {
                return [
                    { key: 'character', category: 'character', take: 5, title: settingsText('作品角色', 'Characters') },
                    { key: 'general', category: 'general', take: 3, title: settingsText('常见元素', 'Common elements') },
                ];
            }
            if (category === 1) {
                return [
                    { key: 'character', category: 'character', take: 5, title: settingsText('常画角色', 'Frequently drawn characters') },
                    { key: 'general', category: 'general', take: 3, title: settingsText('常见元素', 'Common elements') },
                ];
            }
            return [{ key: 'general', category: 'general', take: RELATED_TAG_MAX, title: '' }];
        }
        function gmJsonRequest(url, timeout, parse, reject) {
            GM_xmlhttpRequest({
                method: 'GET',
                url,
                timeout,
                headers: { Accept: 'application/json' },
                onload: (response) => {
                    if (response.status >= 200 && response.status < 300 && response.responseText) parse(response.responseText);
                    else reject(new Error(`HTTP ${response.status}`));
                },
                onerror: () => reject(new Error('network')),
                ontimeout: () => reject(new Error('timeout')),
            });
        }
        function naiPostText(url, body, contentType, timeout) {
            return new Promise((resolve, reject) => {
                if (typeof GM_xmlhttpRequest !== 'function') {
                    fetch(url, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': contentType }, body })
                        .then((response) => (response.ok ? response.text() : Promise.reject(new Error(`HTTP ${response.status}`))))
                        .then(resolve, reject);
                    return;
                }
                GM_xmlhttpRequest({
                    method: 'POST',
                    url,
                    timeout,
                    headers: { 'Content-Type': contentType },
                    data: body,
                    onload: (response) => {
                        if (response.status >= 200 && response.status < 300) resolve(response.responseText || '');
                        else reject(new Error(`HTTP ${response.status}`));
                    },
                    onerror: () => reject(new Error('network')),
                    ontimeout: () => reject(new Error('timeout')),
                });
            });
        }
        function parseLabelData(raw) {
            if (!raw || !Array.isArray(raw.confidences)) return [];
            return raw.confidences
                .filter((item) => item && typeof item.label === 'string')
                .map((item) => ({ label: item.label, confidence: Number(item.confidence) || 0 }))
                .sort((a, b) => b.confidence - a.confidence);
        }
        function resizeReverseUpload(file) {
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onerror = () => resolve('');
                reader.onload = () => {
                    const source = String(reader.result || '');
                    if (!source || typeof Image !== 'function') { resolve(source); return; }
                    const img = new Image();
                    img.onload = () => {
                        try {
                            const ratio = Math.min(1, REVERSE_UPLOAD_MAX_EDGE / Math.max(img.width || 1, img.height || 1));
                            const canvas = document.createElement('canvas');
                            canvas.width = Math.max(1, Math.round((img.width || 1) * ratio));
                            canvas.height = Math.max(1, Math.round((img.height || 1) * ratio));
                            const ctx = canvas.getContext('2d');
                            if (!ctx) { resolve(source); return; }
                            ctx.fillStyle = '#ffffff';
                            ctx.fillRect(0, 0, canvas.width, canvas.height);
                            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                            resolve(canvas.toDataURL('image/jpeg', REVERSE_UPLOAD_QUALITY));
                        } catch (_) { resolve(source); }
                    };
                    img.onerror = () => resolve(source);
                    img.src = source;
                };
                reader.readAsDataURL(file);
            });
        }
        async function acceptReverseImage(file) {
            if (!file || !/^image\//.test(file.type || '')) return;
            hidePopup();
            reverseImage = file;
            reverseName = file.name || 'image';
            reverseUploadDataUrl = '';
            reversePreview = '';
            reverseTags = [];
            reverseSelected = new Set();
            reverseStatus = 'idle';
            reverseMessage = '';
            nsfwStatus = 'idle';
            nsfwResult = null;
            renderReversePanel();
            const dataUrl = await resizeReverseUpload(file);
            if (reverseImage !== file) return;
            reverseUploadDataUrl = dataUrl;
            reversePreview = dataUrl;
            renderReversePanel();
        }
        async function runReverseDetection() {
            if (!reverseImage || reverseStatus === 'running') return;
            reverseStatus = 'running';
            reverseMessage = settingsText('正在识别标签与评级…', 'Detecting tags and ratings…');
            reverseTags = [];
            reverseSelected = new Set();
            nsfwStatus = 'running';
            nsfwResult = null;
            renderReversePanel();
            try {
                const dataUrl = reverseUploadDataUrl;
                if (!dataUrl) throw new Error('read');
                const body = JSON.stringify({
                    data: [dataUrl, 'wd14-vit', REVERSE_MIN_CONFIDENCE, false, false, false, true],
                    fn_index: 0
                });
                const postText = await naiPostText(`${REVERSE_ENDPOINT}${REVERSE_API}`, body, 'application/json', 120000);
                const result = JSON.parse(postText);
                const outputs = result && Array.isArray(result.data) ? result.data : null;
                if (!outputs || outputs.length < 3) throw new Error('bad-result');
                const ratings = parseLabelData(outputs[0]);
                if (!ratings.length) throw new Error('bad-rating');
                nsfwResult = { label: outputs[0].label || ratings[0].label, confidences: ratings };
                nsfwStatus = 'done';
                reverseTags = parseLabelData(outputs[2]).filter((item) => item.confidence >= REVERSE_MIN_CONFIDENCE);
                if (!reverseTags.length && typeof outputs[1] === 'string' && outputs[1]) {
                    reverseTags = outputs[1].split(',').map((s) => s.trim()).filter(Boolean).slice(0, 50).map((label) => ({ label, confidence: 0 }));
                }
                reverseSelected = new Set(reverseTags.map((tag) => tag.label));
                reverseStatus = 'done';
                reverseMessage = '';
                try { await archiveReverseResult(); } catch (_) { }
            } catch (error) {
                reverseStatus = 'error';
                nsfwStatus = 'error';
                nsfwResult = null;
                const reason = String(error && error.message || '');
                reverseMessage = /429|rate/i.test(reason)
                    ? settingsText('请求过于频繁，请稍后再试', 'Too many requests. Try again later.')
                    : /timeout|network/i.test(reason)
                        ? settingsText('网络连接失败，请检查网络后重试', 'Connection failed. Please try again.')
                        : /bad-result|bad-rating|inference-error|no-complete-event/.test(reason)
                            ? settingsText('识别失败，请换一张图片试试', 'Detection failed. Try another image.')
                            : settingsText('反推失败，请稍后重试', 'Detection failed. Please try again.');
            }
            renderReversePanel();
        }
        function loadReverseHistory() {
            if (reverseHistory) return reverseHistory;
            let stored = null;
            try { stored = GM_getValue(REVERSE_HISTORY_KEY, null); } catch (_) { }
            reverseHistory = Array.isArray(stored) ? stored.filter((item) => item && typeof item === 'object' && Array.isArray(item.tags)) : [];
            return reverseHistory;
        }
        function saveReverseHistory() {
            try { GM_setValue(REVERSE_HISTORY_KEY, reverseHistory || []); } catch (_) { }
        }
        function historyThumb(dataUrl) {
            return new Promise((resolve) => {
                if (!dataUrl || typeof Image !== 'function') { resolve(dataUrl || ''); return; }
                const img = new Image();
                img.onload = () => {
                    try {
                        const ratio = Math.min(1, 96 / Math.max(img.width || 1, img.height || 1));
                        const canvas = document.createElement('canvas');
                        canvas.width = Math.max(1, Math.round((img.width || 1) * ratio));
                        canvas.height = Math.max(1, Math.round((img.height || 1) * ratio));
                        const ctx = canvas.getContext('2d');
                        if (!ctx) { resolve(dataUrl); return; }
                        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                        resolve(canvas.toDataURL('image/jpeg', 0.6));
                    } catch (_) { resolve(dataUrl); }
                };
                img.onerror = () => resolve(dataUrl);
                img.src = dataUrl;
            });
        }
        async function archiveReverseResult() {
            if (!reverseTags.length) return;
            const items = loadReverseHistory();
            const thumb = await historyThumb(reversePreview);
            const rating = nsfwResult && nsfwResult.label ? nsfwResult.label : '';
            const entry = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                preview: thumb,
                name: reverseName || '',
                tags: reverseTags.map((tag) => ({ label: tag.label, confidence: tag.confidence })),
                rating,
                createdAt: Date.now(),
                fav: false
            };
            items.unshift(entry);
            const keep = items.filter((item) => item.fav);
            const rest = items.filter((item) => !item.fav);
            const trimmed = keep.concat(rest.slice(0, Math.max(0, REVERSE_HISTORY_LIMIT - keep.length)));
            reverseHistory = trimmed;
            saveReverseHistory();
        }
        function historyEntryTags(entry) {
            if (!entry || !Array.isArray(entry.tags)) return [];
            return entry.tags.map((tag) => ({ label: tag.label, confidence: Number(tag.confidence) || 0 }));
        }
        function loadHistoryEntry(id) {
            const entry = loadReverseHistory().find((item) => item.id === id);
            if (!entry) return;
            reversePreview = entry.preview || '';
            reverseName = entry.name || '';
            reverseTags = historyEntryTags(entry);
            reverseSelected = new Set(reverseTags.map((tag) => tag.label));
            reverseStatus = 'done';
            reverseMessage = '';
            if (entry.rating) {
                const confidences = [{ label: entry.rating, confidence: 1 }];
                nsfwResult = { label: entry.rating, confidences };
                nsfwStatus = 'done';
            } else {
                nsfwResult = null;
                nsfwStatus = 'idle';
            }
            reverseTab = 'reverse';
            renderReversePanel();
            syncHeaderMenuActive();
        }
        function copyReverseTags(button) {
            if (!reverseSelected.size) return;
            const tags = reverseTags
                .filter((tag) => reverseSelected.has(tag.label))
                .map((tag) => tag.label.replace(/_/g, ' '));
            if (!tags.length) return;
            copyTagDetailText(tags.join(', '), button);
        }
        function requestRelatedTags(name, category, limit) {
            const params = new URLSearchParams({ query: name, limit: String(limit) });
            if (category) params.set('category', category);
            const url = `${DANBOORU_API_URL}/related_tag.json?${params.toString()}`;
            return new Promise((resolve, reject) => {
                const parse = (text) => {
                    try { resolve(parseRelatedTagResponse(text)); } catch (error) { reject(error); }
                };
                if (typeof GM_xmlhttpRequest !== 'function') {
                    fetch(url, { credentials: 'omit' })
                        .then((response) => (response.ok ? response.text() : Promise.reject(new Error(`HTTP ${response.status}`))))
                        .then(parse, reject);
                    return;
                }
                gmJsonRequest(url, 4500, parse, reject);
            });
        }
        const TAG_ALIAS_TTL = 30 * 60 * 1000;
        const TAG_ALIAS_MISS_TTL = 5 * 60 * 1000;
        const TAG_ALIAS_FAIL_TTL = 60 * 1000;
        const tagAliasCache = new Map();
        const tagAliasPending = new Map();
        function normalizeAliasKey(name) {
            return String(name || '').trim().toLowerCase().replace(/[\s-]+/g, '_').replace(/^_+|_+$/g, '');
        }
        function aliasDisplayName(alias) {
            return String(alias && alias.name ? alias.name : '').replace(/_/g, ' ');
        }
        function parseTagAliasResponse(text) {
            let data;
            try { data = JSON.parse(text); } catch (_) { return null; }
            const list = Array.isArray(data)
                ? data
                : (data && Array.isArray(data.tag_aliases) ? data.tag_aliases : []);
            for (const item of list) {
                if (!item || !item.consequent_name) continue;
                if (String(item.status || 'active') !== 'active') continue;
                const next = normalizeAliasKey(item.consequent_name);
                if (!next) continue;
                return { name: next, reason: String(item.reason || '') };
            }
            return null;
        }
        function requestTagAlias(key) {
            const url = `${DANBOORU_API_URL}/tag_aliases.json?${new URLSearchParams({
                'search[antecedent_name]': key,
                limit: '5',
            }).toString()}`;
            return new Promise((resolve, reject) => {
                const parse = (text) => {
                    try { resolve(parseTagAliasResponse(text)); } catch (error) { reject(error); }
                };
                if (typeof GM_xmlhttpRequest !== 'function') {
                    fetch(url, { credentials: 'omit' })
                        .then((response) => (response.ok ? response.text() : Promise.reject(new Error(`HTTP ${response.status}`))))
                        .then(parse, reject);
                    return;
                }
                gmJsonRequest(url, 4000, parse, reject);
            });
        }
        function loadTagAlias(name) {
            const key = normalizeAliasKey(name);
            if (!key) return Promise.resolve(null);
            const cached = tagAliasCache.get(key);
            if (cached) {
                const ttl = cached.failed ? TAG_ALIAS_FAIL_TTL : (cached.alias ? TAG_ALIAS_TTL : TAG_ALIAS_MISS_TTL);
                if (Date.now() - cached.timestamp < ttl) return Promise.resolve(cached.alias);
            }
            const pending = tagAliasPending.get(key);
            if (pending) return pending;
            const store = (alias, failed) => {
                tagAliasCache.set(key, { alias, failed, timestamp: Date.now() });
                if (tagAliasCache.size > 200) tagAliasCache.delete(tagAliasCache.keys().next().value);
                tagAliasPending.delete(key);
                return alias;
            };
            const promise = requestTagAlias(key).then(
                (alias) => store(alias && alias.name && alias.name !== key ? alias : null, false),
                () => store(null, true)
            );
            tagAliasPending.set(key, promise);
            return promise;
        }
        function pickRelatedItems(tag, tags, take) {
            const seen = new Set();
            const items = [];
            for (const item of tags) {
                if (!item || !item.en || item.en === tag.en) continue;
                if (GENERIC_RELATED_TAGS.has(item.en) || seen.has(item.en)) continue;
                seen.add(item.en);
                items.push(item);
                if (items.length >= take) break;
            }
            return items;
        }
        function relatedGroupCacheKey(tag, group) {
            return `${tag.en}|${group.key}`;
        }
        function filterRelatedCategory(tags, category) {
            const wanted = category === 'character' ? 4 : category === 'general' ? 0 : null;
            if (wanted === null) return tags;
            return tags.filter((item) => item.category === null || item.category === wanted);
        }
        function localRelatedItems(tag, group) {
            const wanted = group.category === 'character' ? 4 : group.category === 'general' ? 0 : null;
            if (wanted === null || !tagCatalog.size) return [];
            const own = String(tag.en || '').toLowerCase().replace(/\s+/g, '_');
            if (!own) return [];
            const seriesMatch = own.match(/\(([^)]+)\)\s*$/);
            const series = seriesMatch ? seriesMatch[1].trim() : '';
            const words = own.replace(/\([^)]*\)/g, '').trim().split(/_+/).filter((word) => word.length >= 3);
            const head = words[0] || '';
            const tail = words.length > 1 ? words[words.length - 1] : '';
            if (!series && !head && !tail) return [];
            const matches = [];
            for (const [en, meta] of tagCatalog) {
                if (!en) continue;
                const key = en.toLowerCase().replace(/\s+/g, '_');
                if (key === own || GENERIC_RELATED_TAGS.has(key)) continue;
                const category = meta && meta.category !== null && meta.category !== undefined ? Number(meta.category) : null;
                if (category !== null && category !== wanted) continue;
                let score = 0;
                if (series && key.indexOf(`(${series})`) > 0) score = 4;
                else if (head && key.startsWith(`${head}_`)) score = 3;
                else if (tail && key.endsWith(`_${tail}`)) score = 2;
                if (!score) continue;
                if (score === 3 && tail && key.endsWith(`_${tail}`)) score = 3.5;
                matches.push({ en, count: meta ? meta.count : undefined, category, score });
            }
            matches.sort((a, b) => b.score - a.score || (b.count || 0) - (a.count || 0));
            return matches.slice(0, 40);
        }
        const RELATED_OFFLINE_TTL = 5 * 60 * 1000;
        const RELATED_TAG_WIDE_LIMIT = 32;
        function fetchRelatedGroup(tag, group) {
            const limit = Math.max(group.take * 4, 16);
            return requestRelatedTags(tag.en, group.category, limit).then((payload) => {
                const own = filterRelatedCategory(payload.tags, group.category);
                if (own.length) return { tags: own, source: 'related' };
                const wiki = filterRelatedCategory(payload.wikiTags, group.category);
                if (wiki.length) return { tags: wiki, source: 'wiki' };
                return requestRelatedTags(tag.en, '', RELATED_TAG_WIDE_LIMIT).then((wide) => {
                    const broad = filterRelatedCategory(wide.tags, group.category);
                    if (broad.length) return { tags: broad, source: 'wide' };
                    const broadWiki = filterRelatedCategory(wide.wikiTags, group.category);
                    if (broadWiki.length) return { tags: broadWiki, source: 'wide' };
                    return { tags: [], source: 'empty' };
                }, () => ({ tags: [], source: 'empty' }));
            }, () => ({ tags: [], source: 'network' }));
        }
        function loadRelatedGroup(tag, group) {
            const cacheKey = relatedGroupCacheKey(tag, group);
            const cached = relatedTagCache.get(cacheKey);
            if (cached) {
                const ttl = cached.failed
                    ? RELATED_TAG_FAIL_TTL
                    : (cached.source === 'local' ? RELATED_OFFLINE_TTL : RELATED_TAG_TTL);
                if (Date.now() - cached.timestamp < ttl) {
                    return Promise.resolve({
                        tags: cached.tags || [],
                        failed: Boolean(cached.failed),
                        source: cached.source || '',
                    });
                }
            }
            const existing = relatedPending.get(cacheKey);
            if (existing) return existing;
            const pending = fetchRelatedGroup(tag, group)
                .then((result) => {
                    if (result.tags.length) return result;
                    const local = localRelatedItems(tag, group);
                    if (local.length) return { tags: local, source: 'local' };
                    return { tags: [], source: result.source, failed: result.source === 'network' };
                })
                .catch(() => ({ tags: [], source: 'network', failed: true }))
                .then((result) => {
                    relatedTagCache.set(cacheKey, {
                        tags: result.tags,
                        timestamp: Date.now(),
                        failed: Boolean(result.failed),
                        source: result.source,
                    });
                    if (relatedTagCache.size > 300) relatedTagCache.delete(relatedTagCache.keys().next().value);
                    relatedPending.delete(cacheKey);
                    return result;
                });
            relatedPending.set(cacheKey, pending);
            return pending;
        }
        function relatedSectionTitle() {
            return `<div class="tag-detail-related-title">${settingsText('常一起出现', 'Often used with')}</div>`;
        }
        function relatedChipHtml(item) {
            const label = item.en.replace(/_/g, ' ');
            return `<button type="button" class="tag-detail-chip" data-related-tag="${escapeSuggestionHtml(item.en)}" title="${escapeSuggestionHtml(label)}">${escapeSuggestionHtml(label)}</button>`;
        }
        function renderRelatedGroups(tag, card, groups, offline = false) {
            const section = card.querySelector('[data-role="related"]');
            if (!section) return;
            const blocks = groups.filter((group) => group.items.length);
            section.hidden = false;
            if (!blocks.length) {
                section.innerHTML = `${relatedSectionTitle()}<div class="tag-detail-related-list"><span class="tag-detail-chip is-empty">${settingsText('暂无共现标签', 'No related tags')}</span></div>`;
                return;
            }
            const single = blocks.length === 1;
            const note = offline
                ? `<button type="button" class="tag-detail-related-note" data-related-retry="1">${settingsText('共现接口暂时不可用，以下是本地推荐 · 点此重试', 'Related tags are unavailable — showing local suggestions · Click to retry')}</button>`
                : '';
            section.innerHTML = relatedSectionTitle() + blocks.map((group) => [
                single ? '' : `<div class="tag-detail-related-sub">${escapeSuggestionHtml(group.title)}</div>`,
                `<div class="tag-detail-related-list">${group.items.map(relatedChipHtml).join('')}</div>`,
            ].join('')).join('') + note;
        }
        function renderRelatedFailure(card) {
            const section = card.querySelector('[data-role="related"]');
            if (!section) return;
            section.hidden = false;
            section.innerHTML = `${relatedSectionTitle()}<div class="tag-detail-related-list"><button type="button" class="tag-detail-chip is-retry" data-related-retry="1">${settingsText('加载失败，点此重试', 'Failed to load — click to retry')}</button></div>`;
        }
        function loadTagRelated(tag, card) {
            const section = card.querySelector('[data-role="related"]');
            if (!section) return;
            const plan = relatedPlan(tag);
            section.hidden = false;
            section.innerHTML = `${relatedSectionTitle()}<div class="tag-detail-related-list"><span class="tag-detail-chip is-loading">${settingsText('加载中…', 'Loading…')}</span></div>`;
            Promise.all(plan.map((group) => loadRelatedGroup(tag, group))).then((results) => {
                if (card.dataset.tag !== tag.en) return;
                if (results.every((result) => result.failed)) {
                    renderRelatedFailure(card);
                    return;
                }
                renderRelatedGroups(tag, card, plan.map((group, index) => ({
                    key: group.key,
                    title: group.title,
                    items: pickRelatedItems(tag, results[index].tags, group.take),
                })), results.some((result) => result.source === 'local'));
            });
        }

        function copyTagDetailText(text, button) {
            const done = () => {
                if (!button) return;
                const original = button.textContent;
                button.textContent = settingsText('已复制', 'Copied');
                setTimeout(() => { button.textContent = original; }, 900);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done, () => { });
                return;
            }
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try { document.execCommand('copy'); done(); } catch (_) { }
            textarea.remove();
        }

        function loadTagAliasRow(tag, card) {
            loadTagAlias(tag.en).then((alias) => {
                if (!alias || !card || card.dataset.tag !== tag.en) return;
                const row = card.querySelector('[data-role="alias"]');
                if (!row) return;
                const canApply = normalizeAliasKey(lastQuery) === normalizeAliasKey(tag.en);
                row.hidden = false;
                row.innerHTML = `<span class="tag-detail-alias-text">${settingsText('Danbooru 已把该标签改名为', 'Renamed on Danbooru to')} <b>${escapeSuggestionHtml(aliasDisplayName(alias))}</b></span>`
                    + (canApply ? `<button type="button" data-action="alias-apply">${settingsText('改用', 'Use this name')}</button>` : '');
                const applyButton = row.querySelector('[data-action="alias-apply"]');
                if (!applyButton) return;
                applyButton.addEventListener('mousedown', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    ignoreOutsideUntil = performance.now() + 300;
                    const input = getActiveInputElement() || lastInput;
                    if (!input) return;
                    input.focus();
                    const range = lastKnownRange ? lastKnownRange.cloneRange() : getClonedSelectionRange();
                    insertTag(input, alias.name, range);
                });
            });
        }
        function renderTagDetailContent(tag, card) {
            const zh = isChineseLocale ? (translations.get(tag.en) || '') : '';
            const resolvedCategory = resolveSuggestionCategory(tag);
            const category = resolvedCategory === null
                ? '—'
                : suggestionCategoryLabel(resolvedCategory);
            const official = V5_OFFICIAL_TAG_KEYS.has(tag.en);
            const tagMeta = translationMeta.get(tag.en) || tagCatalog.get(tag.en);
            const notes = isChineseLocale && tagMeta && tagMeta.notes ? String(tagMeta.notes).trim() : '';
            const fullCount = (tag.count !== undefined && tag.count !== null && Number.isFinite(Number(tag.count)))
                ? Number(tag.count).toLocaleString('en-US')
                : '—';
            const typeText = official ? settingsText('官方', 'Official') : category;
            const officialDesc = settingsText(
                'NovelAI 官方提示词，由 NovelAI 官方定义，用于 V5 模型中控制画面的风格、构图、复杂度与数据集特征等生成效果。',
                'An official NovelAI tag defined by NovelAI. In V5 it steers style, composition, complexity and dataset traits of the generated image.'
            );
            const descText = official
                ? officialDesc
                : (notes || settingsText('正在加载 Danbooru 简介…', 'Loading the Danbooru summary…'));
            if (card.dataset.tag === tag.en && card.querySelector('[data-role="desc"]')) {
                const countLine = card.querySelectorAll('.tag-detail-meta-line')[1];
                const label = settingsText('数量：', 'Posts: ');
                if (countLine && countLine.textContent !== label + fullCount) {
                    countLine.textContent = label + fullCount;
                }
                return;
            }
            card.dataset.tag = tag.en;
            const zhLine = isChineseLocale
                ? `<div class="tag-detail-zh">${zh ? escapeSuggestionHtml(zh) : settingsText('暂无翻译', 'No translation yet')}</div>`
                : '';
            const copyZhButton = isChineseLocale
                ? `<button type="button" data-action="copy-zh">${settingsText('复制中文', 'Copy Chinese name')}</button>`
                : '';
            card.innerHTML = `<div class="tag-detail-head">
                <div class="tag-detail-headmain">
                    <div class="tag-detail-name">${escapeSuggestionHtml(tag.en.replace(/_/g, ' '))}</div>
                    ${zhLine}
                    <div class="tag-detail-meta">
                        <div class="tag-detail-meta-line">${settingsText('类型：', 'Type: ')}${escapeSuggestionHtml(typeText)}</div>
                        <div class="tag-detail-meta-line">${settingsText('数量：', 'Posts: ')}${escapeSuggestionHtml(fullCount)}</div>
                    </div>
                </div>
            </div>
            <div class="tag-detail-alias" data-role="alias" hidden></div>
            <div class="tag-detail-desc" data-role="desc">${escapeSuggestionHtml(descText)}</div>
            <div class="tag-detail-related" data-role="related" hidden>
                <div class="tag-detail-related-title">${settingsText('常一起出现', 'Often used with')}</div>
                <div class="tag-detail-related-list"></div>
            </div>
            <div class="tag-detail-actions">
                <button type="button" data-action="insert">${settingsText('插入标签', 'Insert tag')}</button>
                <button type="button" data-action="copy-en">${settingsText('复制英文', 'Copy')}</button>
                ${copyZhButton}
                <button type="button" data-action="wiki">${settingsText('百科', 'Wiki')}</button>
            </div>`;
            if (!official && !notes) loadTagWiki(tag, card);
            loadTagAliasRow(tag, card);
            loadTagRelated(tag, card);
            const relatedSection = card.querySelector('[data-role="related"]');
            if (relatedSection) {
                relatedSection.addEventListener('mousedown', (event) => {
                    const retry = event.target.closest('[data-related-retry]');
                    if (retry) {
                        event.preventDefault();
                        event.stopPropagation();
                        for (const key of [...relatedTagCache.keys()]) {
                            if (key.startsWith(`${tag.en}|`)) relatedTagCache.delete(key);
                        }
                        loadTagRelated(tag, card);
                        return;
                    }
                    const chip = event.target.closest('[data-related-tag]');
                    if (!chip || chip.classList.contains('is-added')) return;
                    event.preventDefault();
                    event.stopPropagation();
                    ignoreOutsideUntil = performance.now() + 300;
                    const input = getActiveInputElement() || lastInput;
                    if (!input) return;
                    input.focus();
                    const range = lastKnownRange ? lastKnownRange.cloneRange() : getClonedSelectionRange();
                    insertTag(input, chip.dataset.relatedTag, range, { keepPopup: true });
                    chip.classList.add('is-added');
                });
            }
            card.querySelector('[data-action="insert"]').addEventListener('mousedown', (event) => {
                event.preventDefault();
                event.stopPropagation();
                ignoreOutsideUntil = performance.now() + 300;
                const input = getActiveInputElement() || lastInput;
                if (input) {
                    input.focus();
                    const range = lastKnownRange ? lastKnownRange.cloneRange() : getClonedSelectionRange();
                    insertTag(input, tag.insertName || NAI_TAG_ALIASES[tag.en] || tag.en, range);
                }
                hideTagDetail(true);
            });
            card.querySelector('[data-action="copy-en"]').addEventListener('mousedown', (event) => {
                event.preventDefault();
                event.stopPropagation();
                copyTagDetailText(tag.en.replace(/_/g, ' '), event.currentTarget);
            });
            const copyZhButtonEl = card.querySelector('[data-action="copy-zh"]');
            if (copyZhButtonEl) {
                copyZhButtonEl.addEventListener('mousedown', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    copyTagDetailText(zh || tag.en.replace(/_/g, ' '), event.currentTarget);
                });
            }
            card.querySelector('[data-action="wiki"]').addEventListener('mousedown', (event) => {
                event.preventDefault();
                event.stopPropagation();
                openWikiPage(tag.en);
            });
        }

        function applyDetailDock() {
            if (!tagDetailDocked) {
                if (tagDetailCard) {
                    tagDetailCard.classList.remove('is-docked', 'is-open');
                    tagDetailCard.style.removeProperty('display');
                    tagDetailCard.style.removeProperty('left');
                    tagDetailCard.style.removeProperty('top');
                    tagDetailCard.style.removeProperty('width');
                    tagDetailCard.style.removeProperty('height');
                    tagDetailCard.innerHTML = '';
                }
                tagDetailTag = null;
                tagDetailItem = null;
                tagDetailPointer = false;
                tagDetailLocked = false;
                return;
            }
            tagDetailLocked = false;
            const card = getTagDetailCard();
            card.classList.add('is-docked', 'is-open');
            const selectedTag = selectedIndex >= 0 ? currentMatches[selectedIndex] : null;
            if (tagDetailTag || selectedTag) {
                renderTagDetailContent(tagDetailTag || selectedTag, card);
                tagDetailTag = tagDetailTag || selectedTag;
            } else {
                card.dataset.tag = '';
                card.innerHTML = `<div class="tag-detail-empty">${isChineseLocale
                    ? '悬停标签查看详情，或点击标签固定。'
                    : 'Hover a tag to view its details.'}</div>`;
            }
            syncDockedDetailPanel();
        }

        function toggleDetailDock(button) {
            tagDetailDocked = !tagDetailDocked;
            saveDetailDockPreference();
            if (button) {
                button.classList.toggle('active', tagDetailDocked);
                const label = isChineseLocale
                    ? (tagDetailDocked ? '关闭标签详情面板' : '固定标签详情面板')
                    : (tagDetailDocked ? 'Hide tag details panel' : 'Dock tag details panel');
                button.title = label;
                button.setAttribute('aria-label', label);
            }
            applyDetailDock();
        }

        const SETTINGS_FOLD_KEY = 'nai_settings_fold_state_v1';
        const RESIZE_MODES = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];
        const RESIZE_ZONE_HTML = RESIZE_MODES.map((m) => `<div class="nai-resize-zone nai-resize-${m}" data-resize-mode="${m}" aria-hidden="true"></div>`).join('');
        function attachResizeZones(panel, minWidth, minHeight, onResize, onCommit) {
            if (!panel) return;
            let resize = null;
            let frame = 0;
            let lastEvent = null;
            const margin = 8;
            const applyMove = (event) => {
                if (!resize) return;
                const dx = event.clientX - resize.startX;
                const dy = event.clientY - resize.startY;
                const mode = resize.mode;
                let left = resize.left;
                let top = resize.top;
                let right = resize.left + resize.width;
                let bottom = resize.top + resize.height;
                if (mode.includes('w')) left = resize.left + dx;
                if (mode.includes('e')) right = resize.left + resize.width + dx;
                if (mode.includes('n')) top = resize.top + dy;
                if (mode.includes('s')) bottom = resize.top + resize.height + dy;
                if (right - left < minWidth) {
                    if (mode.includes('w')) left = right - minWidth;
                    else right = left + minWidth;
                }
                if (bottom - top < minHeight) {
                    if (mode.includes('n')) top = bottom - minHeight;
                    else bottom = top + minHeight;
                }
                left = Math.max(margin, Math.min(left, innerWidth - margin - minWidth));
                top = Math.max(margin, Math.min(top, innerHeight - margin - minHeight));
                right = Math.max(left + minWidth, Math.min(right, innerWidth - margin));
                bottom = Math.max(top + minHeight, Math.min(bottom, innerHeight - margin));
                left = Math.round(left);
                top = Math.round(top);
                const width = Math.round(right - left);
                const height = Math.round(bottom - top);
                panel.style.maxWidth = 'none';
                panel.style.maxHeight = 'none';
                panel.style.left = `${left}px`;
                panel.style.top = `${top}px`;
                panel.style.width = `${width}px`;
                panel.style.height = `${height}px`;
                if (typeof onResize === 'function') onResize({ left, top, width, height, mode });
            };
            const zones = panel.querySelectorAll('.nai-resize-zone');
            zones.forEach((zone) => {
                const mode = zone.dataset.resizeMode || 'se';
                zone.addEventListener('pointerdown', (event) => {
                    if (event.button !== 0) return;
                    const rect = panel.getBoundingClientRect();
                    resize = {
                        pointerId: event.pointerId,
                        mode,
                        startX: event.clientX,
                        startY: event.clientY,
                        left: rect.left,
                        top: rect.top,
                        width: rect.width,
                        height: rect.height,
                    };
                    lastEvent = null;
                    try { zone.setPointerCapture(event.pointerId); } catch (_) { }
                    event.preventDefault();
                    event.stopPropagation();
                });
                zone.addEventListener('pointermove', (event) => {
                    if (!resize || event.pointerId !== resize.pointerId) return;
                    lastEvent = event;
                    if (!frame) {
                        frame = requestAnimationFrame(() => {
                            frame = 0;
                            if (lastEvent) { applyMove(lastEvent); lastEvent = null; }
                        });
                    }
                });
                const end = (event) => {
                    if (!resize || (event && event.pointerId !== resize.pointerId)) return;
                    if (frame) { cancelAnimationFrame(frame); frame = 0; }
                    if (lastEvent) { applyMove(lastEvent); lastEvent = null; }
                    resize = null;
                    try { zone.releasePointerCapture(event.pointerId); } catch (_) { }
                    if (typeof onCommit === 'function') onCommit();
                };
                zone.addEventListener('pointerup', end);
                zone.addEventListener('pointercancel', end);
            });
        }
        let settingsPanel = null;
        let settingsFolds = null;
        let reversePanel = null;
        let reverseFab = null;
        let settingsFab = null;
        let historyFab = null;
        let activeFeature = null;
        let menuExpanded = false;

        const REVERSE_ENDPOINT = 'https://deepghs-wd14-tagging-online.hf.space';
        const REVERSE_API = '/run/predict';
        const REVERSE_MIN_CONFIDENCE = 0.4;
        const REVERSE_UPLOAD_MAX_EDGE = 1024;
        const REVERSE_UPLOAD_QUALITY = 0.8;
        const REVERSE_HISTORY_KEY = 'nai_reverse_history_v1';
        const REVERSE_HISTORY_LIMIT = 24;
        const REVERSE_TABS = ['reverse', 'history'];
        let reverseImage = null;
        let reverseUploadDataUrl = '';
        let reversePreview = '';
        let reverseName = '';
        let reverseTags = [];
        let reverseSelected = new Set();
        let reverseStatus = 'idle';
        let reverseMessage = '';
        let nsfwStatus = 'idle';
        let nsfwResult = null;
        let reverseTab = 'reverse';
        let reverseHistory = null;
        let historyQuery = '';
        let historyFavOnly = false;

        function loadSettingsFolds() {
            if (settingsFolds) return settingsFolds;
            settingsFolds = { shortcuts: true };
            try {
                const stored = GM_getValue(SETTINGS_FOLD_KEY, null);
                if (stored && typeof stored === 'object' && typeof stored.shortcuts === 'boolean') {
                    settingsFolds.shortcuts = stored.shortcuts;
                }
            } catch (_) { }
            return settingsFolds;
        }
        function isSectionFolded(id) {
            return Boolean(loadSettingsFolds()[id]);
        }
        function toggleSectionFold(id) {
            const folds = loadSettingsFolds();
            folds[id] = !folds[id];
            try { GM_setValue(SETTINGS_FOLD_KEY, { ...folds }); } catch (_) { }
        }

        function settingsText(zh, en) { return isChineseLocale ? zh : en; }
        function settingsRow(label, hint, control, icon = '') {
            const badge = icon ? `<span class="nai-settings-icon" aria-hidden="true">${icon}</span>` : '';
            return `<div class="nai-settings-row"><span class="nai-settings-label">${escapeSuggestionHtml(label)}${badge}${hint ? `<span class="nai-settings-hint">${escapeSuggestionHtml(hint)}</span>` : ''}</span>${control}</div>`;
        }
        const SETTINGS_ICON_ATTRS = 'viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
        const LANGUAGE_ICON_SVG = `<svg ${SETTINGS_ICON_ATTRS}><circle cx="8" cy="8" r="6"/><ellipse cx="8" cy="8" rx="2.85" ry="6"/><path d="M2 8h12"/></svg>`;
        const ZOOM_ICON_SVG = `<svg ${SETTINGS_ICON_ATTRS}><circle cx="6.8" cy="6.8" r="4.4"/><path d="M10.1 10.1 13.8 13.8"/><path d="M6.8 4.9v3.8M4.9 6.8h3.8"/></svg>`;
        const FONT_ICON_SVG = `<svg ${SETTINGS_ICON_ATTRS}><path d="M3.2 4.2h6.6M6.5 4.2v8.2M4.8 12.4h3.4"/><path d="M10.2 12.4 12.7 6l2.5 6.4M11 10.6h3.4"/></svg>`;
        const MOTION_ICON_SVG = `<svg ${SETTINGS_ICON_ATTRS}><path d="M2.6 5.4h5.2M2.6 8h8.6M2.6 10.6h5.2"/><path d="m11.2 4.2 2.2 1.2-2.2 1.2M11.2 9.6l2.2 1.2-2.2 1.2"/></svg>`;
        const OPACITY_ICON_SVG = `<svg ${SETTINGS_ICON_ATTRS}><circle cx="8" cy="8" r="6"/><path d="M8 2a6 6 0 0 1 0 12Z" fill="currentColor" stroke="none"/></svg>`;
        const AUTO_FORMAT_ICON_SVG = `<svg ${SETTINGS_ICON_ATTRS}><path d="M6.5 2.6c.5 2.8 1.7 4 4.5 4.5-2.8.5-4 1.7-4.5 4.5-.5-2.8-1.7-4-4.5-4.5 2.8-.5 4-1.7 4.5-4.5Z" fill="currentColor" stroke-width="1"/><path d="M12.4 9.4c.24 1.34.82 1.92 2.16 2.16-1.34.24-1.92.82-2.16 2.16-.24-1.34-.82-1.92-2.16-2.16 1.34-.24 1.92-.82 2.16-2.16Z" fill="currentColor" stroke-width="1"/></svg>`;
        const CLEANUP_ICON_SVG = `<svg ${SETTINGS_ICON_ATTRS}><path d="M2.9 4.8h10.2"/><path d="M6.3 4.8V3.5c0-.45.35-.8.8-.8h1.8c.45 0 .8.35.8.8v1.3"/><path d="M4.7 4.8 5.5 13.25c.05.5.47.85.97.85h3.06c.5 0 .92-.35.97-.85L11.3 4.8"/><g stroke-width="1.25"><path d="M6.7 7.5v3.8"/><path d="M9.3 7.5v3.8"/></g></svg>`;
        const CLOUD_ICON_SVG = `<svg ${SETTINGS_ICON_ATTRS}><path d="M5 11.4c-1.3 0-2.2-.9-2.2-2.1 0-1.1.8-2 1.9-2.1.4-1.8 1.9-3.1 3.7-3.1 1.8 0 3.3 1.3 3.6 3.1 1.1.2 1.9 1.1 1.9 2.2 0 1.1-.9 2-2 2Z"/></svg>`;
        const COLOR_ICON_SVG = `<svg ${SETTINGS_ICON_ATTRS}><path d="M13.4 8.1c0 2.9-2.4 5.2-5.4 5.2S2.6 11 2.6 8.1 5 2.9 8 2.9s5.4 2.3 5.4 5.2Z"/><circle cx="5.9" cy="6.4" r=".95" fill="currentColor" stroke="none"/><circle cx="8.2" cy="5" r=".95" fill="currentColor" stroke="none"/><circle cx="10.4" cy="6.6" r=".95" fill="currentColor" stroke="none"/></svg>`;
        function settingsSwitch(key, checked, label, disabled = false) {
            return `<button class="nai-settings-switch" type="button" role="switch" aria-checked="${checked ? 'true' : 'false'}" data-setting="${key}" aria-label="${escapeSuggestionHtml(label)}"${disabled ? ' disabled' : ''}></button>`;
        }
        const FOLD_CHEVRON_SVG = '<svg class="nai-settings-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        function settingsSection(id, title, content, extra = '') {
            const foldable = Boolean(id);
            const folded = foldable && isSectionFolded(id);
            const titleless = !title && !extra;
            const head = titleless ? '' : (foldable
                ? `<button class="nai-settings-section-title is-foldable${folded ? ' is-collapsed' : ''}" type="button" data-fold="${id}" aria-expanded="${folded ? 'false' : 'true'}" aria-label="${escapeSuggestionHtml(title)}"><span class="nai-settings-section-label">${escapeSuggestionHtml(title)}</span><span class="nai-settings-section-extra">${extra}${FOLD_CHEVRON_SVG}</span></button>`
                : `<div class="nai-settings-section-title"><span class="nai-settings-section-label">${escapeSuggestionHtml(title)}</span>${extra ? `<span class="nai-settings-section-extra">${extra}</span>` : ''}</div>`);
            return `<div class="nai-settings-section${titleless ? ' is-titleless' : ''}${folded ? ' is-collapsed' : ''}" data-section="${id || ''}">${head}<div class="nai-settings-section-body">${content}</div></div>`;
        }
        function settingsPanelScale() {
            const byHeight = (innerHeight - 60) / 620;
            const byWidth = (innerWidth - 60) / 380;
            const raw = Math.min(byHeight, byWidth);
            return Math.round(Math.max(1, Math.min(1.45, raw)) * 100) / 100;
        }
        let pageZoomRoot = null;
        let pageZoomObserver = null;
        function isHelperNode(el) {
            if (!el || el.nodeType !== 1) return true;
            if (el.id && el.id.indexOf('nai') === 0) return true;
            if (el.hasAttribute('data-nai-zh-skip')) return true;
            return /(^|\s)(autocomplete-container|tag-detail-card|nai-settings-panel|nai-context-menu|nai-zh-toast)(\s|$)/.test(el.className || '');
        }
        function resolvePageZoomRoot() {
            if (pageZoomRoot && document.contains(pageZoomRoot)) return pageZoomRoot;
            pageZoomRoot = null;
            for (const selector of ['#__next', '#root', '#app']) {
                const el = document.querySelector(selector);
                if (el && !isHelperNode(el)) { pageZoomRoot = el; return el; }
            }
            const input = document.querySelector('.prompt-input-box-prompt, [class*="prompt-input-box"], [class*="prompt-input"]');
            if (input) {
                let node = input;
                while (node.parentElement && node.parentElement !== document.body) node = node.parentElement;
                if (node.parentElement === document.body && !isHelperNode(node)) { pageZoomRoot = node; return node; }
            }
            let best = null;
            let bestArea = 0;
            if (document.body) {
                for (const el of document.body.children) {
                    if (isHelperNode(el)) continue;
                    if (/^(SCRIPT|STYLE|LINK|META|TEMPLATE)$/.test(el.tagName)) continue;
                    const rect = el.getBoundingClientRect();
                    const area = rect.width * rect.height;
                    if (area > bestArea) { bestArea = area; best = el; }
                }
            }
            pageZoomRoot = best;
            return best;
        }
        function applyPageZoom() {
            if (Math.abs(uiScale - 1) < 0.005) {
                if (pageZoomRoot && document.contains(pageZoomRoot)) pageZoomRoot.style.removeProperty('zoom');
                return;
            }
            const root = resolvePageZoomRoot();
            if (root) root.style.zoom = String(uiScale);
            if (!pageZoomObserver && document.body) {
                pageZoomObserver = new MutationObserver(() => {
                    if (!pageZoomRoot || !document.contains(pageZoomRoot)) applyPageZoom();
                });
                pageZoomObserver.observe(document.body, { childList: true });
            }
        }
        function isWithinHelperNode(element) {
            let node = element;
            while (node && node.nodeType === 1) {
                if (isHelperNode(node)) return true;
                node = node.parentElement;
            }
            return false;
        }
        function readNativeFontPx() {
            for (const selector of NAI_NATIVE_FONT_CANDIDATES) {
                const element = document.querySelector(selector);
                if (!element || isWithinHelperNode(element)) continue;
                const size = parseFloat(getComputedStyle(element).fontSize);
                if (Number.isFinite(size) && size >= 8 && size <= 40) return size;
            }
            return 14;
        }
        function applyMenuFontUnit() {
            const root = document.documentElement;
            const unit = (nativeFontPx / 14) * fontScale;
            root.style.setProperty('--nai-font-unit', String(Math.round(unit * 1000) / 1000));
        }
        function markPageFont(element) {
            if (!element || element.nodeType !== 1) return;
            if (isWithinHelperNode(element)) return;
            if (element.hasAttribute('data-nai-font-orig')) return;
            const directText = Array.from(element.childNodes).some((child) => child.nodeType === 3 && String(child.nodeValue || '').trim());
            const role = element.getAttribute('role');
            const interactive = /^(BUTTON|A|INPUT|TEXTAREA|SELECT|LABEL)$/.test(element.tagName) || role === 'button' || role === 'menuitem';
            if (!directText && !interactive) return;
            let orig = '';
            try { orig = getComputedStyle(element).fontSize; } catch (_) { }
            if (!orig) return;
            element.setAttribute('data-nai-font-orig', orig);
            element.style.setProperty('font-size', `calc(${orig} * var(--nai-font-factor, 1))`, 'important');
        }
        function queuePageFontNodes(root) {
            if (!root || root.nodeType !== 1 || !document.contains(root)) return;
            if (pageFontPending.length > 2000) return;
            pageFontPending.push(root);
            schedulePageFontFlush();
        }
        function schedulePageFontFlush() {
            if (pageFontFrame || (!pageFontPending.length && !pageFontScanWalker)) return;
            pageFontFrame = requestAnimationFrame(flushPageFontWork);
        }
        function flushPageFontWork() {
            pageFontFrame = 0;
            let budget = 700;
            if (pageFontScanWalker) {
                while (budget > 0) {
                    const el = pageFontScanWalker.nextNode();
                    if (!el) { pageFontScanWalker = null; break; }
                    markPageFont(el);
                    budget--;
                }
            }
            while (budget > 0 && pageFontPending.length) {
                const root = pageFontPending.shift();
                if (!document.contains(root)) continue;
                if (!root.childElementCount) {
                    markPageFont(root);
                    budget--;
                    continue;
                }
                const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
                let el = root;
                while (el && budget > 0) {
                    markPageFont(el);
                    budget--;
                    el = walker.nextNode();
                }
                if (el) queuePageFontNodes(el);
            }
            if (pageFontScanWalker || pageFontPending.length) schedulePageFontFlush();
        }
        function applyPageFontScale() {
            const root = document.documentElement;
            root.style.setProperty('--nai-font-factor', String(Math.round(fontScale * 1000) / 1000));
            if (Math.abs(fontScale - 1) < 0.005) {
                if (pageFontObserver) { pageFontObserver.disconnect(); pageFontObserver = null; }
                pageFontPending = [];
                pageFontScanWalker = null;
                if (pageFontFrame) { cancelAnimationFrame(pageFontFrame); pageFontFrame = 0; }
                if (pageFontStyleEl) delete pageFontStyleEl.dataset.scanned;
                return;
            }
            if (!pageFontObserver) initPageFontObserver();
            if (pageFontStyleEl && !pageFontStyleEl.dataset.scanned) {
                pageFontStyleEl.dataset.scanned = '1';
                if (document.body) {
                    pageFontScanWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
                    schedulePageFontFlush();
                }
            }
        }
        function initPageFontObserver() {
            if (!document.body) return;
            if (!pageFontStyleEl) {
                pageFontStyleEl = document.createElement('style');
                pageFontStyleEl.setAttribute('data-nai-font-anchor', '1');
                (document.head || document.documentElement).appendChild(pageFontStyleEl);
            }
            if (pageFontObserver) return;
            pageFontObserver = new MutationObserver((mutations) => {
                if (Math.abs(fontScale - 1) < 0.005) return;
                for (const mutation of mutations) {
                    if (mutation.type !== 'childList') continue;
                    for (const node of mutation.addedNodes) {
                        if (node.nodeType === 1) queuePageFontNodes(node);
                    }
                }
            });
            pageFontObserver.observe(document.body, { childList: true, subtree: true });
        }
        function initFontSync() {
            nativeFontPx = readNativeFontPx();
            applyMenuFontUnit();
            applyPageFontScale();
            [400, 1200, 2600].forEach((delay) => setTimeout(() => {
                if (nativeFontPx === 14) nativeFontPx = readNativeFontPx();
                applyMenuFontUnit();
            }, delay));
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => {
                    nativeFontPx = readNativeFontPx();
                    applyMenuFontUnit();
                    applyPageFontScale();
                }, { once: true });
            }
        }
        function getHelperVersion() {
            try {
                if (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) {
                    return String(GM_info.script.version);
                }
            } catch (_) { }
            try {
                if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getManifest) {
                    return String(chrome.runtime.getManifest().version);
                }
            } catch (_) { }
            return '';
        }
        function splitTopLevelPrompt(text) {
            const parts = [];
            let depth = 0;
            let inRandom = false;
            let buffer = '';
            for (let i = 0; i < text.length; i++) {
                const char = text[i];
                if (char === '|' && text[i + 1] === '|') {
                    inRandom = !inRandom;
                    buffer += '||';
                    i++;
                    continue;
                }
                if (char === '{' || char === '[') depth++;
                else if (char === '}' || char === ']') depth = Math.max(0, depth - 1);
                if (char === ',' && depth === 0 && !inRandom) {
                    parts.push(buffer);
                    buffer = '';
                    continue;
                }
                buffer += char;
            }
            parts.push(buffer);
            return parts;
        }
        function promptSegmentWeight(segment) {
            const numeric = segment.match(/^([\d.]+)::/);
            if (numeric) {
                const value = Number.parseFloat(numeric[1]);
                if (Number.isFinite(value)) return value;
            }
            if (segment.startsWith('{')) return 1.1;
            return 1;
        }
        function promptSegmentKey(segment) {
            return segment
                .replace(/^[\d.]+::/, '')
                .replace(/::$/, '')
                .replace(/^\{/, '')
                .replace(/\}$/, '')
                .replace(/^\[/, '')
                .replace(/\]$/, '')
                .replace(/\s+/g, ' ')
                .trim()
                .toLowerCase();
        }
        function normalizePromptSegment(segment) {
            let text = segment.replace(/\s+/g, ' ').trim();
            if (!text) return '';
            text = text.replace(/\s*::\s*/g, '::');
            text = text.replace(/([([{])\s+/g, '$1');
            text = text.replace(/\s+([)\]}])/g, '$1');
            return text.replace(/\s+/g, ' ').trim();
        }
        function cleanupPromptText(text) {
            const source = String(text).replace(/\r\n?/g, '\n').replace(/，/g, ',');
            const keptLines = [];
            const positionByKey = new Map();
            let duplicates = 0;
            let tidy = 0;
            for (const rawLine of source.split('\n')) {
                const kept = [];
                for (const raw of splitTopLevelPrompt(rawLine)) {
                    const trimmed = raw.trim();
                    const segment = normalizePromptSegment(raw);
                    if (trimmed && segment !== trimmed) tidy++;
                    if (!segment) continue;
                    const key = promptSegmentKey(segment);
                    if (key && positionByKey.has(key)) {
                        duplicates++;
                        const position = positionByKey.get(key);
                        const owner = keptLines[position.line];
                        if (owner && promptSegmentWeight(segment) > promptSegmentWeight(owner[position.index])) {
                            owner[position.index] = segment;
                        }
                        continue;
                    }
                    if (key) positionByKey.set(key, { line: keptLines.length, index: kept.length });
                    kept.push(segment);
                }
                keptLines.push(kept.length ? kept : null);
            }
            if (source !== text) tidy++;
            while (keptLines.length && !keptLines[0]) keptLines.shift();
            while (keptLines.length && !keptLines[keptLines.length - 1]) keptLines.pop();
            const lineTexts = keptLines.map((segments) => (segments ? `${segments.join(', ')}, ` : ''));
            const body = lineTexts.join('\n');
            const hadTailComma = /,\s*$/.test(text.replace(/\s+$/, ''));
            return {
                text: body,
                body,
                duplicates,
                tidy,
                addedComma: Boolean(body) && !hadTailComma,
            };
        }
        let promptSelectorCache = '';
        function promptInputSelector() {
            if (!promptSelectorCache) {
                promptSelectorCache = [
                    '.prompt-input-box-prompt',
                    '.prompt-input-box-base-prompt',
                    '.prompt-input-box-negative-prompt',
                    '.prompt-input-box-undesired-content',
                    '[class*="character-prompt-input"]',
                ].join(',');
            }
            return promptSelectorCache;
        }
        function resolvePromptContainer(element) {
            const selector = promptInputSelector();
            if (!element) return null;
            if (element.nodeType === 1 && element.matches && element.matches(selector)) return element;
            const container = element.closest ? element.closest(selector) : null;
            return container || (element.nodeType === 1 ? element : null);
        }
        function findPromptInput() {
            const active = resolvePromptContainer(getActiveInputElement());
            if (active) return active;
            if (lastInput && document.contains(lastInput)) return resolvePromptContainer(lastInput);
            if (lastPromptContainer && document.contains(lastPromptContainer)) return lastPromptContainer;
            return document.querySelector(promptInputSelector());
        }
        function readPromptText(container) {
            if (!container) return '';
            const root = promptTextRoot(container);
            const lines = [];
            let buffer = '';
            const commit = () => { lines.push(buffer); buffer = ''; };
            const walk = (node) => {
                if (node.nodeType === 3) {
                    const pieces = node.nodeValue.replace(/\u00a0/g, ' ').split('\n');
                    for (let i = 0; i < pieces.length; i++) {
                        if (i) commit();
                        buffer += pieces[i];
                    }
                    return;
                }
                if (node.nodeType !== 1) return;
                if (node.tagName === 'BR') { commit(); return; }
                const block = /^(P|DIV|LI|BLOCKQUOTE|PRE|H[1-6])$/.test(node.tagName);
                if (block && buffer) commit();
                const startLines = lines.length;
                for (const child of Array.from(node.childNodes)) walk(child);
                if (block) {
                    if (buffer || lines.length === startLines) commit();
                }
            };
            for (const child of Array.from(root.childNodes)) walk(child);
            if (buffer) commit();
            while (lines.length && !lines[0].trim()) lines.shift();
            while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
            return lines.join('\n');
        }
        function promptTextRoot(container) {
            const inner = container.querySelector('[contenteditable="true"], .ProseMirror');
            return inner && inner !== container ? inner : container;
        }
        function writePromptText(container, text) {
            const root = promptTextRoot(container);
            const lines = String(text).replace(/\r\n?/g, '\n').split('\n');
            const blocks = Array.from(root.children).filter((el) => /^(P|DIV)$/.test(el.tagName));
            const blockTag = blocks.length ? blocks[0].tagName.toLowerCase() : 'p';
            if (!blocks.length) {
                root.textContent = text;
            } else {
                for (let i = 0; i < lines.length; i++) {
                    let block = blocks[i];
                    if (!block) {
                        block = document.createElement(blockTag);
                        root.appendChild(block);
                    }
                    block.textContent = '';
                    if (lines[i]) block.textContent = lines[i];
                    else block.appendChild(document.createElement('br'));
                }
                for (let i = lines.length; i < blocks.length; i++) {
                    blocks[i].remove();
                }
            }
            const last = root.lastElementChild || root;
            try {
                const range = document.createRange();
                range.selectNodeContents(last);
                range.collapse(false);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
            } catch (_) { }
            root.dispatchEvent(new Event('input', { bubbles: true }));
        }
        function runPromptCleanup() {
            const input = findPromptInput();
            if (!input) {
                naiZhToast(settingsText('先点一下提示词输入框', 'Click in the prompt field first'));
                return;
            }
            const before = readPromptText(input);
            if (!before.trim()) {
                naiZhToast(settingsText('提示词还是空的', 'The prompt is empty'));
                return;
            }
            const result = cleanupPromptText(before);
            if (!result.body) {
                naiZhToast(settingsText('提示词还是空的', 'The prompt is empty'));
                return;
            }
            if (result.text === before) {
                naiZhToast(settingsText('提示词已经很干净了', 'The prompt is already clean'));
                return;
            }
            writePromptText(input, result.text);
            if (!result.duplicates && !result.tidy) {
                naiZhToast(settingsText('已在结尾补上逗号', 'Added a trailing comma'));
                return;
            }
            const parts = [];
            if (result.duplicates) parts.push(settingsText(`移除 ${result.duplicates} 个重复标签`, `${result.duplicates} duplicate${result.duplicates > 1 ? 's' : ''} removed`));
            if (result.tidy) parts.push(settingsText(`整理 ${result.tidy} 处格式`, `${result.tidy} formatting fix${result.tidy > 1 ? 'es' : ''}`));
            if (result.addedComma) parts.push(settingsText('结尾补上逗号', 'trailing comma added'));
            naiZhToast(parts.length ? parts.join(settingsText('，', ', ')) : settingsText('提示词已整理', 'Prompt tidied'));
        }

        function translationsErrorText(message) {
            if (!message) return '';
            if (message === 'network') return settingsText('网络错误', 'Network error');
            if (message === 'timeout') return settingsText('请求超时', 'Request timed out');
            if (message === 'unknown') return settingsText('未知错误', 'Unknown error');
            if (message.startsWith('source-failed:')) {
                const name = message.slice('source-failed:'.length);
                return settingsText(`${name} 加载失败`, `${name} failed to load`);
            }
            if (message.startsWith('empty:')) {
                const name = message.slice('empty:'.length);
                return settingsText(`${name} 词库为空`, `${name} returned an empty dictionary`);
            }
            return message;
        }
        function renderSettingsPanel() {
            if (!settingsPanel) return;
            settingsPanel.querySelector('.nai-settings-title').textContent = settingsText('设置', 'Settings');
            settingsPanel.querySelector('.nai-settings-close').setAttribute('aria-label', settingsText('关闭', 'Close'));
            const body = settingsPanel.querySelector('.nai-settings-body');
            const scrollTop = body.scrollTop;
            const count = translations.size;
            const countLabel = settingsText(
                `${count.toLocaleString('en-US')} 词条`,
                `${count.toLocaleString('en-US')} entries`,
            );
            const err = translationsError
                ? `<div class="nai-settings-note">${settingsText('词库：', 'Dictionary: ')}${escapeSuggestionHtml(translationsErrorText(translationsError))}</div>`
                : '';
            const helperVersion = getHelperVersion();
            const versionLabel = helperVersion ? `v${escapeSuggestionHtml(helperVersion)}` : '—';
            const buildLabel = (() => {
                try {
                    if (typeof GM_info === 'object' && GM_info && GM_info.script) return 'Userscript';
                } catch (_) { }
                return 'Extension';
            })();
            const keyRow = (keys, label) => `<div class="nai-settings-key-row">${keys.map((key) => `<kbd>${escapeSuggestionHtml(key)}</kbd>`).join('')}<span class="nai-settings-key-label">${escapeSuggestionHtml(label)}</span></div>`;
            const showZhSuggest = isChineseLocale;
            const uiScalePercent = Math.max(UI_SCALE_MIN, Math.min(UI_SCALE_MAX, Math.round(uiScale * 100)));
            const uiScaleRange = (value) => {
                const fill = Math.round(((value - UI_SCALE_MIN) / (UI_SCALE_MAX - UI_SCALE_MIN)) * 100);
                const defaultFill = Math.round(((UI_SCALE_DEFAULT - UI_SCALE_MIN) / (UI_SCALE_MAX - UI_SCALE_MIN)) * 100);
                return `<div class="nai-settings-range"><div class="nai-range" style="--nai-range-fill:${fill}%;--nai-range-default:${defaultFill}%">`
                    + `<div class="nai-range-rail"><div class="nai-range-fill"></div><i class="nai-range-default" aria-hidden="true"></i><span class="nai-range-knob"></span></div>`
                    + `<input type="range" data-setting="ui-scale" min="${UI_SCALE_MIN}" max="${UI_SCALE_MAX}" step="5" value="${value}" aria-label="${escapeSuggestionHtml(settingsText('网页大小', 'Page zoom'))}"></div>`
                    + `<span class="nai-settings-range-value" data-role="ui-scale-value">${value}%</span></div>`;
            };
            const fontScalePercent = Math.max(FONT_SCALE_MIN, Math.min(FONT_SCALE_MAX, Math.round(fontScale * 100)));
            const fontScaleRange = (value) => {
                const fill = Math.round(((value - FONT_SCALE_MIN) / (FONT_SCALE_MAX - FONT_SCALE_MIN)) * 100);
                const defaultFill = Math.round(((FONT_SCALE_DEFAULT - FONT_SCALE_MIN) / (FONT_SCALE_MAX - FONT_SCALE_MIN)) * 100);
                return `<div class="nai-settings-range"><div class="nai-range" style="--nai-range-fill:${fill}%;--nai-range-default:${defaultFill}%">`
                    + `<div class="nai-range-rail"><div class="nai-range-fill"></div><i class="nai-range-default" aria-hidden="true"></i><span class="nai-range-knob"></span></div>`
                    + `<input type="range" data-setting="font-scale" min="${FONT_SCALE_MIN}" max="${FONT_SCALE_MAX}" step="5" value="${value}" aria-label="${escapeSuggestionHtml(settingsText('字体大小', 'Font size'))}"></div>`
                    + `<span class="nai-settings-range-value" data-role="font-scale-value">${value}%</span></div>`;
            };
            const pluginOpacityPercent = Math.max(UI_OPACITY_MIN, Math.min(UI_OPACITY_MAX, Math.round(pluginOpacity * 100)));
            const pluginOpacityRange = (value) => {
                const fill = Math.round(((value - UI_OPACITY_MIN) / (UI_OPACITY_MAX - UI_OPACITY_MIN)) * 100);
                const defaultFill = Math.round(((UI_OPACITY_DEFAULT - UI_OPACITY_MIN) / (UI_OPACITY_MAX - UI_OPACITY_MIN)) * 100);
                return `<div class="nai-settings-range"><div class="nai-range" style="--nai-range-fill:${fill}%;--nai-range-default:${defaultFill}%">`
                    + `<div class="nai-range-rail"><div class="nai-range-fill"></div><i class="nai-range-default" aria-hidden="true"></i><span class="nai-range-knob"></span></div>`
                    + `<input type="range" data-setting="ui-opacity" min="${UI_OPACITY_MIN}" max="${UI_OPACITY_MAX}" step="5" value="${value}" aria-label="${escapeSuggestionHtml(settingsText('界面透明度', 'Interface opacity'))}"></div>`
                    + `<span class="nai-settings-range-value" data-role="ui-opacity-value">${value}%</span></div>`;
            };
            const generalContent = [
                settingsRow(settingsText('界面语言', 'Interface language'), settingsText('网页与助手界面同步切换', 'Changes the language of the page and the helper'), `<select class="nai-settings-select" data-setting="locale"><option value="zh"${currentLocale === 'zh' ? ' selected' : ''}>中文</option><option value="en"${currentLocale === 'en' ? ' selected' : ''}>English</option></select>`, LANGUAGE_ICON_SVG),
                settingsRow(settingsText('网页大小', 'Page zoom'), settingsText('拖动缩放网页，默认 100%', 'Drag to zoom · default 100%'), uiScaleRange(uiScalePercent), ZOOM_ICON_SVG),
                settingsRow(settingsText('字体大小', 'Font size'), settingsText('网页与菜单文字同步缩放，默认 100%', 'Resizes page and menu text together · default 100%'), fontScaleRange(fontScalePercent), FONT_ICON_SVG),
                settingsRow(settingsText('界面透明度', 'Interface opacity'), settingsText('仅调整助手界面，不影响网页', 'Applies to helper UI only · leaves the page unchanged'), pluginOpacityRange(pluginOpacityPercent), OPACITY_ICON_SVG),
                settingsRow(settingsText('浮窗动画', 'Popup animations'), settingsText('过渡动画会略微增加性能开销', 'Smoother animations · slightly higher CPU use'), settingsSwitch('float-anim', floatAnimEnabled, settingsText('浮窗动画', 'Popup animations')), MOTION_ICON_SVG),
            ].join('');
            const promptContent = [
                settingsRow(settingsText('插入后自动格式化', 'Auto-format after insert'), settingsText('插入标签后补逗号、去掉多余空格', 'Adds the missing comma and trims stray spaces'), settingsSwitch('autoformat', autoFormatEnabled, settingsText('插入后自动格式化', 'Auto-format after insert')), AUTO_FORMAT_ICON_SVG),
                settingsRow(settingsText('标签彩色高亮', 'Colored tag highlight'), settingsText('提示词框里的标签按类型显示不同颜色', 'Colors tags in the prompt box by category'), settingsSwitch('prompt-color', promptColorEnabled, settingsText('标签彩色高亮', 'Colored tag highlight')), COLOR_ICON_SVG),
                settingsRow(settingsText('清理提示词', 'Clean up the prompt'), settingsText('去掉重复、多余空格和空片段，结尾补逗号；空行原样保留', 'Drops duplicate tags, stray spaces and empty segments, then adds a trailing comma; blank lines stay as they are'), `<button class="nai-settings-action" type="button" data-action="cleanup-prompt">${settingsText('清理', 'Clean')}</button>`, CLEANUP_ICON_SVG),
                showZhSuggest
                    ? settingsRow(
                        settingsText('中文提示词联想', 'Chinese tag search'),
                        settingsText('关闭后只按英文匹配', 'Turn off to match English only'),
                        settingsSwitch('zh-suggest', zhSuggestEnabled, settingsText('中文提示词联想', 'Chinese tag search')),
                        CLOUD_ICON_SVG
                    )
                    : '',
            ].join('');
            const keysContent = `<div class="nai-settings-keys">
                    ${keyRow(['Ctrl', '↑', '↓'], settingsText('标签权重 ±0.05', 'Tag weight ±0.05'))}
                    ${keyRow(['Ctrl', '←', '→'], settingsText('左右移动标签', 'Move the tag left or right'))}
                    ${keyRow(['Tab', 'Enter'], settingsText('插入选中的标签', 'Insert the highlighted tag'))}
                    ${keyRow(['↑', '↓', '←', '→'], settingsText('在建议列表里选择', 'Browse suggestions'))}
                    ${keyRow(['Esc'], settingsText('关闭浮层或面板', 'Close the popup or this panel'))}
                    ${keyRow(['Ctrl', settingsText('左键', 'Click')], settingsText('打开 Danbooru 词条', 'Open the tag on Danbooru'))}
                </div>`;
            body.innerHTML = [
                settingsSection('', '', generalContent),
                settingsSection('', '', promptContent),
                settingsSection('shortcuts', settingsText('快捷键', 'Shortcuts'), keysContent, settingsText('6 项', '6 keys')),
                err,
                `<div class="nai-settings-foot"><span>${settingsText('修改后立即生效并自动保存', 'Changes apply instantly and are saved automatically')}</span><span>${countLabel} · NovelAI Helper ${versionLabel} · ${buildLabel}</span></div>`,
            ].join('');
            body.scrollTop = scrollTop;
        }
        function fitReversePanelToContent() {
            if (!reversePanel || !reversePanel.classList.contains('is-open')) return;
            reversePanel.style.height = '';
            placeFloatingPanel(reversePanel);
        }
        function renderReversePanel() {
            if (!reversePanel) return;
            reversePanel.querySelector('.nai-settings-title').textContent = settingsText('图片反推标签', 'Reverse image tags');
            reversePanel.querySelector('.nai-settings-close').setAttribute('aria-label', settingsText('关闭', 'Close'));
            const body = reversePanel.querySelector('.nai-settings-body');
            const scrollTop = body.scrollTop;
            const tabsHtml = `<div class="nai-workbench-tabs">${REVERSE_TABS.map((tab) => {
                const label = tab === 'reverse' ? settingsText('反推', 'Reverse') : settingsText('历史', 'History');
                return `<button class="nai-workbench-tab${reverseTab === tab ? ' is-active' : ''}" type="button" data-tab="${tab}" aria-pressed="${reverseTab === tab}">${escapeSuggestionHtml(label)}</button>`;
            }).join('')}</div>`;
            let contentHtml = '';
            if (reverseTab === 'history') {
                contentHtml = renderHistoryTabHtml();
            } else {
                contentHtml = renderReverseTabHtml();
            }
            body.innerHTML = `${tabsHtml}<div class="nai-workbench-view">${contentHtml}</div>`;
            body.scrollTop = scrollTop;
            if (reverseTab === 'history') restoreHistorySearchFocus(body);
            fitReversePanelToContent();
        }
        function renderReverseTabHtml() {
            const reversePreviewHtml = reversePreview
                ? `<img class="nai-reverse-thumb" src="${escapeSuggestionHtml(reversePreview)}" alt="">`
                : `<span class="nai-reverse-placeholder">${escapeSuggestionHtml(settingsText('拖入图片或点击选择', 'Drop an image or click to browse'))}</span>`;
            const reverseStatusHtml = reverseStatus === 'error'
                ? `<span class="nai-reverse-status is-error">${escapeSuggestionHtml(reverseMessage)}</span>`
                : reverseStatus === 'done' && !reverseTags.length
                    ? `<span class="nai-reverse-status">${escapeSuggestionHtml(settingsText('没有识别到标签，换个图片试试', 'No tags found. Try another image.'))}</span>`
                    : '';
            const reverseTagsHtml = reverseTags.length
                ? `<div class="nai-reverse-tags">${reverseTags.map((tag) => {
                    const selected = reverseSelected.has(tag.label);
                    const pct = Math.round(tag.confidence * 100);
                    return `<button class="nai-reverse-tag${selected ? ' is-selected' : ''}" type="button" data-tag="${escapeSuggestionHtml(tag.label)}" aria-pressed="${selected}"><span class="nai-reverse-tag-name">${escapeSuggestionHtml(tag.label)}</span>${tag.confidence ? `<span class="nai-reverse-tag-score">${pct}%</span>` : ''}</button>`;
                }).join('')}</div>`
                : '';
            const reverseActionsHtml = reverseTags.length
                ? `<div class="nai-reverse-actions"><button class="nai-settings-action" type="button" data-action="reverse-copy"${reverseSelected.size ? '' : ' disabled'}>${escapeSuggestionHtml(settingsText('复制', 'Copy'))}</button></div>`
                : '';
            let reverseNsfwHtml = '';
            if (nsfwStatus === 'done' && nsfwResult) {
                const pct = (value) => Math.max(0, Math.min(100, Math.round((Number(value) || 0) * 100)));
                const ratingZh = { general: '常规', sensitive: '敏感', questionable: '存疑', explicit: '露骨' };
                const ratingText = (label) => isChineseLocale && ratingZh[label] ? ratingZh[label] : label;
                reverseNsfwHtml = `<div class="nai-nsfw">
                    <div class="nai-ratings-lead">${escapeSuggestionHtml(ratingText(nsfwResult.label))}</div>
                    <div class="nai-ratings-lead-track"><div class="nai-ratings-lead-fill" style="width:${pct(nsfwResult.confidences[0].confidence)}%"></div></div>
                    <div class="nai-ratings-rows">${nsfwResult.confidences.map((item) => {
                        const value = pct(item.confidence);
                        return `<div class="nai-ratings-row"><span class="nai-ratings-label">${escapeSuggestionHtml(ratingText(item.label))}</span><span class="nai-ratings-value">${value}%</span><div class="nai-ratings-track"><div class="nai-ratings-fill" style="width:${value}%"></div></div></div>`;
                    }).join('')}</div>
                </div>`;
            }
            return `<div class="nai-reverse">
                <button class="nai-reverse-drop${reverseImage ? ' has-image' : ''}" type="button" data-action="reverse-pick">${reversePreviewHtml}</button>
                <input type="file" accept="image/*" class="nai-reverse-file" hidden>
                <div class="nai-reverse-meta"><span class="nai-reverse-name">${reverseImage ? escapeSuggestionHtml(reverseName) : escapeSuggestionHtml(settingsText('等待选择图片', 'No image selected'))}</span>${reverseImage ? `<button class="nai-reverse-clear" type="button" data-action="reverse-clear">${escapeSuggestionHtml(settingsText('清除', 'Clear'))}</button>` : ''}</div>
                <button class="nai-settings-action nai-reverse-start" type="button" data-action="reverse-start"${reverseImage && reverseStatus !== 'running' ? '' : ' disabled'}>${escapeSuggestionHtml(reverseStatus === 'running' ? settingsText('正在识别…', 'Detecting…') : settingsText('开始反推', 'Detect tags'))}</button>
                ${reverseStatusHtml}
                ${reverseTagsHtml}
                ${reverseNsfwHtml}
                ${reverseActionsHtml}
            </div>`;
        }
        function historyListHtml() {
            const items = loadReverseHistory();
            const query = historyQuery.trim().toLowerCase();
            const filtered = items.filter((item) => {
                if (historyFavOnly && !item.fav) return false;
                if (!query) return true;
                const tagText = historyEntryTags(item).map((tag) => tag.label).join(' ').toLowerCase();
                return tagText.includes(query) || String(item.rating || '').toLowerCase().includes(query) || String(item.name || '').toLowerCase().includes(query);
            });
            if (!filtered.length) {
                const empty = items.length ? (isChineseLocale ? '没有匹配的记录' : 'No matching records') : settingsText('还没有反推记录，先识别一张图片吧', 'No history yet. Detect an image first.');
                return `<div class="nai-history-empty">${escapeSuggestionHtml(empty)}</div>`;
            }
            const ratingZh = { general: '常规', sensitive: '敏感', questionable: '存疑', explicit: '露骨' };
            return `<div class="nai-history-list">${filtered.map((item) => {
                const thumb = item.preview ? `<img class="nai-history-thumb" src="${escapeSuggestionHtml(item.preview)}" alt="">` : `<span class="nai-history-thumb nai-history-thumb-empty"></span>`;
                const ratingLabel = item.rating ? (isChineseLocale && ratingZh[item.rating] ? ratingZh[item.rating] : item.rating) : '';
                const date = new Date(item.createdAt || Date.now());
                const dateText = `${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
                const tagPreview = historyEntryTags(item).slice(0, 4).map((tag) => tag.label).join(', ');
                return `<div class="nai-history-item" data-id="${escapeSuggestionHtml(item.id)}">
                    ${thumb}
                    <div class="nai-history-info">
                        <div class="nai-history-line"><span class="nai-history-date">${dateText}</span>${ratingLabel ? `<span class="nai-history-rating">${escapeSuggestionHtml(ratingLabel)}</span>` : ''}</div>
                        <div class="nai-history-tags">${escapeSuggestionHtml(tagPreview)}</div>
                    </div>
                    <button class="nai-history-fav${item.fav ? ' is-fav' : ''}" type="button" data-action="history-fav" title="${escapeSuggestionHtml(settingsText('收藏', 'Add to favorites'))}">${item.fav ? STAR_SVG : '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2zm0 4.2L9.8 9.3l-3.6.5 2.6 2.5-.6 3.6 3.2-1.7 3.2 1.7-.6-3.6 2.6-2.5-3.6-.5L12 6.2z"/></svg>'}</button>
                    <button class="nai-history-del" type="button" data-action="history-del" title="${escapeSuggestionHtml(settingsText('删除', 'Delete'))}">${CROSS_SVG}</button>
                </div>`;
            }).join('')}</div>`;
        }
        function renderHistoryTabHtml() {
            const count = loadReverseHistory().length;
            return `<div class="nai-history">
                <div class="nai-history-tools">
                    <input type="text" class="nai-history-search" value="${escapeSuggestionHtml(historyQuery)}" placeholder="${escapeSuggestionHtml(settingsText('搜索标签或评级', 'Search tags or ratings'))}" aria-label="${escapeSuggestionHtml(settingsText('搜索标签或评级', 'Search tags or ratings'))}">
                    <button class="nai-history-favfilter${historyFavOnly ? ' is-active' : ''}" type="button" data-action="history-favfilter" title="${escapeSuggestionHtml(settingsText('只看收藏', 'Favorites only'))}">${STAR_SVG}</button>
                </div>
                ${historyListHtml()}
                ${count ? `<button class="nai-settings-action nai-history-clear" type="button" data-action="history-clear">${escapeSuggestionHtml(settingsText('清空历史', 'Clear history'))}</button>` : ''}
            </div>`;
        }
        let historySearchFocused = false;
        let historySearchCaret = 0;
        function restoreHistorySearchFocus(body) {
            if (!historySearchFocused) return;
            const input = body.querySelector('.nai-history-search');
            if (!input) return;
            input.focus();
            try { input.setSelectionRange(historySearchCaret, historySearchCaret); } catch (_) { }
        }
        function refreshHistoryList() {
            if (!reversePanel || reverseTab !== 'history') return;
            const list = reversePanel.querySelector('.nai-history-list, .nai-history-empty');
            if (!list) { renderReversePanel(); return; }
            const holder = document.createElement('div');
            holder.innerHTML = historyListHtml();
            const replacement = holder.firstElementChild;
            if (replacement) list.replaceWith(replacement);
        }
        function applyUiLanguage(locale) {
            currentLocale = locale === 'en' ? 'en' : 'zh';
            isChineseLocale = currentLocale === 'zh';
            zhSuggestEnabled = zhSuggestUserPref === null ? isChineseLocale : zhSuggestUserPref;
            writeStoredLocale(currentLocale);
            try {
                document.documentElement.dataset.naiLocale = currentLocale;
                document.dispatchEvent(new CustomEvent('nai-ui-language-change', { detail: { locale: currentLocale } }));
            } catch (_) { }
            naiZhSetEnabled(isChineseLocale, { silent: true });
            hidePopup();
            renderSettingsPanel();
            renderReversePanel();
            refreshPopupAfterFavoriteChange();
            try { hideTagDetail(true); } catch (_) { }
            try { refreshTranslationView(); } catch (_) { }
            try {
                updateHeaderMenuIcon();
                for (const [fab, feature] of [[settingsFab, 'settings'], [reverseFab, 'reverse'], [historyFab, 'history']]) {
                    if (!fab) continue;
                    const text = feature === 'reverse'
                        ? (isChineseLocale ? '图片反推标签' : 'Reverse image tags')
                        : feature === 'history'
                            ? (isChineseLocale ? '历史管理' : 'History manager')
                            : (isChineseLocale ? '设置' : 'Settings');
                    fab.setAttribute('aria-label', text);
                    fab.title = text;
                }
            } catch (_) { }
        }
        function onSettingsPanelChange(event) {
            const select = event.target.closest('select[data-setting="locale"]');
            if (select) {
                applyUiLanguage(select.value);
                return;
            }
            const file = event.target.closest('input.nai-reverse-file');
            if (file) {
                const picked = file.files && file.files[0];
                if (picked) acceptReverseImage(picked);
                file.value = '';
            }
        }
        function onSettingsPanelInput(event) {
            const historySearch = event.target.closest('input.nai-history-search');
            if (historySearch) {
                historyQuery = historySearch.value;
                historySearchFocused = true;
                try { historySearchCaret = historySearch.selectionStart; } catch (_) { }
                refreshHistoryList();
                return;
            }
            const range = event.target.closest('input[type="range"][data-setting="ui-scale"]');
            if (range) {
                const raw = Number(range.value);
                if (!Number.isFinite(raw)) return;
                const percent = Math.max(UI_SCALE_MIN, Math.min(UI_SCALE_MAX, raw));
                uiScale = Math.round(percent) / 100;
                const fill = Math.round(((percent - UI_SCALE_MIN) / (UI_SCALE_MAX - UI_SCALE_MIN)) * 100);
                const track = range.closest('.nai-range');
                if (track) track.style.setProperty('--nai-range-fill', `${fill}%`);
                const valueLabel = settingsPanel && settingsPanel.querySelector('[data-role="ui-scale-value"]');
                if (valueLabel) valueLabel.textContent = `${Math.round(percent)}%`;
                try { GM_setValue(UI_SCALE_KEY, uiScale); } catch (_) { }
                applyPageZoom();
                return;
            }
            const opacityRange = event.target.closest('input[type="range"][data-setting="ui-opacity"]');
            if (opacityRange) {
                const percent = setPluginOpacity(opacityRange.value);
                const fill = Math.round(((percent - UI_OPACITY_MIN) / (UI_OPACITY_MAX - UI_OPACITY_MIN)) * 100);
                const track = opacityRange.closest('.nai-range');
                if (track) track.style.setProperty('--nai-range-fill', `${fill}%`);
                const valueLabel = settingsPanel && settingsPanel.querySelector('[data-role="ui-opacity-value"]');
                if (valueLabel) valueLabel.textContent = `${percent}%`;
                return;
            }
            const fontRange = event.target.closest('input[type="range"][data-setting="font-scale"]');
            if (!fontRange) return;
            const rawFont = Number(fontRange.value);
            if (!Number.isFinite(rawFont)) return;
            const fontPercent = Math.max(FONT_SCALE_MIN, Math.min(FONT_SCALE_MAX, rawFont));
            fontScale = Math.round(fontPercent) / 100;
            const fontFill = Math.round(((fontPercent - FONT_SCALE_MIN) / (FONT_SCALE_MAX - FONT_SCALE_MIN)) * 100);
            const fontTrack = fontRange.closest('.nai-range');
            if (fontTrack) fontTrack.style.setProperty('--nai-range-fill', `${fontFill}%`);
            const fontValueLabel = settingsPanel && settingsPanel.querySelector('[data-role="font-scale-value"]');
            if (fontValueLabel) fontValueLabel.textContent = `${Math.round(fontPercent)}%`;
            try { GM_setValue(FONT_SCALE_KEY, fontScale); } catch (_) { }
            applyMenuFontUnit();
            applyPageFontScale();
        }
        function closeSettingsPanel() {
            if (!settingsPanel) return;
            const wasOpen = settingsPanel.classList.contains('is-open');
            cancelFloatAnim(settingsPanel);
            settingsPanel.classList.remove('is-open');
            if (wasOpen) beginFloatClose(settingsPanel, () => settingsPanel.classList.remove('is-closing'), headerMenuOrigin());
            panelBallDock.settings = null;
            if (activeFeature === 'settings') activeFeature = null;
            menuExpanded = false;
            syncHeaderMenuActive();
        }
        function clampSettingsPanelToViewport() {
            if (!settingsPanel || !settingsPanel.classList.contains('is-open')) return;
            const rect = settingsPanel.getBoundingClientRect();
            const maxLeft = Math.max(8, innerWidth - settingsPanel.offsetWidth - 8);
            const maxTop = Math.max(8, innerHeight - settingsPanel.offsetHeight - 8);
            const left = clampHeaderMenu(rect.left, 8, maxLeft);
            const top = clampHeaderMenu(rect.top, 8, maxTop);
            if (Math.round(left) !== Math.round(rect.left)) settingsPanel.style.left = `${Math.round(left)}px`;
            if (Math.round(top) !== Math.round(rect.top)) settingsPanel.style.top = `${Math.round(top)}px`;
        }
        function onSettingsPanelClick(event) {
            if (event.target.closest('.nai-settings-close')) {
                if (event.currentTarget === reversePanel) closeReversePanel();
                else closeSettingsPanel();
                return;
            }
            const tab = event.target.closest('.nai-workbench-tab');
            if (tab) {
                if (REVERSE_TABS.indexOf(tab.dataset.tab) < 0) return;
                reverseTab = tab.dataset.tab;
                historySearchFocused = false;
                activeFeature = reverseTab === 'history' ? 'history' : 'reverse';
                renderReversePanel();
                syncHeaderMenuActive();
                return;
            }
            const historyItem = event.target.closest('.nai-history-item');
            if (historyItem && !event.target.closest('[data-action]')) {
                loadHistoryEntry(historyItem.dataset.id);
                return;
            }
            const fold = event.target.closest('[data-fold]');
            if (fold) {
                toggleSectionFold(fold.dataset.fold);
                renderSettingsPanel();
                clampSettingsPanelToViewport();
                return;
            }
            const sw = event.target.closest('.nai-settings-switch');
            if (sw) {
                if (sw.disabled) return;
                const key = sw.dataset.setting;
                if (key === 'autoformat') {
                    autoFormatEnabled = !autoFormatEnabled;
                    try { GM_setValue(AUTOFORMAT_KEY, autoFormatEnabled); } catch (_) { }
                } else if (key === 'zh-suggest') {
                    zhSuggestEnabled = !zhSuggestEnabled;
                    zhSuggestUserPref = zhSuggestEnabled;
                    try { GM_setValue(ZH_SUGGEST_KEY, zhSuggestEnabled); } catch (_) { }
                } else if (key === 'prompt-color') {
                    promptColorEnabled = !promptColorEnabled;
                    try { GM_setValue(PROMPT_COLOR_KEY, promptColorEnabled); } catch (_) { }
                    try { globalThis.__NAI_REFRESH_PROMPT_COLORS__?.(); } catch (_) { }
                } else if (key === 'float-anim') {
                    setFloatAnimEnabled(!floatAnimEnabled);
                } else return;
                renderSettingsPanel();
                return;
            }
            const tagChip = event.target.closest('[data-tag]');
            if (tagChip && tagChip.classList.contains('nai-reverse-tag')) {
                const label = tagChip.dataset.tag;
                if (reverseSelected.has(label)) reverseSelected.delete(label);
                else reverseSelected.add(label);
                tagChip.classList.toggle('is-selected', reverseSelected.has(label));
                tagChip.setAttribute('aria-pressed', reverseSelected.has(label) ? 'true' : 'false');
                const copyButton = event.currentTarget && event.currentTarget.querySelector('[data-action="reverse-copy"]');
                if (copyButton) copyButton.disabled = reverseSelected.size === 0;
                return;
            }
            const action = event.target.closest('[data-action]');
            if (!action) return;
            const name = action.dataset.action;
            if (name === 'cleanup-prompt') {
                runPromptCleanup();
            } else if (name === 'reverse-pick') {
                const file = event.currentTarget && event.currentTarget.querySelector('input.nai-reverse-file');
                if (file) file.click();
            } else if (name === 'reverse-clear') {
                reverseImage = null;
                reverseUploadDataUrl = '';
                reversePreview = '';
                reverseName = '';
                reverseTags = [];
                reverseSelected = new Set();
                reverseStatus = 'idle';
                reverseMessage = '';
                nsfwStatus = 'idle';
                nsfwResult = null;
                renderReversePanel();
            } else if (name === 'reverse-start') {
                runReverseDetection();
            } else if (name === 'reverse-copy') {
                copyReverseTags(action);
            } else if (name === 'history-fav') {
                const itemEl = action.closest('.nai-history-item');
                const entry = itemEl && loadReverseHistory().find((item) => item.id === itemEl.dataset.id);
                if (entry) {
                    entry.fav = !entry.fav;
                    saveReverseHistory();
                    action.classList.toggle('is-fav', entry.fav);
                    action.innerHTML = entry.fav ? STAR_SVG : '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2zm0 4.2L9.8 9.3l-3.6.5 2.6 2.5-.6 3.6 3.2-1.7 3.2 1.7-.6-3.6 2.6-2.5-3.6-.5L12 6.2z"/></svg>';
                    if (historyFavOnly && !entry.fav) refreshHistoryList();
                }
            } else if (name === 'history-del') {
                const itemEl = action.closest('.nai-history-item');
                if (itemEl) {
                    reverseHistory = loadReverseHistory().filter((item) => item.id !== itemEl.dataset.id);
                    saveReverseHistory();
                    refreshHistoryList();
                }
            } else if (name === 'history-favfilter') {
                historyFavOnly = !historyFavOnly;
                renderReversePanel();
            } else if (name === 'history-clear') {
                if (typeof confirm !== 'function' || confirm(settingsText('确定清空全部反推历史？此操作不可撤销。', 'Clear all reverse history? This cannot be undone.'))) {
                    reverseHistory = [];
                    saveReverseHistory();
                    renderReversePanel();
                }
            }
        }
        function getSettingsPanel() {
            if (settingsPanel) return settingsPanel;
            settingsPanel = document.createElement('div');
            settingsPanel.className = 'nai-settings-panel';
            settingsPanel.setAttribute('data-nai-zh-skip', '');
            settingsPanel.innerHTML = `<div class="nai-settings-head"><span class="nai-settings-title">${settingsText('设置', 'Settings')}</span><button class="nai-settings-close" type="button" aria-label="${settingsText('关闭', 'Close')}">×</button></div><div class="nai-settings-body"></div>`;
            document.body.appendChild(settingsPanel);
            attachPanelDrag(settingsPanel);
            try { applyNovelAiPopupTheme(settingsPanel); } catch (_) { }
            settingsPanel.style.setProperty('--nai-pn', String(settingsPanelScale()));
            settingsPanel.addEventListener('click', onSettingsPanelClick);
            settingsPanel.addEventListener('change', onSettingsPanelChange);
            settingsPanel.addEventListener('input', onSettingsPanelInput);
            settingsPanel.addEventListener('dragover', (event) => {
                if (!event.target.closest('.nai-reverse-drop')) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = 'copy';
                event.target.closest('.nai-reverse-drop').classList.add('is-dragover');
            });
            settingsPanel.addEventListener('dragleave', (event) => {
                const drop = event.target.closest && event.target.closest('.nai-reverse-drop');
                if (drop) drop.classList.remove('is-dragover');
            });
            settingsPanel.addEventListener('drop', (event) => {
                const drop = event.target.closest && event.target.closest('.nai-reverse-drop');
                if (!drop) return;
                event.preventDefault();
                drop.classList.remove('is-dragover');
                const file = event.dataTransfer.files && event.dataTransfer.files[0];
                if (file) acceptReverseImage(file);
            });
            document.addEventListener('pointerdown', (event) => {
                if (!settingsPanel.classList.contains('is-open')) return;
                const target = event.target;
                if (!target || settingsPanel.contains(target)) return;
                if (headerMenuButton && headerMenuButton.contains(target)) return;
                if (reverseFab && reverseFab.contains(target)) return;
                if (settingsFab && settingsFab.contains(target)) return;
                closeSettingsPanel();
            }, true);
            renderSettingsPanel();
            return settingsPanel;
        }
        function getReversePanel() {
            if (reversePanel) return reversePanel;
            reversePanel = document.createElement('div');
            reversePanel.className = 'nai-settings-panel nai-reverse-panel';
            reversePanel.setAttribute('data-nai-zh-skip', '');
            reversePanel.innerHTML = `<div class="nai-settings-head"><span class="nai-settings-title">${settingsText('图片反推标签', 'Reverse image tags')}</span><button class="nai-settings-close" type="button" aria-label="${settingsText('关闭', 'Close')}">×</button></div><div class="nai-settings-body"></div>`;
            document.body.appendChild(reversePanel);
            attachPanelDrag(reversePanel);
            try { applyNovelAiPopupTheme(reversePanel); } catch (_) { }
            reversePanel.style.setProperty('--nai-pn', String(settingsPanelScale()));
            reversePanel.addEventListener('click', onSettingsPanelClick);
            reversePanel.addEventListener('change', onSettingsPanelChange);
            reversePanel.addEventListener('input', onSettingsPanelInput);
            reversePanel.addEventListener('dragover', (event) => {
                if (!event.target.closest('.nai-reverse-drop')) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = 'copy';
                event.target.closest('.nai-reverse-drop').classList.add('is-dragover');
            });
            reversePanel.addEventListener('dragleave', (event) => {
                const drop = event.target.closest && event.target.closest('.nai-reverse-drop');
                if (drop) drop.classList.remove('is-dragover');
            });
            reversePanel.addEventListener('drop', (event) => {
                const drop = event.target.closest && event.target.closest('.nai-reverse-drop');
                if (!drop) return;
                event.preventDefault();
                drop.classList.remove('is-dragover');
                const file = event.dataTransfer.files && event.dataTransfer.files[0];
                if (file) acceptReverseImage(file);
            });
            document.addEventListener('pointerdown', (event) => {
                if (!reversePanel.classList.contains('is-open')) return;
                const target = event.target;
                if (!target || reversePanel.contains(target)) return;
                if (reverseFab && reverseFab.contains(target)) return;
                if (settingsFab && settingsFab.contains(target)) return;
                if (headerMenuButton && headerMenuButton.contains(target)) return;
                closeReversePanel();
            }, true);
            renderReversePanel();
            return reversePanel;
        }
        function closeReversePanel() {
            if (!reversePanel) return;
            const wasOpen = reversePanel.classList.contains('is-open');
            cancelFloatAnim(reversePanel);
            reversePanel.classList.remove('is-open');
            if (wasOpen) beginFloatClose(reversePanel, () => reversePanel.classList.remove('is-closing'), headerMenuOrigin());
            panelBallDock.reverse = null;
            if (activeFeature === 'reverse') activeFeature = null;
            menuExpanded = false;
            syncHeaderMenuActive();
        }
        function openReversePanel(tab) {
            const panel = getReversePanel();
            if (panel.classList.contains('is-open')) {
                if (reverseTab === tab) {
                    closeReversePanel();
                    return;
                }
                reverseTab = tab;
                activeFeature = 'reverse';
                renderReversePanel();
                fitReversePanelToContent();
                syncHeaderMenuActive();
                return;
            }
            reverseTab = tab;
            panel.style.setProperty('--nai-pn', String(settingsPanelScale()));
            try { applyNovelAiPopupTheme(panel); } catch (_) { }
            try { applyFabAccent(true); } catch (_) { }
            try { hidePopup(); } catch (_) { }
            closeSettingsPanel();
            try { if (historyManagerOpen()) historyManager().close(); } catch (_) { }
            activeFeature = 'reverse';
            menuExpanded = false;
            renderReversePanel();
            cancelFloatAnim(panel);
            panel.classList.add('is-open');
            beginFloatOpen(panel, headerMenuOrigin());
            fitReversePanelToContent();
            placeFloatingPanel(panel);
            syncHeaderMenuActive();
        }
        function toggleReversePanel() { openReversePanel('reverse'); }
        function historyManager() {
            const manager = globalThis.__NAI_HISTORY_MANAGER__;
            return manager && typeof manager.toggle === 'function' ? manager : null;
        }
        function historyManagerOpen() {
            const manager = globalThis.__NAI_HISTORY_MANAGER__;
            return !!(manager && typeof manager.isOpen === 'function' && manager.isOpen());
        }
        function toggleHistoryPanel() {
            const manager = historyManager();
            if (!manager) return;
            const viewer = globalThis.__NAI_SESSION_VIEWER__;
            if (viewer && typeof viewer.isOpen === 'function' && viewer.isOpen()) {
                try { viewer.close(); } catch (_) { }
                return;
            }
            const wasOpen = historyManagerOpen();
            if (!wasOpen) {
                closeSettingsPanel();
                closeReversePanel();
                try { hidePopup(); } catch (_) { }
                menuExpanded = false;
                try { applyFabAccent(true); } catch (_) { }
            }
            manager.toggle(headerMenuOrigin());
            activeFeature = historyManagerOpen() ? 'history' : null;
            syncHeaderMenuActive();
        }
        function placeFeatureFabs() {
            if (!headerMenuPos) return;
            const size = headerMenuSize();
            const anchor = headerMenuAnchorRect();
            if (!anchor) return;
            const fabs = [settingsFab, reverseFab, historyFab].filter(Boolean);
            if (!fabs.length) return;
            const gap = Math.max(8, Math.round(size * 0.24));
            const total = fabs.length * size + (fabs.length - 1) * gap;
            let startY = anchor.bottom + gap;
            if (startY + total > innerHeight - 8) startY = anchor.top - gap - total;
            startY = clampHeaderMenu(startY, 8, Math.max(8, innerHeight - total - 8));
            const x = clampHeaderMenu(anchor.left, 8, Math.max(8, innerWidth - size - 8));
            fabs.forEach((fab, i) => {
                const y = clampHeaderMenu(startY + i * (size + gap), 8, Math.max(8, innerHeight - size - 8));
                fab.style.width = `${size}px`;
                fab.style.height = `${size}px`;
                fab.style.left = `${Math.round(x)}px`;
                fab.style.top = `${Math.round(y)}px`;
            });
        }
        function syncFeatureFabs() {
            const show = !activeFeature && menuExpanded;
            for (const fab of [settingsFab, reverseFab, historyFab]) {
                if (!fab) continue;
                fab.classList.toggle('is-visible', show);
                fab.setAttribute('aria-expanded', show ? 'true' : 'false');
            }
            if (show) placeFeatureFabs();
        }
        function placeReverseFab() { placeFeatureFabs(); }
        function createFeatureFab(id, icon, feature) {
            let fab = document.getElementById(id);
            if (!fab) {
                fab = document.createElement('button');
                fab.id = id;
                fab.type = 'button';
                fab.className = 'nai-feature-fab';
                fab.setAttribute('data-nai-zh-skip', '');
                fab.setAttribute('aria-expanded', 'false');
                fab.innerHTML = icon;
            }
            const label = feature === 'reverse'
                ? (currentLocale === 'zh' ? '图片反推标签' : 'Reverse image tags')
                : feature === 'history'
                    ? (currentLocale === 'zh' ? '历史管理' : 'History manager')
                    : (currentLocale === 'zh' ? '设置' : 'Settings');
            fab.setAttribute('aria-label', label);
            fab.title = label;
            if (!fab.isConnected && document.body) document.body.appendChild(fab);
            return fab;
        }
        function ensureSettingsFab() {
            if (settingsFab && settingsFab.isConnected) return settingsFab;
            settingsFab = createFeatureFab('nai-settings-fab', SETTINGS_SVG, 'settings');
            settingsFab.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                menuExpanded = false;
                toggleTagSettingsPanel();
            });
            syncFeatureFabs();
            return settingsFab;
        }
        function ensureReverseFab() {
            if (reverseFab && reverseFab.isConnected) return reverseFab;
            updateHeaderMenuGeometry();
            reverseFab = createFeatureFab('nai-reverse-fab', REVERSE_SVG, 'reverse');
            reverseFab.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                menuExpanded = false;
                toggleReversePanel();
            });
            syncFeatureFabs();
            return reverseFab;
        }
        function ensureHistoryFab() {
            if (historyFab && historyFab.isConnected) return historyFab;
            updateHeaderMenuGeometry();
            historyFab = createFeatureFab('nai-history-fab', HISTORY_SVG, 'history');
            historyFab.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                menuExpanded = false;
                toggleHistoryPanel();
            });
            syncFeatureFabs();
            return historyFab;
        }
        function toggleTagSettingsPanel() {
            const panel = getSettingsPanel();
            if (panel.classList.contains('is-open')) {
                closeSettingsPanel();
                return;
            }
            closeReversePanel();
            try { if (historyManagerOpen()) historyManager().close(); } catch (_) { }
            activeFeature = 'settings';
            menuExpanded = false;
            panel.style.setProperty('--nai-pn', String(settingsPanelScale()));
            try { applyNovelAiPopupTheme(panel); } catch (_) { }
            try { applyFabAccent(true); } catch (_) { }
            try { hidePopup(); } catch (_) { }
            renderSettingsPanel();
            cancelFloatAnim(panel);
            panel.classList.add('is-open');
            beginFloatOpen(panel, headerMenuOrigin());
            placeFloatingPanel(panel);
            syncHeaderMenuActive();
        }

        const HEADER_MENU_ID = 'nai-header-menu-button';
        const HEADER_MENU_POS_KEY = 'nai_header_menu_pos_v1';
        const HEADER_MENU_MARGIN = 10;
        const FAB_ACCENT_VARS = ['--theme-color', '--theme-accent', '--color-primary', '--primary-color', '--accent-color', '--accent', '--primary', '--brand-color', '--nai-popup-accent'];
        let headerMenuButton = null;
        let firstRunTipEl = null;
        let headerMenuDrag = null;
        let headerMenuSuppressClick = false;
        let headerMenuTimer = 0;
        let headerMenuPos = null;
        let headerMenuDiameter = 0;
        let headerMenuAccentKey = '';
        let headerMenuAccentAt = 0;
        let panelDrag = null;
        let panelDragSuppress = false;
        let panelDockGuard = false;
        let historyPanel = null;
        let viewerPanel = null;
        const panelBallDock = { settings: null, reverse: null, history: null, viewer: null };

        function clampHeaderMenu(value, min, max) {
            if (max < min) return min;
            return Math.max(min, Math.min(max, value));
        }

        function headerMenuSizeTarget() {
            return Math.round(clampHeaderMenu(38 * settingsPanelScale(), 34, 56));
        }

        function headerMenuSize() {
            if (!headerMenuDiameter) headerMenuDiameter = headerMenuSizeTarget();
            return headerMenuDiameter;
        }

        function updateHeaderMenuGeometry(recenter = false) {
            const prev = headerMenuDiameter;
            const next = headerMenuSizeTarget();
            headerMenuDiameter = next;
            const button = headerMenuButton;
            if (!button) return next;
            button.style.setProperty('--nai-fab-size', `${next}px`);
            if (recenter && headerMenuPos && next !== prev) {
                const x = headerMenuPos.x + (prev - next) / 2;
                const y = headerMenuPos.y + (prev - next) / 2;
                placeHeaderMenu(x, y, headerMenuPos.edge, false);
                snapHeaderMenuIfClipped();
            }
            return next;
        }

        function normalizeAccentColor(value) {
            if (!value || typeof value !== 'string') return null;
            const raw = value.trim();
            if (!raw || raw === 'transparent' || raw === 'none' || raw === 'inherit' || raw === 'currentcolor') return null;
            let r = null;
            let g = null;
            let b = null;
            const hex = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
            if (hex) {
                const body = hex[1].length === 3 ? hex[1].split('').map((c) => c + c).join('') : hex[1];
                r = parseInt(body.slice(0, 2), 16);
                g = parseInt(body.slice(2, 4), 16);
                b = parseInt(body.slice(4, 6), 16);
            }
            if (r === null) {
                const rgb = raw.match(/^rgba?\(([^)]+)\)$/i);
                if (!rgb) return null;
                const parts = rgb[1].split(/[,/\s]+/).filter(Boolean).slice(0, 3).map((part) => {
                    const trimmed = part.trim();
                    return trimmed.endsWith('%') ? Math.round(parseFloat(trimmed) * 2.55) : parseFloat(trimmed);
                });
                if (parts.length < 3 || parts.some((n) => !Number.isFinite(n))) return null;
                [r, g, b] = parts.map((n) => clampHeaderMenu(Math.round(n), 0, 255));
            }
            return makeFabAccent(r, g, b);
        }

        function makeFabAccent(r, g, b) {
            const red = clampHeaderMenu(Math.round(r), 0, 255);
            const green = clampHeaderMenu(Math.round(g), 0, 255);
            const blue = clampHeaderMenu(Math.round(b), 0, 255);
            const max = Math.max(red, green, blue);
            const min = Math.min(red, green, blue);
            const saturation = max === 0 ? 0 : (max - min) / max;
            if (max < 56 || saturation < 0.16) return null;
            const toHex = (n) => n.toString(16).padStart(2, '0');
            const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
            return {
                hex: `#${toHex(red)}${toHex(green)}${toHex(blue)}`,
                ink: luminance > 150 ? '#191a26' : '#ffffff',
                r: red, g: green, b: blue
            };
        }

        function detectPageFabAccent() {
            const primary = findComputedColor(['.image-gen-generate-button'], 'backgroundColor');
            if (primary && primary.a > 0.5) {
                const accent = makeFabAccent(primary.r, primary.g, primary.b);
                if (accent) return accent;
            }
            const roots = [document.documentElement, document.body];
            for (const name of FAB_ACCENT_VARS) {
                for (const root of roots) {
                    if (!root) continue;
                    const accent = normalizeAccentColor(getComputedStyle(root).getPropertyValue(name));
                    if (accent) return accent;
                }
            }
            const nodes = document.querySelectorAll('header span, header strong, header a, header div, [class*="anlas" i], [id*="anlas" i]');
            for (const el of nodes) {
                const text = (el.textContent || '').trim();
                if (!/^Anlas\b/i.test(text) || text.length > 32) continue;
                const accent = normalizeAccentColor(getComputedStyle(el).color);
                if (accent) return accent;
            }
            return null;
        }
        function detectFabAccent() {
            return detectPageFabAccent() || makeFabAccent(227, 204, 120);
        }

        function applyFabAccent(force) {
            const now = Date.now();
            if (!force && now - headerMenuAccentAt < 1500) return;
            headerMenuAccentAt = now;
            const accent = detectFabAccent();
            if (!accent) return;
            const key = `${accent.hex}|${accent.ink}`;
            if (key !== headerMenuAccentKey) {
                headerMenuAccentKey = key;
                const { r, g, b } = accent;
                const vars = {
                    '--nai-fab-accent': accent.hex,
                    '--nai-fab-accent-ink': accent.ink,
                    '--nai-fab-accent-line': `rgba(${r}, ${g}, ${b}, 0.55)`,
                    '--nai-fab-accent-glow': `rgba(${r}, ${g}, ${b}, 0.26)`,
                    '--nai-fab-accent-soft': `rgba(${r}, ${g}, ${b}, 0.14)`,
                };
                const root = document.documentElement;
                for (const [name, value] of Object.entries(vars)) {
                    root.style.setProperty(name, value);
                    if (headerMenuButton) headerMenuButton.style.setProperty(name, value);
                }
            }
            applySettingsPanelAccent(accent);
        }

        function applySettingsPanelAccent(accent) {
            const { r, g, b } = accent;
            for (const panel of [settingsPanel, reversePanel]) {
                if (!panel) continue;
                const light = panel.dataset.naiTheme === 'light';
                const mixed = light ? mixColors({ r, g, b, a: 1 }, { r: 17, g: 19, b: 27, a: 1 }, 0.34) : { r, g, b, a: 1 };
                const pr = Math.round(mixed.r);
                const pg = Math.round(mixed.g);
                const pb = Math.round(mixed.b);
                panel.style.setProperty('--nai-fab-accent', `rgb(${pr}, ${pg}, ${pb})`);
                panel.style.setProperty('--nai-fab-accent-soft', `rgba(${pr}, ${pg}, ${pb}, 0.14)`);
                panel.style.setProperty('--nai-fab-accent-glow', `rgba(${pr}, ${pg}, ${pb}, 0.22)`);
            }
        }

        function readHeaderMenuPos() {
            let state = null;
            try { state = GM_getValue(HEADER_MENU_POS_KEY, null); } catch (_) { }
            const size = headerMenuSizeTarget();
            const validEdge = state && ['left', 'right'].includes(state.edge);
            if (state && validEdge && Number.isFinite(state.x) && Number.isFinite(state.y)) {
                return { x: state.x, y: state.y, edge: state.edge };
            }
            if (state && Number.isFinite(state.x) && Number.isFinite(state.y)) {
                return { x: state.x, y: state.y, edge: null };
            }
            if (state && (state.side === 'left' || state.side === 'right') && Number.isFinite(state.top)) {
                const x = state.side === 'left' ? HEADER_MENU_MARGIN : innerWidth - size - HEADER_MENU_MARGIN;
                return { x, y: state.top, edge: null };
            }
            return { x: innerWidth - size - HEADER_MENU_MARGIN, y: Math.round(innerHeight * 0.34), edge: null };
        }

        function saveHeaderMenuPos() {
            if (!headerMenuPos) return;
            const { x, y, edge } = headerMenuPos;
            try { GM_setValue(HEADER_MENU_POS_KEY, { x: Math.round(x), y: Math.round(y), edge: edge || null }); } catch (_) { }
        }

        function applyHeaderMenuPos(x, y, animate) {
            const button = headerMenuButton;
            if (!button) return;
            const nx = Math.round(x);
            const ny = Math.round(y);
            if (!animate) {
                button.style.transition = 'none';
                button.style.left = `${nx}px`;
                button.style.top = `${ny}px`;
                void button.offsetWidth;
                button.style.transition = '';
            } else {
                button.style.left = `${nx}px`;
                button.style.top = `${ny}px`;
            }
            placeReverseFab();
            positionFirstRunTip();
            if (!panelDockGuard) placeFloatingPanels();
        }

        function placeHeaderMenu(x, y, edge, animate) {
            const size = headerMenuSize();
            const half = size / 2;
            const maxY = Math.max(0, innerHeight - size);
            let nx = x;
            let ny = y;
            if (edge === 'left') {
                nx = -half;
                ny = clampHeaderMenu(y, 0, maxY);
            } else if (edge === 'right') {
                nx = innerWidth - half;
                ny = clampHeaderMenu(y, 0, maxY);
            } else {
                nx = clampHeaderMenu(x, -half, Math.max(-half, innerWidth - size + half));
                ny = clampHeaderMenu(y, 0, maxY);
            }
            headerMenuPos = { x: nx, y: ny, edge: edge || null };
            if (headerMenuButton) {
                if (edge) headerMenuButton.dataset.edge = edge;
                else delete headerMenuButton.dataset.edge;
            }
            applyHeaderMenuPos(nx, ny, animate);
            headerMenuButton && headerMenuButton.classList.toggle('is-docked', !!edge);
            if (edge && menuExpanded) {
                menuExpanded = false;
                syncHeaderMenuActive();
            }
            return headerMenuPos;
        }

        function edgeFromOverflow(x, y, size) {
            if (x < 0) return 'left';
            if (x + size > innerWidth) return 'right';
            return null;
        }

        function snapHeaderMenuIfClipped() {
            if (!headerMenuPos || headerMenuPos.edge) return;
            const size = headerMenuSize();
            const edge = edgeFromOverflow(headerMenuPos.x, headerMenuPos.y, size);
            if (!edge) return;
            placeHeaderMenu(headerMenuPos.x, headerMenuPos.y, edge, false);
            saveHeaderMenuPos();
        }

        function headerMenuAnchorRect() {
            const size = headerMenuSize();
            const pos = headerMenuPos;
            if (!pos) return null;
            return { left: pos.x, top: pos.y, right: pos.x + size, bottom: pos.y + size };
        }

        function panelDragKey(panel) {
            if (panel === settingsPanel) return 'settings';
            if (panel === historyPanel) return 'history';
            if (panel === viewerPanel) return 'viewer';
            return 'reverse';
        }
        function panelIsOpen(panel) {
            return Boolean(panel && (panel.classList.contains('is-open') || panel.classList.contains('nsm-open')));
        }
        const PANEL_EDGE_GAP = 10;
        const PANEL_VIEWPORT_MARGIN = 8;

        function panelDockSide(panel, width) {
            const key = panelDragKey(panel);
            if (panelBallDock[key] && panelBallDock[key].side) return panelBallDock[key].side;
            const size = headerMenuSize();
            const anchor = headerMenuAnchorRect();
            const x = anchor ? anchor.left : innerWidth - size - HEADER_MENU_MARGIN;
            return x - PANEL_VIEWPORT_MARGIN - PANEL_EDGE_GAP >= width ? 'left' : 'right';
        }

        function panelSideBounds(side, width, height) {
            const size = headerMenuSize();
            const margin = PANEL_VIEWPORT_MARGIN;
            const gap = PANEL_EDGE_GAP;
            const minLeft = side === 'right' ? margin + size + gap : margin;
            const maxLeft = Math.max(minLeft, innerWidth - width - margin - (side === 'left' ? size + gap : 0));
            const maxTop = Math.max(margin, innerHeight - height - margin);
            return { margin, gap, size, minLeft, maxLeft, maxTop };
        }

        function dockBallToPanelCorner(panel, left, top, side) {
            if (!headerMenuButton) return;
            const { gap, size } = panelSideBounds(side, panel.offsetWidth, panel.offsetHeight);
            const x = side === 'left' ? left + panel.offsetWidth + gap : left - size - gap;
            panelDockGuard = true;
            try { placeHeaderMenu(x, top, null, false); } finally { panelDockGuard = false; }
        }

        function placeFloatingPanel(panel) {
            if (!panelIsOpen(panel) || panelDragSuppress || panel.classList.contains('is-max')) return;
            panel.style.setProperty('--nai-pn', String(settingsPanelScale()));
            const width = panel.offsetWidth;
            const height = panel.offsetHeight;
            const key = panelDragKey(panel);
            const side = panelDockSide(panel, width);
            const bounds = panelSideBounds(side, width, height);
            const anchor = headerMenuAnchorRect();
            let left = side === 'left'
                ? (anchor ? anchor.left - PANEL_EDGE_GAP - width : bounds.minLeft)
                : (anchor ? anchor.left + headerMenuSize() + PANEL_EDGE_GAP : bounds.minLeft);
            left = clampHeaderMenu(left, bounds.minLeft, bounds.maxLeft);
            const top = clampHeaderMenu(anchor ? anchor.top : bounds.margin, bounds.margin, bounds.maxTop);
            panel.style.left = `${Math.round(left)}px`;
            panel.style.top = `${Math.round(top)}px`;
            panelBallDock[key] = { side };
        }
        function attachPanelDrag(panel) {
            const head = panel.querySelector('.nai-settings-head, .nsv-head')
                || (panel.shadowRoot && panel.shadowRoot.querySelector('.nai-settings-head, .nsv-head'));
            if (!head) return;
            const onMove = (event) => {
                const drag = panelDrag;
                if (!drag || drag.panel !== panel) return;
                if (drag.pointerId === null) drag.pointerId = event.pointerId;
                if (event.pointerId !== drag.pointerId) return;
                if (drag.pointerId !== undefined && !drag.captured) {
                    drag.captured = true;
                    try { head.setPointerCapture(event.pointerId); } catch (_) { }
                }
                if (!drag.moved) {
                    if (Math.abs(event.clientX - drag.startX) < 4 && Math.abs(event.clientY - drag.startY) < 4) return;
                    drag.moved = true;
                }
                const width = panel.offsetWidth;
                const height = panel.offsetHeight;
                const key = panelDragKey(panel);
                const side = (panelBallDock[key] && panelBallDock[key].side) || 'left';
                const bounds = panelSideBounds(side, width, height);
                const left = clampHeaderMenu(event.clientX - drag.dx, bounds.minLeft, bounds.maxLeft);
                const top = clampHeaderMenu(event.clientY - drag.dy, bounds.margin, bounds.maxTop);
                panel.style.left = `${Math.round(left)}px`;
                panel.style.top = `${Math.round(top)}px`;
                dockBallToPanelCorner(panel, left, top, side);
            };
            const endDrag = (event) => {
                const drag = panelDrag;
                if (!drag || drag.panel !== panel) return;
                if (event && drag.pointerId !== null && event.pointerId !== drag.pointerId) return;
                panelDrag = null;
                panelDragSuppress = false;
                head.classList.remove('is-dragging');
                try { if (drag.captured) head.releasePointerCapture(drag.pointerId); } catch (_) { }
                removeEventListener('pointermove', onMove);
                removeEventListener('pointerup', endDrag);
                removeEventListener('pointercancel', endDrag);
                if (drag.moved) saveHeaderMenuPos();
            };
            const startDrag = (event) => {
                if (event.button !== 0 || !panelIsOpen(panel) || panel.classList.contains('is-max')) return;
                if (panelDrag && panelDrag.panel === panel) return;
                if (event.target.closest('.nai-settings-close, .nsv-btn')) return;
                let rect = panel.getBoundingClientRect();
                if (panel.classList.contains('is-center') || panel.style.transform) {
                    panel.classList.remove('is-center');
                    panel.style.left = `${Math.round(rect.left)}px`;
                    panel.style.top = `${Math.round(rect.top)}px`;
                    panel.style.transform = 'none';
                    rect = panel.getBoundingClientRect();
                }
                const anchor = headerMenuAnchorRect();
                const key = panelDragKey(panel);
                panelBallDock[key] = { side: anchor && anchor.left >= rect.right ? 'left' : 'right' };
                panelDrag = {
                    panel,
                    pointerId: Number.isFinite(event.pointerId) ? event.pointerId : null,
                    dx: event.clientX - rect.left,
                    dy: event.clientY - rect.top,
                    startX: event.clientX,
                    startY: event.clientY,
                    moved: false
                };
                panelDragSuppress = true;
                head.classList.add('is-dragging');
                addEventListener('pointermove', onMove);
                addEventListener('pointerup', endDrag);
                addEventListener('pointercancel', endDrag);
            };
            head.addEventListener('mousedown', startDrag);
            head.addEventListener('pointerdown', (event) => {
                if (event.pointerType === 'mouse') return;
                startDrag(event);
            });
        }

        function placeFloatingPanels() {
            placeFloatingPanel(settingsPanel);
            placeFloatingPanel(reversePanel);
            if (historyPanel) placeFloatingPanel(historyPanel);
            if (viewerPanel) placeFloatingPanel(viewerPanel);
        }
        try {
            globalThis.__NAI_HISTORY_PANEL__ = {
                register(el) { historyPanel = el || null; },
                place() { if (historyPanel) placeFloatingPanel(historyPanel); },
                attachDrag() { if (historyPanel) attachPanelDrag(historyPanel); },
                clearDock() { if (historyPanel) panelBallDock[panelDragKey(historyPanel)] = null; },
                origin() { return headerMenuOrigin(); },
                cancelAnim(el) { cancelFloatAnim(el || historyPanel); },
                animateOpen(el, origin) { beginFloatOpen(el || historyPanel, origin || headerMenuOrigin()); },
                animateClose(el, finalize, origin) { beginFloatClose(el || historyPanel, finalize, origin || headerMenuOrigin()); }
            };
            globalThis.__NAI_VIEWER_PANEL__ = {
                register(el) { viewerPanel = el || null; },
                place() { if (viewerPanel) placeFloatingPanel(viewerPanel); },
                attachDrag() { if (viewerPanel) attachPanelDrag(viewerPanel); },
                clearDock() { if (viewerPanel) panelBallDock.viewer = null; },
                origin() { return headerMenuOrigin(); },
                cancelAnim(el) { cancelFloatAnim(el); },
                animateOpen(el, origin) { beginFloatOpen(el, origin || headerMenuOrigin()); },
                animateClose(el, finalize, origin) { beginFloatClose(el, finalize, origin || headerMenuOrigin()); },
                setBallHidden(hidden) {
                    document.documentElement.classList.toggle('nai-viewer-maximized', !!hidden);
                }
            };
        } catch (_) { }

        function updateHeaderMenuIcon() {
            const button = headerMenuButton;
            if (!button) return;
            const mode = activeFeature || 'logo';
            if (button.dataset.naiIcon !== mode) {
                button.innerHTML = activeFeature === 'settings' ? SETTINGS_SVG
                    : activeFeature === 'reverse' ? REVERSE_SVG
                    : activeFeature === 'history' ? HISTORY_SVG
                    : NOVELAI_LOGO_SVG;
                button.dataset.naiIcon = mode;
            }
            const label = activeFeature === 'reverse'
                ? (currentLocale === 'zh' ? '图片反推标签' : 'Reverse image tags')
                : activeFeature === 'history'
                    ? (currentLocale === 'zh' ? '历史管理' : 'History manager')
                    : activeFeature === 'settings'
                ? (currentLocale === 'zh' ? '设置' : 'Settings')
                : 'NovelAI Helper';
            button.setAttribute('aria-label', label);
            button.title = label;
        }

        function syncHeaderMenuActive() {
            const button = headerMenuButton;
            if (!button) return;
            if (activeFeature === 'settings' && !(settingsPanel && settingsPanel.classList.contains('is-open'))) activeFeature = null;
            if (activeFeature === 'reverse' && !(reversePanel && reversePanel.classList.contains('is-open'))) activeFeature = null;
            if (activeFeature === 'history' && !historyManagerOpen()) activeFeature = null;
            const open = !!activeFeature;
            button.classList.toggle('is-active', open);
            button.setAttribute('aria-expanded', (open || menuExpanded) ? 'true' : 'false');
            updateHeaderMenuIcon();
            applyFabAccent(true);
            syncFeatureFabs();
        }

        function ensureHeaderMenuStyle() {
            if (document.getElementById('nai-header-menu-style')) return;
            const style = document.createElement('style');
            style.id = 'nai-header-menu-style';
            style.textContent = [
                `#${HEADER_MENU_ID}{position:fixed;z-index:2147482000;display:flex;align-items:center;justify-content:center;width:var(--nai-fab-size,38px);height:var(--nai-fab-size,38px);padding:0;border:2px solid var(--nai-fab-accent-line, rgba(255,255,255,.28));border-radius:50%;background:rgba(24,25,38,.78);color:#e9e9f4;cursor:grab;opacity:.55;box-shadow:0 6px 18px rgba(0,0,0,.32),0 0 0 2px var(--nai-fab-accent-soft, rgba(227,204,120,.14));-webkit-backdrop-filter:blur(8px) saturate(1.1);backdrop-filter:blur(8px) saturate(1.1);touch-action:none;-webkit-tap-highlight-color:transparent;transition:opacity .16s ease,box-shadow .16s ease,border-color .16s ease,background-color .16s ease,color .16s ease,left .42s cubic-bezier(.34,1.56,.64,1),top .42s cubic-bezier(.34,1.56,.64,1);}`,
                `#${HEADER_MENU_ID}:hover{opacity:1;box-shadow:0 8px 22px rgba(0,0,0,.4),0 0 0 4px var(--nai-fab-accent-glow, rgba(227,204,120,.26));border-color:var(--nai-fab-accent, #e3cc78);}`,
                `#${HEADER_MENU_ID}:focus-visible{outline:2px solid var(--nai-fab-accent, #e3cc78);outline-offset:3px;opacity:1;}`,
                `#${HEADER_MENU_ID}.is-docked{opacity:.5;box-shadow:0 4px 12px rgba(0,0,0,.3),0 0 0 2px var(--nai-fab-accent-soft, rgba(227,204,120,.14));}`,
                `#${HEADER_MENU_ID}.is-docked:hover{opacity:1;box-shadow:0 8px 22px rgba(0,0,0,.4),0 0 0 4px var(--nai-fab-accent-glow, rgba(227,204,120,.26));}`,
                `#${HEADER_MENU_ID}[aria-expanded="true"]{opacity:1;box-shadow:0 8px 22px rgba(0,0,0,.4),0 0 0 4px var(--nai-fab-accent-glow, rgba(227,204,120,.26));border-color:var(--nai-fab-accent, #e3cc78);}`,
                `#${HEADER_MENU_ID}.is-active{opacity:1;color:var(--nai-fab-accent-ink, #191a26);background:var(--nai-fab-accent, #e3cc78);border-color:var(--nai-fab-accent, #e3cc78);box-shadow:0 0 0 4px var(--nai-fab-accent-glow, rgba(227,204,120,.26)),0 8px 20px rgba(0,0,0,.42);}`,
                `#${HEADER_MENU_ID}.is-dragging{opacity:1;cursor:grabbing;box-shadow:0 10px 26px rgba(0,0,0,.45),0 0 0 5px var(--nai-fab-accent-glow, rgba(227,204,120,.26));}`,
                `@keyframes nai-fab-snap{0%{transform:scale(1)}45%{transform:scale(1.14)}100%{transform:scale(1)}}`,
                `#${HEADER_MENU_ID}.is-snapping{animation:nai-fab-snap .42s cubic-bezier(.34,1.56,.64,1);}`,
                `#${HEADER_MENU_ID} svg{width:calc(var(--nai-fab-size,38px) * .62);height:calc(var(--nai-fab-size,38px) * .62);fill:currentColor;filter:drop-shadow(0 0 3px var(--nai-fab-accent-glow, rgba(227,204,120,.26)));pointer-events:none;}`,
                `.nai-feature-fab{position:fixed;z-index:2147481999;display:flex;align-items:center;justify-content:center;width:0;height:0;padding:0;border:2px solid var(--nai-fab-accent-line, rgba(255,255,255,.28));border-radius:50%;background:rgba(24,25,38,.9);color:var(--nai-fab-accent, #e3cc78);cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.36),0 0 0 2px var(--nai-fab-accent-soft, rgba(227,204,120,.14));-webkit-backdrop-filter:blur(8px) saturate(1.1);backdrop-filter:blur(8px) saturate(1.1);touch-action:manipulation;-webkit-tap-highlight-color:transparent;visibility:hidden;pointer-events:none;opacity:0;transform:scale(.6) translateY(-10px);transition:opacity .18s ease,transform .24s cubic-bezier(.2,.9,.25,1.25),background-color .16s ease,color .16s ease,box-shadow .16s ease,visibility 0s linear .24s;}`,
                `.nai-feature-fab.is-visible{visibility:visible;pointer-events:auto;opacity:1;transform:none;transition:opacity .18s ease,transform .24s cubic-bezier(.2,.9,.25,1.25),background-color .16s ease,color .16s ease,box-shadow .16s ease,visibility 0s linear 0s;}`,
                `.nai-feature-fab:hover{background:rgba(34,35,52,.96);border-color:var(--nai-fab-accent, #e3cc78);box-shadow:0 8px 22px rgba(0,0,0,.44),0 0 0 4px var(--nai-fab-accent-glow, rgba(227,204,120,.26));}`,
                `.nai-feature-fab.is-active{background:var(--nai-fab-accent, #e3cc78);color:var(--nai-fab-accent-ink, #191a26);box-shadow:0 0 0 4px var(--nai-fab-accent-glow, rgba(227,204,120,.26)),0 8px 20px rgba(0,0,0,.42);}`,
                `.nai-feature-fab:focus-visible{outline:2px solid var(--nai-fab-accent, #e3cc78);outline-offset:3px;}`,
                `.nai-feature-fab svg{width:52%;height:52%;fill:currentColor;filter:drop-shadow(0 0 4px var(--nai-fab-accent-glow, rgba(227,204,120,.26)));pointer-events:none;}`,
                `#nai-first-run-tip{position:fixed;z-index:2147482500;box-sizing:border-box;width:calc(268px * var(--nai-font-unit,1));max-width:calc(100vw - 24px);padding:calc(12px * var(--nai-font-unit,1)) calc(14px * var(--nai-font-unit,1));border:1px solid var(--nai-fab-accent-line,var(--nai-popup-border,#424563));border-radius:12px;background:linear-gradient(var(--nai-fab-accent-soft,rgba(227,204,120,.08)),var(--nai-fab-accent-soft,rgba(227,204,120,.08))),var(--nai-popup-bg,rgba(25,26,46,.98));color:var(--nai-popup-text,#e8e8f2);box-shadow:0 0 0 1px var(--nai-fab-accent-glow,transparent),var(--nai-popup-shadow,0 18px 48px rgba(0,0,0,.55));font-family:var(--nai-popup-font,-apple-system,BlinkMacSystemFont,'Segoe UI','Microsoft YaHei',sans-serif);font-size:calc(12.5px * var(--nai-font-unit,1));line-height:1.55;cursor:pointer;opacity:0;transform-origin:var(--nai-tip-origin-x,50%) var(--nai-tip-origin-y,50%);transform:translate(var(--nai-tip-from-x,0px),var(--nai-tip-from-y,6px)) scale(.32);transition:opacity .22s ease,transform .42s cubic-bezier(.2,.9,.25,1.18),border-color .2s ease;}`,
                `#nai-first-run-tip.is-visible{opacity:1;transform:none;}`,
                `#nai-first-run-tip::after{content:"";position:absolute;top:var(--nai-tip-arrow-top,50%);width:0;height:0;border:7px solid transparent;transform:translateY(-50%);}`,
                `#nai-first-run-tip.is-left::after{right:-14px;border-left-color:var(--nai-popup-bg,rgba(25,26,46,.98));}`,
                `#nai-first-run-tip.is-right::after{left:-14px;border-right-color:var(--nai-popup-bg,rgba(25,26,46,.98));}`,
                `.nai-first-run-head{display:flex;align-items:center;justify-content:space-between;gap:8px;}`,
                `.nai-first-run-title{font-size:calc(13px * var(--nai-font-unit,1));font-weight:600;color:var(--nai-fab-accent,var(--nai-popup-accent,#e3cc78));}`,
                `.nai-first-run-en{display:block;margin-top:calc(1px * var(--nai-font-unit,1));font-size:calc(11px * var(--nai-font-unit,1));letter-spacing:.03em;color:var(--nai-fab-accent,var(--nai-popup-accent,#e3cc78));opacity:.8;}`,
                `.nai-first-run-close{display:inline-flex;align-items:center;justify-content:center;width:calc(18px * var(--nai-font-unit,1));height:calc(18px * var(--nai-font-unit,1));flex:none;padding:0;border:0;background:none;color:var(--nai-popup-muted,#8f92ad);font:inherit;font-size:calc(14px * var(--nai-font-unit,1));line-height:1;cursor:pointer;}`,
                `.nai-first-run-close:hover{color:var(--nai-fab-accent,var(--nai-popup-accent,#e3cc78));}`,
                `.nai-first-run-body{margin-top:calc(5px * var(--nai-font-unit,1));color:var(--nai-popup-text,#e8e8f2);}`,
                `.nai-first-run-body-en{margin-top:calc(2px * var(--nai-font-unit,1));color:var(--nai-popup-muted,#8f92ad);font-size:calc(11.5px * var(--nai-font-unit,1));}`,
                `html.nai-viewer-maximized #${HEADER_MENU_ID},html.nai-viewer-maximized .nai-feature-fab,html.nai-viewer-maximized #nai-first-run-tip{display:none!important;}`,
            ].join('\n');
            (document.head || document.documentElement).appendChild(style);
        }

        function onHeaderMenuPointerDown(event) {
            if (event.button !== 0) return;
            const button = headerMenuButton;
            if (!button) return;
            if (!headerMenuPos) headerMenuPos = readHeaderMenuPos();
            headerMenuDrag = {
                pointerId: event.pointerId,
                dx: event.clientX - headerMenuPos.x,
                dy: event.clientY - headerMenuPos.y,
                startX: event.clientX,
                startY: event.clientY,
                moved: false
            };
            headerMenuSuppressClick = false;
            button.style.transition = 'none';
            button.classList.add('is-dragging');
            try { button.setPointerCapture(event.pointerId); } catch (_) { }
        }

        function onHeaderMenuPointerMove(event) {
            const drag = headerMenuDrag;
            if (!drag || event.pointerId !== drag.pointerId) return;
            const button = headerMenuButton;
            if (!button) return;
            if (!drag.moved) {
                if (Math.abs(event.clientX - drag.startX) < 4 && Math.abs(event.clientY - drag.startY) < 4) return;
                drag.moved = true;
                delete button.dataset.edge;
                button.classList.remove('is-docked');
                panelBallDock.settings = null;
                panelBallDock.reverse = null;
                panelBallDock.history = null;
                panelBallDock.viewer = null;
                if (menuExpanded) {
                    menuExpanded = false;
                    syncHeaderMenuActive();
                }
            }
            const size = headerMenuSize();
            const half = size / 2;
            const x = clampHeaderMenu(event.clientX - drag.dx, -half, Math.max(-half, innerWidth - size + half));
            const y = clampHeaderMenu(event.clientY - drag.dy, 0, Math.max(0, innerHeight - size));
            headerMenuPos = { x, y, edge: null };
            button.style.left = `${Math.round(x)}px`;
            button.style.top = `${Math.round(y)}px`;
            placeFloatingPanels();
        }

        function onHeaderMenuPointerUp(event) {
            const drag = headerMenuDrag;
            if (!drag || (event && event.pointerId !== drag.pointerId)) return;
            headerMenuDrag = null;
            const button = headerMenuButton;
            if (!button) return;
            button.classList.remove('is-dragging');
            try { button.releasePointerCapture(event.pointerId); } catch (_) { }
            button.style.transition = '';
            if (!drag.moved) return;
            headerMenuSuppressClick = true;
            setTimeout(() => { headerMenuSuppressClick = false; }, 260);
            const size = headerMenuSize();
            const { x, y } = headerMenuPos;
            const cx = x + size / 2;
            const threshold = size * 0.85;
            const options = [
                { edge: 'left', distance: cx },
                { edge: 'right', distance: innerWidth - cx }
            ].sort((a, b) => a.distance - b.distance);
            const nearest = options[0];
            if (nearest && nearest.distance <= threshold) {
                placeHeaderMenu(x, y, nearest.edge, true);
                button.classList.remove('is-snapping');
                void button.offsetWidth;
                button.classList.add('is-snapping');
                setTimeout(() => button.classList.remove('is-snapping'), 460);
            } else {
                placeHeaderMenu(x, y, null, true);
            }
            saveHeaderMenuPos();
        }

        function ensureHeaderMenuButton() {
            ensureHeaderMenuStyle();
            if (headerMenuButton && headerMenuButton.isConnected) return headerMenuButton;
            let button = document.getElementById(HEADER_MENU_ID);
            if (!button) {
                button = document.createElement('button');
                button.id = HEADER_MENU_ID;
                button.type = 'button';
                button.setAttribute('data-nai-zh-skip', '');
                button.setAttribute('aria-expanded', 'false');
                button.innerHTML = NOVELAI_LOGO_SVG;
                button.addEventListener('click', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    if (headerMenuSuppressClick) return;
                    if (activeFeature === 'settings') { closeSettingsPanel(); return; }
                    if (activeFeature === 'reverse') { closeReversePanel(); return; }
                    if (activeFeature === 'history') { toggleHistoryPanel(); return; }
                    menuExpanded = !menuExpanded;
                    ensureSettingsFab();
                    ensureReverseFab();
                    ensureHistoryFab();
                    syncHeaderMenuActive();
                });
                button.addEventListener('pointerdown', onHeaderMenuPointerDown);
                button.addEventListener('pointermove', onHeaderMenuPointerMove);
                button.addEventListener('pointerup', onHeaderMenuPointerUp);
                button.addEventListener('pointercancel', onHeaderMenuPointerUp);
            }
            headerMenuButton = button;
            updateHeaderMenuGeometry();
            updateHeaderMenuIcon();
            if (!button.isConnected && document.body) document.body.appendChild(button);
            applyFabAccent(true);
            const pos = readHeaderMenuPos();
            placeHeaderMenu(pos.x, pos.y, pos.edge, false);
            snapHeaderMenuIfClipped();
            syncHeaderMenuActive();
            return button;
        }

        function positionFirstRunTip() {
            const tip = firstRunTipEl;
            if (!tip || !tip.isConnected || !headerMenuPos) return;
            const size = headerMenuSize();
            const gap = 14;
            const margin = 8;
            const width = tip.offsetWidth;
            const height = tip.offsetHeight;
            if (!width || !height) return;
            const ballLeft = headerMenuPos.x;
            const ballCenterY = headerMenuPos.y + size / 2;
            const side = ballLeft - margin - gap >= width ? 'left' : 'right';
            let left = side === 'left' ? ballLeft - gap - width : ballLeft + size + gap;
            left = clampHeaderMenu(left, margin, Math.max(margin, innerWidth - width - margin));
            const top = clampHeaderMenu(ballCenterY - height / 2, margin, Math.max(margin, innerHeight - height - margin));
            tip.style.left = `${Math.round(left)}px`;
            tip.style.top = `${Math.round(top)}px`;
            const ballCx = ballLeft + size / 2;
            tip.style.setProperty('--nai-tip-from-x', `${Math.round(ballCx - left - width / 2)}px`);
            tip.style.setProperty('--nai-tip-from-y', `${Math.round(ballCenterY - top - height / 2)}px`);
            tip.style.setProperty('--nai-tip-origin-x', `${Math.round(ballCx - left)}px`);
            tip.style.setProperty('--nai-tip-origin-y', `${Math.round(ballCenterY - top)}px`);
            tip.style.setProperty('--nai-tip-arrow-top', `${Math.round(clampHeaderMenu(ballCenterY - top, 12, height - 12))}px`);
            tip.classList.toggle('is-left', side === 'left');
            tip.classList.toggle('is-right', side === 'right');
        }

        function dismissFirstRunTip() {
            const tip = firstRunTipEl;
            if (!tip) return;
            firstRunTipEl = null;
            tip.classList.remove('is-visible');
            setTimeout(() => { if (tip.isConnected) tip.remove(); }, 220);
        }

        function ensureFirstRunTip() {
            if (firstRunTipEl && firstRunTipEl.isConnected) return firstRunTipEl;
            const tip = document.createElement('div');
            tip.id = 'nai-first-run-tip';
            tip.setAttribute('role', 'status');
            tip.innerHTML = `<div class="nai-first-run-head"><span class="nai-first-run-title">从这里打开助手<span class="nai-first-run-en">Start here</span></span><button class="nai-first-run-close" type="button" aria-label="${settingsText('关闭引导', 'Dismiss tip')}">×</button></div><div class="nai-first-run-body"><div>点击可展开功能。</div><div class="nai-first-run-body-en">Click to expand features.</div></div>`;
            tip.addEventListener('click', dismissFirstRunTip);
            (document.body || document.documentElement).appendChild(tip);
            firstRunTipEl = tip;
            return tip;
        }

        function maybeShowFirstRunTip() {
            let seen = false;
            try { seen = Boolean(GM_getValue(FIRST_RUN_TIP_KEY, false)); } catch (_) { }
            if (seen) return;
            try { GM_setValue(FIRST_RUN_TIP_KEY, true); } catch (_) { }
            const tip = ensureFirstRunTip();
            const reveal = () => {
                if (!tip.isConnected) return;
                positionFirstRunTip();
                tip.classList.add('is-visible');
            };
            if (typeof requestAnimationFrame === 'function') requestAnimationFrame(reveal);
            else setTimeout(reveal, 0);
        }

        function scheduleFirstRunTip() {
            const reveal = () => {
                applyFabAccent(true);
                maybeShowFirstRunTip();
            };
            const show = () => {
                if (typeof requestAnimationFrame === 'function') requestAnimationFrame(reveal);
                else setTimeout(reveal, 0);
            };
            if (document.readyState === 'complete') {
                show();
                return;
            }
            setTimeout(show, 1200);
        }

        function initHeaderMenuButton() {
            let revealed = false;
            const reveal = () => {
                if (revealed) return;
                revealed = true;
                applyFabAccent(true);
                ensureHeaderMenuButton();
                ensureReverseFab();
                ensureHistoryFab();
                addEventListener('resize', () => {
                    updateHeaderMenuGeometry(true);
                    positionFirstRunTip();
                    placeFloatingPanels();
                    placeReverseFab();
                }, { passive: true });
                if (!headerMenuTimer) {
                    headerMenuTimer = setInterval(() => {
                        if (!headerMenuButton || !headerMenuButton.isConnected) ensureHeaderMenuButton();
                        else applyFabAccent(false);
                    }, 2000);
                }
                scheduleFirstRunTip();
            };
            const DEFAULT_ACCENT_HEX = '#e3cc78';
            let lastHex = null;
            let stable = 0;
            let tries = 0;
            let missingTries = 0;
            const tick = () => {
                if (revealed) return;
                tries++;
                const accent = detectPageFabAccent();
                if (!accent) {
                    lastHex = null;
                    stable = 0;
                    missingTries++;
                    if (missingTries >= 60) { reveal(); return; }
                } else {
                    missingTries = 0;
                    if (accent.hex === lastHex) stable++;
                    else { lastHex = accent.hex; stable = 1; }
                    const isDefaultGold = accent.hex.toLowerCase() === DEFAULT_ACCENT_HEX;
                    const needed = isDefaultGold
                        ? (document.readyState === 'complete' ? 16 : Infinity)
                        : 1;
                    if (stable >= needed) { reveal(); return; }
                }
                if (tries >= 160) { reveal(); return; }
                setTimeout(tick, 50);
            };
            tick();
        }
        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape') return;
            if (reversePanel && reversePanel.classList.contains('is-open')) {
                closeReversePanel();
                return;
            }
            if (settingsPanel && settingsPanel.classList.contains('is-open')) {
                closeSettingsPanel();
            }
        }, true);

        function showTagDetail(tag, item) {
            if (!tagDetailDocked) return;
            clearTimeout(tagDetailShowTimer);
            clearTimeout(tagDetailHideTimer);
            tagDetailShowTimer = setTimeout(() => {
                if (tagDetailLocked) return;
                if (!popup || !popup.contains(item)) return;
                const card = getTagDetailCard();
                tagDetailTag = tag;
                tagDetailItem = item;
                renderTagDetailContent(tag, card);
                card.classList.add('is-docked', 'is-open');
                syncDockedDetailPanel();
            }, 80);
        }

        function scheduleTagDetailHide() {
            if (tagDetailDocked) return;
            clearTimeout(tagDetailHideTimer);
            tagDetailHideTimer = setTimeout(() => hideTagDetail(), 180);
        }

        function sortMatchesByPriority(matches, query, countOrder = 'desc') {
            if (matches.length && matches.every((item) => item.isFuzzy)) return matches;
            const normalizedQuery = normalizeQuery(query.toLowerCase());
            return matches.sort((a, b) => {
                const aFav = favoriteTags.has(a.en);
                const bFav = favoriteTags.has(b.en);
                const aExcl = excludedTags.has(a.en);
                const bExcl = excludedTags.has(b.en);
                if (aFav && !bFav) return -1;
                if (!aFav && bFav) return 1;
                if (aExcl && !bExcl) return 1;
                if (!aExcl && bExcl) return -1;
                if (aFav && bFav) {
                    const aStart = a.en.toLowerCase().startsWith(normalizedQuery);
                    const bStart = b.en.toLowerCase().startsWith(normalizedQuery);
                    if (aStart && !bStart) return -1;
                    if (!aStart && bStart) return 1;
                }
                if (Boolean(a.isSynonym) !== Boolean(b.isSynonym)) return a.isSynonym ? 1 : -1;
                const delta = (Number(a.count) || 0) - (Number(b.count) || 0);
                return countOrder === 'asc' ? delta : -delta;
            });
        }
        function mergeMatchedFavorites(matches, query) {
            if (!favoriteTags.size) return matches;
            const queryLower = normalizeQuery(query).toLowerCase();
            if (queryLower.length < 3) return matches;
            const querySpaced = query.toLowerCase().trim().replace(/\s+/g, ' ');
            const matchNames = new Set(matches.map(m => m.en));
            const additionalFavorites = [];
            for (const favName of favoriteTags) {
                if (matchNames.has(favName)) continue;
                const enLower = favName.toLowerCase();
                const enSpaced = enLower.replace(/_/g, ' ');
                if (enLower.startsWith(queryLower) || enSpaced.startsWith(querySpaced) ||
                    enLower.includes(queryLower) || enSpaced.includes(querySpaced)) {
                    additionalFavorites.push({ en: favName, count: undefined, category: null });
                }
            }
            return [...additionalFavorites, ...matches];
        }
        function findNaiAliasMatches(query) {
            const queryLower = query.toLowerCase().trim();
            const queryNorm = queryLower.replace(/\s+/g, '_');
            const results = [];
            for (const [naiKey, originals] of Object.entries(NAI_ALIAS_REVERSE)) {
                const naiSpaced = naiKey.replace(/_/g, ' ');
                if (naiKey.startsWith(queryNorm) || naiSpaced.startsWith(queryLower) ||
                    naiKey.includes(queryNorm) || naiSpaced.includes(queryLower)) {
                    for (const original of originals) {
                        results.push({ en: original, count: undefined, category: null, isAliasMatch: true });
                    }
                }
            }
            for (const [original, nai] of Object.entries(NAI_TAG_ALIASES)) {
                const origLower = original.toLowerCase();
                const origSpaced = origLower.replace(/_/g, ' ');
                if (origLower.startsWith(queryNorm) || origSpaced.startsWith(queryLower) ||
                    origLower.includes(queryNorm) || origSpaced.includes(queryLower)) {
                    if (!results.some(r => r.en === original)) {
                        results.push({ en: original, count: undefined, category: null, isAliasMatch: true });
                    }
                }
            }
            return results;
        }
        function mergeNaiAliasMatches(matches, query) {
            const aliasMatches = findNaiAliasMatches(query);
            if (!aliasMatches.length) return matches;
            const matchNames = new Set(matches.map(m => m.en));
            const additional = aliasMatches.filter(a => !matchNames.has(a.en));
            return [...additional, ...matches];
        }
        function shouldSkipWeightSuggestions(textBeforeCursor, delimiterIndex) {
            if (delimiterIndex < 0 || textBeforeCursor[delimiterIndex] !== ':') return false;
            if (textBeforeCursor.substring(delimiterIndex - 1, delimiterIndex + 1) === '::') { return false; }
            let i = delimiterIndex - 1;
            if (i >= 0 && textBeforeCursor[i] === ':') {
                i--;
                while (i >= 0 && /\s/.test(textBeforeCursor[i])) i--;
                if (i >= 0 && /[\d.]/.test(textBeforeCursor[i])) {
                    let end = i;
                    while (i >= 0 && /[\d.]/.test(textBeforeCursor[i])) i--;
                    const numericPart = textBeforeCursor.substring(i + 1, end + 1);
                    if (numericPart && /^\d+(?:\.\d+)?$/.test(numericPart)) {
                        const precedingChar = i >= 0 ? textBeforeCursor[i] : '';
                        if (i < 0 || BREAK_CHARS.includes(precedingChar) || /\s/.test(precedingChar)) { return true; }
                    }
                }
                return false;
            }
            while (i >= 0 && /\s/.test(textBeforeCursor[i])) i--;
            if (i < 0) return false;
            let end = i;
            while (i >= 0 && /[\d.]/.test(textBeforeCursor[i])) i--;
            const numericPart = textBeforeCursor.substring(i + 1, end + 1);
            if (!numericPart || !/^\d+(?:\.\d+)?$/.test(numericPart)) return false;
            const precedingChar = i >= 0 ? textBeforeCursor[i] : '';
            if (i >= 0 && !BREAK_CHARS.includes(precedingChar) && !/\s/.test(precedingChar)) return false;
            return true;
        }
        function getClonedSelectionRange() {
            const selection = window.getSelection();
            if (!selection || !selection.rangeCount) return null;
            return selection.getRangeAt(0).cloneRange();
        }
        function applyTranslationPairs(pairs) {
            const merged = new Map(translations);
            for (const [en, zh, category, count, notes] of pairs) {
                if (!en || !zh) continue;
                merged.set(en, zh);
                if (category !== null && category !== undefined) {
                    translationMeta.set(en, {
                        category: Number(category),
                        count: Number(count) || undefined,
                        notes: notes || undefined,
                    });
                }
                const existing = tagCatalog.get(en);
                if (existing) {
                    if (notes) existing.notes = notes;
                } else if (category !== null && category !== undefined) {
                    tagCatalog.set(en, {
                        category: Number(category),
                        count: Number(count) || undefined,
                        notes: notes || undefined,
                    });
                }
            }
            translations = merged;
            rebuildAliasIndex();
        }
        const CJK_ALIAS_RE = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/;
        function rebuildAliasIndex() {
            const bucketMap = new Map();
            for (const [en, meta] of tagCatalog.entries()) {
                if (!meta || !meta.aliases || !meta.aliases.length) continue;
                for (const alias of meta.aliases) {
                    const key = String(alias).toLowerCase().trim();
                    if (!key) continue;
                    let bucket = bucketMap.get(key);
                    if (!bucket) { bucket = []; bucketMap.set(key, bucket); }
                    if (bucket[bucket.length - 1] !== en) bucket.push(en);
                }
            }
            const all = [];
            const cjk = [];
            const byCanonical = new Map();
            for (const [alias, tags] of bucketMap.entries()) {
                const entry = { alias, norm: normalizeQuery(alias), spaced: alias.replace(/_/g, ' '), tags };
                all.push(entry);
                if (CJK_ALIAS_RE.test(alias)) cjk.push(entry);
                const canonicalAlias = canonicalTagKey(alias);
                if (!canonicalAlias) continue;
                const list = byCanonical.get(canonicalAlias);
                if (list) {
                    for (const en of tags) if (!list.includes(en)) list.push(en);
                } else {
                    byCanonical.set(canonicalAlias, tags.slice());
                }
            }
            aliasEntries = all;
            cjkAliasEntries = cjk;
            aliasCategoryIndex = byCanonical;
        }

        function parseCsvLine(line) {
            const fields = [];
            let current = '';
            let quoted = false;
            for (let i = 0; i < line.length; i++) {
                const ch = line[i];
                if (quoted) {
                    if (ch === '"') {
                        if (line[i + 1] === '"') { current += '"'; i++; }
                        else quoted = false;
                    } else {
                        current += ch;
                    }
                } else if (ch === '"') {
                    quoted = true;
                } else if (ch === ',') {
                    fields.push(current);
                    current = '';
                } else {
                    current += ch;
                }
            }
            fields.push(current);
            return fields;
        }
        function pickTranslationLabel(tag, aliases, zh) {
            const hasChinese = (value) => /[\u3400-\u9fff]/.test(value);
            if (hasChinese(zh)) return zh;
            const chineseAlias = aliases.find(hasChinese);
            if (chineseAlias) return chineseAlias;
            const fallbackAlias = aliases.find((alias) => alias.length > 1 && !alias.startsWith('/'));
            return fallbackAlias || aliases[0] || zh || tag;
        }
        function parseTranslationCsv(text) {
            const pairs = [];
            const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
            for (const line of lines) {
                if (!line || line.startsWith('tag,')) continue;
                const fields = parseCsvLine(line);
                if (fields.length < 4) continue;
                const en = fields[0].trim();
                const aliases = fields[2].split('|').map((alias) => alias.trim()).filter(Boolean);
                const zh = fields[3].trim();
                const category = Number(fields[1]);
                const count = Number(fields[4]);
                const notes = (fields[5] || '').trim();
                if (en) {
                    tagCatalog.set(en, {
                        category: Number.isFinite(category) ? category : null,
                        count: Number.isFinite(count) ? count : undefined,
                        notes: notes || undefined,
                        aliases: aliases.length ? aliases : undefined,
                    });
                }
                const label = pickTranslationLabel(en, aliases, zh);
                if (en && label && label !== en) {
                    pairs.push([
                        en,
                        label,
                        Number.isFinite(category) ? category : null,
                        Number.isFinite(count) ? count : undefined,
                        notes || undefined,
                    ]);
                }
            }
            return pairs;
        }
        const NAI_V5_TAG_GLOSSARY = [
            ['depthness', '纵深阴影', 0],
            ['attractive male', '有魅力的男性', 0],
            ['low complexity', '低复杂度', 0],
            ['medium complexity', '中等复杂度', 0],
            ['high complexity', '高复杂度', 0],
            ['ultra complexity', '超高复杂度', 0],
            ['has alpha', '使用 Alpha 通道', 0],
            ['transparent background', '透明背景', 0],
            ['alpha transparency', 'Alpha 半透明', 0],
            ['meta:novel era', '小说时代风格', 5],
            ['meta:golden era', '黄金时代风格', 5],
            ['year 2024', '2024 年', 5],
            ['year 2025', '2025 年', 5],
            ['year 2026', '2026 年', 5],
            ['visual novel art', '视觉小说画风', 0],
            ['visual novel bg', '视觉小说背景', 0],
            ['visual novel cg', '视觉小说 CG', 0],
            ['visual novel chibi', '视觉小说 Q 版', 0],
            ['visual novel sprite', '视觉小说立绘', 0],
            ['fur dataset', '兽人数据集（V5）', 5],
            ['background dataset', '背景数据集（V5）', 5],
            ['multiple views', '多视角', 0],
            ['turnaround', '转面设定图', 0],
            ['reference sheet', '角色设定图', 0],
            ['cropped shoulders', '肩部裁切特写', 0],
            ['expressions', '表情集', 0],
            ['no text', '无文字', 0],
        ];
        const V5_TAG_KEYS = new Set(NAI_V5_TAG_GLOSSARY.map((entry) => entry[0]));
        const V5_OFFICIAL_TAG_KEYS = new Set(
            NAI_V5_TAG_GLOSSARY
                .filter(([en]) => !/^year \d{4}$/i.test(en))
                .map(([en]) => en),
        );
        const v5TagRank = (tag) => V5_TAG_KEYS.has(tag) ? 0 : 1;
        function seedV5TagGlossary() {
            for (const [en, zh, category] of NAI_V5_TAG_GLOSSARY) {
                translations.set(en, zh);
                translationMeta.set(en, { category });
                tagCatalog.set(en, { category });
            }
        }
        function loadTranslations() {
            translations = new Map();
            translationMeta = new Map();
            tagCatalog = new Map();
            aliasEntries = [];
            cjkAliasEntries = [];
            aliasCategoryIndex = new Map();
            seedV5TagGlossary();
        }

        function storageGet(key) {
            return new Promise((resolve) => {
                try {
                    chrome.storage.local.get(key, (value) => resolve(value || {}));
                } catch (_) {
                    resolve({});
                }
            });
        }

        function readPopupState() {
            try {
                const value = GM_getValue(POPUP_STATE_KEY, null);
                return value && typeof value === 'object' ? value : null;
            } catch (_) {
                return null;
            }
        }
        function writePopupState(state) {
            try { GM_setValue(POPUP_STATE_KEY, state); } catch (_) { }
        }
        function persistPopupState() {
            if (!popup || popup.style.display === 'none') return;
            const rect = popup.getBoundingClientRect();
            writePopupState({
                width: Math.round(rect.width),
                height: Math.round(rect.height),
                left: Math.round(rect.left),
                top: Math.round(rect.top),
                autoSized: popup.dataset.autoSized === '1',
                pinned: popupPinned,
                viewMode: popup.dataset.viewMode === 'list' ? 'list' : 'cards',
            });
        }
        function applyPopupState(state) {
            if (!popup || !state) return;
            const width = Math.max(POPUP_MIN_W, Math.min(Number(state.width) || POPUP_BASE_W, innerWidth - 16));
            const height = Math.max(POPUP_MIN_H, Math.min(Number(state.height) || POPUP_BASE_H, innerHeight - 16));
            popup.style.width = `${Math.round(width)}px`;
            popup.style.height = `${Math.round(height)}px`;
            popup.dataset.autoSized = state.autoSized ? '1' : '';
            if (Number.isFinite(state.left) && Number.isFinite(state.top)) {
                const left = Math.max(8, Math.min(state.left, innerWidth - width - 8));
                const top = Math.max(8, Math.min(state.top, innerHeight - height - 8));
                popupManualPosition = { left, top };
                popup.style.left = `${left}px`;
                popup.style.top = `${top}px`;
            }
            popup.dataset.viewMode = state.viewMode === 'list' ? 'list' : 'cards';
            popupPinned = Boolean(state.pinned);
            syncDockedDetailPanel();
        }
        function toggleSuggestionView(button) {
            if (!popup) return;
            suggestionRowsCache = null;
            const listMode = popup.dataset.viewMode === 'list';
            popup.dataset.viewMode = listMode ? 'cards' : 'list';
            if (button) button.innerHTML = listMode ? CARD_VIEW_SVG : LIST_VIEW_SVG;
            persistPopupState();
            refreshPopupAfterFavoriteChange();
        }
        let cloudCacheLoaded = false;
        async function loadCloudCache() {
            if (cloudCacheLoaded) return;
            cloudCacheLoaded = true;
            try {
                const data = await storageGet(REMOTE_CACHE_KEY);
                const cloudCache = data[REMOTE_CACHE_KEY];
                if (!cloudCache || !Array.isArray(cloudCache.translations)) return;
                for (const [en, zh, category, count, notes] of cloudCache.translations) {
                    if (!en || !zh) continue;
                    if (!translations.has(en)) translations.set(en, zh);
                    if (category !== null && category !== undefined) {
                        translationMeta.set(en, {
                            category: Number(category),
                            count: Number(count) || undefined,
                            notes: notes || undefined,
                        });
                    }
                    if (!tagCatalog.has(en)) {
                        tagCatalog.set(en, {
                            category: category !== null && category !== undefined ? Number(category) : null,
                            count: Number(count) || undefined,
                            notes: notes || undefined,
                        });
                    }
                }
                if (Array.isArray(cloudCache.catalog)) {
                    for (const [en, category, count, notes, aliases] of cloudCache.catalog) {
                        if (en) {
                            tagCatalog.set(en, {
                                category,
                                count: Number(count) || undefined,
                                notes: notes || undefined,
                                aliases: Array.isArray(aliases) ? aliases : undefined,
                            });
                        }
                    }
                }
                rebuildAliasIndex();
                remoteTranslationsAt = Number(cloudCache.updatedAt) || 0;
            } catch (_) { }
        }
        function gmFetchText(url) {
            return new Promise((resolve, reject) => {
                if (typeof GM_xmlhttpRequest !== 'function') {
                    fetch(url, { credentials: 'omit' })
                        .then((response) => response.ok ? response.text() : Promise.reject(new Error(`HTTP ${response.status}`)))
                        .then(resolve, reject);
                    return;
                }
                GM_xmlhttpRequest({
                    method: 'GET',
                    url,
                    timeout: 20000,
                    headers: { Accept: 'text/csv,text/plain,*/*' },
                    onload: (response) => {
                        if (response.status >= 200 && response.status < 300 && response.responseText) {
                            resolve(response.responseText);
                        } else {
                            reject(new Error(`HTTP ${response.status}`));
                        }
                    },
                    onerror: () => reject(new Error('network')),
                    ontimeout: () => reject(new Error('timeout')),
                });
            });
        }
        async function loadRemoteDictionarySource(source) {
            let lastError = null;
            for (const url of source.urls) {
                try {
                    const text = await gmFetchText(url);
                    const pairs = parseTranslationCsv(text);
                    if (!pairs.length) throw new Error(`empty:${source.name}`);
                    return pairs;
                } catch (error) {
                    lastError = error;
                }
            }
            throw lastError || new Error(`source-failed:${source.name}`);
        }

        async function loadRemoteTranslations(force = false) {
            if (translationsLoading) return;
            translationsLoading = true;
            translationsError = null;
            refreshTranslationView();
            try {
                await loadCloudCache();
                const cacheFresh = remoteTranslationsAt && (Date.now() - remoteTranslationsAt < REMOTE_CACHE_TTL);
                const catalogReady = tagCatalog.size >= REMOTE_MIN_ENTRIES;
                if (!force && cacheFresh && translations.size >= REMOTE_MIN_ENTRIES && catalogReady) return;

                let lastError = null;
                let totalPairs = 0;
                const sources = REMOTE_DICT_SOURCES.slice();

                try {
                    const generalPairs = await loadRemoteDictionarySource(sources.shift());
                    applyTranslationPairs(generalPairs);
                    totalPairs += generalPairs.length;
                    refreshTranslationView();
                } catch (error) {
                    lastError = error;
                }

                const restResults = await Promise.allSettled(sources.map(loadRemoteDictionarySource));
                let restPairs = [];
                for (const result of restResults) {
                    if (result.status === 'fulfilled') {
                        restPairs = restPairs.concat(result.value);
                        totalPairs += result.value.length;
                    } else {
                        lastError = result.reason;
                    }
                }
                if (restPairs.length) applyTranslationPairs(restPairs);

                if (totalPairs >= REMOTE_MIN_ENTRIES) {
                    remoteTranslationsAt = Date.now();
                    const cacheData = {
                        updatedAt: remoteTranslationsAt,
                        translations: Array.from(translations.entries()).map(([en, zh]) => {
                            const meta = translationMeta.get(en);
                            return meta ? [en, zh, meta.category, meta.count, meta.notes] : [en, zh];
                        }),
                        catalog: Array.from(tagCatalog.entries()).map(([en, meta]) => [en, meta.category, meta.count, meta.notes, meta.aliases]),
                    };
                    const writeCache = () => {
                        try { chrome.storage.local.set({ [REMOTE_CACHE_KEY]: cacheData }); } catch (_) { }
                    };
                    if (typeof requestIdleCallback === 'function') {
                        requestIdleCallback(writeCache, { timeout: 1500 });
                    } else {
                        setTimeout(writeCache, 0);
                    }
                } else {
                    translationsError = lastError ? (lastError.message || String(lastError)) : 'unknown';
                }
            } finally {
                translationsLoading = false;
                refreshTranslationView();
            }
        }
        function refreshTranslationView() {
            try { globalThis.__NAI_REFRESH_PROMPT_COLORS__?.(); } catch (_) { }
            if (!isPopupActive || !lastInput) return;
            if (activeView === 'favorites') {
                updatePopup(lastInput, getFavoriteItems(), null, '', 'favorites');
            } else if (activeView === 'excluded') {
                updatePopup(lastInput, getExcludedItems(), null, '', 'excluded');
            } else if (lastQuery && /[\u4e00-\u9fa5]/.test(lastQuery)) {
                if (zhSuggestActive()) searchLocalSuggestions(lastQuery, lastInput);
            } else if (lastQuery && currentMatches.length > 0) {
                updatePopup(lastInput, currentMatches, null, lastQuery, 'suggest');
            }
        }
        function openWikiPage(tagName) { if (!tagName) return; GM_openInTab(`${DANBOORU_API_URL}/wiki_pages/show_or_new?title=${tagName}`, { active: true }); }

        const ZH_PART_PATTERNS = [
            [/眼睛|眼珠|眼球|瞳孔|眸子|双眸|瞳/g, '眼'],
            [/头发|发丝|毛发|发型/g, '发'],
            [/耳朵/g, '耳'],
            [/毛(?![绒线皮衣巾])/g, '发'],
        ];
        const ZH_COLOR_SYNONYMS = [
            ['雪白', '白'], ['纯白', '白'], ['银白', '白'], ['乌黑', '黑'], ['漆黑', '黑'],
            ['蔚蓝', '蓝'], ['天蓝', '蓝'], ['湖蓝', '蓝'], ['粉红', '粉'], ['桃红', '粉'],
            ['金黄', '金'], ['翠绿', '绿'], ['银灰', '灰'], ['银', '灰'],
        ];
        const ZH_PART_SWAPS = [['眼', '瞳'], ['发', '头发'], ['耳', '耳朵']];
        const ZH_VARIANT_LIMIT = 8;
        function escapeRegExpText(text) {
            return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }
        function chineseQueryVariants(query) {
            const base = String(query || '').replace(/[\s\u3000]+/g, '');
            const variants = [];
            const seen = new Set([base]);
            const add = (value) => {
                const text = String(value || '').replace(/[\s\u3000]+/g, '');
                if (!text || seen.has(text) || variants.length >= ZH_VARIANT_LIMIT) return;
                seen.add(text);
                variants.push(text);
            };
            const plain = base.replace(/的/g, '');
            add(plain);
            for (const source of [plain, base]) {
                let part = source;
                for (const [pattern, replacement] of ZH_PART_PATTERNS) part = part.replace(pattern, replacement);
                add(part);
                add(part.replace(/头(?=发)/g, ''));
                add(part.replace(/(.)色(?=\S)/g, '$1'));
                add(part.replace(/(.)色(?=\S)/g, '$1').replace(/头(?=发)/g, ''));
            }
            for (const form of variants.slice()) {
                for (const [from, to] of ZH_PART_SWAPS) {
                    if (!form.includes(from)) continue;
                    add(form.split(from).join(to));
                    break;
                }
            }
            for (const form of [base, ...variants]) {
                for (const [from, to] of ZH_COLOR_SYNONYMS) {
                    if (!form.includes(from)) continue;
                    add(form.split(from).join(to));
                    break;
                }
            }
            return variants;
        }

        function searchLocalSuggestions(query, input) {
            if (!translations.size) return;
            if (!zhSuggestActive()) return;
            const queryLower = query.toLowerCase();
            const variants = chineseQueryVariants(query);
            const variantRegex = variants.length
                ? new RegExp(variants.map(escapeRegExpText).join('|'), 'i')
                : null;
            const rankedItems = [];
            const seenZh = new Set();
            for (const [en, zh] of translations.entries()) {
                const zhLower = zh.toLowerCase();
                let score = 0;
                if (zhLower.startsWith(queryLower)) score = 1;
                else if (zhLower.includes(queryLower)) score = 2;
                else if (variantRegex && variantRegex.test(zhLower)) score = 5;
                if (score > 0) {
                    const meta = translationMeta.get(en);
                    seenZh.add(en);
                    rankedItems.push({
                        score: score,
                        data: {
                            en: en,
                            count: meta ? meta.count : undefined,
                            category: meta ? meta.category : null,
                            isSynonym: score === 5 ? true : undefined,
                        },
                    });
                }
            }
            if (cjkAliasEntries.length) {
                let aliasHits = 0;
                for (const entry of cjkAliasEntries) {
                    if (aliasHits >= 80) break;
                    let score = -1;
                    if (entry.alias.startsWith(queryLower)) score = 3;
                    else if (entry.alias.includes(queryLower)) score = 4;
                    else if (variantRegex && variantRegex.test(entry.alias)) score = 5;
                    if (score < 0) continue;
                    for (const en of entry.tags) {
                        if (seenZh.has(en)) continue;
                        seenZh.add(en);
                        const meta = translationMeta.get(en) || tagCatalog.get(en);
                        rankedItems.push({
                            score,
                            data: {
                                en,
                                count: meta ? meta.count : undefined,
                                category: meta ? meta.category : null,
                                isAliasMatch: true,
                                isSynonym: score === 5 ? true : undefined,
                            },
                        });
                        aliasHits += 1;
                    }
                }
            }
            let finalMatches = rankedItems.sort((a, b) => (
                a.score - b.score
                || v5TagRank(a.data.en) - v5TagRank(b.data.en)
                || (Number(b.data.count) || 0) - (Number(a.data.count) || 0)
            )).map(item => item.data).slice(0, getMaxSuggestions());
            finalMatches = mergeMatchedFavorites(finalMatches, query);
            finalMatches = mergeNaiAliasMatches(finalMatches, query);
            const synonymHint = finalMatches.length && finalMatches.every((item) => item.isSynonym)
                ? settingsText('没有完全相同的写法，下面按同义理解', 'No exact wording — showing synonyms below')
                : null;
            updatePopup(input, finalMatches, synonymHint, query);
        }
        function searchLocalEnglish(query, input) {
            if (!tagCatalog.size && !translations.size) return false;
            const queryLower = query.toLowerCase().trim();
            const queryNorm = normalizeQuery(queryLower);
            const querySpaced = queryLower.replace(/\s+/g, ' ');
            if (!queryNorm) return false;
            const rankedItems = [];
            for (const en of (tagCatalog.size ? tagCatalog.keys() : translations.keys())) {
                const enLower = en.toLowerCase();
                const enNorm = normalizeQuery(enLower);
                const enSpaced = enLower.replace(/_/g, ' ');
                let score = -1;
                if (enNorm === queryNorm || enSpaced === querySpaced) score = 0;
                else if (enNorm.startsWith(queryNorm) || enSpaced.startsWith(querySpaced)) score = 1;
                else if (enNorm.includes(queryNorm) || enSpaced.includes(querySpaced)) score = 2;
                if (score < 0) continue;
                const meta = tagCatalog.get(en) || translationMeta.get(en);
                rankedItems.push({
                    score,
                    data: {
                        en,
                        count: meta ? meta.count : undefined,
                        category: meta ? meta.category : null,
                    },
                });
            }
            if (aliasEntries.length && queryNorm.length >= 2) {
                const seenEn = new Set(rankedItems.map((item) => item.data.en));
                let aliasHits = 0;
                for (const entry of aliasEntries) {
                    if (aliasHits >= 80) break;
                    let score = -1;
                    if (entry.norm === queryNorm || entry.spaced === querySpaced) score = 3;
                    else if (entry.norm.startsWith(queryNorm) || entry.spaced.startsWith(querySpaced)) score = 4;
                    else if (entry.norm.includes(queryNorm) || entry.spaced.includes(querySpaced)) score = 5;
                    if (score < 0) continue;
                    for (const en of entry.tags) {
                        if (seenEn.has(en)) continue;
                        seenEn.add(en);
                        const meta = tagCatalog.get(en) || translationMeta.get(en);
                        rankedItems.push({
                            score,
                            data: {
                                en,
                                count: meta ? meta.count : undefined,
                                category: meta ? meta.category : null,
                                isAliasMatch: true,
                            },
                        });
                        aliasHits += 1;
                    }
                }
            }
            if (!rankedItems.length) return false;
            let matches = rankedItems.sort((a, b) => (
                a.score - b.score
                || v5TagRank(a.data.en) - v5TagRank(b.data.en)
                || (Number(b.data.count) || 0) - (Number(a.data.count) || 0)
                || a.data.en.length - b.data.en.length
            )).map((item) => item.data).slice(0, getMaxSuggestions());
            matches = mergeMatchedFavorites(matches, query);
            matches = mergeNaiAliasMatches(matches, query);
            updatePopup(input, matches, null, query);
            return true;
        }
        function isPromptSeparator(ch) {
            return ch === '_' || ch === ' ';
        }
        function editDistanceWithin(a, b, max) {
            const aLen = a.length;
            const bLen = b.length;
            if (Math.abs(aLen - bLen) > max) return max + 1;
            if (!aLen) return bLen;
            if (!bLen) return aLen;
            let prevPrev = null;
            let prev = new Array(bLen + 1);
            for (let j = 0; j <= bLen; j += 1) prev[j] = j;
            for (let i = 1; i <= aLen; i += 1) {
                const curr = new Array(bLen + 1);
                curr[0] = i;
                let rowMin = i;
                const aChar = a[i - 1];
                const aPrev = i > 1 ? a[i - 2] : '';
                for (let j = 1; j <= bLen; j += 1) {
                    const bChar = b[j - 1];
                    const same = aChar === bChar || (isPromptSeparator(aChar) && isPromptSeparator(bChar));
                    let value = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + (same ? 0 : 1));
                    if (prevPrev && j > 1) {
                        const bPrev = b[j - 2];
                        const swapped = (aChar === bPrev || (isPromptSeparator(aChar) && isPromptSeparator(bPrev)))
                            && (aPrev === bChar || (isPromptSeparator(aPrev) && isPromptSeparator(bChar)));
                        if (swapped) value = Math.min(value, prevPrev[j - 2] + 1);
                    }
                    curr[j] = value;
                    if (value < rowMin) rowMin = value;
                }
                if (rowMin > max) return max + 1;
                prevPrev = prev;
                prev = curr;
            }
            return prev[bLen];
        }
        function findFuzzyMatches(queryText, limit) {
            const query = String(queryText).toLowerCase().replace(/\s+/g, ' ').trim();
            if (query.length < 3 || query.length > 40) return [];
            if (!/^[a-z0-9 _]+$/.test(query)) return [];
            const cached = fuzzySuggestCache.get(query);
            if (cached) return cached;
            const max = query.length <= 5 ? 1 : 2;
            const deadline = performance.now() + 35;
            const firstChar = query[0];
            const firstCode = query.charCodeAt(0);
            const queryLength = query.length;
            const scored = [];
            const source = tagCatalog.size ? tagCatalog.keys() : translations.keys();
            let checked = 0;
            for (const en of source) {
                checked += 1;
                if ((checked & 255) === 0 && performance.now() > deadline) break;
                if (en.charCodeAt(0) !== firstCode && en[0] !== firstChar) continue;
                if (Math.abs(en.length - queryLength) > max) continue;
                const distance = editDistanceWithin(query, en, max);
                if (distance > max) continue;
                const meta = tagCatalog.get(en) || translationMeta.get(en);
                scored.push({
                    distance,
                    count: Number(meta && meta.count) || 0,
                    category: meta ? meta.category : null,
                    en,
                });
            }
            scored.sort((a, b) => a.distance - b.distance || b.count - a.count);
            const result = scored.slice(0, limit).map((item) => ({
                en: item.en,
                count: item.count || undefined,
                category: item.category,
                isFuzzy: true,
            }));
            fuzzySuggestCache.set(query, result);
            if (fuzzySuggestCache.size > 60) fuzzySuggestCache.delete(fuzzySuggestCache.keys().next().value);
            return result;
        }
        function searchFuzzyEnglish(query, input) {
            if (!tagCatalog.size && !translations.size) return false;
            const matches = findFuzzyMatches(query, 8);
            if (!matches.length) return false;
            updatePopup(input, matches, settingsText('没有精确匹配，下面是最接近的标签', 'No exact match — closest tags below'), query);
            return true;
        }
        function parseGelbooruResponse(text) {
            const data = JSON.parse(text);
            if (!Array.isArray(data)) return [];
            const categoryMap = { tag: 0, artist: 1, copyright: 3, character: 4, metadata: 5 };
            return data
                .map((item) => ({
                    en: item.value || item.label || '',
                    count: Number(item.post_count) || undefined,
                    category: categoryMap[item.category] ?? 0,
                }))
                .filter((tag) => tag.en);
        }

        function parseDanbooruResponse(text) {
            const data = JSON.parse(text);
            if (!Array.isArray(data)) return [];
            return data
                .map((tag) => ({
                    en: tag.name,
                    count: tag.post_count,
                    category: tag.category,
                }))
                .filter((tag) => tag.en);
        }

        function requestTagSuggestions(query, input, options) {
            const { prefixOnly = false, onSuccess, onFailure } = options;
            const normalizedQuery = normalizeQuery(query);
            if (!normalizedQuery) { hidePopup(); return; }

            const cacheKey = `${prefixOnly ? 'prefix' : 'search'}:${normalizedQuery}`;
            const cached = suggestionCache.get(cacheKey);
            if (cached && Date.now() - cached.timestamp < SUGGESTION_CACHE_TTL) {
                onSuccess(cached.matches);
                return;
            }

            if (apiAbortController) apiAbortController.abort();
            apiAbortController = new AbortController();
            const sequence = ++requestSequence;

            const searchPattern = prefixOnly || normalizedQuery.length <= SHORT_QUERY_PREFIX_LENGTH
                ? `${normalizedQuery}*`
                : `*${normalizedQuery}*`;

            const providers = [
                {
                    name: 'Danbooru',
                    url: `${DANBOORU_API_URL}/tags.json?${new URLSearchParams({
                        'search[name_matches]': searchPattern,
                        'search[order]': 'count',
                        limit: String(getMaxSuggestions()),
                        'search[hide_empty]': 'true',
                    }).toString()}`,
                    referer: 'https://danbooru.donmai.us/',
                    parse: parseDanbooruResponse,
                },
                {
                    name: 'Gelbooru',
                    url: `${GELBOORU_API_URL}?${new URLSearchParams({
                        page: 'autocomplete2',
                        type: 'tag_query',
                        term: searchPattern,
                        limit: String(getMaxSuggestions()),
                    }).toString()}`,
                    referer: 'https://gelbooru.com/',
                    parse: parseGelbooruResponse,
                },
            ];

            let settled = false;
            let failed = 0;
            let hedgeTimer = 0;
            const started = [false, false];

            const finishFailure = (index, reason) => {
                if (settled || sequence !== requestSequence) return;
                failed += 1;
                console.warn(`[NAI Prompt Helper] ${providers[index].name} ${reason}`);
                if (failed >= providers.length) {
                    settled = true;
                    clearTimeout(hedgeTimer);
                    onFailure();
                } else if (!started[index + 1]) {
                    startProvider(index + 1);
                }
            };

            const startProvider = (index) => {
                if (settled || sequence !== requestSequence || index >= providers.length || started[index]) return;
                started[index] = true;
                const provider = providers[index];
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: provider.url,
                    timeout: API_TIMEOUT_MS,
                    headers: {
                        Accept: 'application/json,text/plain,*/*',
                    },
                    onload: function (response) {
                        if (settled || sequence !== requestSequence) return;
                        if (response.status === 200) {
                            try {
                                const matches = provider.parse(response.responseText);
                                if (matches.length) {
                                    settled = true;
                                    clearTimeout(hedgeTimer);
                                    suggestionCache.set(cacheKey, { matches, timestamp: Date.now() });
                                    if (suggestionCache.size > SUGGESTION_CACHE_LIMIT) {
                                        suggestionCache.delete(suggestionCache.keys().next().value);
                                    }
                                    onSuccess(matches, provider.name);
                                    return;
                                }
                            } catch (error) {
                                console.warn(`[NAI Prompt Helper] ${provider.name} 返回内容解析失败:`, error);
                            }
                        }
                        finishFailure(index, `返回 HTTP ${response.status} 或空结果`);
                    },
                    ontimeout: function () {
                        finishFailure(index, '请求超时');
                    },
                    onerror: function () {
                        finishFailure(index, '请求失败');
                    },
                });
            };

            startProvider(0);
            hedgeTimer = setTimeout(() => {
                if (!settled) startProvider(1);
            }, 220);
        }

        function fetchSuggestions(query, input) {
            requestTagSuggestions(query, input, {
                onSuccess: function (matches) {
                    let finalMatches = mergeMatchedFavorites(matches, query);
                    finalMatches = mergeNaiAliasMatches(finalMatches, query);
                    updatePopup(input, finalMatches, null, query);
                },
                onFailure: function () {
                    if (!isPopupActive || !currentMatches.length) hidePopup();
                },
            });
        }

        function fetchEmoticonSuggestions(query, input) {
            const aliasMatches = findNaiAliasMatches(query);
            const normalizedQuery = normalizeQuery(query);
            if (!normalizedQuery) {
                if (aliasMatches.length > 0) {
                    updatePopup(input, aliasMatches, null, query);
                } else {
                    hidePopup();
                }
                return;
            }

            requestTagSuggestions(query, input, {
                prefixOnly: true,
                onSuccess: function (matches) {
                    const matchNames = new Set(matches.map((m) => m.en));
                    const uniqueAliases = aliasMatches.filter((a) => !matchNames.has(a.en));
                    let finalMatches = [...uniqueAliases, ...matches];
                    finalMatches = mergeMatchedFavorites(finalMatches, query);
                    if (finalMatches.length > 0) {
                        updatePopup(input, finalMatches, null, query);
                    } else {
                        hidePopup();
                    }
                },
                onFailure: function () {
                    if (aliasMatches.length > 0) {
                        updatePopup(input, aliasMatches, null, query);
                    } else {
                        hidePopup();
                    }
                },
            });
        }

        function parseCssColor(value) {
            if (!value || value === 'transparent') return null;
            const rgb = String(value).match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)$/i);
            if (rgb) {
                return {
                    r: Number(rgb[1]),
                    g: Number(rgb[2]),
                    b: Number(rgb[3]),
                    a: rgb[4] === undefined ? 1 : Number(rgb[4]),
                };
            }
            const hex = String(value).trim().match(/^#([0-9a-f]{3,8})$/i);
            if (!hex) return null;
            let raw = hex[1];
            if (raw.length === 3 || raw.length === 4) raw = raw.split('').map((ch) => ch + ch).join('');
            if (raw.length !== 6 && raw.length !== 8) return null;
            return {
                r: parseInt(raw.slice(0, 2), 16),
                g: parseInt(raw.slice(2, 4), 16),
                b: parseInt(raw.slice(4, 6), 16),
                a: raw.length === 8 ? parseInt(raw.slice(6, 8), 16) / 255 : 1,
            };
        }

        function cssColor(color, alpha = color.a) {
            return `rgba(${Math.round(color.r)}, ${Math.round(color.g)}, ${Math.round(color.b)}, ${Number(alpha.toFixed(3))})`;
        }

        function mixColors(a, b, amount) {
            const t = Math.max(0, Math.min(1, amount));
            return {
                r: a.r * (1 - t) + b.r * t,
                g: a.g * (1 - t) + b.g * t,
                b: a.b * (1 - t) + b.b * t,
                a: a.a * (1 - t) + b.a * t,
            };
        }

        function compositeColor(fg, bg) {
            if (fg.a >= 1) return { ...fg, a: 1 };
            return {
                r: fg.r * fg.a + bg.r * (1 - fg.a),
                g: fg.g * fg.a + bg.g * (1 - fg.a),
                b: fg.b * fg.a + bg.b * (1 - fg.a),
                a: 1,
            };
        }

        function relativeLuminance(color) {
            const channel = (value) => {
                const v = value / 255;
                return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
            };
            return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
        }

        function contrastRatio(a, b) {
            const l1 = relativeLuminance(a);
            const l2 = relativeLuminance(b);
            const light = Math.max(l1, l2);
            const dark = Math.min(l1, l2);
            return (light + 0.05) / (dark + 0.05);
        }

        function findComputedColor(selectors, property) {
            for (const selector of selectors) {
                const elements = document.querySelectorAll(selector);
                for (const element of elements) {
                    const color = parseCssColor(getComputedStyle(element)[property]);
                    if (color && (property !== 'backgroundColor' || color.a > 0.01)) return color;
                }
            }
            return null;
        }

        const POPUP_THEME_TTL = 2000;
        let popupThemeCache = null;
        let popupThemeAt = 0;
        function applyNovelAiPopupTheme(popup, requireAccent = false) {
            const now = performance.now();
            if (popupThemeCache && now - popupThemeAt < POPUP_THEME_TTL) {
                for (const [name, value] of Object.entries(popupThemeCache.variables)) {
                    if (popup.style.getPropertyValue(name) !== value) popup.style.setProperty(name, value);
                    if (document.documentElement.style.getPropertyValue(name) !== value) {
                        document.documentElement.style.setProperty(name, value);
                    }
                }
                popup.dataset.naiTheme = popupThemeCache.isLight ? 'light' : 'dark';
                return true;
            }
            const fallbackPage = { r: 19, g: 21, b: 44, a: 1 };
            const pageBg = findComputedColor(['.image-gen-page', 'body'], 'backgroundColor') || fallbackPage;
            let panelBg = findComputedColor([
                '.image-gen-panel',
                '.image-gen-navbar',
                '[data-layout-panel="true"]',
            ], 'backgroundColor') || pageBg;
            panelBg = compositeColor(panelBg, pageBg);

            let text = findComputedColor(['.image-gen-panel', '.image-gen-page', 'body'], 'color') || { r: 255, g: 255, b: 255, a: 1 };
            text = compositeColor(text, panelBg);
            const isLight = relativeLuminance(panelBg) > 0.55;
            if (contrastRatio(text, panelBg) < 4.5) {
                text = isLight ? { r: 17, g: 19, b: 27, a: 1 } : { r: 255, g: 255, b: 255, a: 1 };
            }

            let accent = findComputedColor(['.image-gen-generate-button'], 'backgroundColor');
            const foundAccent = Boolean(accent && accent.a >= 0.1);
            if (!foundAccent) accent = text;
            accent = compositeColor(accent, panelBg);
            const usableAccent = foundAccent && contrastRatio(accent, panelBg) >= 1.35;
            if (!usableAccent) accent = text;
            if (requireAccent && !usableAccent) return false;

            let accentText = findComputedColor(['.image-gen-generate-button'], 'color')
                || (relativeLuminance(accent) > 0.55 ? { r: 17, g: 19, b: 27, a: 1 } : { r: 255, g: 255, b: 255, a: 1 });
            accentText = compositeColor(accentText, accent);
            if (contrastRatio(accentText, accent) < 3) {
                accentText = relativeLuminance(accent) > 0.55
                    ? { r: 17, g: 19, b: 27, a: 1 }
                    : { r: 255, g: 255, b: 255, a: 1 };
            }

            let border = findComputedColor(['.image-gen-panel', '[data-layout-panel="true"]'], 'borderRightColor');
            if (!border || border.a < 0.05) border = mixColors(panelBg, text, 0.2);
            border = compositeColor(border, panelBg);

            const muted = mixColors(text, panelBg, 0.58);
            const mutedSoft = mixColors(text, panelBg, 0.38);
            const surface = mixColors(panelBg, text, isLight ? 0.035 : 0.055);
            const hint = mixColors(panelBg, text, isLight ? 0.02 : 0.025);
            const hover = mixColors(panelBg, text, isLight ? 0.07 : 0.1);
            const selected = mixColors(panelBg, accent, isLight ? 0.18 : 0.26);
            const accentSoft = mixColors(panelBg, accent, 0.12);
            const accentBorder = mixColors(accent, border, 0.45);
            const borderSoft = mixColors(border, panelBg, 0.45);
            const scroll = mixColors(panelBg, text, 0.24);
            const danger = isLight ? { r: 178, g: 40, b: 48, a: 1 } : { r: 255, g: 132, b: 132, a: 1 };
            const findComputedFont = (selectors) => {
                for (const selector of selectors) {
                    const element = document.querySelector(selector);
                    if (!element) continue;
                    const value = getComputedStyle(element).fontFamily;
                    if (value) return value;
                }
                return '';
            };
            const panelFont = findComputedFont([
                '.image-gen-panel',
                '.image-gen-main',
                '.image-gen-navbar',
                '[data-layout-panel="true"]',
                '[role="dialog"]',
            ]);
            const pageFont = findComputedFont(['.image-gen-page', 'body']);
            const font = panelFont || pageFont || 'system-ui, sans-serif';

            const variables = {
                '--nai-popup-bg': cssColor(panelBg, 0.97),
                '--nai-popup-surface': cssColor(surface, 1),
                '--nai-popup-hint': cssColor(hint, 1),
                '--nai-popup-text': cssColor(text, 1),
                '--nai-popup-muted': cssColor(muted, 1),
                '--nai-popup-muted-soft': cssColor(mutedSoft, 1),
                '--nai-popup-border': cssColor(border, 1),
                '--nai-popup-border-soft': cssColor(borderSoft, 1),
                '--nai-popup-accent': cssColor(accent, 1),
                '--nai-popup-accent-text': cssColor(accentText, 1),
                '--nai-popup-accent-soft': cssColor(accentSoft, 1),
                '--nai-popup-accent-border': cssColor(accentBorder, 1),
                '--nai-popup-accent-strong': cssColor(mixColors(accent, text, 0.28), 1),
                '--nai-popup-hover': cssColor(hover, 1),
                '--nai-popup-selected': cssColor(selected, 1),
                '--nai-popup-scroll': cssColor(scroll, 1),
                '--nai-popup-danger': cssColor(danger, 1),
                '--nai-popup-danger-soft': cssColor(danger, 0.08),
                '--nai-popup-shadow': isLight
                    ? '0 18px 48px rgba(0, 0, 0, 0.18)'
                    : '0 18px 48px rgba(0, 0, 0, 0.55)',
                '--nai-popup-font': font,
            };
            for (const [name, value] of Object.entries(variables)) {
                popup.style.setProperty(name, value);
                document.documentElement.style.setProperty(name, value);
            }
            popup.dataset.naiTheme = isLight ? 'light' : 'dark';
            popupThemeCache = { variables, isLight };
            popupThemeAt = now;
            return true;
        }
        try { globalThis.__NAIApplyPopupTheme = applyNovelAiPopupTheme; } catch (_) { }

        function escapeSuggestionHtml(value) {
            return String(value).replace(/[&<>"']/g, (char) => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;',
            }[char]));
        }

        function suggestionCategoryLabel(category) {
            const categoryId = Number(category) || 0;
            const labelsZh = { 0: '通用', 1: '画师', 3: '作品', 4: '角色', 5: '元数据' };
            const labelsEn = { 0: 'General', 1: 'Artist', 3: 'Series', 4: 'Character', 5: 'Meta' };
            return (isChineseLocale ? labelsZh : labelsEn)[categoryId] || (isChineseLocale ? '通用' : 'General');
        }

        function formatSuggestionCount(count) {
            if (count === undefined || count === null || !Number.isFinite(Number(count))) return '';
            const numeric = Number(count);
            if (numeric >= 1000000) {
                return `${(numeric / 1000000).toFixed(numeric >= 10000000 ? 0 : 1).replace(/\.0$/, '')}M`;
            }
            if (numeric >= 1000) {
                return `${(numeric / 1000).toFixed(numeric >= 10000 ? 0 : 1).replace(/\.0$/, '')}k`;
            }
            return String(numeric);
        }

        function canonicalTagKey(value) {
            return String(value || '')
                .normalize('NFKC')
                .replace(/[\u200B-\u200D\uFEFF]/g, '')
                .replace(/\\/g, '')
                .trim()
                .toLowerCase()
                .replace(/[\s_]+/g, '_');
        }
        function resolveSuggestionCategory(tag) {
            if (!tag) return null;
            const own = tag.category;
            if (own !== null && own !== undefined && Number.isFinite(Number(own))) {
                const value = Number(own);
                if (value >= 0) return value;
            }
            return lookupKnownCategory(tag.en);
        }

        const NAI_QUALITY_TAGS = new Set([
            'best quality', 'amazing quality', 'great quality', 'normal quality',
            'bad quality', 'worst quality', 'high quality', 'low quality',
            'masterpiece', 'top aesthetic', 'very aesthetic', 'aesthetic',
            'displeasing', 'very displeasing',
        ]);
        const NAI_QUALITY_CATEGORY = 5;

        const COUNT_NOUN_TAG_RE = /^(?:\d+\s*\+?\s*)?(girls?|boys?|others?)$/i;

        function lookupAliasCategory(canonical) {
            const list = aliasCategoryIndex.get(canonical);
            if (!list || !list.length) return null;
            for (const en of list) {
                const meta = tagCatalog.get(en) || translationMeta.get(en);
                if (!meta || meta.category === null || meta.category === undefined) continue;
                const category = Number(meta.category);
                if (Number.isFinite(category)) return category;
            }
            return null;
        }

        function lookupKnownCategory(tagName) {
            const raw = String(tagName || '').trim();
            if (!raw) return null;
            const canonical = canonicalTagKey(raw);
            const candidates = new Set([
                raw,
                raw.toLowerCase(),
                raw.replace(/_/g, ' '),
                raw.replace(/_/g, ' ').toLowerCase(),
                canonical,
                canonical.replace(/_/g, ' '),
            ]);
            for (const key of candidates) {
                const meta = tagCatalog.get(key) || translationMeta.get(key);
                if (!meta || meta.category === null || meta.category === undefined) continue;
                const category = Number(meta.category);
                if (Number.isFinite(category)) return category;
            }
            const aliasCategory = lookupAliasCategory(canonical);
            if (aliasCategory !== null) return aliasCategory;
            if (COUNT_NOUN_TAG_RE.test(canonical)) return 0;
            if (NAI_QUALITY_TAGS.has(canonical.replace(/_/g, ' '))) return NAI_QUALITY_CATEGORY;
            return null;
        }

        function lookupKnownCount(tagName) {
            const raw = String(tagName || '').trim();
            if (!raw) return undefined;
            const canonical = canonicalTagKey(raw);
            const candidates = new Set([
                raw,
                raw.toLowerCase(),
                raw.replace(/_/g, ' '),
                raw.replace(/_/g, ' ').toLowerCase(),
                canonical,
                canonical.replace(/_/g, ' '),
            ]);
            const aliasTarget = NAI_TAG_ALIASES[raw] || NAI_TAG_ALIASES[canonical];
            if (aliasTarget) candidates.add(aliasTarget);
            const readCount = (meta) => {
                if (!meta || meta.count === null || meta.count === undefined) return undefined;
                const value = Number(meta.count);
                return Number.isFinite(value) ? value : undefined;
            };
            for (const key of candidates) {
                const count = readCount(tagCatalog.get(key) || translationMeta.get(key));
                if (count !== undefined) return count;
            }
            const list = aliasCategoryIndex.get(canonical);
            if (list) {
                for (const en of list) {
                    const count = readCount(tagCatalog.get(en) || translationMeta.get(en));
                    if (count !== undefined) return count;
                }
            }
            return undefined;
        }

        const PromptCategoryColors = (() => {
            const ROOT_SELECTOR = [
                '.prompt-input-box-prompt',
                '.prompt-input-box-base-prompt',
                '.prompt-input-box-negative-prompt',
                '.prompt-input-box-undesired-content',
                '[class*="character-prompt-input"]',
                '[class*="prompt-input"]',
            ].join(',');
            const EDITABLE_SELECTOR = '[contenteditable="true"], [contenteditable="plaintext-only"], .ProseMirror';
            const CATEGORY_COLORS = {
                0: '#0075f8',
                1: '#f90000',
                3: '#a800ff',
                4: '#00a800',
                5: '#ffa500',
            };
            const page = document.defaultView || window;
            const registry = page.CSS && page.CSS.highlights;
            const HighlightCtor = page.Highlight;
            let refreshTimer = null;

            const CATEGORY_CACHE_KEY = 'nai_prompt_category_cache_v1';
            const CATEGORY_CACHE_LIMIT = 3000;
            const categoryCache = new Map();
            const pendingCategoryTags = new Map();
            const failedCategoryTags = new Set();
            let categoryCacheLoaded = false;
            let categoryLookupTimer = null;
            let categoryLookupBusy = false;
            let categorySaveTimer = null;

            function loadCategoryCache() {
                if (categoryCacheLoaded) return;
                categoryCacheLoaded = true;
                try {
                    if (typeof GM_getValue !== 'function') return;
                    const saved = GM_getValue(CATEGORY_CACHE_KEY, {});
                    if (!saved || typeof saved !== 'object') return;
                    Object.keys(saved).forEach((key) => {
                        const value = Number(saved[key]);
                        if (Number.isInteger(value) && value >= -1 && value <= 5) {
                            categoryCache.set(key, value);
                        }
                    });
                } catch (_) { }
            }

            function persistCategoryCache() {
                if (typeof GM_setValue !== 'function') return;
                clearTimeout(categorySaveTimer);
                categorySaveTimer = setTimeout(() => {
                    categorySaveTimer = null;
                    const data = {};
                    for (const [key, value] of categoryCache) data[key] = value;
                    try { GM_setValue(CATEGORY_CACHE_KEY, data); } catch (_) { }
                }, 400);
            }

            function rememberCategory(tag, category) {
                const key = canonicalTagKey(tag);
                if (!key || !Number.isInteger(category) || category < -1 || category > 5) return;
                if (!categoryCache.has(key) && categoryCache.size >= CATEGORY_CACHE_LIMIT) {
                    const oldest = categoryCache.keys().next().value;
                    if (oldest !== undefined) categoryCache.delete(oldest);
                }
                categoryCache.set(key, category);
                persistCategoryCache();
            }

            function lookupCachedCategory(tag) {
                loadCategoryCache();
                const key = canonicalTagKey(tag);
                if (!key || !categoryCache.has(key)) return null;
                const category = categoryCache.get(key);
                return category === -1 ? null : category;
            }

            function parseDanbooruCategoryResponse(text, tag) {
                const list = JSON.parse(text);
                const item = Array.isArray(list) ? list[0] : null;
                if (!item) return null;
                const name = String(item.name || '').replace(/_/g, ' ');
                if (canonicalTagKey(name) !== canonicalTagKey(tag)) return null;
                const category = Number(item.category);
                return Number.isInteger(category) && category >= 0 && category <= 5 ? category : null;
            }

            function fetchCategory(tag) {
                const searchName = String(tag || '').trim().replace(/_/g, ' ').replace(/ /g, '_');
                if (!searchName) return Promise.resolve(undefined);
                const url = `${DANBOORU_API_URL}/tags.json?${new URLSearchParams({
                    'search[name]': searchName,
                    limit: '1',
                }).toString()}`;
                return new Promise((resolve) => {
                    if (typeof GM_xmlhttpRequest !== 'function') {
                        fetch(url, { credentials: 'omit', headers: { Accept: 'application/json' } })
                            .then((response) => response.ok ? response.text() : Promise.reject(new Error(`HTTP ${response.status}`)))
                            .then((text) => resolve(parseDanbooruCategoryResponse(text, tag)))
                            .catch(() => resolve(undefined));
                        return;
                    }
                    GM_xmlhttpRequest({
                        method: 'GET',
                        url,
                        timeout: 12000,
                        headers: {
                            Accept: 'application/json',
                        },
                        onload: (response) => {
                            if (response.status !== 200) {
                                resolve(undefined);
                                return;
                            }
                            try {
                                resolve(parseDanbooruCategoryResponse(response.responseText, tag));
                            } catch (_) {
                                resolve(undefined);
                            }
                        },
                        onerror: () => resolve(undefined),
                        ontimeout: () => resolve(undefined),
                    });
                });
            }

            function queueCategoryLookup(tag) {
                const clean = String(tag || '').trim();
                const key = canonicalTagKey(clean);
                if (!key || key.length < 2 || !/^[\x20-\x7E]+$/.test(clean)) return;
                loadCategoryCache();
                if (categoryCache.has(key) || pendingCategoryTags.has(key) || failedCategoryTags.has(key)) return;
                if (pendingCategoryTags.size >= 20) return;
                pendingCategoryTags.set(key, clean);
                clearTimeout(categoryLookupTimer);
                categoryLookupTimer = setTimeout(runCategoryLookup, 320);
            }

            async function runCategoryLookup() {
                categoryLookupTimer = null;
                if (translationsLoading) {
                    categoryLookupTimer = setTimeout(runCategoryLookup, 400);
                    return;
                }
                if (categoryLookupBusy || !pendingCategoryTags.size) return;
                categoryLookupBusy = true;
                const batch = Array.from(pendingCategoryTags.entries()).slice(0, 6);
                batch.forEach(([key]) => pendingCategoryTags.delete(key));
                for (const [key, tag] of batch) {
                    const category = await fetchCategory(tag);
                    if (category === undefined) failedCategoryTags.add(key);
                    else rememberCategory(key, category === null ? -1 : category);
                    schedule(true);
                    await new Promise((resolve) => setTimeout(resolve, 160));
                }
                categoryLookupBusy = false;
                if (pendingCategoryTags.size) {
                    categoryLookupTimer = setTimeout(runCategoryLookup, 360);
                }
            }

            function getRoots() {
                const roots = new Set();
                const add = (element) => {
                    if (element && element.matches && element.matches(EDITABLE_SELECTOR)) roots.add(element);
                };
                document.querySelectorAll(ROOT_SELECTOR).forEach((container) => {
                    add(container);
                    container.querySelectorAll(EDITABLE_SELECTOR).forEach(add);
                });
                document.querySelectorAll(EDITABLE_SELECTOR).forEach((element) => {
                    if (element.closest(ROOT_SELECTOR)) roots.add(element);
                });
                const list = Array.from(roots);
                return list.filter((root) => !list.some((other) => other !== root && root.contains(other)));
            }

            const BLOCK_TAGS = /^(ADDRESS|ARTICLE|ASIDE|BLOCKQUOTE|DIV|DL|DT|DD|FIELDSET|FIGCAPTION|FIGURE|FOOTER|FORM|H[1-6]|HEADER|HR|LI|MAIN|NAV|OL|P|PRE|SECTION|TABLE|TBODY|TD|TFOOT|TH|THEAD|TR|UL)$/;
            const blockCache = new WeakMap();
            function isBlockElement(element) {
                if (!element || element.nodeType !== 1) return false;
                if (BLOCK_TAGS.test(element.tagName)) return true;
                if (blockCache.has(element)) return blockCache.get(element);
                let block = false;
                try {
                    block = /^(block|flex|grid|list-item|table|flow-root)$/.test(getComputedStyle(element).display);
                } catch (_) { }
                blockCache.set(element, block);
                return block;
            }

            function getTextSegments(root) {
                const segments = [];
                let nodes = [];
                let text = '';
                const flush = () => {
                    if (nodes.length) segments.push({ text, nodes });
                    nodes = [];
                    text = '';
                };
                const walk = (node) => {
                    if (node.nodeType === 3) {
                        const value = node.nodeValue || '';
                        if (!value) return;
                        const start = text.length;
                        text += value;
                        nodes.push({ node, start, end: text.length });
                        return;
                    }
                    if (node.nodeType !== 1) return;
                    if (node.tagName === 'BR') {
                        flush();
                        return;
                    }
                    const block = isBlockElement(node);
                    if (block) flush();
                    for (const child of node.childNodes) walk(child);
                    if (block) flush();
                };
                walk(root);
                flush();
                return segments;
            }

            function makeRange(nodes, start, end) {
                let startIndex = -1;
                for (let i = 0; i < nodes.length; i += 1) {
                    const item = nodes[i];
                    if (start >= item.start && start < item.end) {
                        startIndex = i;
                        break;
                    }
                }
                if (startIndex < 0) return null;

                let endIndex = -1;
                for (let i = startIndex; i < nodes.length; i += 1) {
                    const item = nodes[i];
                    if (end > item.start && end <= item.end) {
                        endIndex = i;
                        break;
                    }
                }
                if (endIndex < 0) {
                    for (let i = nodes.length - 1; i >= startIndex; i -= 1) {
                        const item = nodes[i];
                        if (item.end === end && item.end > item.start) {
                            endIndex = i;
                            break;
                        }
                    }
                }
                if (endIndex < startIndex) return null;

                const startItem = nodes[startIndex];
                const endItem = nodes[endIndex];
                const startOffset = Math.max(0, Math.min(start - startItem.start, startItem.node.nodeValue.length));
                const endOffset = Math.max(0, Math.min(end - endItem.start, endItem.node.nodeValue.length));
                if (startItem.node === endItem.node && startOffset >= endOffset) return null;
                const range = page.document.createRange();
                range.setStart(startItem.node, startOffset);
                range.setEnd(endItem.node, endOffset);
                return range;
            }

            function normalizePromptTag(value) {
                return String(value || '')
                    .replace(/[\u200B-\u200D\uFEFF]/g, '')
                    .replace(/\\/g, '')
                    .trim();
            }

            function unwrapPromptTag(value) {
                const pairs = { '(': ')', '[': ']', '{': '}' };
                if (value.length < 2) return null;
                return pairs[value[0]] === value[value.length - 1]
                    ? value.slice(1, -1)
                    : null;
            }

            function resolvePromptTag(text, start, end) {
                const full = normalizePromptTag(text.slice(start, end));
                const fullCategory = lookupKnownCategory(full) ?? lookupCachedCategory(full);
                if (fullCategory !== null) return { start, end, category: fullCategory, candidate: full };

                let left = start;
                let right = end;
                let numericWeight = false;
                let colorStart = start;
                let colorEnd = end;
                const trimBounds = () => {
                    while (left < right && /\s/.test(text[left])) left += 1;
                    while (right > left && /\s/.test(text[right - 1])) right -= 1;
                };

                trimBounds();
                for (let guard = 0; guard < 8; guard += 1) {
                    trimBounds();
                    const body = text.slice(left, right);
                    const leadWeight = body.match(/^-?\d+(?:\.\d+)?::\s*/);
                    if (leadWeight) {
                        left += leadWeight[0].length;
                        numericWeight = true;
                        colorStart = left;
                        continue;
                    }
                    const tailWeight = body.match(/\s*::$/);
                    if (tailWeight) {
                        right -= 2;
                        numericWeight = true;
                        colorEnd = right;
                        continue;
                    }
                    break;
                }

                for (let guard = 0; guard < 8; guard += 1) {
                    trimBounds();

                    const body = text.slice(left, right);
                    const inner = unwrapPromptTag(body);
                    if (inner !== null) {
                        left += 1;
                        right -= 1;
                        continue;
                    }

                    const weighted = body.match(/^(.*?)(?::\s*-?\d+(?:\.\d+)?)$/);
                    if (weighted) {
                        right = left + weighted[1].length;
                        continue;
                    }

                    const pipe = body.indexOf('|');
                    if (pipe >= 0) {
                        right = left + pipe;
                        continue;
                    }
                    break;
                }

                trimBounds();

                let candidate = normalizePromptTag(text.slice(left, right));
                let lookupName = candidate;
                let prefixCategory = null;
                const categoryPrefix = candidate.match(/^((artist|copyright|character|meta)\s*:\s*)/i);
                if (categoryPrefix) {
                    lookupName = candidate.slice(categoryPrefix[1].length);
                    colorStart = left + categoryPrefix[1].length;
                    colorEnd = right;
                    prefixCategory = {
                        artist: 1,
                        copyright: 3,
                        character: 4,
                        meta: 5,
                    }[categoryPrefix[2].toLowerCase()] ?? null;
                } else if (!numericWeight) {
                    colorStart = start;
                    colorEnd = end;
                }

                const category = prefixCategory
                    ?? lookupKnownCategory(candidate)
                    ?? lookupCachedCategory(candidate)
                    ?? (lookupName !== candidate
                        ? (lookupKnownCategory(lookupName) ?? lookupCachedCategory(lookupName))
                        : null);
                return {
                    start: colorStart,
                    end: colorEnd,
                    category,
                    candidate: lookupName,
                };
            }

            function collectRanges() {
                const buckets = new Map();
                const unknownTags = [];
                const separatorRe = /[,;\r\n]/g;
                for (const root of getRoots()) {
                    for (const { text, nodes } of getTextSegments(root)) {
                        if (!text || !nodes.length) continue;
                        const stops = [];
                        separatorRe.lastIndex = 0;
                        let separator;
                        while ((separator = separatorRe.exec(text))) stops.push(separator.index);
                        stops.push(text.length);

                        let index = 0;
                        for (const segmentEnd of stops) {
                            const segment = text.slice(index, segmentEnd);
                            const start = index + (segment.match(/^\s*/)[0] || '').length;
                            const end = segmentEnd - (segment.match(/\s*$/)[0] || '').length;

                            if (end > start) {
                                const resolved = resolvePromptTag(text, start, end);
                                if (resolved && CATEGORY_COLORS[resolved.category]) {
                                    const range = makeRange(nodes, resolved.start, resolved.end);
                                    if (range) {
                                        if (!buckets.has(resolved.category)) buckets.set(resolved.category, []);
                                        buckets.get(resolved.category).push(range);
                                    }
                                } else if (resolved && resolved.candidate) {
                                    unknownTags.push(resolved.candidate);
                                }
                            }
                            index = segmentEnd + 1;
                        }
                    }
                }
                unknownTags.forEach(queueCategoryLookup);
                return buckets;
            }

            function clearHighlights() {
                Object.keys(CATEGORY_COLORS).forEach((category) => {
                    try { registry.delete(`nai-tag-${category}`); } catch (_) { }
                });
            }

            function apply() {
                if (!registry || typeof HighlightCtor !== 'function') return;
                if (!promptColorEnabled) {
                    clearHighlights();
                    return;
                }
                let buckets;
                try {
                    buckets = collectRanges();
                } catch (_) {
                    return;
                }
                Object.keys(CATEGORY_COLORS).forEach((category) => {
                    const name = `nai-tag-${category}`;
                    const ranges = buckets.get(Number(category));
                    if (ranges && ranges.length) {
                        try {
                            registry.set(name, new HighlightCtor(...ranges));
                        } catch (_) { }
                    } else {
                        try { registry.delete(name); } catch (_) { }
                    }
                });
            }

            function schedule(immediate = false) {
                if (!registry || typeof HighlightCtor !== 'function') return;
                if (refreshTimer) {
                    clearTimeout(refreshTimer);
                    refreshTimer = null;
                }
                if (immediate) {
                    apply();
                    return;
                }
                refreshTimer = setTimeout(() => {
                    refreshTimer = null;
                    apply();
                }, 70);
            }

            function mutationTouchesPrompt(mutations) {
                for (const mutation of mutations) {
                    const target = mutation.target.nodeType === 1
                        ? mutation.target
                        : mutation.target.parentElement;
                    if (target && target.closest && target.closest(ROOT_SELECTOR)) return true;
                    if (mutation.type !== 'childList') continue;
                    for (const node of mutation.addedNodes) {
                        if (node.nodeType !== 1) continue;
                        if (node.matches(ROOT_SELECTOR) || (node.closest && node.closest(ROOT_SELECTOR)) || node.querySelector(ROOT_SELECTOR)) return true;
                    }
                }
                return false;
            }

            function init() {
                if (!registry || typeof HighlightCtor !== 'function') return;
                loadCategoryCache();
                const style = Object.entries(CATEGORY_COLORS)
                    .map(([category, color]) => `::highlight(nai-tag-${category}) { color: ${color}; -webkit-text-fill-color: ${color}; }`)
                    .join('\n');
                GM_addStyle(style);
                const refreshOnPromptEvent = (event) => {
                    if (!promptColorEnabled) return;
                    const target = event.target;
                    if (target && target.closest && target.closest(ROOT_SELECTOR)) schedule();
                };
                document.addEventListener('input', refreshOnPromptEvent, true);
                document.addEventListener('focusin', refreshOnPromptEvent, true);
                const observer = new MutationObserver((mutations) => {
                    if (!promptColorEnabled) return;
                    if (mutationTouchesPrompt(mutations)) schedule();
                });
                observer.observe(document.body || document.documentElement, {
                    childList: true,
                    subtree: true,
                    characterData: true,
                });
                globalThis.__NAI_REFRESH_PROMPT_COLORS__ = schedule;
                schedule();
            }

            return { init, schedule };
        })();

        function tagsToItems(tags) {
            return Array.from(tags)
                .sort((a, b) => a.localeCompare(b, 'en'))
                .map((tag) => ({
                    en: tag,
                    insertName: NAI_TAG_ALIASES[tag] || tag,
                    category: lookupKnownCategory(tag),
                    count: lookupKnownCount(tag),
                }));
        }
        function getFavoriteItems() { return tagsToItems(favoriteTags); }
        function getExcludedItems() { return tagsToItems(excludedTags); }

        function runSearchBoxQuery(value) {
            if (searchBoxComposing) return;
            const query = value.trim();
            const input = lastInput || getActiveInputElement();
            if (!input) return;
            searchModeActive = true;
            if (query && /[\u4e00-\u9fa5]/.test(query) && !zhSuggestEnabled) {
                updatePopup(input, [], settingsText('中文搜索已关闭，请在设置中开启中文提示词联想', 'Chinese search is off — enable Chinese tag search in settings'), '', 'suggest');
                return;
            }
            if (!query) {
                updatePopup(input, [], null, '', 'suggest');
                return;
            }
            if (/[\u4e00-\u9fa5]/.test(query)) {
                searchLocalSuggestions(query, input);
                return;
            }
            if (activeView !== 'suggest') hidePopup();
            const localPreview = searchLocalEnglish(query, input);
            if (!localPreview) {
                if (searchFuzzyEnglish(query, input)) {
                    fetchSuggestions(query, input);
                    return;
                }
                if (currentMatches.length) {
                    const lowerQuery = query.toLowerCase();
                    const stale = currentMatches.filter((tag) => tag.en.toLowerCase().includes(lowerQuery));
                    if (stale.length) {
                        const quick = mergeNaiAliasMatches(mergeMatchedFavorites(stale, query), query);
                        updatePopup(input, quick, null, query);
                        return;
                    }
                }
                updatePopup(input, [], null, '', 'suggest');
                return;
            }
            fetchSuggestions(query, input);
        }

        function updatePopup(input, matches, overrideHint = null, query = '', view = 'suggest', countOrder = 'desc') {
            if (!promptHasFocus(input)) {
                if (popup && popup.classList.contains('is-open')) hidePopup(true);
                else isPopupActive = false;
                return;
            }
            const searchInputBefore = popup ? popup.querySelector('.suggestion-search-input') : null;
            let restoreSearchFocus = searchBoxFocused;
            if (searchInputBefore) {
                searchBoxValue = searchInputBefore.value;
                searchBoxCaret = searchInputBefore.selectionStart;
                if (document.activeElement === searchInputBefore || searchBoxFocused) restoreSearchFocus = true;
            }
            createPopup();
            if (popup) popup.dataset.locale = currentLocale;
            hideTagDetail(true);
            applyNovelAiPopupTheme(popup);
            hideContextMenu(true);
            lastInput = input;
            const promptContainer = resolvePromptContainer(input);
            if (promptContainer && promptContainer.matches(promptInputSelector())) lastPromptContainer = promptContainer;
            lastQuery = query;
            activeView = view;
            currentCountOrder = countOrder;

            if (view === 'suggest') {
                lastSuggestionMatches = matches.slice();
                lastSuggestionQuery = query;
                lastSuggestionHint = overrideHint;
                lastSuggestionInput = input;
                if (query) {
                    matches = sortMatchesByPriority([...matches], query, countOrder);
                }
            }

            const searchAria = t('searchPlaceholder');
            const footerInsert = isChineseLocale ? '插入' : 'Insert';
            const footerSelect = isChineseLocale ? '选择' : 'Select';
            const footerClose = isChineseLocale ? '关闭' : 'Close';
            const footerWiki = isChineseLocale ? '打开 Danbooru' : 'Open Danbooru';
            const footerCtrlClick = isChineseLocale ? '左键' : 'Click';
            const footerViewMode = isChineseLocale ? '切换列表 / 卡片模式' : 'Switch list / card view';
            const footerPin = isChineseLocale
                ? (popupPinned ? '取消置顶' : '置顶浮层')
                : (popupPinned ? 'Unpin popup' : 'Pin popup');
            const footerDock = isChineseLocale
                ? (tagDetailDocked ? '关闭标签详情面板' : '固定标签详情面板')
                : (tagDetailDocked ? 'Hide tag details panel' : 'Dock tag details panel');
            const footerContext = view === 'favorites'
                ? (isChineseLocale ? '右键取消收藏' : 'Right-click to remove favorite')
                : view === 'excluded'
                    ? (isChineseLocale ? '点击恢复 / 右键取消排除' : 'Click to restore / right-click to un-exclude')
                    : (isChineseLocale ? '右键收藏 / 排除' : 'Right-click to favorite / exclude');
            const favoritesLabel = isChineseLocale ? '收藏' : 'Favorites';
            const excludedLabel = isChineseLocale ? '已排除' : 'Excluded';

            const shellKey = `${currentLocale}|${tagDetailDocked ? '1' : '0'}|${popupPinned ? '1' : '0'}`;
            const shellChanged = popup.dataset.shellKey !== shellKey;
            let flexContainer = popup.querySelector('.suggestion-list');
            if (shellChanged) {
                popup.dataset.shellKey = shellKey;
                popup.innerHTML = `<div class="suggestion-header">
                <div class="suggestion-tabs">
                    <button class="suggestion-tab ${view === 'suggest' ? 'active' : ''}" type="button" data-view="suggest">${escapeSuggestionHtml(t('infoTitle'))}</button>
                    <button class="suggestion-tab ${view === 'favorites' ? 'active' : ''}" type="button" data-view="favorites">★ ${favoritesLabel}</button>
                    <button class="suggestion-tab ${view === 'excluded' ? 'active' : ''}" type="button" data-view="excluded">⊘ ${excludedLabel}</button>
                </div>
                <span class="suggestion-spacer"></span>
                <div class="suggestion-search">
                    ${SEARCH_SVG}
                    <input class="suggestion-search-input" type="text" autocomplete="off" spellcheck="false" value="${escapeSuggestionHtml(searchBoxValue)}" placeholder="${escapeSuggestionHtml(searchAria)}" aria-label="${escapeSuggestionHtml(searchAria)}">
                </div>
                <span class="suggestion-spacer"></span>
                <button class="suggestion-detail-dock${tagDetailDocked ? ' active' : ''}" type="button" aria-label="${footerDock}" title="${footerDock}">${DETAIL_DOCK_SVG}</button>
                <button class="suggestion-pin${popupPinned ? ' active' : ''}" type="button" aria-label="${footerPin}" title="${footerPin}">${popupPinned ? PIN_SVG : PIN_TILTED_SVG}</button>
                <button class="suggestion-view-toggle" type="button" aria-label="${footerViewMode}" title="${footerViewMode}">${popup && popup.dataset.viewMode === 'list' ? CARD_VIEW_SVG : LIST_VIEW_SVG}</button>
                <button class="suggestion-close" type="button" aria-label="${footerClose}" title="${footerClose}">${CROSS_SVG}</button>
            </div>
            <div class="suggestion-scroll-wrapper"><div class="suggestion-list"></div></div>
            <div class="suggestion-footer">
                <span><kbd>Tab</kbd><kbd>Enter</kbd>${footerInsert}</span>
                <span><kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd>${footerSelect}</span>
                <span><kbd>Esc</kbd>${footerClose}</span>
                <span><kbd>Ctrl</kbd>+${footerCtrlClick}${EXTERNAL_SVG}${footerWiki}</span>
                <span>${footerContext}</span>
            </div>
            ${RESIZE_ZONE_HTML}`;

            flexContainer = popup.querySelector('.suggestion-list');
            const searchInput = popup.querySelector('.suggestion-search-input');
            if (searchInput) {
                searchInput.addEventListener('focus', () => { searchBoxFocused = true; });
                searchInput.addEventListener('blur', () => { searchBoxFocused = false; });
                searchInput.addEventListener('compositionstart', () => {
                    searchBoxComposing = true;
                    clearTimeout(searchBoxTimer);
                });
                searchInput.addEventListener('compositionend', () => {
                    searchBoxComposing = false;
                    searchBoxValue = searchInput.value;
                    searchBoxCaret = searchInput.selectionStart;
                    clearTimeout(searchBoxTimer);
                    searchBoxTimer = setTimeout(() => runSearchBoxQuery(searchBoxValue), SEARCH_BOX_DELAY);
                });
                searchInput.addEventListener('input', (event) => {
                    event.stopPropagation();
                    searchBoxValue = searchInput.value;
                    searchBoxCaret = searchInput.selectionStart;
                    searchBoxFocused = true;
                    if (searchBoxComposing) return;
                    clearTimeout(searchBoxTimer);
                    searchBoxTimer = setTimeout(() => runSearchBoxQuery(searchBoxValue), SEARCH_BOX_DELAY);
                });
                searchInput.addEventListener('keydown', (event) => {
                    if (event.isComposing || event.keyCode === 229) return;
                    event.stopPropagation();
                    if (event.key === 'Enter') {
                        event.preventDefault();
                        clearTimeout(searchBoxTimer);
                        runSearchBoxQuery(searchInput.value);
                    } else if (event.key === 'Escape') {
                        event.preventDefault();
                        searchInput.value = '';
                        searchBoxValue = '';
                        searchBoxCaret = 0;
                        hidePopup();
                    }
                });
                if (restoreSearchFocus) {
                    searchInput.focus({ preventScroll: true });
                    if (!searchBoxComposing) {
                        try { searchInput.setSelectionRange(searchBoxCaret, searchBoxCaret); } catch (_) { }
                    }
                }
            }
            const dockButton = popup.querySelector('.suggestion-detail-dock');
            if (dockButton) {
                dockButton.addEventListener('mousedown', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    toggleDetailDock(dockButton);
                });
            }
            const pinButton = popup.querySelector('.suggestion-pin');
            if (pinButton) {
                pinButton.addEventListener('mousedown', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    popupPinned = !popupPinned;
                    pinButton.classList.toggle('active', popupPinned);
                    pinButton.innerHTML = popupPinned ? PIN_SVG : PIN_TILTED_SVG;
                    const label = isChineseLocale
                        ? (popupPinned ? '取消置顶' : '置顶浮层')
                        : (popupPinned ? 'Unpin popup' : 'Pin popup');
                    pinButton.title = label;
                    pinButton.setAttribute('aria-label', label);
                    persistPopupState();
                    if (popupPinned) showPopupAnimated();
                });
            }
            const viewToggleButton = popup.querySelector('.suggestion-view-toggle');
            if (viewToggleButton) {
                viewToggleButton.addEventListener('mousedown', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    toggleSuggestionView(viewToggleButton);
                });
            }
            const closeButton = popup.querySelector('.suggestion-close');
            if (closeButton) {
                closeButton.addEventListener('mousedown', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    popupPinned = false;
                    hidePopup();
                });
            }

            const dragHeader = popup.querySelector('.suggestion-header');
            if (dragHeader) {
                let drag = null;
                let dragFrame = 0;
                let dragLastEvent = null;
                const applyDragMove = (event) => {
                    const maxLeft = innerWidth - 120;
                    const maxTop = innerHeight - 60;
                    const left = Math.max(6, Math.min(maxLeft, event.clientX - drag.dx));
                    const top = Math.max(6, Math.min(maxTop, event.clientY - drag.dy));
                    popupManualPosition = { left, top };
                    popup.style.left = `${left}px`;
                    popup.style.top = `${top}px`;
                    syncDockedDetailPanel();
                };
                dragHeader.addEventListener('pointerdown', (event) => {
                    if (event.button !== 0 || event.target.closest('button, input, textarea, select')) return;
                    const rect = popup.getBoundingClientRect();
                    drag = {
                        dx: event.clientX - rect.left,
                        dy: event.clientY - rect.top,
                        pointerId: event.pointerId,
                    };
                    popupManualPosition = {
                        left: rect.left,
                        top: rect.top,
                    };
                    dragHeader.style.cursor = 'grabbing';
                    try { dragHeader.setPointerCapture(event.pointerId); } catch (_) { }
                    event.preventDefault();
                });
                dragHeader.addEventListener('pointermove', (event) => {
                    if (!drag || event.pointerId !== drag.pointerId) return;
                    dragLastEvent = event;
                    if (!dragFrame) {
                        dragFrame = requestAnimationFrame(() => {
                            dragFrame = 0;
                            if (dragLastEvent) applyDragMove(dragLastEvent);
                            dragLastEvent = null;
                        });
                    }
                });
                const endDrag = (event) => {
                    if (!drag || (event && event.pointerId !== drag.pointerId)) return;
                    drag = null;
                    if (dragFrame) { cancelAnimationFrame(dragFrame); dragFrame = 0; }
                    if (dragLastEvent) { applyDragMove(dragLastEvent); dragLastEvent = null; }
                    dragHeader.style.cursor = 'grab';
                    try { dragHeader.releasePointerCapture(event.pointerId); } catch (_) { }
                    persistPopupState();
                };
                dragHeader.addEventListener('pointerup', endDrag);
                dragHeader.addEventListener('pointercancel', endDrag);
            }

            attachResizeZones(
                popup,
                360,
                220,
                (rect) => {
                    popup.dataset.autoSized = '';
                    popupManualPosition = { left: rect.left, top: rect.top };
                    applyScale();
                    updateSuggestionColumns();
                },
                () => {
                    applyScale();
                    persistPopupState();
                    refreshPopupAfterFavoriteChange();
                }
            );

            popup.querySelectorAll('.suggestion-tab').forEach((tab) => {
                const activateTab = (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    event.stopImmediatePropagation();
                    ignoreOutsideUntil = performance.now() + 400;
                    restorePromptSelection();
                    if (tab.dataset.view === 'favorites') {
                        updatePopup(input, getFavoriteItems(), null, '', 'favorites');
                    } else if (tab.dataset.view === 'excluded') {
                        updatePopup(input, getExcludedItems(), null, '', 'excluded');
                    } else if (lastSuggestionMatches.length || lastSuggestionQuery) {
                        updatePopup(lastSuggestionInput || input, lastSuggestionMatches, lastSuggestionHint, lastSuggestionQuery, 'suggest');
                    } else {
                        hidePopup();
                    }
                };
                tab.addEventListener('mousedown', activateTab);
                tab.addEventListener('click', (event) => {
                    if (event.detail === 0) activateTab(event);
                    else event.stopPropagation();
                });
            });

            const itemFromEvent = (event) => event.target instanceof Element
                ? event.target.closest('.suggestion-item') : null;
            const enterItem = (item) => {
                const index = Number(item.dataset.index);
                const tag = currentMatches[index];
                if (!tag) return;
                clearTimeout(itemHoverTimer);
                hoveredItem = item;
                showTagDetail(tag, item);
                itemHoverTimer = setTimeout(() => {
                    if (!isPopupActive || tagDetailPointer) return;
                    isKeyboardNavigation = false;
                    tagDetailLocked = false;
                    if (selectedIndex !== index) { selectedIndex = index; updateSelectionUI(); }
                }, 120);
            };
            const leaveItem = (item, event) => {
                clearTimeout(itemHoverTimer);
                if (hoveredItem === item) hoveredItem = null;
                if (tagDetailDocked && tagDetailCard && tagDetailCard.classList.contains('is-open')) {
                    const cardRect = tagDetailCard.getBoundingClientRect();
                    const itemRect = item.getBoundingClientRect();
                    const panelOnRight = cardRect.left >= itemRect.right - 2;
                    const movedTowardPanel = panelOnRight
                        ? event.clientX >= itemRect.right - 6
                        : event.clientX <= itemRect.left + 6;
                    if (movedTowardPanel) tagDetailLocked = true;
                }
                scheduleTagDetailHide();
            };
            flexContainer.addEventListener('mouseover', (event) => {
                const item = itemFromEvent(event);
                if (!item || item === hoveredItem) return;
                if (hoveredItem) leaveItem(hoveredItem, event);
                enterItem(item);
            });
            flexContainer.addEventListener('mouseout', (event) => {
                const item = itemFromEvent(event);
                if (!item) return;
                const to = event.relatedTarget;
                if (to && (to === item || (item.contains && item.contains(to)))) return;
                if (hoveredItem === item) leaveItem(item, event);
            });
            flexContainer.addEventListener('mousedown', (event) => {
                const item = itemFromEvent(event);
                const removeButton = event.target instanceof Element
                    ? event.target.closest('.suggestion-remove') : null;
                if (removeButton && item) {
                    event.preventDefault();
                    event.stopPropagation();
                    event.stopImmediatePropagation();
                    if (event.button !== 0) return;
                    const removeIndex = Number(item.dataset.index);
                    const removeTag = currentMatches[removeIndex];
                    if (!removeTag) return;
                    ignoreOutsideUntil = performance.now() + 300;
                    if (activeView === 'favorites') toggleFavorite(removeTag.en);
                    else if (activeView === 'excluded') toggleExcluded(removeTag.en);
                    refreshPopupAfterFavoriteChange();
                    return;
                }
                if (!item || event.button !== 0) return;
                event.preventDefault();
                event.stopPropagation();
                const index = Number(item.dataset.index);
                const tag = currentMatches[index];
                if (!tag) return;
                selectedIndex = index;
                updateSelectionUI();
                if (event.ctrlKey) { openWikiPage(tag.en); return; }
                if (activeView === 'excluded') {
                    pressSuggestionItem(item, () => {
                        ignoreOutsideUntil = performance.now() + 300;
                        requestAnimationFrame(() => {
                            toggleExcluded(tag.en);
                            updatePopup(lastInput || input, getExcludedItems(), null, '', 'excluded');
                        });
                    });
                    return;
                }
                const currentInput = getActiveInputElement() || (lastInput && document.contains(lastInput) ? lastInput : null);
                if (currentInput) {
                    const rangeToRestore = lastKnownRange ? lastKnownRange.cloneRange() : getClonedSelectionRange();
                    pressSuggestionItem(item, () => {
                        if (!popup || !popup.classList.contains('is-open')) return;
                        currentInput.focus();
                        requestAnimationFrame(() => insertTag(currentInput, tag.insertName, rangeToRestore));
                    });
                }
            });
            flexContainer.addEventListener('contextmenu', (event) => {
                const item = itemFromEvent(event);
                if (!item) return;
                event.preventDefault();
                event.stopPropagation();
                const index = Number(item.dataset.index);
                const tag = currentMatches[index];
                if (!tag) return;
                const currentInput = getActiveInputElement();
                if (currentInput) {
                    const range = getClonedSelectionRange();
                    if (range && currentInput.contains(range.commonAncestorContainer)) {
                        lastKnownRange = range;
                    }
                }
                showContextMenu(tag.en, event.clientX, event.clientY);
            });
            }

            popup.querySelectorAll('.suggestion-tab').forEach((tab) => {
                tab.classList.toggle('active', tab.dataset.view === view);
            });
            const scrollWrapper = popup.querySelector('.suggestion-scroll-wrapper');
            const staleNote = scrollWrapper && scrollWrapper.querySelector('.suggestion-note');
            if (staleNote) staleNote.remove();
            if (overrideHint && view === 'suggest' && scrollWrapper) {
                const note = document.createElement('div');
                note.className = 'suggestion-note';
                note.textContent = overrideHint;
                scrollWrapper.insertBefore(note, scrollWrapper.firstChild);
            }
            if (!flexContainer) return;
            flexContainer.replaceChildren();
            suggestionRowsCache = null;
            flexContainer.classList.remove('is-empty');
            flexContainer.classList.toggle('single-item', matches.length === 1);

            currentMatches = matches;
            if (matches.length === 0) {
                if (view === 'favorites') {
                    flexContainer.innerHTML = `<div class="suggestion-empty">${isChineseLocale ? '还没有收藏的 Tag。<br>在候选列表上右键即可收藏。' : 'No favorite tags yet.<br>Right-click a suggestion to favorite it.'}</div>`;
                    flexContainer.classList.add('is-empty');
                    showPopupAnimated();
                    positionPopup(input);
                    isPopupActive = true;
                    selectedIndex = -1;
                    return;
                }
                if (view === 'excluded') {
                    flexContainer.innerHTML = `<div class="suggestion-empty">${isChineseLocale ? '没有被排除的 Tag。<br>在候选列表上右键即可排除。' : 'No excluded tags.<br>Right-click a suggestion to exclude it.'}</div>`;
                    flexContainer.classList.add('is-empty');
                    showPopupAnimated();
                    positionPopup(input);
                    isPopupActive = true;
                    selectedIndex = -1;
                    return;
                }
                if (searchModeActive && view === 'suggest') {
                    flexContainer.innerHTML = `<div class="suggestion-empty">${escapeSuggestionHtml(overrideHint || settingsText('没有找到匹配的标签', 'No matching tags found'))}</div>`;
                    flexContainer.classList.add('is-empty');
                    showPopupAnimated();
                    positionPopup(input);
                    isPopupActive = true;
                    selectedIndex = -1;
                    return;
                }
                hidePopup();
                return;
            }

            const fragment = document.createDocumentFragment();
            matches.forEach((tag, index) => {
                const resolvedCategory = resolveSuggestionCategory(tag);
                tag.insertName = NAI_TAG_ALIASES[tag.en] || tag.en;
                const zhText = isChineseLocale ? (translations.get(tag.en) || '') : '';
                const countText = formatSuggestionCount(tag.count) || '—';
                const nodeKey = [
                    tag.en, view, isChineseLocale ? 'zh' : 'en',
                    favoriteTags.has(tag.en) ? 'f' : '', excludedTags.has(tag.en) ? 'x' : '',
                    resolvedCategory === null ? '-' : String(resolvedCategory),
                    countText, zhText,
                ].join('|');
                let item = suggestionNodeCache.get(nodeKey);
                if (!item) {
                    const enText = escapeSuggestionHtml(tag.en.replace(/_/g, ' '));
                    const zhDisplay = zhText
                        ? escapeSuggestionHtml(zhText)
                        : settingsText('暂无翻译', 'No translation yet');
                    const countHTML = `<span class="suggestion-count">${countText}</span>`;
                    let iconHTML;
                    if (view === 'favorites' || view === 'excluded') {
                        const removeLabel = view === 'favorites'
                            ? settingsText('取消收藏', 'Remove from favorites')
                            : settingsText('取消排除', 'Remove from excluded');
                        const safeLabel = escapeSuggestionHtml(removeLabel);
                        iconHTML = `<button type="button" class="suggestion-icon suggestion-remove" data-role="remove" aria-label="${safeLabel}" title="${safeLabel}">−</button>`;
                    } else if (favoriteTags.has(tag.en)) {
                        iconHTML = `<span class="suggestion-icon fav-icon">${STAR_SVG}</span>`;
                    } else if (excludedTags.has(tag.en)) {
                        iconHTML = `<span class="suggestion-icon excl-icon">${CROSS_SVG}</span>`;
                    } else {
                        iconHTML = '<span class="suggestion-icon"></span>';
                    }
                    const categoryLabel = resolvedCategory === null
                        ? '—'
                        : suggestionCategoryLabel(resolvedCategory);
                    const categoryHTML = `<span class="suggestion-category">${escapeSuggestionHtml(categoryLabel)}</span>`;
                    const officialHTML = V5_OFFICIAL_TAG_KEYS.has(tag.en)
                        ? `<span class="suggestion-official">${settingsText('官方', 'Official')}</span>`
                        : '';
                    const zhHTML = isChineseLocale
                        ? `<span class="suggestion-zh${zhText ? '' : ' missing'}">${zhDisplay}</span>`
                        : '';
                    item = document.createElement('div');
                    item.className = 'suggestion-item';
                    if (resolvedCategory !== null) item.dataset.category = String(resolvedCategory);
                    item.innerHTML = `${iconHTML}${countHTML}${officialHTML}<div class="suggestion-main">${categoryHTML}<span class="suggestion-en">${enText}</span></div>${zhHTML}`;
                    suggestionNodeCache.set(nodeKey, item);
                    if (suggestionNodeCache.size > 600) suggestionNodeCache.clear();
                }
                item.classList.remove('selected');
                item.dataset.index = String(index);
                item.dataset.name = tag.en;
                fragment.appendChild(item);
            });
            flexContainer.appendChild(fragment);
            hoveredItem = null;
            showPopupAnimated();
            const placement = positionPopup(input);
            if (view === 'suggest' && query && placement) {
                const neededOrder = placement === 'above' ? 'asc' : 'desc';
                if (neededOrder !== countOrder) {
                    currentCountOrder = neededOrder;
                    matches = sortMatchesByPriority([...matches], query, neededOrder);
                    currentMatches = matches;
                    const byName = new Map();
                    for (const child of flexContainer.children) {
                        if (child.dataset && child.dataset.name) byName.set(child.dataset.name, child);
                    }
                    const reordered = document.createDocumentFragment();
                    matches.forEach((item, i) => {
                        const node = byName.get(item.en);
                        if (!node) return;
                        node.dataset.index = String(i);
                        reordered.appendChild(node);
                    });
                    flexContainer.appendChild(reordered);
                    suggestionRowsCache = null;
                }
                const onRight = popup.dataset.naiPopupSide === 'right';
                const reverseX = placement === 'above' ? onRight : !onRight;
                flexContainer.classList.toggle('reverse-x', reverseX);
            }
            isPopupActive = true;
            selectedIndex = placement === 'above' ? Math.max(0, matches.length - 1) : 0;
            updateSelectionUI(placement === 'above');
            if (view === 'suggest' && query) scheduleAliasNote(query);
        }

        function findNodeAndOffsetFromGlobal(root, globalOffset) {
            const treeWalker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
            let accumulatedLength = 0;
            let lastTextNode = null;
            let currentNode;
            while (currentNode = treeWalker.nextNode()) {
                lastTextNode = currentNode;
                const nodeLength = currentNode.textContent.length;
                if (accumulatedLength + nodeLength >= globalOffset) {
                    return { node: currentNode, offset: globalOffset - accumulatedLength };
                }
                accumulatedLength += nodeLength;
            }
            if (lastTextNode) {
                return { node: lastTextNode, offset: lastTextNode.textContent.length };
            }
            return { node: root, offset: 0 };
        }

        let aliasNoteTimer = 0;
        function scheduleAliasNote(query) {
            clearTimeout(aliasNoteTimer);
            aliasNoteTimer = setTimeout(() => renderAliasNote(query), 550);
        }
        function aliasNoteUsableQuery(query) {
            const key = normalizeAliasKey(query);
            if (!key || key.length < 3 || !/^[\x21-\x7e]+$/.test(key) || !/[a-z]/.test(key)) return '';
            return key;
        }
        function renderAliasNote(query) {
            const key = aliasNoteUsableQuery(query);
            if (!key) return;
            loadTagAlias(key).then((alias) => {
                if (!alias || !popup || !popup.classList.contains('is-open')) return;
                if (activeView !== 'suggest' || normalizeAliasKey(lastQuery) !== key) return;
                const wrapper = popup.querySelector('.suggestion-scroll-wrapper');
                if (!wrapper || wrapper.querySelector('.suggestion-alias')) return;
                const note = document.createElement('div');
                note.className = 'suggestion-alias';
                note.innerHTML = `<span class="suggestion-alias-text">${settingsText('已改名为', 'Renamed to')} <b>${escapeSuggestionHtml(aliasDisplayName(alias))}</b></span>`
                    + `<button type="button" class="suggestion-alias-apply">${settingsText('替换', 'Replace')}</button>`;
                note.querySelector('.suggestion-alias-apply').addEventListener('mousedown', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    const input = getActiveInputElement() || lastInput;
                    if (!input) return;
                    input.focus();
                    const range = lastKnownRange ? lastKnownRange.cloneRange() : getClonedSelectionRange();
                    insertTag(input, alias.name, range);
                });
                wrapper.insertBefore(note, wrapper.firstChild);
            });
        }
        function insertTag(input, tag, rangeToRestore, options = {}) {
            if (options.keepPopup) keepPopupUntil = performance.now() + 800;
            const cleanTag = tag.replace(/_/g, ' ');
            const workingRange = rangeToRestore ? rangeToRestore.cloneRange() : getClonedSelectionRange();
            if (!workingRange) return;

            const tempRange = document.createRange();
            tempRange.setStart(input, 0);
            tempRange.setEnd(workingRange.startContainer, workingRange.startOffset);
            const globalCursorPos = tempRange.toString().length;
            const fullText = input.textContent;

            if (autoFormatEnabled) {

                let start = globalCursorPos;
                while (start > 0 && !BREAK_CHARS.includes(fullText[start - 1])) { start--; }
                let end = globalCursorPos;
                while (end < fullText.length && !BREAK_CHARS.includes(fullText[end])) { end++; }

                let textBefore = fullText.substring(0, start);
                const textAfter = fullText.substring(end);

                if (cleanTag.length > 0 && BREAK_CHARS.includes(cleanTag[0])) {
                    for (let overlap = Math.min(textBefore.length, cleanTag.length); overlap > 0; overlap--) {
                        if (textBefore.endsWith(cleanTag.substring(0, overlap))) {
                            textBefore = textBefore.substring(0, textBefore.length - overlap);
                            break;
                        }
                    }
                }

                const newFullText = textBefore + cleanTag + textAfter;

                let formattedText = formatPromptText(newFullText);
                formattedText = formattedText.trim();

                if (formattedText.length > 0 && !formattedText.endsWith(',')) {
                    formattedText += ', ';
                } else if (formattedText.endsWith(',')) {
                    formattedText += ' ';
                }

                let countBefore = 0;
                let searchPos = 0;
                while ((searchPos = textBefore.indexOf(cleanTag, searchPos)) !== -1) {
                    const charBefore = searchPos > 0 ? textBefore[searchPos - 1] : ',';
                    const charAfter = searchPos + cleanTag.length < textBefore.length ? textBefore[searchPos + cleanTag.length] : ',';
                    if ((BREAK_CHARS.includes(charBefore) || /\s/.test(charBefore)) &&
                        (BREAK_CHARS.includes(charAfter) || /\s/.test(charAfter))) {
                        countBefore++;
                    }
                    searchPos += cleanTag.length;
                }

                let newCursorPos = -1;
                let foundIndex = -1;
                searchPos = 0;
                for (let i = 0; i <= countBefore; i++) {
                    foundIndex = formattedText.indexOf(cleanTag, searchPos);
                    if (foundIndex === -1) break;
                    searchPos = foundIndex + cleanTag.length;
                }

                if (foundIndex !== -1) {
                    newCursorPos = foundIndex + cleanTag.length + 2;
                } else {
                    newCursorPos = start + cleanTag.length + 2;
                }

                if (newCursorPos >= 2 && formattedText.substring(newCursorPos - 2, newCursorPos) === '::') {
                    newCursorPos -= 2;
                }

                newCursorPos = Math.min(newCursorPos, formattedText.length);
                WeightShortcuts.updateInputContent(input, formattedText, newCursorPos, newCursorPos);

            } else {
                try {
                    if (!input.contains(workingRange.startContainer)) return;

                    let start = globalCursorPos;
                    while (start > 0 && !BREAK_CHARS.includes(fullText[start - 1])) { start--; }
                    let end = globalCursorPos;
                    while (end < fullText.length && !BREAK_CHARS.includes(fullText[end])) { end++; }

                    const { node: startNode, offset: startOffset } = findNodeAndOffsetFromGlobal(input, start);
                    const { node: endNode, offset: endOffset } = findNodeAndOffsetFromGlobal(input, end);

                    const replacementRange = document.createRange();
                    replacementRange.setStart(startNode, startOffset);
                    replacementRange.setEnd(endNode, endOffset);

                    replacementRange.deleteContents();

                    let textToInsert = cleanTag;
                    const textBefore = fullText.substring(0, start).trimEnd();
                    let prefix = '';
                    if (textBefore.length > 0) {
                        if (textBefore.endsWith(',')) {
                            prefix = ' ';
                        } else {
                            prefix = ', ';
                        }
                    }
                    textToInsert = prefix + textToInsert + ', ';

                    const newTextNode = document.createTextNode(textToInsert);
                    replacementRange.insertNode(newTextNode);

                    replacementRange.setStartAfter(newTextNode);
                    replacementRange.collapse(true);

                    const selection = window.getSelection();
                    selection.removeAllRanges();
                    selection.addRange(replacementRange);

                    const inputEvent = new Event('input', { bubbles: true, composed: true });
                    input.dispatchEvent(inputEvent);
                } catch (error) {
                    console.error("[NAI Prompt Helper] An error occurred during surgical insertTag:", error);
                }
            }

            window.__NAIWeightAdjustingUntil = Date.now() + 500;
            if (!options.keepPopup) hidePopup();
        }
        function createPopup() {
            if (popup) return;
            popup = document.createElement('div');
            popup.className = 'autocomplete-container';
            popup.dataset.viewMode = 'cards';
            popup.addEventListener('scroll', () => hideTagDetail(true), true);
            document.body.appendChild(popup);
            const savedState = readPopupState();
            if (savedState) applyPopupState(savedState);
            else applyDefaultPopupSize();
            tagDetailDocked = readDetailDockPreference();
            applyDetailDock();
            applyScale();
        }
        function pressSuggestionItem(item, after) {
            after();
        }
        function showPopupAnimated(input) {
            if (!popup) return;
            const wasOpen = popup.classList.contains('is-open') && popup.style.display !== 'none';
            cancelFloatAnim(popup);
            const state = readPopupState();
            if (state) {
                const width = Math.max(POPUP_MIN_W, Math.min(Number(state.width) || POPUP_BASE_W, innerWidth - 16));
                const height = Math.max(POPUP_MIN_H, Math.min(Number(state.height) || POPUP_BASE_H, innerHeight - 16));
                popup.style.width = `${Math.round(width)}px`;
                popup.style.height = `${Math.round(height)}px`;
                popup.dataset.autoSized = state.autoSized ? '1' : '';
            } else {
                applyDefaultPopupSize();
            }
            popup.style.pointerEvents = '';
            popup.classList.add('is-open');
            popup.style.display = 'flex';
            applyScale();
            if (!wasOpen) {
                positionPopup(input || lastInput);
                beginFloatOpen(popup, promptCaretOrigin());
            }
            syncDockedDetailPanel();
            updateSuggestionColumns();
        }
        function hidePopup(immediate = false) {
            if (performance.now() < keepPopupUntil) return;
            if (popupPinned) {
                hideTagDetail(true);
                return;
            }
            requestSequence++;
            hideTagDetail(true);
            persistPopupState();
            if (popup) {
                const wasVisible = popup.classList.contains('is-open') && popup.style.display !== 'none';
                popup.classList.remove('is-open', 'is-anim-in');
                const finalize = () => {
                    if (!popup || popup.classList.contains('is-open')) return;
                    popup.classList.remove('is-closing');
                    popup.style.display = 'none';
                    popup.style.pointerEvents = '';
                };
                if (immediate || !wasVisible) {
                    cancelFloatAnim(popup);
                    finalize();
                } else {
                    beginFloatClose(popup, finalize, promptCaretOrigin());
                }
            }
            syncDockedDetailPanel();
            hideContextMenu();
            if (apiAbortController) apiAbortController.abort();
            selectedIndex = -1;
            isPopupActive = false;
            currentMatches = [];
            isKeyboardNavigation = false;
        }
        let debounceTimeout = null;
        function cancelPendingSuggestions() { requestSequence++; if (debounceTimeout) { clearTimeout(debounceTimeout); debounceTimeout = null; } if (apiAbortController) apiAbortController.abort(); }
        function getActiveInputElement() {
            const selection = window.getSelection();
            if (!selection.rangeCount) return null;
            const node = selection.focusNode;
            const pElement = node.nodeType === 3
                ? node.parentElement.closest('p')
                : node.closest('p');
            if (pElement && (
                pElement.closest('[class*="prompt-input"]')
                || pElement.closest('[class*="character-prompt-input"]')
            )) {
                return pElement;
            }
            return null;
        }
        function getCaretAnchorRect(input) {
            const selection = window.getSelection();
            let range = null;
            if (selection && selection.rangeCount > 0) {
                const candidate = selection.getRangeAt(0);
                if (input.contains(candidate.commonAncestorContainer)) range = candidate.cloneRange();
            }
            if (!range && lastKnownRange && input.contains(lastKnownRange.commonAncestorContainer)) {
                range = lastKnownRange.cloneRange();
            }
            if (range) {
                if (range.collapsed) {
                    const tempSpan = document.createElement('span');
                    tempSpan.appendChild(document.createTextNode('\u200b'));
                    range.insertNode(tempSpan);
                    const rect = tempSpan.getBoundingClientRect();
                    tempSpan.remove();
                    if (rect && (rect.width || rect.height)) return rect;
                } else {
                    const rects = range.getClientRects();
                    const rect = rects[rects.length - 1] || range.getBoundingClientRect();
                    if (rect && (rect.width || rect.height)) return rect;
                }
            }
            return input.getBoundingClientRect();
        }
        function positionPopup(input) {
            if (popupManualPosition) {
                popup.style.left = `${popupManualPosition.left}px`;
                popup.style.top = `${popupManualPosition.top}px`;
                syncDockedDetailPanel();
                return null;
            }
            if (popupPositionLock) {
                const locked = popupPositionLock;
                popup.style.left = `${locked.left}px`;
                popup.style.top = `${locked.top}px`;
                popup.dataset.naiPopupSide = locked.side;
                popup.dataset.naiPlacement = locked.placement;
                syncDockedDetailPanel();
                return locked.placement;
            }
            const caret = getCaretAnchorRect(input);
            if (popup) popup.__naiCaretRect = caret;
            const width = Math.min(popup.offsetWidth || 760, innerWidth - 16);
            const height = popup.offsetHeight || 420;
            const gap = 6;
            const viewLeft = 8;
            const viewRight = innerWidth - 8;
            const viewTop = 8;
            const caretRight = caret.right;
            const aboveTop = caret.top - height - gap;
            const belowTop = caret.bottom + gap;
            const spaceBelow = innerHeight - caret.bottom - gap - 8;
            let left = caretRight + gap;
            let top;
            let placement;
            if (left + width > viewRight) {
                left = caretRight - width;
            }
            if (aboveTop >= viewTop) {
                top = aboveTop;
                placement = 'above';
            } else if (spaceBelow >= 120) {
                top = belowTop;
                placement = 'below';
            } else {
                top = caret.top - gap;
                placement = 'side';
            }
            const maxTop = Math.max(viewTop, innerHeight - height - 8);
            left = Math.max(viewLeft, Math.min(left, viewRight - width));
            top = Math.max(viewTop, Math.min(top, maxTop));
            popup.style.top = `${top}px`;
            popup.style.left = `${left}px`;
            popup.dataset.naiPopupSide = left >= caretRight - 1 ? 'right' : 'left';
            popup.dataset.naiPlacement = placement;
            syncDockedDetailPanel();
            return placement;
        }
        function updateSuggestionColumns() {
            if (!popup) return;
            const list = popup.querySelector('.suggestion-list');
            if (!list) return;
            if (popup.dataset.viewMode === 'list') {
                list.style.gridTemplateColumns = '';
                return;
            }
            const width = popup.clientWidth || 760;
            const columns = Math.max(2, Math.min(4, Math.floor((width - 10) / (220 * popupScale))));
            list.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
        }

        function updateSelectionUI(scrollToSelected = false) {
            if (!popup) return;
            const items = popup.querySelectorAll('.suggestion-item');
            const selectedEl = items[selectedIndex] || null;
            if (lastSelectedItem && lastSelectedItem !== selectedEl) lastSelectedItem.classList.remove('selected');
            if (selectedEl) selectedEl.classList.add('selected');
            lastSelectedItem = selectedEl;
            if (scrollToSelected && selectedEl) {
                const wrap = popup.querySelector('.suggestion-scroll-wrapper');
                if (wrap) {
                    const wr = wrap.getBoundingClientRect();
                    const nr = selectedEl.getBoundingClientRect();
                    if (nr.top < wr.top + 2 || nr.bottom > wr.bottom - 2) {
                        selectedEl.scrollIntoView({ block: 'nearest' });
                    }
                }
            }
            if (tagDetailDocked && tagDetailCard && tagDetailCard.classList.contains('is-open') && !tagDetailLocked) {
                const tag = selectedIndex >= 0 ? currentMatches[selectedIndex] : null;
                if (tag && tagDetailCard.dataset.tag !== tag.en) {
                    tagDetailTag = tag;
                    tagDetailItem = selectedEl || null;
                    renderTagDetailContent(tag, tagDetailCard);
                }
            }
        }
        function getSuggestionRows() {
            const items = popup ? [...popup.querySelectorAll('.suggestion-item')] : [];
            if (suggestionRowsCache && suggestionRowsCache.count === items.length
                && suggestionRowsCache.nodes.every((node) => node.isConnected)) {
                return suggestionRowsCache.result;
            }
            const rows = [];
            for (const item of items) {
                const top = item.offsetTop;
                let row = rows.find((entry) => Math.abs(entry.top - top) <= 1);
                if (!row) {
                    row = { top, items: [] };
                    rows.push(row);
                }
                row.items.push(item);
            }
            rows.sort((a, b) => a.top - b.top);
            for (const row of rows) row.items.sort((a, b) => a.offsetLeft - b.offsetLeft);
            const result = { items, rows };
            suggestionRowsCache = { count: items.length, nodes: items, result };
            return result;
        }

        function navigateSuggestion(key) {
            const { items, rows } = getSuggestionRows();
            if (!items.length) return;
            const index = Math.max(0, Math.min(selectedIndex, items.length - 1));
            const current = items[index];
            let rowIndex = -1;
            let colIndex = -1;
            for (let r = 0; r < rows.length; r += 1) {
                const c = rows[r].items.indexOf(current);
                if (c >= 0) { rowIndex = r; colIndex = c; break; }
            }
            if (rowIndex < 0) return;
            let target = null;
            const currentRow = rows[rowIndex].items;
            if (key === 'ArrowLeft') {
                target = currentRow.length > 1
                    ? (colIndex > 0 ? currentRow[colIndex - 1] : currentRow[currentRow.length - 1])
                    : items[(index - 1 + items.length) % items.length];
            } else if (key === 'ArrowRight') {
                target = currentRow.length > 1
                    ? (colIndex < currentRow.length - 1 ? currentRow[colIndex + 1] : currentRow[0])
                    : items[(index + 1) % items.length];
            } else if (key === 'ArrowUp') {
                const row = rows[rowIndex > 0 ? rowIndex - 1 : rows.length - 1].items;
                target = row[Math.min(colIndex, row.length - 1)];
            } else if (key === 'ArrowDown') {
                const row = rows[rowIndex < rows.length - 1 ? rowIndex + 1 : 0].items;
                target = row[Math.min(colIndex, row.length - 1)];
            }
            if (!target) return;
            const targetIndex = items.indexOf(target);
            if (targetIndex < 0 || targetIndex === selectedIndex) return;
            selectedIndex = targetIndex;
            updateSelectionUI(true);
        }
        function saveSelection() {
            const selection = window.getSelection();
            const activeInput = getActiveInputElement();
            if (activeInput && selection.rangeCount > 0) {
                const range = selection.getRangeAt(0);
                if (activeInput.contains(range.commonAncestorContainer)) { lastKnownRange = range.cloneRange(); }
            }
        }
        function handleInput(event) {
            if (event && event.target && event.target.closest && event.target.closest('.suggestion-search')) return;
            cancelPendingSuggestions();
            searchModeActive = false;
            const input = getActiveInputElement(); if (!input) { hidePopup(); return; }
            const textBeforeCursor = (() => {
                const sel = window.getSelection();
                if (!sel.rangeCount) return '';
                const range = sel.getRangeAt(0).cloneRange();
                const parent = sel.focusNode.parentElement;
                if (!parent) return '';
                range.selectNodeContents(parent);
                range.setEnd(sel.focusNode, sel.focusOffset);
                return range.toString();
            })();
            if (textBeforeCursor.endsWith(',')) { hidePopup(); return; }

            const emoticonMatch = textBeforeCursor.match(/(?:^|[,\s\n\r{[\|])([;:][_<>\-\\\/;:]*?)$/);
            if (emoticonMatch) {
                const emoticonQuery = emoticonMatch[1];
                debounceTimeout = setTimeout(() => {
                    const now = Date.now();
                    if (window.__NAIWeightAdjusting || now < window.__NAIWeightAdjustingUntil) { hidePopup(); return; }
                    fetchEmoticonSuggestions(emoticonQuery, input);
                }, DEBOUNCE_DELAY_EMOTICON);
                return;
            }

            debounceTimeout = setTimeout(() => {
                const now = Date.now();
                if (window.__NAIWeightAdjusting || now < window.__NAIWeightAdjustingUntil) { hidePopup(); return; }
                const lastDelimiterIndex = Math.max(textBeforeCursor.lastIndexOf(','), textBeforeCursor.lastIndexOf(':'), textBeforeCursor.lastIndexOf('['), textBeforeCursor.lastIndexOf('{'), textBeforeCursor.lastIndexOf('|'));
                const currentQuery = textBeforeCursor.substring(lastDelimiterIndex + 1).trim();
                if (shouldSkipWeightSuggestions(textBeforeCursor, lastDelimiterIndex)) { hidePopup(); return; }
                if (currentQuery.length < 1) { hidePopup(); return; }
                if (!ALLOWED_CHARS_REGEX.test(currentQuery)) { hidePopup(); return; }
                if (/^\d*\.?\d*$/.test(currentQuery)) { hidePopup(); return; }
                if (/[\u4e00-\u9fa5]/.test(currentQuery)) {
                    if (!zhSuggestActive()) { hidePopup(); return; }
                    searchLocalSuggestions(currentQuery, input);
                } else {
                    if (activeView !== 'suggest') hidePopup();
                    const localPreview = searchLocalEnglish(currentQuery, input);
                    if (!localPreview) {
                        if (searchFuzzyEnglish(currentQuery, input)) {
                            fetchSuggestions(currentQuery, input);
                            return;
                        }
                        if (currentMatches.length) {
                            const lowerQuery = currentQuery.toLowerCase();
                            const stale = currentMatches.filter((tag) => tag.en.toLowerCase().includes(lowerQuery));
                            if (stale.length) {
                                const quick = mergeNaiAliasMatches(mergeMatchedFavorites(stale, currentQuery), currentQuery);
                                updatePopup(input, quick, null, currentQuery);
                            } else {
                                hidePopup();
                            }
                        } else {
                            hidePopup();
                        }
                    }
                    fetchSuggestions(currentQuery, input);
                }
            }, DEBOUNCE_DELAY);
        }
        function handleKeydown(e) {
            if (e.isComposing || e.keyCode === 229) return;
            if (e.target && e.target.closest && e.target.closest('.suggestion-search')) return;
            if (e.ctrlKey) { return; }
            if (e.key === ',') { cancelPendingSuggestions(); hidePopup(); return; }
            const arrowKeys = ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'];
            if (arrowKeys.includes(e.key)) { cancelPendingSuggestions(); }
            if (!isPopupActive) return;
            if (!currentMatches.length) {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    hidePopup();
                }
                return;
            }
            if (arrowKeys.includes(e.key)) {
                e.preventDefault();
                isKeyboardNavigation = true;
                navigateSuggestion(e.key);
            } else if (e.key === 'Enter' || e.key === 'Tab') {
                e.preventDefault(); e.stopPropagation();
                if (selectedIndex >= 0 && currentMatches[selectedIndex]) {
                    if (activeView === 'excluded') {
                        const tag = currentMatches[selectedIndex];
                        toggleExcluded(tag.en);
                        const target = lastInput || getActiveInputElement();
                        if (target) updatePopup(target, getExcludedItems(), null, '', 'excluded');
                    } else {
                        const input = getActiveInputElement();
                        if (input) {
                            const rangeForInsert = getClonedSelectionRange();
                            insertTag(input, currentMatches[selectedIndex].insertName, rangeForInsert);
                        }
                    }
                } else { hidePopup(); }
            } else if (e.key === 'Escape') { e.preventDefault(); hidePopup(); }
            else { isKeyboardNavigation = false; }
        }
        function handleClickOutside(e) {
            if (performance.now() < ignoreOutsideUntil) return;
            if (contextMenu && !contextMenu.contains(e.target)) { hideContextMenu(); }
            const input = getActiveInputElement();
            const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
            const fromPopup = path.some((node) => node && node.nodeType === 1 && (
                node === popup
                || (typeof node.classList === 'object' && (
                    node.classList.contains('autocomplete-container')
                    || node.classList.contains('suggestion-tab')
                    || node.classList.contains('suggestion-item')
                ))
            ));
            const clickedInPopup = !!popup && (popup.contains(e.target) || fromPopup);
            const clickedInInput = input && input.contains(e.target);
            const clickedInContext = contextMenu && contextMenu.contains(e.target);
            const clickedInDetail = tagDetailCard && tagDetailCard.contains(e.target);
            if (!clickedInPopup && !clickedInInput && !clickedInContext && !clickedInDetail) { cancelPendingSuggestions(); }
            if (isPopupActive && popup && !clickedInPopup && !clickedInInput && !clickedInContext && !clickedInDetail) { hidePopup(); }
        }
        function init() {
            loadTranslations();
            loadRemoteTranslations();
            naiZhSetEnabled(currentLocale === 'zh', { silent: true });
            try { applyPageZoom(); } catch (_) { }
            try { initFontSync(); } catch (_) { }
            [400, 1200, 2600].forEach((delay) => {
                setTimeout(() => { try { applyPageZoom(); } catch (_) { } }, delay);
            });
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => { try { applyPageZoom(); } catch (_) { } }, { once: true });
            }
            document.addEventListener('input', handleInput);
            const rememberPromptContainer = (event) => {
                const target = event.target;
                if (!target || target.nodeType !== 1) return;
                try {
                    const container = resolvePromptContainer(target);
                    if (container && container.matches(promptInputSelector())) lastPromptContainer = container;
                } catch (_) { }
            };
            document.addEventListener('focusin', rememberPromptContainer, true);
            document.addEventListener('mousedown', rememberPromptContainer, true);
            document.addEventListener('keydown', handleKeydown, true);
            document.addEventListener('mousedown', (event) => {
                const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
                if (path.some((node) => node && node.nodeType === 1 && (
                    node === popup
                    || (typeof node.classList === 'object' && (
                        node.classList.contains('autocomplete-container')
                        || node.classList.contains('suggestion-tab')
                        || node.classList.contains('suggestion-item')
                    ))
                ))) {
                    ignoreOutsideUntil = performance.now() + 400;
                }
            }, true);
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keyup', saveSelection);
            document.addEventListener('mouseup', saveSelection);
            document.addEventListener('selectionchange', saveSelection);
            let resizeFrame = 0;
            window.addEventListener('resize', () => {
                if (resizeFrame) return;
                resizeFrame = requestAnimationFrame(() => {
                    resizeFrame = 0;
                    if (popup && popup.dataset.autoSized === '1') {
                        applyDefaultPopupSize();
                        if (popup.classList.contains('is-open')) positionPopup(lastInput);
                    }
                    if (popup && popup.classList.contains('is-open')) updateSuggestionColumns();
                    applyScale();
                    try { nativeFontPx = readNativeFontPx(); applyMenuFontUnit(); } catch (_) { }
                    try { fitReversePanelToContent(); } catch (_) { }
                    placeFloatingPanels();
                });
            });
            try { PromptCategoryColors.init(); } catch (_) { }
            document.addEventListener('nai-history-manager-close', () => {
                if (activeFeature === 'history' && !(globalThis.__NAI_SESSION_VIEWER__?.isOpen?.())) {
                    activeFeature = null;
                    syncHeaderMenuActive();
                }
            });
            document.addEventListener('nai-history-manager-open', () => {
                if (activeFeature !== 'history') {
                    activeFeature = 'history';
                    syncHeaderMenuActive();
                }
            });
        }
        function openFavorites() {
            const input = getActiveInputElement() || (lastInput && document.contains(lastInput) ? lastInput : null);
            if (!input) return false;
            lastInput = input;
            const selection = window.getSelection();
            if (!selection || !selection.rangeCount) {
                const range = document.createRange();
                range.selectNodeContents(input);
                range.collapse(false);
                if (selection) {
                    selection.removeAllRanges();
                    selection.addRange(range);
                }
            }
            updatePopup(input, getFavoriteItems(), null, '', 'favorites');
            return true;
        }
        return { init, openFavorites, initHeaderMenuButton };
    })();
    const WeightShortcuts = (() => {
        function getActiveInputElement() {
            const selection = window.getSelection();
            if (!selection.rangeCount) return null;
            const node = selection.focusNode;
            const element = node.nodeType === 3 ? node.parentElement : node;
            if (!element) return null;
            const container = element.closest([
                '.prompt-input-box-prompt',
                '.prompt-input-box-base-prompt',
                '.prompt-input-box-negative-prompt',
                '.prompt-input-box-undesired-content',
                '[class*="character-prompt-input"]',
            ].join(','));
            if (!container) return null;
            return element.closest('p, [contenteditable="true"], .ProseMirror')
                || container.querySelector('[contenteditable="true"], .ProseMirror')
                || container;
        }
        function getSelectedTagInfo(inputElement) {
            if (!inputElement) return null;
            const selection = window.getSelection();
            if (!selection.rangeCount) return null;
            const range = selection.getRangeAt(0);
            const fullText = inputElement.textContent || '';

            function computeGlobalOffset(node, offset) {
                let globalOffset = 0;
                if (node.nodeType === 3) {
                    const treeWalker = document.createTreeWalker(inputElement, NodeFilter.SHOW_TEXT);
                    let currentNode;
                    while ((currentNode = treeWalker.nextNode())) {
                        if (currentNode === node) break;
                        globalOffset += currentNode.length;
                    }
                    globalOffset += offset;
                } else if (node === inputElement || inputElement.contains(node)) {
                    const children = node.childNodes;
                    for (let i = 0; i < offset && i < children.length; i++) {
                        globalOffset += children[i].textContent?.length || 0;
                    }
                    if (node !== inputElement) {
                        const treeWalker = document.createTreeWalker(inputElement, NodeFilter.SHOW_ALL);
                        let currentNode;
                        let foundNode = false;
                        let textBeforeNode = 0;
                        while ((currentNode = treeWalker.nextNode())) {
                            if (currentNode === node) { foundNode = true; break; }
                            if (currentNode.nodeType === 3) { textBeforeNode += currentNode.length; }
                        }
                        if (foundNode) globalOffset += textBeforeNode;
                    }
                } else {
                    globalOffset = offset;
                }
                return Math.max(0, Math.min(globalOffset, fullText.length));
            }

            const globalStartOffset = computeGlobalOffset(range.startContainer, range.startOffset);
            const globalEndOffset = computeGlobalOffset(range.endContainer, range.endOffset);

            const globalOffset = Math.floor((globalStartOffset + globalEndOffset) / 2);

            const BOUNDARY_CHARS = new Set([',', '\n', '{', '}', '[', ']', '|']);

            let start = globalOffset;
            while (start > 0 && !BOUNDARY_CHARS.has(fullText[start - 1])) { start--; }
            let end = globalOffset;
            while (end < fullText.length && !BOUNDARY_CHARS.has(fullText[end])) { end++; }

            if (BOUNDARY_CHARS.has(fullText[start])) start++;
            if (end > 0 && BOUNDARY_CHARS.has(fullText[end - 1])) end--;

            const tagText = fullText.slice(start, end).trim();
            return tagText ? { tagText, start, end, fullText, cursorOffset: globalOffset } : null;
        }
        function updateInputContent(inputElement, newContent, selectionStart, selectionEnd, keepSelection = false) {
            window.__NAIWeightAdjusting = true;
            window.__NAIWeightAdjustingUntil = Date.now() + 500;
            try {
                if (inputElement.childNodes.length === 1 && inputElement.firstChild.nodeType === 3) {
                    inputElement.firstChild.textContent = newContent;
                } else {
                    const newTextNode = document.createTextNode(newContent);
                    inputElement.innerHTML = '';
                    inputElement.appendChild(newTextNode);
                }
                const newRange = document.createRange();
                const textLength = inputElement.firstChild.textContent.length;
                if (keepSelection) {
                    const safeStart = Math.max(0, Math.min(textLength, selectionStart));
                    const safeEnd = Math.max(0, Math.min(textLength, selectionEnd));
                    newRange.setStart(inputElement.firstChild, safeStart);
                    newRange.setEnd(inputElement.firstChild, safeEnd);
                } else {
                    const safeIndex = Math.max(0, Math.min(textLength, selectionEnd));
                    newRange.setStart(inputElement.firstChild, safeIndex);
                    newRange.setEnd(inputElement.firstChild, safeIndex);
                }
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(newRange);
                const inputEvent = new Event('input', { bubbles: true });
                inputElement.dispatchEvent(inputEvent);
            } finally { window.__NAIWeightAdjusting = false; }
        }
        function parsePromptStructure(text) {
            return parseSequence(text, 0, false, 0).items;
        }
        function parseSequence(text, startIndex, stopAtClose, depth = 0) {
            const MAX_DEPTH = 20;
            if (depth > MAX_DEPTH) {
                return { items: [], index: text.length };
            }
            const items = [];
            let i = startIndex;
            const readSeparator = (input, index, shouldStopAtClose) => {
                let cursor = index; let separator = '';
                while (cursor < input.length) {
                    if (shouldStopAtClose && input.startsWith('::', cursor)) { break; }
                    const ch = input[cursor];
                    if (ch === ',') { separator += ch; cursor++; while (cursor < input.length && input[cursor] === ' ') { separator += input[cursor]; cursor++; } }
                    else if (ch === '\n' || ch === '\r') { separator += ch; cursor++; }
                    else if (ch === ' ' || ch === '\t') { separator += ch; cursor++; }
                    else { break; }
                }
                return { separator, nextIndex: cursor };
            };
            while (i < text.length) {
                if (stopAtClose && text.startsWith('::', i)) { return { items, index: i + 2, closeStart: i, closeEnd: i + 2 }; }
                while (i < text.length && (text[i] === ' ' || text[i] === '\t')) { i++; }
                if (stopAtClose && text.startsWith('::', i)) { return { items, index: i + 2, closeStart: i, closeEnd: i + 2 }; }
                if (i >= text.length) { break; }

                if (text.startsWith('||', i)) {
                    const randomStart = i;
                    i += 2;
                    let randomEnd = i;
                    while (randomEnd < text.length && !text.startsWith('||', randomEnd)) {
                        randomEnd++;
                    }
                    if (randomEnd < text.length) {
                        const randomContent = text.slice(i, randomEnd);
                        const childResult = parseSequence(randomContent, 0, false, depth + 1);
                        const randomNode = { type: 'random', content: randomContent, start: randomStart, contentStart: i, contentEnd: randomEnd, end: randomEnd + 2, children: childResult.items };
                        i = randomEnd + 2;
                        const separatorInfo = readSeparator(text, i, stopAtClose);
                        i = separatorInfo.nextIndex;
                        items.push({ node: randomNode, separator: separatorInfo.separator });
                        continue;
                    }
                }

                if (text[i] === '{') {
                    const braceStart = i;
                    i += 1;
                    let braceDepth = 1;
                    let braceEnd = i;
                    while (braceEnd < text.length && braceDepth > 0) {
                        if (text[braceEnd] === '{') braceDepth++;
                        else if (text[braceEnd] === '}') braceDepth--;
                        if (braceDepth > 0) braceEnd++;
                    }
                    if (braceDepth === 0) {
                        const braceContent = text.slice(i, braceEnd);
                        const childResult = parseSequence(braceContent, 0, false, depth + 1);
                        const braceNode = { type: 'brace', content: braceContent, start: braceStart, contentStart: i, contentEnd: braceEnd, end: braceEnd + 1, children: childResult.items };
                        i = braceEnd + 1;
                        const separatorInfo = readSeparator(text, i, stopAtClose);
                        i = separatorInfo.nextIndex;
                        items.push({ node: braceNode, separator: separatorInfo.separator });
                        continue;
                    }
                }

                if (text[i] === '[') {
                    const bracketStart = i;
                    i += 1;
                    let bracketDepth = 1;
                    let bracketEnd = i;
                    while (bracketEnd < text.length && bracketDepth > 0) {
                        if (text[bracketEnd] === '[') bracketDepth++;
                        else if (text[bracketEnd] === ']') bracketDepth--;
                        if (bracketDepth > 0) bracketEnd++;
                    }
                    if (bracketDepth === 0) {
                        const bracketContent = text.slice(i, bracketEnd);
                        const childResult = parseSequence(bracketContent, 0, false, depth + 1);
                        const bracketNode = { type: 'bracket', content: bracketContent, start: bracketStart, contentStart: i, contentEnd: bracketEnd, end: bracketEnd + 1, children: childResult.items };
                        i = bracketEnd + 1;
                        const separatorInfo = readSeparator(text, i, stopAtClose);
                        i = separatorInfo.nextIndex;
                        items.push({ node: bracketNode, separator: separatorInfo.separator });
                        continue;
                    }
                }

                const doubleColonMatch = text.slice(i).match(/^(-?\d+(?:\.\d+)?)(::)(?!:)/);
                if (doubleColonMatch) {
                    const groupStart = i;
                    const weightString = doubleColonMatch[1];
                    const parsedWeight = parseFloat(weightString);
                    i += doubleColonMatch[0].length;
                    const childResult = parseSequence(text, i, true, depth + 1);
                    const groupNode = {
                        type: 'group',
                        weight: isNaN(parsedWeight) ? 1.0 : parsedWeight,
                        format: 'doubleColon',
                        start: groupStart,
                        weightStart: groupStart,
                        weightEnd: groupStart + weightString.length,
                        prefixEnd: i,
                        closeStart: childResult.closeStart ?? childResult.index,
                        closeEnd: childResult.closeEnd ?? childResult.index,
                        children: childResult.items,
                    };
                    i = childResult.index;
                    const separatorInfo = readSeparator(text, i, stopAtClose);
                    i = separatorInfo.nextIndex;
                    items.push({ node: groupNode, separator: separatorInfo.separator });
                    continue;
                }
                const groupMatch = text.slice(i).match(/^(-?\d+(?:\.\d+)?)(\s*):(?!:)/);
                if (groupMatch) {
                    const groupStart = i;
                    const weightString = groupMatch[1];
                    const parsedWeight = parseFloat(weightString);
                    i += groupMatch[0].length;
                    const childResult = parseSequence(text, i, true, depth + 1);
                    const groupNode = {
                        type: 'group',
                        weight: isNaN(parsedWeight) ? 1.0 : parsedWeight,
                        format: 'singleColon',
                        start: groupStart,
                        weightStart: groupStart,
                        weightEnd: groupStart + weightString.length,
                        prefixEnd: i,
                        closeStart: childResult.closeStart ?? childResult.index,
                        closeEnd: childResult.closeEnd ?? childResult.index,
                        children: childResult.items,
                    };
                    i = childResult.index;
                    const separatorInfo = readSeparator(text, i, stopAtClose);
                    i = separatorInfo.nextIndex;
                    items.push({ node: groupNode, separator: separatorInfo.separator });
                    continue;
                }
                const tagRawStart = i;
                while (i < text.length && text[i] !== ',' && text[i] !== '\n' && text[i] !== '\r' && text[i] !== '{' && text[i] !== '}' && text[i] !== '[' && text[i] !== ']' && text[i] !== '|') {
                    if (stopAtClose && text.startsWith('::', i)) { break; }
                    if (i === tagRawStart) {
                        const aheadMatch = text.slice(i).match(/^(-?\d+(?:\.\d+)?)(\s*):(?!:)/);
                        if (aheadMatch) { break; }
                    }
                    i++;
                }
                const rawSegment = text.slice(tagRawStart, i);
                if (rawSegment.trim()) {
                    let leadingSpaces = 0;
                    while (leadingSpaces < rawSegment.length && /\s/.test(rawSegment[leadingSpaces])) { leadingSpaces++; }
                    let trailingSpaces = 0;
                    while (trailingSpaces < rawSegment.length - leadingSpaces && /\s/.test(rawSegment[rawSegment.length - 1 - trailingSpaces])) { trailingSpaces++; }
                    const contentStart = tagRawStart + leadingSpaces;
                    const contentEnd = i - trailingSpaces;
                    const tagText = text.slice(contentStart, contentEnd);
                    const tagNode = { type: 'tag', text: tagText, start: contentStart, end: contentEnd };
                    const separatorInfo = readSeparator(text, i, stopAtClose);
                    i = separatorInfo.nextIndex;
                    items.push({ node: tagNode, separator: separatorInfo.separator });
                } else {
                    const separatorInfo = readSeparator(text, i, stopAtClose);
                    i = separatorInfo.nextIndex;
                    if (items.length) { items[items.length - 1].separator += separatorInfo.separator; }
                    if (i === tagRawStart && i < text.length) { i++; }
                }
            }
            return { items, index: i };
        }
        function normalizeSequence(sequence) {
            for (let i = 0; i < sequence.length; i++) {
                const entry = sequence[i];
                let separator = entry.separator || '';
                if (i < sequence.length - 1) {
                    separator = /\n/.test(separator) ? separator : ', ';
                }
                entry.separator = separator;
                if (entry.node.type === 'group') { normalizeSequence(entry.node.children); }
            }
        }
        function normalizeTree(sequence) { normalizeSequence(sequence); }
        function formatWeightValue(value) {
            const rounded = Math.round(value * 20) / 20;
            let str = rounded.toFixed(2);
            return str.replace(/\.?0+$/, '');
        }
        function serializeTree(sequence) {
            const state = { output: '', offset: 0 };
            serializeSequence(sequence, state);
            return state.output;
        }
        function serializeSequence(sequence, state) {
            for (let i = 0; i < sequence.length; i++) {
                serializeNode(sequence[i].node, state);
                const sep = sequence[i].separator || '';
                state.output += sep;
                state.offset += sep.length;
            }
        }
        function relocateSequence(sequence, textOffset) {
            for (let i = 0; i < sequence.length; i++) {
                const node = sequence[i].node;
                if (typeof node.start === 'number') {
                    node.serializeStart = textOffset + node.start;
                    node.serializeEnd = textOffset + (typeof node.end === 'number' ? node.end : node.start);
                }
                if (node.children && node.children.length) {
                    const childBase = typeof node.contentStart === 'number' ? textOffset + node.contentStart : textOffset;
                    relocateSequence(node.children, childBase);
                }
            }
        }
        function serializeNode(node, state) {
            if (node.type === 'tag') {
                node.serializeStart = state.offset;
                node.serializeEnd = state.offset + node.text.length;
                state.output += node.text;
                state.offset += node.text.length;
            } else if (node.type === 'brace') {
                node.serializeStart = state.offset;
                state.output += '{';
                state.offset += 1;
                state.output += node.content;
                state.offset += node.content.length;
                state.output += '}';
                state.offset += 1;
                node.serializeEnd = state.offset;
                if (node.children) relocateSequence(node.children, node.serializeStart + 1);
            } else if (node.type === 'bracket') {
                node.serializeStart = state.offset;
                state.output += '[';
                state.offset += 1;
                state.output += node.content;
                state.offset += node.content.length;
                state.output += ']';
                state.offset += 1;
                node.serializeEnd = state.offset;
                if (node.children) relocateSequence(node.children, node.serializeStart + 1);
            } else if (node.type === 'random') {
                node.serializeStart = state.offset;
                state.output += '||';
                state.offset += 2;
                state.output += node.content;
                state.offset += node.content.length;
                state.output += '||';
                state.offset += 2;
                node.serializeEnd = state.offset;
                if (node.children) relocateSequence(node.children, node.serializeStart + 2);
            } else if (node.type === 'group') {
                node.serializeStart = state.offset;
                const weightStr = formatWeightValue(node.weight);
                const format = node.format || 'singleColon';
                if (format === 'doubleColon') {
                    state.output += `${weightStr}::`;
                    state.offset += weightStr.length + 2;
                } else {
                    state.output += `${weightStr}:`;
                    state.offset += weightStr.length + 1;
                }
                const childrenStart = state.output.length;
                serializeSequence(node.children, state);
                const childrenContent = state.output.slice(childrenStart);
                if (/\d$/.test(childrenContent) && /[a-zA-Z_]/.test(childrenContent)) {
                    state.output += ',';
                    state.offset += 1;
                }
                state.output += '::';
                state.offset += 2;
                node.serializeEnd = state.offset;
            }
        }
        function findFirstTagInSequence(sequence, ancestors = [], depth = 0) {
            const MAX_DEPTH = 20;
            if (depth > MAX_DEPTH) return null;
            for (let i = 0; i < sequence.length; i++) {
                const item = sequence[i];
                const node = item.node;
                if (node.type === 'tag') {
                    return { item, sequence, index: i, ancestors };
                } else if (node.type === 'group') {
                    const result = findFirstTagInSequence(node.children,
                        ancestors.concat({ groupNode: node, entry: item, parentSequence: sequence, index: i }), depth + 1);
                    if (result) return result;
                } else if (node.type === 'brace') {
                    const result = findFirstTagInSequence(node.children,
                        ancestors.concat({ braceNode: node, entry: item, parentSequence: sequence, index: i }), depth + 1);
                    if (result) return result;
                } else if (node.type === 'bracket') {
                    const result = findFirstTagInSequence(node.children,
                        ancestors.concat({ bracketNode: node, entry: item, parentSequence: sequence, index: i }), depth + 1);
                    if (result) return result;
                } else if (node.type === 'random') {
                    const result = findFirstTagInSequence(node.children,
                        ancestors.concat({ randomNode: node, entry: item, parentSequence: sequence, index: i }), depth + 1);
                    if (result) return result;
                }
            }
            return null;
        }
        function findTagNodeByOffset(sequence, offset, ancestors = [], depth = 0) {
            const MAX_DEPTH = 20;
            if (depth > MAX_DEPTH) {
                return null;
            }
            for (let i = 0; i < sequence.length; i++) {
                const item = sequence[i];
                const node = item.node;
                if (node.type === 'tag') {
                    if (node.start <= offset && offset <= node.end) { return { item, sequence, index: i, ancestors }; }
                } else if (node.type === 'brace') {
                    if (node.start <= offset && offset <= node.end) {
                        const childOffset = offset - node.contentStart;
                        const result = findTagNodeByOffset(node.children, childOffset, ancestors.concat({ braceNode: node, entry: item, parentSequence: sequence, index: i }), depth + 1);
                        if (result) return result;
                    }
                } else if (node.type === 'bracket') {
                    if (node.start <= offset && offset <= node.end) {
                        const childOffset = offset - node.contentStart;
                        const result = findTagNodeByOffset(node.children, childOffset, ancestors.concat({ bracketNode: node, entry: item, parentSequence: sequence, index: i }), depth + 1);
                        if (result) return result;
                    }
                } else if (node.type === 'random') {
                    if (node.start <= offset && offset <= node.end) {
                        const childOffset = offset - node.contentStart;
                        const result = findTagNodeByOffset(node.children, childOffset, ancestors.concat({ randomNode: node, entry: item, parentSequence: sequence, index: i }), depth + 1);
                        if (result) return result;
                    }
                } else if (node.type === 'group') {
                    const groupEnd = node.closeEnd ?? node.closeStart ?? Infinity;
                    const newAncestors = ancestors.concat({ groupNode: node, entry: item, parentSequence: sequence, index: i });
                    const result = findTagNodeByOffset(node.children, offset, newAncestors, depth + 1);
                    if (result) { return result; }
                    if (node.start <= offset && offset <= groupEnd) {
                        const firstTag = findFirstTagInSequence(node.children, newAncestors, depth + 1);
                        if (firstTag) return firstTag;
                    }
                }
            }
            return null;
        }
        function removeGroupWrapper(groupInfo) {
            const { parentSequence, index, groupNode } = groupInfo;
            const children = groupNode.children;
            parentSequence.splice(index, 1, ...children);
        }
        function wrapTagWithGroup(target, newWeight) {
            const { sequence, index, item } = target;
            const tagNode = item.node, originalSeparator = item.separator || '';
            sequence.splice(index, 1);
            const groupNode = { type: 'group', weight: newWeight, format: 'doubleColon', children: [{ node: tagNode, separator: '' }] };
            sequence.splice(index, 0, { node: groupNode, separator: originalSeparator });
            return groupNode;
        }
        function adjustWeightForTag(target, direction) {
            const step = 0.05;
            const tagNode = target.item.node;
            const ancestors = target.ancestors;
            let groupAncestorIndex = -1;
            for (let i = ancestors.length - 1; i >= 0; i--) {
                if (ancestors[i].groupNode) {
                    groupAncestorIndex = i;
                    break;
                }
            }
            if (groupAncestorIndex >= 0) {
                const outerGroupInfo = ancestors[groupAncestorIndex];
                const groupNode = outerGroupInfo.groupNode;
                let newWeight = groupNode.weight + (direction * step);
                newWeight = Math.round(newWeight * 20) / 20;
                if (Math.abs(newWeight - 1.0) < 0.001) {
                    removeGroupWrapper(outerGroupInfo);
                    return { tagNode, wrapperNode: null };
                }
                else {
                    groupNode.weight = newWeight;
                    return { tagNode, wrapperNode: groupNode };
                }
            }
            let newWeight = 1.0 + (direction * step);
            newWeight = Math.round(newWeight * 20) / 20;
            if (Math.abs(newWeight - 1.0) < 0.001) { return { tagNode, wrapperNode: null }; }
            const newGroupNode = wrapTagWithGroup(target, newWeight);
            return { tagNode, wrapperNode: newGroupNode };
        }
        function resolveMovementContext(target) {
            let { sequence, index, item, ancestors } = target;
            let movedAsGroup = false;
            if (ancestors.length) {
                const immediate = ancestors[ancestors.length - 1];
                const immediateNode = immediate.groupNode || immediate.braceNode || immediate.bracketNode || immediate.randomNode;
                if (immediateNode && immediateNode.children && immediateNode.children.length === 1) {
                    movedAsGroup = true;
                    sequence = immediate.parentSequence;
                    index = immediate.index;
                    item = immediate.entry;
                    ancestors = ancestors.slice(0, -1);
                }
            }
            return { sequence, index, item, ancestors, movedAsGroup };
        }
        function swapEntryNodes(a, b) {
            const node = a.node;
            a.node = b.node;
            b.node = node;
        }
        function moveTagWithinStructure(target, direction) {
            const context = resolveMovementContext(target);
            const { sequence, index, item, ancestors } = context;
            const isOriginalWeighted = target.ancestors.length > 0;
            if (direction === -1) {
                if (index > 0) {
                    const prevItem = sequence[index - 1];
                    if (!isOriginalWeighted && prevItem.node.type === 'group') {
                        sequence.splice(index, 1);
                        item.separator = '';
                        prevItem.node.children.push(item);
                        return true;
                    }
                    swapEntryNodes(prevItem, item);
                    return true;
                }
                if (!ancestors.length) { return false; }
                const parentContext = ancestors[ancestors.length - 1];
                const { parentSequence, index: parentIndex } = parentContext;
                sequence.splice(index, 1);
                if (sequence.length === 0) {
                    parentSequence.splice(parentIndex, 1);
                    parentSequence.splice(parentIndex, 0, item);
                } else { parentSequence.splice(parentIndex, 0, item); }
                return true;
            }
            if (direction === 1) {
                if (index < sequence.length - 1) {
                    const nextItem = sequence[index + 1];
                    if (!isOriginalWeighted && nextItem.node.type === 'group') {
                        sequence.splice(index, 1);
                        item.separator = '';
                        nextItem.node.children.unshift(item);
                        return true;
                    }
                    swapEntryNodes(item, nextItem);
                    return true;
                }
                if (!ancestors.length) { return false; }
                const parentContext = ancestors[ancestors.length - 1];
                const { parentSequence, index: parentIndex } = parentContext;
                sequence.splice(index, 1);
                if (sequence.length === 0) {
                    parentSequence.splice(parentIndex, 1);
                    parentSequence.splice(parentIndex, 0, item);
                } else { parentSequence.splice(parentIndex + 1, 0, item); }
                return true;
            }
            return false;
        }
        function moveTagByText(inputElement, direction) {
            const info = getSelectedTagInfo(inputElement);
            if (!info) return false;
            const source = info.fullText;
            if (/[{}\[\]|]/.test(source)) return false;
            const segments = [];
            let segmentStart = 0;
            for (let i = 0; i <= source.length; i++) {
                if (i === source.length) { segments.push({ text: source.slice(segmentStart) }); break; }
                if (source[i] !== ',') continue;
                segments.push({ text: source.slice(segmentStart, i) });
                segmentStart = i + 1;
            }
            if (segments.length < 2) return false;
            const cursor = info.cursorOffset ?? info.start;
            let index = 0;
            let offset = 0;
            for (let i = 0; i < segments.length; i++) {
                const segmentEnd = offset + segments[i].text.length + (i < segments.length - 1 ? 1 : 0);
                if (cursor <= segmentEnd) { index = i; break; }
                offset = segmentEnd;
                index = i;
            }
            const tags = segments.map((segment) => segment.text.trim());
            if (!tags[index]) return false;
            const targetIndex = index + direction;
            if (targetIndex < 0 || targetIndex >= tags.length) return false;
            if (!tags[targetIndex]) return false;
            const reordered = tags.slice();
            reordered[index] = tags[targetIndex];
            reordered[targetIndex] = tags[index];
            const text = reordered.join(', ');
            let selectionStart = 0;
            for (let i = 0; i < targetIndex; i++) selectionStart += reordered[i].length + 2;
            const selectionEnd = selectionStart + reordered[targetIndex].length;
            updateInputContent(inputElement, text, selectionStart, selectionEnd, true);
            return true;
        }
        function handleKeydown(event) {
            if (event.isComposing || event.keyCode === 229) return;
            if (event.target && event.target.closest && event.target.closest('.suggestion-search')) return;
            const inputElement = getActiveInputElement();
            if (!inputElement || !event.ctrlKey) return;
            if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                event.preventDefault(); event.stopPropagation();
                const tagInfo = getSelectedTagInfo(inputElement); if (!tagInfo) return;
                const direction = (event.key === 'ArrowUp') ? 1 : -1;
                const leadingWhitespace = tagInfo.fullText.slice(tagInfo.start, tagInfo.end).match(/^\s*/)[0];
                const structure = parsePromptStructure(tagInfo.fullText);
                const offsetForSearch = tagInfo.cursorOffset ?? (tagInfo.start + leadingWhitespace.length);
                const target = findTagNodeByOffset(structure, offsetForSearch); if (!target) { return; }
                const { tagNode, wrapperNode } = adjustWeightForTag(target, direction);
                normalizeTree(structure);
                const serialized = serializeTree(structure);
                let selectionStart, selectionEnd;
                if (wrapperNode) {
                    selectionStart = wrapperNode.serializeStart;
                    selectionEnd = wrapperNode.serializeEnd;
                } else {
                    selectionStart = tagNode.serializeStart ?? (tagInfo.start + leadingWhitespace.length);
                    selectionEnd = tagNode.serializeEnd ?? (selectionStart + tagNode.text.length);
                }
                updateInputContent(inputElement, serialized, selectionStart, selectionEnd, true);
            } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault(); event.stopPropagation();
                const tagInfo = getSelectedTagInfo(inputElement); if (!tagInfo) return;
                const direction = (event.key === 'ArrowLeft') ? -1 : 1;
                const leadingWhitespace = tagInfo.fullText.slice(tagInfo.start, tagInfo.end).match(/^\s*/)[0];
                const structure = parsePromptStructure(tagInfo.fullText);
                const offsetForSearch = tagInfo.cursorOffset ?? (tagInfo.start + leadingWhitespace.length);
                const target = findTagNodeByOffset(structure, offsetForSearch);
                if (!target) { moveTagByText(inputElement, direction); return; }
                const tagNode = target.item.node;
                if (!moveTagWithinStructure(target, direction)) { moveTagByText(inputElement, direction); return; }
                normalizeTree(structure);
                const serialized = serializeTree(structure);
                if (serialized === tagInfo.fullText) { moveTagByText(inputElement, direction); return; }
                const selectionStart = tagNode.serializeStart ?? (tagInfo.start + leadingWhitespace.length);
                const selectionEnd = tagNode.serializeEnd ?? (selectionStart + tagNode.text.length);
                updateInputContent(inputElement, serialized, selectionStart, selectionEnd, true);
            }
        }
        function init() {
            const checkInterval = setInterval(() => {
                const inputElement = getActiveInputElement();
                if (inputElement) { clearInterval(checkInterval); document.addEventListener('keydown', handleKeydown, true); }
            }, 500);
        }
        return { init, parsePromptStructure, normalizeTree, serializeTree, updateInputContent };
    })();
    function init() {
        TagAssist.init();
        WeightShortcuts.init();
        TagAssist.initHeaderMenuButton();
    }
    if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); }
    else { init(); }
})();

function naiZhToast(message) {
  const root = document.documentElement;
  if (!root) return;

  const old = document.getElementById('nai-zh-toast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.id = 'nai-zh-toast';
  toast.textContent = message;
  toast.style.cssText = [
    'position:fixed',
    'left:50%',
    'bottom:26px',
    'transform:translateX(-50%)',
    'z-index:2147483647',
    'max-width:calc(100vw - 40px)',
    'padding:9px 15px',
    'border:1px solid var(--nai-popup-accent-border, #7563e8)',
    'border-radius:10px',
    'background:var(--nai-popup-bg, #1b1c33)',
    'color:var(--nai-popup-text, #f1f2ff)',
    'font:13px/1.5 var(--nai-popup-font, "Microsoft YaHei", "PingFang SC", system-ui, sans-serif)',
    'box-shadow:var(--nai-popup-shadow, 0 8px 28px rgba(0,0,0,.42))',
    'pointer-events:none',
  ].join(';');
  root.appendChild(toast);
  try {
    if (typeof globalThis.__NAIApplyPopupTheme === 'function') {
      globalThis.__NAIApplyPopupTheme(toast);
    }
  } catch (_) { }
  setTimeout(() => toast.remove(), 1800);
}

function naiZhSetEnabled(enabled, options) {
  const next = enabled !== false;
  naiZhWriteEnabled(next);

  const api = globalThis.__NAI_ZH_API__;
  if (api && typeof api.setEnabled === 'function') {
    try { api.setEnabled(next); } catch (_) { }
  }
  if (!options || !options.silent) {
    naiZhToast(next ? 'NovelAI 界面汉化已开启' : '已恢复英文界面');
  }
}

function initImageNavigation() {
    const state = { leftPan: false };
    const HELPER_UI_SELECTOR = [
        '#nai-header-menu-button',
        '.nai-feature-fab',
        '.nai-settings-panel',
        '.autocomplete-container',
        '.tag-detail-card',
        '.tag-context-menu',
        '.nai-context-menu',
        '#nsm-host',
        '.nai-zh-toast',
        '[data-nai-zh-skip]'
    ].join(', ');
    const INTERACTIVE_SELECTOR = 'input, textarea, select, button, a, [contenteditable="true"]';
    const DRAW_TOOL_RE = /(draw\s*[-_]?\s*mask|erase\s*[-_]?\s*mask|brush|scribble|sketch|paint(?:ing)?|画笔|笔刷|绘制|擦除|涂抹)/i;
    const DRAW_CONTEXT_RE = /(inpaint|mask|蒙版|重绘)/i;
    const ACTIVE_RE = /(^|\s)(active|selected|is-active|is-selected|on)(\s|$)/i;

    function elementHints(el) {
        if (!el || el.nodeType !== 1) return '';
        const bits = [];
        for (const attr of ['aria-label', 'title', 'data-testid', 'id', 'placeholder', 'name']) {
            const v = el.getAttribute && el.getAttribute(attr);
            if (v) bits.push(v);
        }
        if (typeof el.className === 'string') bits.push(el.className);
        if (!el.children.length) bits.push(el.textContent || '');
        return bits.join(' ');
    }

    function isVisibleElement(el) {
        if (!el || el.nodeType !== 1) return false;
        try {
            const r = el.getBoundingClientRect();
            if (r.width < 1 || r.height < 1) return false;
            const cs = getComputedStyle(el);
            return cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0;
        } catch (_) { return true; }
    }

    function isActiveTool(el) {
        if (!el || el.nodeType !== 1) return false;
        const cls = typeof el.className === 'string' ? el.className : '';
        return el.getAttribute('aria-pressed') === 'true'
            || el.getAttribute('aria-checked') === 'true'
            || el.getAttribute('data-active') === 'true'
            || el.getAttribute('data-state') === 'on'
            || ACTIVE_RE.test(cls);
    }

    function hasActiveBrushNear(canvas) {
        try {
            const r = canvas.getBoundingClientRect();
            const controls = document.querySelectorAll('button,[role="button"],[aria-pressed],[data-active],label');
            for (const c of controls) {
                if (!isVisibleElement(c) || !isActiveTool(c) || !DRAW_TOOL_RE.test(elementHints(c))) continue;
                const cr = c.getBoundingClientRect();
                const cx = cr.left + cr.width / 2;
                const cy = cr.top + cr.height / 2;
                const dx = Math.max(0, cx - r.right, r.left - cx);
                const dy = Math.max(0, cy - r.bottom, r.top - cy);
                if (dx <= 100 && dy <= 100) return true;
            }
        } catch (_) { }
        return false;
    }

    function isDrawingTarget(target, event, hitStack) {
        try {
            if (/(^|\/)(inpaint|inpainting)($|[/?#])/i.test(location.pathname + location.search)) return true;
            const stack = [];
            for (let el = target; el && el.nodeType === 1 && stack.length < 10; el = el.parentElement) stack.push(el);
            try {
                const hits = hitStack || document.elementsFromPoint(event.clientX, event.clientY);
                for (const el of hits) {
                    if (el && el.nodeType === 1 && !stack.includes(el)) stack.push(el);
                }
            } catch (_) { }
            for (const el of stack) {
                let cur = '';
                try {
                    const r = el.getBoundingClientRect();
                    if (r.width < 1 || r.height < 1) continue;
                    const cs = getComputedStyle(el);
                    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) <= 0) continue;
                    cur = (cs.cursor || '').toLowerCase();
                } catch (_) { }
                const tag = el.tagName;
                const hints = elementHints(el);
                if (/^(crosshair|cell)$/.test(cur)) return true;
                if ((cur === 'none' || cur.includes('url(')) && (tag === 'CANVAS' || tag === 'SVG' || DRAW_TOOL_RE.test(hints))) return true;
                if (DRAW_TOOL_RE.test(hints) && isActiveTool(el)) return true;
                if (tag === 'CANVAS' || tag === 'SVG') {
                    if (DRAW_CONTEXT_RE.test(hints) || hasActiveBrushNear(el)) return true;
                }
            }
        } catch (_) { }
        return false;
    }

    function isHelperTarget(target) {
        if (!target || target.nodeType !== 1) return false;
        try {
            if (target.closest(HELPER_UI_SELECTOR)) return true;
            if (target.closest(INTERACTIVE_SELECTOR)) return true;
        } catch (_) { }
        return false;
    }

    function isImageArea(target, event, hitStack) {
        if (!target || target.nodeType !== 1) return false;
        if (isHelperTarget(target)) return false;
        if (target.closest('canvas, img, svg')) return true;
        try {
            const stack = hitStack || document.elementsFromPoint(event.clientX, event.clientY);
            for (const el of stack) {
                if (el === target || isHelperTarget(el)) continue;
                if (el.closest('canvas, img, svg')) return true;
            }
        } catch (_) { }
        for (let el = target; el && el !== document.documentElement; el = el.parentElement) {
            const rect = el.getBoundingClientRect();
            if (rect.width < 160 || rect.height < 160) continue;
            if (event.clientX < rect.left || event.clientX > rect.right) continue;
            if (event.clientY < rect.top || event.clientY > rect.bottom) continue;
            if (event.clientX >= window.innerWidth * 0.28) return true;
        }
        return false;
    }

    function setEventProp(event, key, value) {
        try {
            Object.defineProperty(event, key, { value, configurable: true });
        } catch (_) { }
    }

    function readHitStack(event) {
        try { return document.elementsFromPoint(event.clientX, event.clientY); } catch (_) { return []; }
    }

    function onWheel(event) {
        if (event.ctrlKey) return;
        const hits = readHitStack(event);
        if (isDrawingTarget(event.target, event, hits) || !isImageArea(event.target, event, hits)) return;
        setEventProp(event, 'ctrlKey', true);
    }

    function onPointerDown(event) {
        if (event.button !== 0) return;
        const hits = readHitStack(event);
        if (isDrawingTarget(event.target, event, hits) || !isImageArea(event.target, event, hits)) return;
        try { Object.defineProperty(event, '__naiRawButton', { value: event.button, configurable: true }); } catch (_) { }
        state.leftPan = true;
        setEventProp(event, 'button', 1);
        setEventProp(event, 'buttons', 4);
    }

    function onPointerMove(event) {
        if (!state.leftPan) return;
        setEventProp(event, 'button', 1);
        setEventProp(event, 'buttons', 4);
    }

    function onPointerUp(event) {
        if (!state.leftPan) return;
        state.leftPan = false;
        if (event.button !== 0) return;
        setEventProp(event, 'button', 1);
        setEventProp(event, 'buttons', 0);
    }

    function resetPan() {
        state.leftPan = false;
    }

    window.addEventListener('wheel', onWheel, { capture: true, passive: false });
    window.addEventListener('pointerdown', onPointerDown, { capture: true, passive: false });
    window.addEventListener('pointermove', onPointerMove, { capture: true, passive: false });
    window.addEventListener('pointerup', onPointerUp, { capture: true, passive: false });
    window.addEventListener('pointercancel', resetPan, { capture: true });
    window.addEventListener('lostpointercapture', resetPan, { capture: true });
    window.addEventListener('blur', resetPan);
}

initImageNavigation();

})();
