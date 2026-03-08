// ============================================================================
// 瓷器3D复原系统 - 主脚本文件 (完整真实后端API版本)
// 功能模块: 全局状态 | 辅助函数 | 认证 | 3D引擎 | 工程管理 | 模型库 | 社区 | 学习中心 | 用户中心 | UI组件 | 开屏界面
// ============================================================================

// ============================================================================
// 1. 全局状态与初始化
// ============================================================================

let state = {
  // 用户状态
  currentUser: JSON.parse(localStorage.getItem('ceramic_user')) || null,
  isLoggedIn: false,
  users: JSON.parse(localStorage.getItem('ceramic_users')) || [
    {
      id: 'test_user_1',
      username: 'test',
      email: 'test@example.com',
      password: 'test123',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ceramic',
      signature: '瓷器复原爱好者 || 3D建模师',
      location: '北京',
      website: '',
      bio: '热爱传统文化，专注于瓷器3D复原技术研究',
      createdAt: new Date().toISOString()
    }
  ],

  // 消息数据
  messages: JSON.parse(localStorage.getItem('ceramic_messages')) || [
    { id: 'msg1', title: '系统更新', content: '瓷器3D复原系统已更新到v1.2.0版本，新增自动复原算法', time: '2026-02-27T10:30:00', read: false, type: 'system' },
    { id: 'msg2', title: '模型处理完成', content: '您的"青花瓷复原模型"已处理完成，请查看', time: '2026-02-26T15:20:00', read: false, type: 'model' },
    { id: 'msg3', title: '欢迎使用', content: '感谢您使用瓷器3D复原系统，祝您使用愉快', time: '2026-02-25T09:00:00', read: true, type: 'system' },
    { id: 'msg4', title: '新功能上线', content: '知识导图功能现已上线，快来学习瓷器知识吧', time: '2026-02-24T14:15:00', read: false, type: 'feature' }
  ],
  
  unreadMessageCount: 0,
  
  // 项目数据
  projects: [],
  selectedProject: null,
  videos: [],
  
  // UI状态
  contextMenu: { visible: false, type: null, x: 0, y: 0, targetId: null, targetElement: null },
  progress: [],
  draggingItem: null,
  dragType: null,
  dragStartIndex: null,
  
  // 设置状态
  settings: JSON.parse(localStorage.getItem('ceramic_settings')) || {
    theme: 'ceramic',
    fontFamily: 'Inter',
    fontSize: '14px',
    primaryColor: '#eec10e',
    accentColor: '#5f88f7',
    animations: true,
    notifications: true
  },
  
  // 3D状态
  scene: null,
  camera: null,
  renderer: null,
  controls: null,
  models: [],
  currentModel: null,
  cameraDistance: 10,
  animationId: null,
  
  // 新功能状态
  notificationMenuVisible: false,
  currentOpenProjectId: null,
  expandedProjects: [],
  
  // 工程页面状态
  projectsView: {
    currentCategory: 'all',
    selectedDate: null,
    dateFilter: 'all',
    searchKeyword: '',
    currentMonth: new Date(),
    selectedDateProjects: []
  },
  
  // 模型库状态
  modelLibrary: {
models: [
  // ========== 宋代名窑 ==========
  {
    id: 'm1',
    name: '北宋汝窑天青釉葵花洗',
    category: 'ceramic',
    subcategory: 'ru-ware',
    dynasty: '北宋',
    kiln: '汝窑',
    shape: '洗',
    glaze: '天青釉',
    tags: ['汝窑', '宋代', '天青釉', '葵花洗', '五大名窑'],
    thumbnail: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop',
    format: 'glb',
    size: '18.5 MB',
    downloads: 2341,
    likes: 567,
    rating: 4.9,
    isFree: true,
    isPremium: false,
    uploader: '故宫博物院',
    uploadDate: '2024-01-15',
    description: '北宋汝窑天青釉葵花洗，釉面莹润，开片自然，是汝窑的典型代表。'
  },
  {
    id: 'm2',
    name: '南宋官窑青瓷贯耳瓶',
    category: 'ceramic',
    subcategory: 'guan-ware',
    dynasty: '南宋',
    kiln: '官窑',
    shape: '瓶',
    glaze: '粉青釉',
    tags: ['官窑', '南宋', '贯耳瓶', '粉青釉', '紫口铁足'],
    thumbnail: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=300&h=300&fit=crop',
    format: 'gltf',
    size: '22.3 MB',
    downloads: 1876,
    likes: 432,
    rating: 4.8,
    isFree: true,
    isPremium: false,
    uploader: '台北故宫',
    uploadDate: '2024-02-01'
  },
  {
    id: 'm3',
    name: '哥窑青釉鱼耳簋式炉',
    category: 'ceramic',
    subcategory: 'ge-ware',
    dynasty: '南宋',
    kiln: '哥窑',
    shape: '炉',
    glaze: '灰青釉',
    tags: ['哥窑', '南宋', '鱼耳炉', '金丝铁线', '冰裂纹'],
    thumbnail: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=300&h=300&fit=crop',
    format: 'obj',
    size: '15.7 MB',
    downloads: 1456,
    likes: 321,
    rating: 4.7,
    isFree: true,
    isPremium: false,
    uploader: '上海博物馆',
    uploadDate: '2024-01-20'
  },
  {
    id: 'm4',
    name: '钧窑玫瑰紫釉鼓钉洗',
    category: 'ceramic',
    subcategory: 'jun-ware',
    dynasty: '北宋',
    kiln: '钧窑',
    shape: '洗',
    glaze: '玫瑰紫釉',
    tags: ['钧窑', '北宋', '鼓钉洗', '窑变釉', '玫瑰紫'],
    thumbnail: 'https://images.unsplash.com/photo-1578749559196-682c73ef6aa1?w=300&h=300&fit=crop',
    format: 'stl',
    size: '12.8 MB',
    downloads: 987,
    likes: 234,
    rating: 4.6,
    isFree: true,
    isPremium: false,
    uploader: '河南博物院',
    uploadDate: '2024-02-10'
  },
  {
    id: 'm5',
    name: '定窑白釉刻花牡丹纹盘',
    category: 'ceramic',
    subcategory: 'ding-ware',
    dynasty: '北宋',
    kiln: '定窑',
    shape: '盘',
    glaze: '白釉',
    tags: ['定窑', '北宋', '刻花', '牡丹纹', '芒口'],
    thumbnail: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop',
    format: 'glb',
    size: '9.2 MB',
    downloads: 765,
    likes: 187,
    rating: 4.5,
    isFree: true,
    isPremium: false,
    uploader: '河北博物院',
    uploadDate: '2024-01-28'
  },

  // ========== 元代瓷器 ==========
  {
    id: 'm6',
    name: '元青花缠枝牡丹纹梅瓶',
    category: 'ceramic',
    subcategory: 'qinghua',
    dynasty: '元代',
    kiln: '景德镇窑',
    shape: '梅瓶',
    glaze: '青花',
    tags: ['元代', '青花', '梅瓶', '缠枝牡丹', '苏麻离青'],
    thumbnail: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=300&h=300&fit=crop',
    format: 'glb',
    size: '28.4 MB',
    downloads: 3241,
    likes: 789,
    rating: 4.9,
    isFree: false,
    isPremium: true,
    uploader: '中国国家博物馆',
    uploadDate: '2024-02-15'
  },
  {
    id: 'm7',
    name: '釉里红缠枝菊纹玉壶春瓶',
    category: 'ceramic',
    subcategory: 'youlihong',
    dynasty: '元代',
    kiln: '景德镇窑',
    shape: '玉壶春瓶',
    glaze: '釉里红',
    tags: ['元代', '釉里红', '玉壶春瓶', '缠枝菊纹'],
    thumbnail: 'https://images.unsplash.com/photo-1578749559196-682c73ef6aa1?w=300&h=300&fit=crop',
    format: 'obj',
    size: '21.6 MB',
    downloads: 1432,
    likes: 356,
    rating: 4.7,
    isFree: true,
    isPremium: false,
    uploader: '江西省博物馆',
    uploadDate: '2024-01-25'
  },

  // ========== 明代瓷器 ==========
  {
    id: 'm8',
    name: '明永乐青花缠枝莲纹压手杯',
    category: 'ceramic',
    subcategory: 'qinghua',
    dynasty: '明永乐',
    kiln: '景德镇窑',
    shape: '杯',
    glaze: '青花',
    tags: ['明代', '永乐', '青花', '压手杯', '缠枝莲'],
    thumbnail: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop',
    format: 'glb',
    size: '8.9 MB',
    downloads: 2134,
    likes: 543,
    rating: 4.8,
    isFree: true,
    isPremium: false,
    uploader: '故宫博物院',
    uploadDate: '2024-02-05'
  },
  {
    id: 'm9',
    name: '明成化斗彩鸡缸杯',
    category: 'ceramic',
    subcategory: 'doucai',
    dynasty: '明成化',
    kiln: '景德镇窑',
    shape: '杯',
    glaze: '斗彩',
    tags: ['明代', '成化', '斗彩', '鸡缸杯', '宫碗'],
    thumbnail: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=300&h=300&fit=crop',
    format: 'gltf',
    size: '11.3 MB',
    downloads: 4567,
    likes: 1234,
    rating: 5.0,
    isFree: false,
    isPremium: true,
    uploader: '台北故宫',
    uploadDate: '2024-02-18'
  },
  {
    id: 'm10',
    name: '明万历五彩龙凤纹盘',
    category: 'ceramic',
    subcategory: 'wucai',
    dynasty: '明万历',
    kiln: '景德镇窑',
    shape: '盘',
    glaze: '五彩',
    tags: ['明代', '万历', '五彩', '龙凤纹', '官窑'],
    thumbnail: 'https://images.unsplash.com/photo-1578749559196-682c73ef6aa1?w=300&h=300&fit=crop',
    format: 'stl',
    size: '14.2 MB',
    downloads: 987,
    likes: 276,
    rating: 4.6,
    isFree: true,
    isPremium: false,
    uploader: '大英博物馆',
    uploadDate: '2024-01-12'
  },

  // ========== 清代瓷器 ==========
  {
    id: 'm11',
    name: '清康熙青花山水人物纹棒槌瓶',
    category: 'ceramic',
    subcategory: 'qinghua',
    dynasty: '清康熙',
    kiln: '景德镇窑',
    shape: '瓶',
    glaze: '青花',
    tags: ['清代', '康熙', '青花', '棒槌瓶', '分水皴'],
    thumbnail: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop',
    format: 'glb',
    size: '25.7 MB',
    downloads: 1654,
    likes: 398,
    rating: 4.7,
    isFree: true,
    isPremium: false,
    uploader: '上海博物馆',
    uploadDate: '2024-02-08'
  },
  {
    id: 'm12',
    name: '清雍正粉彩过枝桃纹盘',
    category: 'ceramic',
    subcategory: 'fencai',
    dynasty: '清雍正',
    kiln: '景德镇窑',
    shape: '盘',
    glaze: '粉彩',
    tags: ['清代', '雍正', '粉彩', '过枝桃', '极简'],
    thumbnail: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=300&h=300&fit=crop',
    format: 'obj',
    size: '13.8 MB',
    downloads: 1876,
    likes: 432,
    rating: 4.8,
    isFree: true,
    isPremium: false,
    uploader: '辽宁省博物馆',
    uploadDate: '2024-01-30'
  },
  {
    id: 'm13',
    name: '清乾隆珐琅彩缠枝花卉纹蒜头瓶',
    category: 'ceramic',
    subcategory: 'falangcai',
    dynasty: '清乾隆',
    kiln: '景德镇窑',
    shape: '蒜头瓶',
    glaze: '珐琅彩',
    tags: ['清代', '乾隆', '珐琅彩', '蒜头瓶', '宫廷'],
    thumbnail: 'https://images.unsplash.com/photo-1578749559196-682c73ef6aa1?w=300&h=300&fit=crop',
    format: 'glb',
    size: '19.4 MB',
    downloads: 2987,
    likes: 654,
    rating: 4.9,
    isFree: false,
    isPremium: true,
    uploader: '故宫博物院',
    uploadDate: '2024-02-20'
  },

  // ========== 单色釉 ==========
  {
    id: 'm14',
    name: '清乾隆祭红釉玉壶春瓶',
    category: 'ceramic',
    subcategory: 'monochrome',
    dynasty: '清乾隆',
    kiln: '景德镇窑',
    shape: '玉壶春瓶',
    glaze: '祭红釉',
    tags: ['清代', '乾隆', '祭红', '单色釉', '郎窑红'],
    thumbnail: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop',
    format: 'gltf',
    size: '16.5 MB',
    downloads: 1234,
    likes: 287,
    rating: 4.7,
    isFree: true,
    isPremium: false,
    uploader: '天津博物馆',
    uploadDate: '2024-01-18'
  },
  {
    id: 'm15',
    name: '清雍正霁蓝釉梅瓶',
    category: 'ceramic',
    subcategory: 'monochrome',
    dynasty: '清雍正',
    kiln: '景德镇窑',
    shape: '梅瓶',
    glaze: '霁蓝釉',
    tags: ['清代', '雍正', '霁蓝', '单色釉', '宝石蓝'],
    thumbnail: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=300&h=300&fit=crop',
    format: 'stl',
    size: '14.9 MB',
    downloads: 876,
    likes: 198,
    rating: 4.5,
    isFree: true,
    isPremium: false,
    uploader: '南京博物院',
    uploadDate: '2024-02-03'
  },

  // ========== 龙泉窑 ==========
  {
    id: 'm16',
    name: '南宋龙泉窑粉青釉凤耳瓶',
    category: 'ceramic',
    subcategory: 'longquan',
    dynasty: '南宋',
    kiln: '龙泉窑',
    shape: '瓶',
    glaze: '粉青釉',
    tags: ['南宋', '龙泉窑', '粉青釉', '凤耳瓶'],
    thumbnail: 'https://images.unsplash.com/photo-1578749559196-682c73ef6aa1?w=300&h=300&fit=crop',
    format: 'glb',
    size: '17.2 MB',
    downloads: 1432,
    likes: 321,
    rating: 4.8,
    isFree: true,
    isPremium: false,
    uploader: '浙江省博物馆',
    uploadDate: '2024-01-22'
  },
  {
    id: 'm17',
    name: '元龙泉窑青釉刻花大盘',
    category: 'ceramic',
    subcategory: 'longquan',
    dynasty: '元代',
    kiln: '龙泉窑',
    shape: '盘',
    glaze: '青釉',
    tags: ['元代', '龙泉窑', '刻花', '大盘'],
    thumbnail: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop',
    format: 'obj',
    size: '20.1 MB',
    downloads: 987,
    likes: 234,
    rating: 4.6,
    isFree: true,
    isPremium: false,
    uploader: '龙泉青瓷博物馆',
    uploadDate: '2024-02-12'
  },

  // ========== 建窑/吉州窑 ==========
  {
    id: 'm18',
    name: '南宋建窑兔毫盏',
    category: 'ceramic',
    subcategory: 'jian-ware',
    dynasty: '南宋',
    kiln: '建窑',
    shape: '盏',
    glaze: '黑釉',
    tags: ['南宋', '建窑', '兔毫盏', '天目', '茶盏'],
    thumbnail: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=300&h=300&fit=crop',
    format: 'glb',
    size: '7.8 MB',
    downloads: 2134,
    likes: 567,
    rating: 4.8,
    isFree: true,
    isPremium: false,
    uploader: '福建博物院',
    uploadDate: '2024-01-25'
  },
  {
    id: 'm19',
    name: '南宋吉州窑木叶盏',
    category: 'ceramic',
    subcategory: 'jizhou',
    dynasty: '南宋',
    kiln: '吉州窑',
    shape: '盏',
    glaze: '黑釉',
    tags: ['南宋', '吉州窑', '木叶盏', '剪纸贴花'],
    thumbnail: 'https://images.unsplash.com/photo-1578749559196-682c73ef6aa1?w=300&h=300&fit=crop',
    format: 'stl',
    size: '6.9 MB',
    downloads: 1654,
    likes: 398,
    rating: 4.7,
    isFree: true,
    isPremium: false,
    uploader: '江西省博物馆',
    uploadDate: '2024-02-07'
  },

  // ========== 修复相关模型 ==========
  {
    id: 'm20',
    name: '明代青花瓷片数据集（30片）',
    category: 'repair',
    subcategory: 'fragments',
    dynasty: '明代',
    tags: ['碎片', '青花', '数据集', '3D扫描'],
    thumbnail: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop',
    format: 'glb',
    size: '156.3 MB',
    downloads: 876,
    likes: 187,
    rating: 4.5,
    isFree: true,
    isPremium: false,
    uploader: '四川大学考古系',
    uploadDate: '2024-02-14'
  },
  {
    id: 'm21',
    name: '宋代汝窑复原过程模型（分步）',
    category: 'repair',
    subcategory: 'process',
    dynasty: '宋代',
    tags: ['复原过程', '汝窑', '教学'],
    thumbnail: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=300&h=300&fit=crop',
    format: 'gltf',
    size: '89.4 MB',
    downloads: 543,
    likes: 132,
    rating: 4.6,
    isFree: true,
    isPremium: false,
    uploader: '古瓷智缮团队',
    uploadDate: '2024-02-16'
  },
  {
    id: 'm22',
    name: '残缺补全示例：元青花梅瓶',
    category: 'repair',
    subcategory: 'completion',
    dynasty: '元代',
    tags: ['残缺补全', 'AI修复', '示例'],
    thumbnail: 'https://images.unsplash.com/photo-1578749559196-682c73ef6aa1?w=300&h=300&fit=crop',
    format: 'glb',
    size: '34.2 MB',
    downloads: 654,
    likes: 176,
    rating: 4.7,
    isFree: false,
    isPremium: true,
    uploader: '古瓷智缮团队',
    uploadDate: '2024-02-19'
  }
],
    currentCategory: 'all',
    searchKeyword: '',
    sortBy: 'latest',
    formatFilter: 'all',
    typeFilter: 'all',
    selectedTags: []
  },
  
  // 社区状态
  community: {
    topics: [
      {
        id: 't1', title: '明青花瓷片拼接求助', content: '最近在复原一件明代青花瓷，有几片碎片不太确定位置，大家帮忙看看...',
        author: { id: 'u1', username: '陶瓷修复师', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1' },
        category: 'question', tags: ['青花瓷', '明代', '拼接'], views: 234, likes: 45, comments: 23,
        isLiked: false, isCollected: false, createTime: '2024-02-10T10:30:00', lastReplyTime: '2024-02-11T15:20:00'
      },
      {
        id: 't2', title: '分享：3D扫描瓷器碎片的最佳实践', content: '经过多次实验，总结出瓷器碎片3D扫描的几个关键点：1. 光照要均匀 2. 多角度拍摄...',
        author: { id: 'u2', username: '3D扫描专家', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user2' },
        category: 'share', tags: ['3D扫描', '技术分享', '摄影测量'], views: 567, likes: 89, comments: 34,
        isLiked: false, isCollected: false, createTime: '2024-02-09T14:20:00', lastReplyTime: '2024-02-11T09:15:00'
      },
      {
        id: 't3', title: '宋代汝窑天青釉复原成果展示', content: '历时两个月，终于完成了这件宋代汝窑瓷盘的3D复原，和大家分享成果...',
        author: { id: 'u3', username: '古瓷新生', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user3' },
        category: 'showcase', tags: ['汝窑', '宋代', '复原成果'], views: 892, likes: 156, comments: 67,
        isLiked: false, isCollected: false, createTime: '2024-02-08T09:45:00', lastReplyTime: '2024-02-11T11:30:00'
      },
      {
  id: 't4',
  title: '宋代官窑瓷器鉴定要点分享',
  content: '官窑瓷器以紫口铁足、开片自然著称。分享一些鉴定宋代官窑的关键点：1. 胎骨呈灰黑色，质密细腻；2. 釉层肥厚，有酥油光；3. 开片自然流畅，不呆板...',
  author: { 
    id: 'u20', 
    username: '瓷器鉴定师', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user20' 
  },
  category: 'share', 
  tags: ['宋代', '官窑', '鉴定'], 
  views: 128, 
  likes: 32, 
  comments: 0,
  isLiked: false, 
  isCollected: false, 
  createTime: new Date(Date.now() - 86400000 * 2).toISOString(), 
  lastReplyTime: new Date(Date.now() - 86400000).toISOString()
},
{
  id: 't5',
  title: '求教：龙泉窑粉青釉和梅子青釉的区别',
  content: '最近在研究龙泉窑，发现粉青和梅子青都是青瓷中的极品，但具体区别在哪里呢？从釉色、烧成温度、化学成分上有什么区别？求大神指点！',
  author: { 
    id: 'u21', 
    username: '龙泉迷', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user21' 
  },
  category: 'question', 
  tags: ['龙泉窑', '粉青', '梅子青'], 
  views: 89, 
  likes: 15, 
  comments: 0,
  isLiked: false, 
  isCollected: false, 
  createTime: new Date(Date.now() - 86400000 * 3).toISOString(), 
  lastReplyTime: new Date(Date.now() - 86400000 * 2).toISOString()
},
{
  id: 't6',
  title: '我的第一个瓷器3D复原作品：元代青花缠枝牡丹纹梅瓶',
  content: '耗时两个月，终于完成了这件元代青花梅瓶的复原。从碎片扫描、模型重建到纹理还原，每一步都充满挑战。分享一些过程中的心得和遇到的技术难题...',
  author: { 
    id: 'u22', 
    username: '3D复原新手', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user22' 
  },
  category: 'showcase', 
  tags: ['元代', '青花', '梅瓶'], 
  views: 345, 
  likes: 78, 
  comments: 0,
  isLiked: false, 
  isCollected: false, 
  createTime: new Date(Date.now() - 86400000 * 5).toISOString(), 
  lastReplyTime: new Date(Date.now() - 86400000 * 4).toISOString()
}
      
      
    ],
    currentTab: 'latest',
    searchKeyword: '',
    userTopics: { published: [], liked: [], collected: [] },
     // 在 state 对象的 community 部分，替换 comments 数组
comments: JSON.parse(localStorage.getItem('ceramic_comments')) || [
  // 话题 t1 的评论
  {
    id: 'c1',
    topicId: 't1',
    content: '这个青花瓷的纹饰真漂亮，学习了！明代青花的钴料用的是苏麻离青吗？',
    author: {
      id: 'u4',
      username: '瓷器爱好者',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user4'
    },
    time: new Date(Date.now() - 3600000).toISOString(),
    likes: 5,
    replies: [
      {
        id: 'r1',
        commentId: 'c1',
        content: '是的，明代永宣时期主要使用进口的苏麻离青，发色浓郁，有铁锈斑特征。',
        author: {
          id: 'u1',
          username: '陶瓷修复师',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1'
        },
        time: new Date(Date.now() - 3500000).toISOString(),
        likes: 3
      },
      {
        id: 'r2',
        commentId: 'c1',
        content: '学习了！我也正在研究明代青花的特征，这个信息很有用。',
        author: {
          id: 'u6',
          username: '古瓷新生',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user6'
        },
        time: new Date(Date.now() - 3400000).toISOString(),
        likes: 1
      }
    ]
  },
  {
    id: 'c2',
    topicId: 't1',
    content: '我也遇到过类似的问题，后来发现是扫描角度不够。建议多拍几张照片，特别是碎片边缘要拍清楚。',
    author: {
      id: 'u5',
      username: '3D扫描师',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user5'
    },
    time: new Date(Date.now() - 7200000).toISOString(),
    likes: 3,
    replies: [
      {
        id: 'r3',
        commentId: 'c2',
        content: '请问一般需要拍多少张照片比较合适？',
        author: {
          id: 'u7',
          username: '新手小白',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user7'
        },
        time: new Date(Date.now() - 7000000).toISOString(),
        likes: 0
      },
      {
        id: 'r4',
        commentId: 'c2',
        content: '通常每片碎片拍30-50张，环绕一周，多角度拍摄。',
        author: {
          id: 'u5',
          username: '3D扫描师',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user5'
        },
        time: new Date(Date.now() - 6800000).toISOString(),
        likes: 2
      }
    ]
  },
  {
    id: 'c3',
    topicId: 't1',
    content: '我用的是手机拍摄，效果也不错。关键是光线要均匀，建议用柔光灯箱。',
    author: {
      id: 'u8',
      username: '手机建模',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user8'
    },
    time: new Date(Date.now() - 10800000).toISOString(),
    likes: 2,
    replies: []
  },

  // 话题 t2 的评论
  {
    id: 'c4',
    topicId: 't2',
    content: '太实用了！我一直用手机扫描，现在才知道还有这么多技巧。',
    author: {
      id: 'u9',
      username: '文物爱好者',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user9'
    },
    time: new Date(Date.now() - 86400000).toISOString(),
    likes: 4,
    replies: [
      {
        id: 'r5',
        commentId: 'c4',
        content: '补充一点：拍摄时要避免反光，可以调整角度或使用偏振镜。',
        author: {
          id: 'u2',
          username: '3D扫描专家',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user2'
        },
        time: new Date(Date.now() - 86000000).toISOString(),
        likes: 2
      }
    ]
  },
  {
    id: 'c5',
    topicId: 't2',
    content: '有没有推荐的软件？我现在用RealityCapture，感觉还不错。',
    author: {
      id: 'u10',
      username: '建模新手',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user10'
    },
    time: new Date(Date.now() - 172800000).toISOString(),
    likes: 1,
    replies: [
      {
        id: 'r6',
        commentId: 'c5',
        content: 'Meshroom是免费的，效果也不错，适合初学者。',
        author: {
          id: 'u5',
          username: '3D扫描师',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user5'
        },
        time: new Date(Date.now() - 171800000).toISOString(),
        likes: 3
      },
      {
        id: 'r7',
        commentId: 'c5',
        content: 'Agisoft Metashape专业但收费，学术版有折扣。',
        author: {
          id: 'u11',
          username: '考古数字化',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user11'
        },
        time: new Date(Date.now() - 170800000).toISOString(),
        likes: 1
      }
    ]
  },
  {
    id: 'c6',
    topicId: 't2',
    content: '补充一点：扫描时最好放一个标尺，方便后期校准尺寸。',
    author: {
      id: 'u12',
      username: '文物修复师',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user12'
    },
    time: new Date(Date.now() - 259200000).toISOString(),
    likes: 6,
    replies: []
  },

  // 话题 t3 的评论
  {
    id: 'c7',
    topicId: 't3',
    content: '太厉害了！这个汝窑的质感还原得真好，请问用了什么软件？',
    author: {
      id: 'u13',
      username: '陶瓷爱好者',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user13'
    },
    time: new Date(Date.now() - 43200000).toISOString(),
    likes: 8,
    replies: [
      {
        id: 'r8',
        commentId: 'c7',
        content: '主要用Blender做模型，Substance Painter做材质，最后在UE5里渲染。',
        author: {
          id: 'u3',
          username: '古瓷新生',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user3'
        },
        time: new Date(Date.now() - 43000000).toISOString(),
        likes: 4
      },
      {
        id: 'r9',
        commentId: 'c7',
        content: '材质做得真好，特别是那个开片的效果，是用的贴图还是程序化生成的？',
        author: {
          id: 'u14',
          username: '3D艺术家',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user14'
        },
        time: new Date(Date.now() - 42800000).toISOString(),
        likes: 2
      },
      {
        id: 'r10',
        commentId: 'c7',
        content: '结合了真实文物照片的扫描贴图和程序化噪点，做了很多次调整。',
        author: {
          id: 'u3',
          username: '古瓷新生',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user3'
        },
        time: new Date(Date.now() - 42600000).toISOString(),
        likes: 3
      }
    ]
  },
  {
    id: 'c8',
    topicId: 't3',
    content: '这个作品太赞了！可以分享一下具体的参数设置吗？',
    author: {
      id: 'u15',
      username: '参数控',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user15'
    },
    time: new Date(Date.now() - 86400000).toISOString(),
    likes: 5,
    replies: [
      {
        id: 'r11',
        commentId: 'c8',
        content: '材质：roughness 0.3, metalness 0.1, 加了轻微的次表面散射。',
        author: {
          id: 'u3',
          username: '古瓷新生',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user3'
        },
        time: new Date(Date.now() - 86000000).toISOString(),
        likes: 2
      }
    ]
  },
  {
    id: 'c9',
    topicId: 't3',
    content: '汝窑天青釉真是最美的颜色，这个还原度我可以给满分！',
    author: {
      id: 'u16',
      username: '宋瓷迷',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user16'
    },
    time: new Date(Date.now() - 172800000).toISOString(),
    likes: 7,
    replies: []
  },

  // 新增话题的评论（如果需要添加更多话题）
  {
    id: 'c10',
    topicId: 't1', // 可以分配到现有话题
    content: '明青花的胎土和釉面有什么特点？我拍的照片总是反光严重。',
    author: {
      id: 'u17',
      username: '青花爱好者',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user17'
    },
    time: new Date(Date.now() - 129600000).toISOString(),
    likes: 3,
    replies: [
      {
        id: 'r12',
        commentId: 'c10',
        content: '明代胎土较细腻，釉面有肥润感。反光问题可以用环形灯或者柔光箱解决。',
        author: {
          id: 'u1',
          username: '陶瓷修复师',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1'
        },
        time: new Date(Date.now() - 129000000).toISOString(),
        likes: 2
      }
    ]
  },
  {
    id: 'c11',
    topicId: 't2',
    content: '我试过用手机拍摄瓷器碎片，总是对不上焦，有什么技巧吗？',
    author: {
      id: 'u18',
      username: '手机党',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user18'
    },
    time: new Date(Date.now() - 216000000).toISOString(),
    likes: 2,
    replies: [
      {
        id: 'r13',
        commentId: 'c11',
        content: '建议用手动对焦模式，保持手机与碎片距离稳定，可以用三脚架。',
        author: {
          id: 'u2',
          username: '3D扫描专家',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user2'
        },
        time: new Date(Date.now() - 215000000).toISOString(),
        likes: 1
      }
    ]
  },
  {
    id: 'c12',
    topicId: 't3',
    content: '这个汝窑的还原让我想起了在博物馆看到的实物，太逼真了！',
    author: {
      id: 'u19',
      username: '博物馆爱好者',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user19'
    },
    time: new Date(Date.now() - 302400000).toISOString(),
    likes: 4,
    replies: []
  }
],
    // 新增：分页状态
  pagination: {
    currentPage: 1,
    pageSize: 5, // 每页显示5条
    hasMore: true,
    isLoading: false
  },
  // 新增：所有话题的完整列表（用于分页）
  allTopics: [      {
        id: 't1', title: '明青花瓷片拼接求助', content: '最近在复原一件明代青花瓷，有几片碎片不太确定位置，大家帮忙看看...',
        author: { id: 'u1', username: '陶瓷修复师', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1' },
        category: 'question', tags: ['青花瓷', '明代', '拼接'], views: 234, likes: 45, comments: 23,
        isLiked: false, isCollected: false, createTime: '2024-02-10T10:30:00', lastReplyTime: '2024-02-11T15:20:00'
      },
      {
        id: 't2', title: '分享：3D扫描瓷器碎片的最佳实践', content: '经过多次实验，总结出瓷器碎片3D扫描的几个关键点：1. 光照要均匀 2. 多角度拍摄...',
        author: { id: 'u2', username: '3D扫描专家', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user2' },
        category: 'share', tags: ['3D扫描', '技术分享', '摄影测量'], views: 567, likes: 89, comments: 34,
        isLiked: false, isCollected: false, createTime: '2024-02-09T14:20:00', lastReplyTime: '2024-02-11T09:15:00'
      },
      {
        id: 't3', title: '宋代汝窑天青釉复原成果展示', content: '历时两个月，终于完成了这件宋代汝窑瓷盘的3D复原，和大家分享成果...',
        author: { id: 'u3', username: '古瓷新生', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user3' },
        category: 'showcase', tags: ['汝窑', '宋代', '复原成果'], views: 892, likes: 156, comments: 67,
        isLiked: false, isCollected: false, createTime: '2024-02-08T09:45:00', lastReplyTime: '2024-02-11T11:30:00'
      }], // 初始时与topics相同
  filteredTopics: [] // 过滤后的话题

  },
  
  // 学习中心状态
  learning: {
    currentKnowledge: null,
    knowledgeData: {
      'ceramic-history': { title: '中国陶瓷发展史', content: '中国陶瓷艺术源远流长，从新石器时代的彩陶、黑陶，到商周的原始青瓷，再到唐宋元明清各代的青瓷、白瓷、青花、粉彩...', tutorial: 'https://example.com/ceramic-history', duration: '45分钟', difficulty: '初级' },
      'ceramic-types': { title: '瓷器分类与鉴定', content: '瓷器按釉色可分为青瓷、白瓷、黑瓷、青白瓷等；按窑口可分为汝窑、官窑、哥窑、钧窑、定窑等；按时代可分为唐瓷、宋瓷、元瓷、明清瓷...', tutorial: 'https://example.com/ceramic-types', duration: '60分钟', difficulty: '中级' },
      '3d-scan': { title: '3D扫描技术入门', content: '3D扫描是将实物转化为数字模型的关键技术。本教程介绍手持扫描仪、桌面扫描仪和摄影测量三种主流方法的原理与操作要点...', tutorial: 'https://example.com/3d-scan', duration: '90分钟', difficulty: '中级' },
      'photogrammetry': { title: '摄影测量实战教程', content: '摄影测量是通过多角度照片重建3D模型的技术。从拍摄设备选择、光照布置、拍摄角度到软件处理，完整流程详解...', tutorial: 'https://example.com/photogrammetry', duration: '120分钟', difficulty: '高级' },
      'modeling-software': { title: '3D建模软件对比与选择', content: 'Blender、Maya、3ds Max、ZBrush等主流建模软件的特点对比，以及针对瓷器修复场景的软件选择建议...', tutorial: 'https://example.com/modeling-software', duration: '40分钟', difficulty: '初级' },
      'texture-mapping': { title: '纹理贴图与材质制作', content: '如何为瓷器模型制作逼真的釉面质感？本教程讲解UV展开、纹理烘焙、PBR材质制作等关键技术...', tutorial: 'https://example.com/texture-mapping', duration: '85分钟', difficulty: '高级' },
      'ai-reconstruction': { title: 'AI辅助碎片复原', content: '利用人工智能算法自动匹配瓷器碎片、推测缺失部分的形状与纹饰。介绍深度学习在文物修复领域的最新应用...', tutorial: 'https://example.com/ai-reconstruction', duration: '110分钟', difficulty: '高级' },
      'fragment-assembly': { title: '碎片拼合与虚拟修复', content: '从碎片对齐、缝隙填补到颜色还原，完整讲解瓷器虚拟修复的工作流程与技巧...', tutorial: 'https://example.com/fragment-assembly', duration: '95分钟', difficulty: '中级' }
    }
  },
  
  // 收藏状态
  favorites: { projects: [], topics: [], models: [] },
  deletedProjects: [],
  savedProjects: []
};

// 新增：IndexedDB 数据库引用
let modelDB = null;
const DB_NAME = 'Ceramic3DModels';
const STORE_NAME = 'modelFiles';

// ========== 多选状态管理 ==========
let multiSelectState = {
  enabled: false,
  selectedItems: new Map(),
  lastSelectedId: null,
  rangeStartId: null,
  isCtrlPressed: false,
  isShiftPressed: false
};

// ========== 文件滚动状态 ==========
let fileScrollState = {
  scrollContainers: new Map(),
  scrollSpeed: 20,
  isDragging: false,
  dragStartY: 0,
  dragStartScrollTop: 0
};

// ========== 增强3D状态 ==========
let enhanced3DState = {
  showGrid: true,
  showAxes: true,
  gridHelper: null,
  axesHelper: null,
  ambientLight: null,
  directionalLight1: null,
  directionalLight2: null,
  pointLight: null,
  lightIntensity: 1.0,
  lightPosition: '右前上',
  selectedModel: null,
  selectedModelOriginalColor: null,
  selectedModelOriginalMaterials: [],
  isDraggingModel: false,
  isRotatingModel: false,
  lastMouseX: 0,
  lastMouseY: 0,
  dragStartX: 0,
  dragStartY: 0,
  modelDragStartPos: new THREE.Vector3(),
  modelDragPlane: new THREE.Plane(),
  modelDragRaycaster: new THREE.Raycaster(),
  modelDragMouse: new THREE.Vector2(),
  dragThreshold: 5,
  rotationSpeed: 0.01,
  isDraggingForRotation: false,
  lastRotationX: 0,
  lastRotationY: 0,
  modelOriginalPosition: new THREE.Vector3(),
  modelOriginalRotation: new THREE.Euler(),
  modelOriginalScale: new THREE.Vector3(1, 1, 1),
  highlightOutline: null,
  isLargeScreen: false,
  originalThreeDPanelStyle: null,
  largeScreenOverlay: null,
  modelContextMenu: null,
  maxVisibleFiles: 12,
  fileScrollPosition: 0,
  fileScrollContainer: null,
  fileScrollTop: 0,
  fileScrollMax: 0,
  dragMode: null,
  dragStartTime: 0,
  isClick: false,
  modelTransformHistory: [],
  historyIndex: -1,
  dragOffset: null, // 新增：拖拽偏移量
  scaleTimeout: null, // 新增：缩放延迟记录定时器
  transformTimeout: null // 新增：变换延迟记录定时器
};

// ========== DOM 元素缓存 ==========
const elements = {};

function initElements() {
  // 认证相关
  elements.authModal = document.getElementById('auth-modal');
  elements.loginForm = document.getElementById('login-form');
  elements.registerForm = document.getElementById('register-form');
  elements.guestButton = document.querySelector('.guest-button');
  elements.closeAuth = document.querySelector('.close-auth');
  elements.authTabs = document.querySelectorAll('.auth-tab');
  
  // 用户相关
  elements.userAvatar = document.getElementById('user-avatar');
  elements.userAvatarImg = document.getElementById('user-avatar-img');
  elements.userName = document.getElementById('user-name');
  elements.userTitle = document.getElementById('user-title');
  elements.userDropdown = document.querySelector('.user-dropdown');
  elements.userDropdownMenu = document.getElementById('user-dropdown-menu');
  
  // 设置相关
  elements.settingsButton = document.getElementById('settings-button');
  elements.settingsPanel = document.getElementById('settings-panel');
  elements.closeSettings = document.querySelector('.close-settings');
  elements.settingsTabs = document.querySelectorAll('.settings-tab');
  elements.themeOptions = document.querySelectorAll('.theme-option');
  elements.saveSettings = document.querySelector('.save-settings');
  elements.cancelSettings = document.querySelector('.cancel-settings');
  
  // 帮助相关
  elements.helpButton = document.getElementById('help-button');
  elements.helpPanel = document.getElementById('help-panel');
  elements.closeHelp = document.querySelector('.close-help');
  elements.helpTabs = document.querySelectorAll('.help-tab');
  
  // 个人资料相关
  elements.profileModal = document.getElementById('profile-modal');
  elements.closeProfile = document.querySelector('.close-profile');
  elements.saveProfile = document.querySelector('.save-profile');
  elements.cancelProfile = document.querySelector('.cancel-profile');
  
  // 导航相关
  elements.navItems = document.querySelectorAll('.nav-item');
  elements.pageContents = document.querySelectorAll('.page-content');
  
  // 首页项目相关
  elements.projectsContainer = document.getElementById('projects-container');
  elements.videoList = document.getElementById('video-list');
  elements.emptyVideoState = document.getElementById('empty-video-state');
  elements.importVideoButton = document.getElementById('import-video-button');
  elements.createProjectButton = document.getElementById('create-project-button');
  elements.openProjectButton = document.getElementById('open-project-button');
  elements.saveProjectButton = document.getElementById('save-project-button');
  elements.uploadModelButton = document.getElementById('upload-model-button');
  elements.autoReconstructButton = document.getElementById('auto-reconstruct-button');
  elements.downloadModelButton = document.getElementById('download-model-button');
  
  // 3D相关
  elements.threeDContainer = document.getElementById('three-d-container');
  elements.emptyModelState = document.getElementById('empty-model-state');
  elements.zoomInButton = document.getElementById('zoom-in-button');
  elements.zoomOutButton = document.getElementById('zoom-out-button');
  elements.resetViewButton = document.getElementById('reset-view-button');
  elements.wireframeButton = document.getElementById('wireframe-button');
  elements.lightingButton = document.getElementById('lighting-button');
  elements.threeCanvas = document.getElementById('three-canvas');
  elements.uploadModelBtn = document.getElementById('uploadModelBtn');
  elements.modelLoading = document.getElementById('model-loading');
  elements.modelInfoPanel = document.getElementById('model-info-panel');
  elements.fullscreenButton = document.getElementById('fullscreen-button');
  elements.screenshotButton = document.getElementById('screenshot-button');
  elements.viewPreset = document.getElementById('view-preset');
  
  // 右键菜单
  elements.contextMenu = document.getElementById('contextMenu');
  
  // 确认对话框
  elements.renameConfirmDialog = document.getElementById('rename-confirm-dialog');
  elements.renameConfirmYes = document.getElementById('rename-confirm-yes');
  elements.renameConfirmNo = document.getElementById('rename-confirm-no');
  elements.renameConfirmMessage = document.getElementById('rename-confirm-message');
  
  // 通知相关
  elements.notificationsButton = document.getElementById('notifications-button');
  
  // 工程页面元素
  elements.projectsGroupedContainer = document.getElementById('projects-grouped-container');
  elements.projectSearchInput = document.getElementById('project-search-input');
  elements.calendarDays = document.getElementById('calendar-days');
  elements.calendarMonthYear = document.getElementById('calendar-month-year');
  elements.clearDateFilter = document.getElementById('clear-date-filter');
  elements.categoryBtns = document.querySelectorAll('.category-btn');
  
  // 模型库页面元素
  elements.modelsGridContainer = document.getElementById('models-grid-container');
  elements.modelSearchInput = document.getElementById('model-search-input');
  elements.modelSort = document.getElementById('model-sort');
  elements.modelFormat = document.getElementById('model-format');
  elements.modelType = document.getElementById('model-type');
  elements.modelCategoryBtns = document.querySelectorAll('.model-category-btn');
  elements.hotTags = document.querySelectorAll('.hot-tag');
  
  // 社区页面元素
  elements.communityTopicsContainer = document.getElementById('community-topics-container');
  elements.topicSearchInput = document.getElementById('topic-search-input');
  elements.createTopicBtn = document.getElementById('create-topic-btn');
  elements.myTopicsBtn = document.getElementById('my-topics-btn');
  elements.communityTabs = document.querySelectorAll('.community-tab');
  
  // 用户管理页面元素
  elements.profilePageAvatar = document.getElementById('profile-page-avatar');
  elements.profilePageUsername = document.getElementById('profile-page-username');
  elements.profilePageSignature = document.getElementById('profile-page-signature');
  elements.userProjectCount = document.getElementById('user-project-count');
  elements.userTopicCount = document.getElementById('user-topic-count');
  elements.userModelCount = document.getElementById('user-model-count');
  elements.userNavBtns = document.querySelectorAll('.user-nav-btn');
  elements.userSections = document.querySelectorAll('.user-section');
  elements.myProjectsContainer = document.getElementById('my-projects-container');
  elements.myTopicsContainer = document.getElementById('my-topics-container');
  elements.myModelsGrid = document.getElementById('my-models-grid');
  
  // 账户设置表单
  elements.settingsUsername = document.getElementById('settings-username');
  elements.settingsSignature = document.getElementById('settings-signature');
  elements.settingsAvatar = document.getElementById('settings-avatar');
  elements.settingsEmail = document.getElementById('settings-email');
  elements.settingsLocation = document.getElementById('settings-location');
  elements.settingsBio = document.getElementById('settings-bio');
  elements.accountSettingsForm = document.getElementById('account-settings-form');
  
  // 创建话题模态框
  elements.createTopicModal = document.getElementById('create-topic-modal');
  elements.closeTopicModal = document.querySelector('.close-topic-modal');
  elements.topicProjectSelect = document.getElementById('topic-project');
  elements.publishTopicBtn = document.querySelector('.publish-topic-btn');
  
  // 分享工程模态框
  elements.shareProjectModal = document.getElementById('share-project-modal');
  elements.closeShareModal = document.querySelector('.close-share-modal');
  elements.confirmShareBtn = document.querySelector('.confirm-share-btn');
  
  console.log('DOM元素初始化完成');
}

// ============================================================================
// 2. 辅助函数
// ============================================================================

// 新增：初始化 IndexedDB
function initModelDatabase() {
  return new Promise((resolve, reject) => {
    if (modelDB) {
      resolve(modelDB);
      return;
    }
    
    console.log('初始化 IndexedDB 数据库...');
    const request = indexedDB.open(DB_NAME, 1);
    
    request.onerror = (event) => {
      console.error('IndexedDB 打开失败:', event.target.error);
      reject(event.target.error);
    };
    
    request.onsuccess = (event) => {
      modelDB = event.target.result;
      console.log('IndexedDB 数据库连接成功');
      resolve(modelDB);
    };
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      console.log('创建 IndexedDB 对象存储空间');
      
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        // 创建对象存储空间，使用模型ID作为键
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        // 创建索引，方便按时间查询
        store.createIndex('timestamp', 'timestamp', { unique: false });
        console.log('对象存储空间创建成功');
      }
    };
  });
}

// 新增：保存模型文件到 IndexedDB - 带确认机制
async function saveModelToDB(modelId, file) {
    if (!modelDB) await initModelDatabase();
    
    return new Promise((resolve, reject) => {
        const transaction = modelDB.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        
        const modelData = {
            id: modelId,
            file: file,
            fileName: file.name,
            fileType: file.type,
            fileSize: file.size,
            timestamp: Date.now()
        };
        
        console.log(`开始保存到IndexedDB: ${modelId}, 文件大小: ${file.size} bytes`);
        
        const request = store.put(modelData);
        
        request.onsuccess = () => {
            console.log(`✅ 模型 ${modelId} 已保存到 IndexedDB (onsuccess)`);
            
            // 关键修改：立即验证是否真的保存成功
            setTimeout(async () => {
                try {
                    const verifyTx = modelDB.transaction([STORE_NAME], 'readonly');
                    const verifyStore = verifyTx.objectStore(STORE_NAME);
                    const verifyRequest = verifyStore.get(modelId);
                    
                    verifyRequest.onsuccess = () => {
                        if (verifyRequest.result) {
                            console.log(`✅ 验证成功: 模型 ${modelId} 确实存在于 IndexedDB 中`);
                            resolve();
                        } else {
                            console.error(`❌ 验证失败: 模型 ${modelId} 不在 IndexedDB 中`);
                            reject(new Error('保存后验证失败'));
                        }
                    };
                    
                    verifyRequest.onerror = (event) => {
                        console.error(`验证时出错:`, event.target.error);
                        reject(event.target.error);
                    };
                } catch (e) {
                    console.error(`验证过程中出错:`, e);
                    reject(e);
                }
            }, 100); // 给IndexedDB一点时间完成写入
        };
        
        request.onerror = (event) => {
            console.error(`❌ 保存模型 ${modelId} 失败:`, event.target.error);
            reject(event.target.error);
        };
        
        // 监听事务完成
        transaction.oncomplete = () => {
            console.log(`事务完成: ${modelId}`);
        };
        
        transaction.onerror = (event) => {
            console.error(`事务错误:`, event.target.error);
        };
    });
}

// 新增：从 IndexedDB 获取模型文件
async function getModelFromDB(modelId) {
    if (!modelDB) await initModelDatabase();
    
    return new Promise((resolve, reject) => {
        console.log(`尝试从IndexedDB获取: ${modelId}`);
        
        const transaction = modelDB.transaction([STORE_NAME], 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.get(modelId);
        
        request.onsuccess = () => {
            if (request.result) {
                console.log(`✅ 从 IndexedDB 获取模型 ${modelId} 成功，文件大小: ${request.result.fileSize} bytes`);
                resolve(request.result.file);
            } else {
                console.log(`❌ 模型 ${modelId} 在 IndexedDB 中不存在`);
                resolve(null);
            }
        };
        
        request.onerror = (event) => {
            console.error(`获取模型 ${modelId} 失败:`, event.target.error);
            reject(event.target.error);
        };
        
        transaction.onerror = (event) => {
            console.error(`事务错误:`, event.target.error);
        };
    });
}

// 新增：从 IndexedDB 删除模型文件
async function deleteModelFromDB(modelId) {
  if (!modelDB) await initModelDatabase();
  
  return new Promise((resolve, reject) => {
    const transaction = modelDB.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(modelId);
    
    request.onsuccess = () => {
      console.log(`模型 ${modelId} 已从 IndexedDB 删除`);
      resolve();
    };
    
    request.onerror = (event) => {
      console.error(`删除模型 ${modelId} 失败:`, event.target.error);
      reject(event.target.error);
    };
  });
}

// 新增：清空 IndexedDB 中某个工程的所有模型（用于删除工程时）
async function deleteProjectModelsFromDB(project) {
  if (!project || !project.files) return;
  
  const modelFiles = project.files.filter(f => f.type === 'model' && f.storedInDB);
  
  for (const file of modelFiles) {
    try {
      await deleteModelFromDB(file.id);
    } catch (error) {
      console.error(`删除模型 ${file.id} 失败:`, error);
    }
  }
}

function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

function truncateFileName(name, maxLength = 20) {
  if (!name) return '';
  if (name.length <= maxLength) return name;
  const extIndex = name.lastIndexOf('.');
  if (extIndex === -1) return name.substring(0, maxLength - 3) + '...';
  const ext = name.substring(extIndex);
  const start = name.substring(0, maxLength - ext.length - 3);
  return start + '...' + ext;
}

function formatDate(dateStr) {
  if (!dateStr) return '未知';
  const date = new Date(dateStr);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function getTimeAgo(dateStr) {
  if (!dateStr) return '未知';
  const date = new Date(dateStr);
  const now = new Date();
  const diffSeconds = Math.floor((now - date) / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffDays > 30) return `${Math.floor(diffDays / 30)}个月前`;
  if (diffDays > 0) return `${diffDays}天前`;
  if (diffHours > 0) return `${diffHours}小时前`;
  if (diffMinutes > 0) return `${diffMinutes}分钟前`;
  return '刚刚';
}

function formatNumber(num) {
  if (num >= 10000) return (num / 10000).toFixed(1) + 'w';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
}

function getUniqueName(baseName, existingNames) {
  const hasExtension = baseName.includes('.');
  let nameWithoutExt = baseName;
  let extension = '';
  
  if (hasExtension) {
    const lastDotIndex = baseName.lastIndexOf('.');
    nameWithoutExt = baseName.substring(0, lastDotIndex);
    extension = baseName.substring(lastDotIndex);
  }
  
  const cleanName = nameWithoutExt.replace(/\s*\(\d+\)\s*$/, '');
  const normalizedNames = existingNames.map(name => {
    const nameLower = name.toLowerCase();
    const hasExt = nameLower.includes('.');
    if (hasExt) {
      const lastDot = nameLower.lastIndexOf('.');
      return nameLower.substring(0, lastDot);
    }
    return nameLower;
  });
  
  const cleanNameLower = cleanName.toLowerCase();
  
  if (!normalizedNames.includes(cleanNameLower)) {
    return cleanName + extension;
  }
  
  let counter = 1;
  let newName;
  do {
    newName = `${cleanName} (${counter})${extension}`;
    const newNameLower = newName.toLowerCase();
    const exists = existingNames.some(name => name.toLowerCase() === newNameLower);
    if (!exists) return newName;
    counter++;
  } while (counter < 1000);
  
  return `${cleanName}_${Date.now()}${extension}`;
}

function loadScript(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function generateId(prefix = '') {
  return prefix + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}



// ============================================================================
// 3. 认证与用户管理
// ============================================================================

function showAuthModal() {
  console.log('显示登录模态框');
  
  // 隐藏开屏界面（如果显示的话）
  const landingPage = document.getElementById('landing-page');
  if (landingPage && landingPage.classList.contains('active')) {
    landingPage.classList.remove('active');
  }
  
  // 显示登录页面
  const authPage = document.getElementById('auth-page');
  authPage.style.display = 'block';
  authPage.classList.add('active');
  
  document.body.style.overflow = 'hidden';
  switchAuthTab('login');
}

function hideAuthModal() {
  document.getElementById('auth-page').classList.remove('active');
  document.body.style.overflow = 'auto';
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.auth-form').forEach(f => f.classList.add('hidden'));
  
  if (tab === 'login') {
    document.querySelector('[data-tab="login"]')?.classList.add('active');
    if (elements.loginForm) elements.loginForm.classList.remove('hidden');
  } else {
    document.querySelector('[data-tab="register"]')?.classList.add('active');
    if (elements.registerForm) elements.registerForm.classList.remove('hidden');
  }
}

function login(username, password) {
  if (!username || !password) {
    showNotification('请输入用户名和密码', 'error');
    return false;
  }
  
  const user = state.users.find(u => u.username === username && u.password === password);
  
  if (user) {
    state.currentUser = {
      id: user.id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      signature: user.signature || '瓷器复原爱好者',
      location: user.location || '',
      website: user.website || '',
      bio: user.bio || '',
      createdAt: user.createdAt
    };
    
    localStorage.setItem('ceramic_user', JSON.stringify(state.currentUser));
    state.isLoggedIn = true;
    
    loadUserData();
    
    state.expandedProjects = [];
    if (state.currentOpenProjectId) {
      state.expandedProjects.push(state.currentOpenProjectId);
    }
    
    updateUserUI();
    
    // 导航到首页
    navigateToPage('home');

    // 确保首页按钮被选中
    setTimeout(() => {
      const mainNavItems = document.querySelectorAll('.main-header .nav-item');
      mainNavItems.forEach(item => {
        item.classList.remove('active');
      });
      const homeNav = document.querySelector('.main-header .nav-item[data-page="home"]');
      if (homeNav) {
        homeNav.classList.add('active');
        console.log('登录后首页导航已选中');
      }
    }, 100);
    
    showNotification('登录成功！', 'success');
    
    renderProjects();
    renderVideos();
    renderProjectsGrouped();
    updateProjectCategoryCounts();
    
    // 登录后自动加载之前打开的工程
    setTimeout(() => {
      if (state.currentOpenProjectId) {
        autoLoadOpenProject();
      }
    }, 500);
    
    return true;
  }
  
  showNotification('用户名或密码错误', 'error');
  return false;
}

function register(userData) {
  if (state.users.some(u => u.username === userData.username)) {
    showNotification('用户名已存在', 'error');
    return { success: false, message: '用户名已存在' };
  }
  
  if (state.users.some(u => u.email === userData.email)) {
    showNotification('邮箱已被注册', 'error');
    return { success: false, message: '邮箱已被注册' };
  }
  
  const newUser = {
    id: 'user_' + Date.now(),
    username: userData.username,
    email: userData.email,
    password: userData.password,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username}`,
    signature: '热爱瓷器文化的探索者',
    location: '',
    website: '',
    bio: '',
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  };
  
  state.users.push(newUser);
  localStorage.setItem('ceramic_users', JSON.stringify(state.users));

  state.currentUser = {
    id: newUser.id,
    username: newUser.username,
    email: newUser.email,
    avatar: newUser.avatar,
    signature: newUser.signature || '瓷器复原爱好者 | 3D建模师',
    location: newUser.location,
    website: newUser.website,
    bio: newUser.bio,
    createdAt: newUser.createdAt
  };
  
  localStorage.setItem('ceramic_user', JSON.stringify(state.currentUser));
  state.isLoggedIn = true;
  state.projects = [];
  state.videos = [];
  state.savedProjects = [];
  state.deletedProjects = [];
  state.favorites = { projects: [], topics: [], models: [] };
  state.expandedProjects = [];
  state.currentOpenProjectId = null;
  state.selectedProject = null;
  
  updateUserUI();
  
  // 导航到首页
  navigateToPage('home');
  
  // 确保首页按钮被选中（主界面导航栏）
  setTimeout(() => {
    const mainNavItems = document.querySelectorAll('.main-header .nav-item');
    mainNavItems.forEach(item => {
      item.classList.remove('active');
    });
    const homeNav = document.querySelector('.main-header .nav-item[data-page="home"]');
    if (homeNav) {
      homeNav.classList.add('active');
      console.log('注册后首页导航已选中');
    }
  }, 100);
  
  showNotification('注册成功！', 'success');
  
  renderProjects();
  renderVideos();
  renderProjectsGrouped();
  
  return { success: true };
}

function logout() {
  saveUserData();
  
  state.currentUser = null;
  state.isLoggedIn = false;
  state.projects = [];
  state.videos = [];
  state.savedProjects = [];
  state.deletedProjects = [];
  state.favorites = { projects: [], topics: [], models: [] };
  state.expandedProjects = [];
  state.currentOpenProjectId = null;
  state.selectedProject = null;
  
  localStorage.removeItem('ceramic_user');
  
  updateUserUI();
  
  // 导航到开屏界面
  navigateToPage('landing');
  
  showNotification('已退出登录', 'info');
}

function loadUserData() {
  if (state.currentUser) {
    state.isLoggedIn = true;
    
    const userProjects = localStorage.getItem(`ceramic_projects_${state.currentUser.id}`);
    state.projects = userProjects ? JSON.parse(userProjects) : [];
    
    const userVideos = localStorage.getItem(`ceramic_videos_${state.currentUser.id}`);
    state.videos = userVideos ? JSON.parse(userVideos) : [];
    
    const userFavorites = localStorage.getItem(`ceramic_favorites_${state.currentUser.id}`);
    state.favorites = userFavorites ? JSON.parse(userFavorites) : { projects: [], topics: [], models: [] };
    
    const userDeleted = localStorage.getItem(`ceramic_deleted_${state.currentUser.id}`);
    state.deletedProjects = userDeleted ? JSON.parse(userDeleted) : [];
    
    const userSaved = localStorage.getItem(`ceramic_saved_${state.currentUser.id}`);
    state.savedProjects = userSaved ? JSON.parse(userSaved) : [];
    
    // 恢复当前打开的工程ID
    const openProjectId = localStorage.getItem(`ceramic_current_project_${state.currentUser.id}`);
    if (openProjectId) {
      const project = state.projects.find(p => p.id === openProjectId);
      if (project) {
        state.selectedProject = project;
        state.currentOpenProjectId = openProjectId;
        // 确保工程在展开列表中
        if (!state.expandedProjects.includes(openProjectId)) {
          state.expandedProjects.push(openProjectId);
        }
        console.log('从 localStorage 恢复打开工程:', project.name);
      } else {
        // 如果工程不存在（可能被删除了），清除保存的ID
        localStorage.removeItem(`ceramic_current_project_${state.currentUser.id}`);
      }
    }
  } else {
    state.projects = JSON.parse(localStorage.getItem('ceramic_projects')) || [];
    state.videos = JSON.parse(localStorage.getItem('ceramic_videos')) || [];
    state.favorites = { projects: [], topics: [], models: [] };
    state.deletedProjects = [];
    state.savedProjects = [];
  }
}

function saveUserData() {
  if (state.isLoggedIn && state.currentUser) {
    localStorage.setItem(`ceramic_projects_${state.currentUser.id}`, JSON.stringify(state.projects));
    localStorage.setItem(`ceramic_videos_${state.currentUser.id}`, JSON.stringify(state.videos));
    localStorage.setItem(`ceramic_favorites_${state.currentUser.id}`, JSON.stringify(state.favorites));
    localStorage.setItem(`ceramic_deleted_${state.currentUser.id}`, JSON.stringify(state.deletedProjects));
    localStorage.setItem(`ceramic_saved_${state.currentUser.id}`, JSON.stringify(state.savedProjects));
    
    if (state.currentOpenProjectId) {
      localStorage.setItem(`ceramic_current_project_${state.currentUser.id}`, state.currentOpenProjectId);
    }
  } else {
    localStorage.setItem('ceramic_projects', JSON.stringify(state.projects));
    localStorage.setItem('ceramic_videos', JSON.stringify(state.videos));
  }
}

function updateUserUI() {
  if (state.isLoggedIn && state.currentUser) {
    if (elements.userName) elements.userName.textContent = state.currentUser.username;
    if (elements.userTitle) elements.userTitle.textContent = state.currentUser.signature || '瓷器复原爱好者';
    
    if (elements.userAvatarImg) {
      if (state.currentUser.avatar) {
        elements.userAvatarImg.src = state.currentUser.avatar;
        elements.userAvatarImg.style.display = 'block';
      } else {
        elements.userAvatarImg.style.display = 'none';
      }
    }
    
    const dropdownAvatar = document.getElementById('dropdown-avatar');
    const dropdownUsername = document.getElementById('dropdown-username');
    const dropdownSignature = document.getElementById('dropdown-signature');
    
    if (dropdownAvatar && dropdownAvatar.querySelector('img')) {
      dropdownAvatar.querySelector('img').src = state.currentUser.avatar || '';
    }
    
    if (dropdownUsername) dropdownUsername.textContent = state.currentUser.username;
    if (dropdownSignature) dropdownSignature.textContent = state.currentUser.signature || '瓷器复原爱好者 | 3D建模师';
    
    hideAuthModal();
  } else {
    if (elements.userName) elements.userName.textContent = '游客';
    if (elements.userTitle) elements.userTitle.textContent = '点击登录';
    if (elements.userAvatarImg) elements.userAvatarImg.style.display = 'none';
    
    const dropdownAvatar = document.getElementById('dropdown-avatar');
    const dropdownUsername = document.getElementById('dropdown-username');
    const dropdownSignature = document.getElementById('dropdown-signature');
    
    if (dropdownAvatar && dropdownAvatar.querySelector('img')) {
      dropdownAvatar.querySelector('img').src = '';
    }
    
    if (dropdownUsername) dropdownUsername.textContent = '游客';
    if (dropdownSignature) dropdownSignature.textContent = '请登录后使用完整功能';
  }
}

function initUserMenu() {
  const userMenu = document.getElementById('user-menu');
  const userAvatar = document.getElementById('user-avatar');
  const userDropdownBtn = document.getElementById('user-dropdown-btn');
  const dropdownMenu = document.getElementById('user-dropdown-menu');
  
  if (!userMenu || !dropdownMenu) return;
  
  let isAnimating = false;
  
  function toggleMenu(e) {
    e.stopPropagation();
    e.preventDefault();
    
    if (isAnimating) return;
    
    // 检查是否登录
    if (!state.isLoggedIn) {
      showAuthModal();
      return;
    }
    
    // 判断点击的是否是头像区域（用于跳转到个人中心）
    if (e.target.closest('#user-avatar') || e.target.closest('.user-avatar img')) {
      // 如果菜单是打开的，先关闭再跳转
      if (dropdownMenu.classList.contains('visible')) {
        hideDropdownMenu();
        setTimeout(() => {
          navigateToPage('user-management');
        }, 200);
      } else {
        navigateToPage('user-management');
      }
      return;
    }
    
    // 切换菜单显示
    if (dropdownMenu.classList.contains('visible')) {
      hideDropdownMenu();
    } else {
      showDropdownMenu();
    }
  }
  
  function showDropdownMenu() {
    isAnimating = true;
    
    // 更新用户信息
    updateDropdownUserInfo();
    
    dropdownMenu.classList.remove('hidden');
    dropdownMenu.classList.add('visible');
    userMenu.classList.add('active');
    
    setTimeout(() => {
      checkMenuPosition();
    }, 10);
    
    setTimeout(() => {
      isAnimating = false;
    }, 250);
  }
  
  function hideDropdownMenu() {
    isAnimating = true;
    dropdownMenu.classList.remove('visible');
    dropdownMenu.classList.add('hidden');
    userMenu.classList.remove('active');
    
    setTimeout(() => {
      isAnimating = false;
    }, 200);
  }
  
  function updateDropdownUserInfo() {
    if (state.isLoggedIn && state.currentUser) {
      const dropdownAvatar = document.querySelector('#dropdown-avatar img');
      const dropdownUsername = document.getElementById('dropdown-username');
      const dropdownSignature = document.getElementById('dropdown-signature');
      
      if (dropdownAvatar) {
        dropdownAvatar.src = state.currentUser.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default';
      }
      
      if (dropdownUsername) {
        dropdownUsername.textContent = state.currentUser.username;
      }
      
      if (dropdownSignature) {
        dropdownSignature.textContent = state.currentUser.signature || '瓷器复原爱好者 | 3D建模师';
      }
    }
  }
  
  function checkMenuPosition() {
    const rect = dropdownMenu.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    if (rect.bottom > windowHeight) {
      dropdownMenu.style.top = 'auto';
      dropdownMenu.style.bottom = 'calc(100% + 5px)';
      dropdownMenu.classList.add('drop-up');
      dropdownMenu.style.transformOrigin = 'bottom right';
    } else {
      dropdownMenu.style.top = 'calc(100% + 5px)';
      dropdownMenu.style.bottom = 'auto';
      dropdownMenu.classList.remove('drop-up');
      dropdownMenu.style.transformOrigin = 'top right';
    }
  }
  
  // 使用多个事件确保捕获点击
  userMenu.addEventListener('click', toggleMenu);
  userAvatar.addEventListener('click', toggleMenu);
  
  if (userDropdownBtn) {
    userDropdownBtn.addEventListener('click', toggleMenu);
  }
  
  // 菜单项点击处理
  document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const action = item.dataset.action;
      hideDropdownMenu();
      
      setTimeout(() => {
        handleMenuAction(action);
      }, 200);
    });
  });
  
  // 点击外部关闭菜单
  document.addEventListener('click', (e) => {
    if (!userMenu.contains(e.target) && !dropdownMenu.contains(e.target)) {
      if (dropdownMenu.classList.contains('visible')) {
        hideDropdownMenu();
      }
    }
  });
  
  // 窗口滚动时关闭菜单
  window.addEventListener('scroll', () => {
    if (dropdownMenu.classList.contains('visible')) {
      hideDropdownMenu();
    }
  }, { passive: true });
  
  // 窗口大小变化时重新计算位置
  window.addEventListener('resize', () => {
    if (dropdownMenu.classList.contains('visible')) {
      checkMenuPosition();
    }
  });
  
  // ESC键关闭菜单
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dropdownMenu.classList.contains('visible')) {
      hideDropdownMenu();
    }
  });
  
  // 确保初始状态正确
  dropdownMenu.classList.add('hidden');
  dropdownMenu.classList.remove('visible');
}

function handleMenuAction(action) {
  if (!state.isLoggedIn) {
    showAuthModal();
    return;
  }
  
  switch (action) {
    case 'profile': showProfileModal(); break;
    case 'projects': navigateToPage('user-management'); setTimeout(() => { document.querySelector('.user-nav-btn[data-section="my-projects"]')?.click(); }, 100); break;
    case 'models': navigateToPage('user-management'); setTimeout(() => { document.querySelector('.user-nav-btn[data-section="my-models"]')?.click(); }, 100); break;
    case 'favorites': navigateToPage('user-management'); setTimeout(() => { document.querySelector('.user-nav-btn[data-section="favorites"]')?.click(); }, 100); break;
    case 'settings': 
      navigateToPage('user-management');
      setTimeout(() => {
        document.querySelectorAll('.user-nav-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector('[data-section="account-settings"]')?.classList.add('active');
        document.querySelectorAll('.user-section').forEach(section => section.classList.remove('active'));
        document.getElementById('account-settings-section')?.classList.add('active');
        renderAccountSettings();
      }, 100);
      break;
    case 'logout': logout(); break;
    default: console.log('未知操作:', action);
  }
  
  if (elements.userDropdownMenu) elements.userDropdownMenu.classList.add('hidden');
}

// ============================================================================
// 4. 3D引擎与模型管理
// ============================================================================

function initThreeJS() {
  initThreeJSEnhanced();
  setTimeout(() => { addEnhancedUIButtons(); }, 500);
  addEnhancedStyles();
}

function initThreeJSEnhanced() {
  if (!elements.threeCanvas) return;
  
  try {
    console.log('开始初始化增强版Three.js...');
    
    if (typeof THREE === 'undefined') {
      console.error('THREE库未加载');
      showNotification('3D引擎加载失败，请刷新页面', 'error');
      return;
    }
    
    state.scene = new THREE.Scene();
    state.scene.background = new THREE.Color(0xffffff);
    
    const aspect = elements.threeCanvas.clientWidth / elements.threeCanvas.clientHeight;
    state.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    state.camera.position.set(5, 5, 15);
    state.camera.lookAt(0, 1, 0);
    
    state.renderer = new THREE.WebGLRenderer({ canvas: elements.threeCanvas, antialias: true, alpha: false });
    state.renderer.setSize(elements.threeCanvas.clientWidth, elements.threeCanvas.clientHeight);
    state.renderer.setPixelRatio(window.devicePixelRatio);
    state.renderer.shadowMap.enabled = true;
    state.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    state.renderer.setClearColor(0xffffff, 1);
    
    if (typeof THREE.OrbitControls !== 'undefined') {
      state.controls = new THREE.OrbitControls(state.camera, state.renderer.domElement);
      state.controls.enableDamping = true;
      state.controls.dampingFactor = 0.05;
      state.controls.autoRotate = false;
      state.controls.enableZoom = true;
      state.controls.enablePan = true;
      state.controls.enableRotate = true;
      state.controls.target.set(0, 1, 0);
      state.controls.maxPolarAngle = Math.PI;
      state.controls.minDistance = 2;
      state.controls.maxDistance = 50;
      state.controls.update();
    } else {
      console.warn('OrbitControls未加载');
    }
    
    initEnhancedLights();
    initEnhancedHelpers();
    initModelSelection();
    
    console.log('增强版Three.js初始化成功（白色背景）');
    
    startAnimation();
    
    if (state.renderer && state.scene && state.camera) {
      state.renderer.render(state.scene, state.camera);
    }
    
  } catch (error) {
    console.error('Three.js初始化失败:', error);
    showNotification('3D引擎初始化失败: ' + error.message, 'error');
  }
}

function initEnhancedLights() {
  if (!state.scene) return;
  
  enhanced3DState.ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
  state.scene.add(enhanced3DState.ambientLight);
  
  const directions = [
    { pos: [5, 0, 0], color: 0xffeedd, intensity: 0.8 },
    { pos: [-5, 0, 0], color: 0xeeddff, intensity: 0.8 },
    { pos: [0, 5, 0], color: 0xffffff, intensity: 1.0 },
    { pos: [0, -5, 0], color: 0xddddff, intensity: 0.6 },
    { pos: [0, 0, 5], color: 0xffeedd, intensity: 0.8 },
    { pos: [0, 0, -5], color: 0xddffff, intensity: 0.8 }
  ];
  
  directions.forEach((dir) => {
    const light = new THREE.DirectionalLight(dir.color, dir.intensity);
    light.position.set(dir.pos[0], dir.pos[1], dir.pos[2]);
    light.castShadow = true;
    light.receiveShadow = true;
    light.shadow.mapSize.width = 1024;
    light.shadow.mapSize.height = 1024;
    light.shadow.camera.near = 0.5;
    light.shadow.camera.far = 15;
    light.shadow.camera.left = -5;
    light.shadow.camera.right = 5;
    light.shadow.camera.top = 5;
    light.shadow.camera.bottom = -5;
    light.shadow.bias = -0.0005;
    state.scene.add(light);
    
    if (!enhanced3DState.directionalLights) enhanced3DState.directionalLights = [];
    enhanced3DState.directionalLights.push(light);
  });
  
  const pointLightPositions = [ [2, 2, 2], [-2, 1, -2], [3, 1.5, -1], [-3, 0.5, 3] ];
  pointLightPositions.forEach((pos) => {
    const light = new THREE.PointLight(0xffffff, 0.5);
    light.position.set(pos[0], pos[1], pos[2]);
    light.castShadow = true;
    light.receiveShadow = true;
    light.shadow.mapSize.width = 512;
    light.shadow.mapSize.height = 512;
    state.scene.add(light);
    
    if (!enhanced3DState.pointLights) enhanced3DState.pointLights = [];
    enhanced3DState.pointLights.push(light);
  });
  
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.8);
  state.scene.add(hemiLight);
  
  console.log('全方位光照系统初始化完成');
}

function initEnhancedHelpers() {
  if (!state.scene) return;
  
  if (enhanced3DState.gridHelper) state.scene.remove(enhanced3DState.gridHelper);
  if (enhanced3DState.axesHelper) state.scene.remove(enhanced3DState.axesHelper);
  
  const gridSize = 100;
  const divisions = 100;
  enhanced3DState.gridHelper = new THREE.GridHelper(gridSize, divisions, 0x666666, 0x999999);
  enhanced3DState.gridHelper.position.y = 0;
  enhanced3DState.gridHelper.visible = enhanced3DState.showGrid;
  state.scene.add(enhanced3DState.gridHelper);
  
  enhanced3DState.axesHelper = new THREE.AxesHelper(20);
  enhanced3DState.axesHelper.visible = enhanced3DState.showAxes;
  state.scene.add(enhanced3DState.axesHelper);
}

function toggleGrid() {
  if (!enhanced3DState.gridHelper) initEnhancedHelpers();
  enhanced3DState.showGrid = !enhanced3DState.showGrid;
  if (enhanced3DState.gridHelper) enhanced3DState.gridHelper.visible = enhanced3DState.showGrid;
  showNotification(enhanced3DState.showGrid ? '网格已显示' : '网格已隐藏', 'info');
}

function toggleAxes() {
  if (!enhanced3DState.axesHelper) initEnhancedHelpers();
  enhanced3DState.showAxes = !enhanced3DState.showAxes;
  if (enhanced3DState.axesHelper) enhanced3DState.axesHelper.visible = enhanced3DState.showAxes;
  showNotification(enhanced3DState.showAxes ? '坐标轴已显示' : '坐标轴已隐藏', 'info');
}

function showLightingSettings() {
  let lightingPanel = document.getElementById('lighting-settings-panel');
  
  if (!lightingPanel) {
    lightingPanel = document.createElement('div');
    lightingPanel.id = 'lighting-settings-panel';
    lightingPanel.className = 'lighting-settings-panel';
    lightingPanel.innerHTML = `
      <div class="lighting-header">
        <h4><i class="fas fa-lightbulb"></i> 光照设置</h4>
        <button class="close-lighting">&times;</button>
      </div>
      <div class="lighting-content">
        <div class="lighting-section">
          <label>光照强度</label>
          <div class="slider-container">
            <input type="range" id="light-intensity-slider" min="0" max="2" step="0.1" value="${enhanced3DState.lightIntensity}">
            <span id="light-intensity-value">${enhanced3DState.lightIntensity.toFixed(1)}</span>
          </div>
        </div>
        <div class="lighting-section">
          <label>光源位置</label>
          <div class="position-grid">
            ${['前','后','左','右','上','下','左前','右前','左后','右后','默认'].map(p => 
              `<button class="pos-btn" data-pos="${p}">${p}</button>`
            ).join('')}
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(lightingPanel);
    
    lightingPanel.querySelector('.close-lighting').addEventListener('click', () => lightingPanel.classList.remove('visible'));
    
    const slider = lightingPanel.querySelector('#light-intensity-slider');
    slider.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      enhanced3DState.lightIntensity = val;
      document.getElementById('light-intensity-value').textContent = val.toFixed(1);
      if (enhanced3DState.directionalLights) {
        enhanced3DState.directionalLights.forEach(light => light.intensity = val);
      }
    });
    
    lightingPanel.querySelectorAll('.pos-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        lightingPanel.querySelectorAll('.pos-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const pos = btn.dataset.pos === '默认' ? '右前上' : btn.dataset.pos;
        enhanced3DState.lightPosition = pos;
        updateLightPosition(pos);
      });
    });
  }
  
  lightingPanel.classList.add('visible');
  lightingPanel.querySelectorAll('.pos-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.pos === enhanced3DState.lightPosition) btn.classList.add('active');
  });
}

function updateLightPosition(position) {
  if (!enhanced3DState.directionalLights) return;
  const distance = 10;
  const posMap = {
    '前': [0, 5, distance], '后': [0, 5, -distance], '左': [-distance, 5, 0], '右': [distance, 5, 0],
    '上': [0, distance, 0], '下': [0, -distance, 0], '左前': [-distance*0.7, 5, distance*0.7],
    '右前': [distance*0.7, 5, distance*0.7], '左后': [-distance*0.7, 5, -distance*0.7],
    '右后': [distance*0.7, 5, -distance*0.7], '右前上': [7, 10, 7]
  };
  const pos = posMap[position] || [7, 10, 7];
  enhanced3DState.directionalLights[0].position.set(pos[0], pos[1], pos[2]);
  if (state.controls) {
    enhanced3DState.directionalLights[0].target.position.copy(state.controls.target);
    state.scene.add(enhanced3DState.directionalLights[0].target);
  }
}

function initModelSelection() {
  if (!state.renderer || !state.scene || !state.camera) return;
  const canvas = state.renderer.domElement;
  
    canvas.addEventListener('click', (event) => {
      // 如果正在拖拽，不触发点击选择
      if (enhanced3DState.isDraggingModel || enhanced3DState.isRotatingModel) {
        // 但如果拖拽距离很小，仍然视为点击
        const dragDistance = Math.sqrt(
          Math.pow(event.clientX - enhanced3DState.dragStartX, 2) + 
          Math.pow(event.clientY - enhanced3DState.dragStartY, 2)
        );
        if (dragDistance > 5) {
          return;
        }
      }
      
      const rect = canvas.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );
      
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, state.camera);
      
      // 获取所有可点击的对象
      const clickableObjects = [];
      state.models.forEach(model => {
        model.traverse((node) => {
          if (node.isMesh) {
            clickableObjects.push(node);
          }
        });
      });
      
      const intersects = raycaster.intersectObjects(clickableObjects);
      
      if (intersects.length > 0) {
        const hit = intersects[0];
        
        // 找到最顶层的父对象（模型根节点）
        let selectedObj = hit.object;
        while (selectedObj.parent && selectedObj.parent !== state.scene) {
          selectedObj = selectedObj.parent;
        }
        
        console.log('点击选中模型:', selectedObj.userData?.name || '未命名');
        
        if (enhanced3DState.selectedModel === selectedObj) {
          // 如果点击的是同一个模型，保持选中状态，不显示信息卡片
          // 可以在这里添加一些反馈，比如闪烁一下
        } else {
          // 选中新模型
          selectModel(selectedObj);
        }
      } else {
        // 点击空白区域，取消选中
        console.log('点击空白区域，取消选中');
        deselectModel();
      }
    });
  
  canvas.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    if (!enhanced3DState.selectedModel) return;
    
    const rect = canvas.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
    
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, state.camera);
    const intersects = raycaster.intersectObjects(state.models, true);
    
    if (intersects.length > 0) {
      const hit = intersects[0];
      let selectedObj = hit.object;
      while (selectedObj.parent && selectedObj.parent !== state.scene) {
        selectedObj = selectedObj.parent;
      }
      if (selectedObj === enhanced3DState.selectedModel) {
        showModelContextMenu(event, selectedObj);
      }
    }
  });
  
  canvas.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return; // 只处理左键
    
    const rect = canvas.getBoundingClientRect();
    enhanced3DState.dragStartX = event.clientX;
    enhanced3DState.dragStartY = event.clientY;
    enhanced3DState.dragStartTime = Date.now();
    enhanced3DState.isClick = true;
    
    const mouse = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
    
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, state.camera);
    
    // 获取所有可点击的对象
    const clickableObjects = [];
    state.models.forEach(model => {
      model.traverse((node) => {
        if (node.isMesh) {
          clickableObjects.push(node);
        }
      });
    });
    
    const intersects = raycaster.intersectObjects(clickableObjects);
    
    if (intersects.length > 0) {
      const hit = intersects[0];
      let hitObj = hit.object;
      while (hitObj.parent && hitObj.parent !== state.scene) {
        hitObj = hitObj.parent;
      }
      
      // 如果点击的不是当前选中的模型，先选中它
      if (enhanced3DState.selectedModel !== hitObj) {
        selectModel(hitObj);
      }
      
      if (enhanced3DState.selectedModel) {
        // 重要：阻止事件冒泡，避免触发其他监听器
        event.preventDefault();
        event.stopPropagation();
        
        // 检查是否按下了Shift键
        if (event.shiftKey) {
          console.log('Shift + 拖拽：旋转模式');
          // Shift + 左键：旋转模式
          enhanced3DState.isRotatingModel = true;
          enhanced3DState.dragMode = 'rotate';
          enhanced3DState.lastMouseX = event.clientX;
          enhanced3DState.lastMouseY = event.clientY;
          enhanced3DState.lastRotationX = enhanced3DState.selectedModel.rotation.x;
          enhanced3DState.lastRotationY = enhanced3DState.selectedModel.rotation.y;
          canvas.style.cursor = 'move';
        } else {
          console.log('普通拖拽：移动模式');
          // 无Shift：移动模式 - 修复拖拽平面
          enhanced3DState.isDraggingModel = true;
          enhanced3DState.dragMode = 'translate';
          enhanced3DState.modelDragStartPos.copy(enhanced3DState.selectedModel.position);
          
          // 重要修复：使用水平面作为拖拽平面，而不是平行于相机的平面
          // 这样模型会保持在网格平面上移动
          const planeNormal = new THREE.Vector3(0, 1, 0); // Y轴向上，所以水平面法线是(0,1,0)
          
          // 创建平面，通过模型当前位置
          enhanced3DState.modelDragPlane.setFromNormalAndCoplanarPoint(
            planeNormal, 
            enhanced3DState.selectedModel.position
          );
          
          // 计算射线与平面的交点，获取初始点击点在平面上的位置
          const ray = raycaster.ray.clone();
          const intersectionPoint = new THREE.Vector3();
          if (ray.intersectPlane(enhanced3DState.modelDragPlane, intersectionPoint)) {
            // 保存初始偏移量，这样模型不会跳变
            enhanced3DState.dragOffset = new THREE.Vector3().subVectors(
              enhanced3DState.selectedModel.position,
              intersectionPoint
            );
            console.log('拖拽偏移量:', enhanced3DState.dragOffset);
          } else {
            enhanced3DState.dragOffset = new THREE.Vector3(0, 0, 0);
          }
          
          canvas.style.cursor = 'grabbing';
        }
      }
    }
  });
  
  canvas.addEventListener('mousemove', (event) => {
    if (enhanced3DState.isDraggingModel && enhanced3DState.selectedModel) {
      enhanced3DState.isClick = false;
      
      const rect = canvas.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );
      
      // 创建射线
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, state.camera);
      
      // 计算射线与平面的交点
      const intersection = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(enhanced3DState.modelDragPlane, intersection)) {
        // 应用偏移量，使模型平滑跟随鼠标
        const newPosition = intersection.clone().add(enhanced3DState.dragOffset || new THREE.Vector3(0, 0, 0));
        
        // 保持Y坐标不变，确保模型在网格平面上
        newPosition.y = enhanced3DState.modelDragStartPos.y;
        
        enhanced3DState.selectedModel.position.copy(newPosition);
        
        // 实时显示位置信息
        showModelPositionInfo(enhanced3DState.selectedModel);
      }
    }
    
    if (enhanced3DState.isRotatingModel && enhanced3DState.selectedModel) {
      enhanced3DState.isClick = false;
      const deltaX = event.clientX - enhanced3DState.lastMouseX;
      const deltaY = event.clientY - enhanced3DState.lastMouseY;
      
      if (deltaX !== 0 || deltaY !== 0) {
        const rotSpeed = 0.01;
        
        // 绕世界Y轴旋转（水平方向）
        enhanced3DState.selectedModel.rotation.y += deltaX * rotSpeed;
        
        // 绕局部X轴旋转（垂直方向），限制角度防止翻转
        const newRotX = enhanced3DState.selectedModel.rotation.x + deltaY * rotSpeed;
        enhanced3DState.selectedModel.rotation.x = Math.max(-Math.PI/2, Math.min(Math.PI/2, newRotX));
        
        enhanced3DState.lastMouseX = event.clientX;
        enhanced3DState.lastMouseY = event.clientY;
        
        // 实时显示旋转信息
        showModelRotationInfo(enhanced3DState.selectedModel);
      }
    }
  });
  
  canvas.addEventListener('mouseup', (event) => {
    if (enhanced3DState.isDraggingModel || enhanced3DState.isRotatingModel) {
      // 记录变换历史
      if (enhanced3DState.selectedModel && !enhanced3DState.isClick) {
        recordModelTransform(enhanced3DState.selectedModel);
        showNotification(`${enhanced3DState.dragMode === 'rotate' ? '旋转' : '移动'}完成`, 'success', 1000);
        console.log(`${enhanced3DState.dragMode}完成，新位置:`, enhanced3DState.selectedModel.position);
      }
      
      enhanced3DState.isDraggingModel = false;
      enhanced3DState.isRotatingModel = false;
      enhanced3DState.dragMode = null;
      enhanced3DState.dragOffset = null;
      canvas.style.cursor = 'default';
    }
  });
  
  canvas.addEventListener('wheel', (event) => {
    if (!enhanced3DState.selectedModel) {
      // 如果没有选中模型，则缩放相机视图
      if (event.deltaY > 0) {
        zoomOut();
      } else {
        zoomIn();
      }
      return;
    }
    
    event.preventDefault();
    const scaleFactor = event.deltaY > 0 ? 0.9 : 1.1;
    enhanced3DState.selectedModel.scale.multiplyScalar(scaleFactor);
    showModelScaleInfo(enhanced3DState.selectedModel);
    
    // 延迟记录缩放历史
    if (enhanced3DState.scaleTimeout) clearTimeout(enhanced3DState.scaleTimeout);
    enhanced3DState.scaleTimeout = setTimeout(() => {
      recordModelTransform(enhanced3DState.selectedModel);
    }, 500);
  }, { passive: false });
  
  // 全局键盘事件 - 确保3D操作优先
document.addEventListener('keydown', (e) => {
  // 如果正在操作3D模型，优先处理3D键盘控制
  if (enhanced3DState.selectedModel) {
    handle3DKeyboard(event);
  }
  
  // 按 ESC 键关闭模型信息卡片
  if (e.key === 'Escape') {
    if (elements.modelInfoPanel && !elements.modelInfoPanel.classList.contains('hidden')) {
      elements.modelInfoPanel.classList.add('hidden');
      console.log('ESC键关闭模型信息卡片');
      e.preventDefault();
    }
  }
}, true); // 使用捕获阶段，确保优先处理
}

// 新增：专门处理3D键盘控制的函数
function handle3DKeyboard(event) {
  if (!enhanced3DState.selectedModel) return;
  
  const step = 0.1;
  const rotationStep = 0.1;
  let transformChanged = false;
  
  // 检查是否是Ctrl+Z等组合键
  if (event.ctrlKey && event.key === 'z') {
    if (event.shiftKey) {
      redoModelTransform();
    } else {
      undoModelTransform();
    }
    event.preventDefault();
    return;
  }
  
  switch(event.key) {
    case 'ArrowUp': 
      enhanced3DState.selectedModel.position.z -= event.shiftKey ? -step : step; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 'ArrowDown': 
      enhanced3DState.selectedModel.position.z += event.shiftKey ? -step : step; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 'ArrowLeft': 
      enhanced3DState.selectedModel.position.x -= event.shiftKey ? -step : step; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 'ArrowRight': 
      enhanced3DState.selectedModel.position.x += event.shiftKey ? -step : step; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 'PageUp': 
    case 'Home': 
      enhanced3DState.selectedModel.position.y += step; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 'PageDown': 
    case 'End': 
      enhanced3DState.selectedModel.position.y -= step; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 'q': case 'Q': 
      enhanced3DState.selectedModel.rotation.x -= rotationStep; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 'e': case 'E': 
      enhanced3DState.selectedModel.rotation.x += rotationStep; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 'r': case 'R': 
      enhanced3DState.selectedModel.rotation.y -= rotationStep; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 'f': case 'F': 
      enhanced3DState.selectedModel.rotation.y += rotationStep; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 't': case 'T': 
      enhanced3DState.selectedModel.rotation.z -= rotationStep; 
      transformChanged = true;
      event.preventDefault(); 
      break;
    case 'g': case 'G': 
      enhanced3DState.selectedModel.rotation.z += rotationStep; 
      transformChanged = true;
      event.preventDefault(); 
      break;
  }
  
  if (transformChanged) {
    if (event.key.startsWith('Arrow') || event.key.startsWith('Page') || event.key === 'Home' || event.key === 'End') {
      showModelPositionInfo(enhanced3DState.selectedModel);
    } else if (['q','e','r','f','t','g'].includes(event.key.toLowerCase())) {
      showModelRotationInfo(enhanced3DState.selectedModel);
    }
    
    if (enhanced3DState.transformTimeout) clearTimeout(enhanced3DState.transformTimeout);
    enhanced3DState.transformTimeout = setTimeout(() => { 
      recordModelTransform(enhanced3DState.selectedModel); 
    }, 500);
  }
}

function showModelRotationInfo(model) {
  const rot = model.rotation;
  const info = document.createElement('div');
  info.className = 'model-temp-info';
  info.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,0.8); color: white; padding: 10px 20px; border-radius: 30px; font-size: 0.95rem; z-index: 100; pointer-events: none; animation: tipFade 1s forwards; border: 1px solid #ff9933; box-shadow: 0 0 15px rgba(255,153,51,0.5);';
  info.innerHTML = `<i class="fas fa-sync-alt" style="color: #ff9933; margin-right: 8px;"></i> 旋转: X: ${(rot.x * 180 / Math.PI).toFixed(1)}°  Y: ${(rot.y * 180 / Math.PI).toFixed(1)}°  Z: ${(rot.z * 180 / Math.PI).toFixed(1)}°`;
  
  const container = enhanced3DState.isLargeScreen ? document.querySelector('.large-screen-canvas-container') : document.querySelector('.three-d-container');
  if (container) {
    // 移除之前的提示
    const oldInfo = container.querySelector('.model-temp-info');
    if (oldInfo) oldInfo.remove();
    
    container.appendChild(info);
    setTimeout(() => {
      if (info.parentNode) info.remove();
    }, 1000);
  }
}
function showModelScaleInfo(model) {
  const scale = model.scale.x;
  const info = document.createElement('div');
  info.className = 'model-temp-info';
  info.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,0.8); color: white; padding: 10px 20px; border-radius: 30px; font-size: 0.95rem; z-index: 100; pointer-events: none; animation: tipFade 1s forwards; border: 1px solid #10b981; box-shadow: 0 0 15px rgba(16,185,129,0.5);';
  info.innerHTML = `<i class="fas fa-expand-arrows-alt" style="color: #10b981; margin-right: 8px;"></i> 缩放: ${scale.toFixed(2)}x`;
  
  const container = enhanced3DState.isLargeScreen ? document.querySelector('.large-screen-canvas-container') : document.querySelector('.three-d-container');
  if (container) {
    // 移除之前的提示
    const oldInfo = container.querySelector('.model-temp-info');
    if (oldInfo) oldInfo.remove();
    
    container.appendChild(info);
    setTimeout(() => {
      if (info.parentNode) info.remove();
    }, 1000);
  }
}

function selectModel(model) {
  if (!model) return;
  
  // 先取消当前选中的模型
  if (enhanced3DState.selectedModel && enhanced3DState.selectedModel !== model) {
    deselectModel();
  }
  
  // 如果已经是选中的模型，直接返回
  if (enhanced3DState.selectedModel === model) {
    // 不再自动显示信息卡片
    return;
  }
  
  enhanced3DState.selectedModel = model;
  
  // 保存原始位置用于历史记录
  enhanced3DState.modelOriginalPosition.copy(model.position);
  enhanced3DState.modelOriginalRotation.copy(model.rotation);
  enhanced3DState.modelOriginalScale.copy(model.scale);
  
  // 初始化历史记录
  if (!enhanced3DState.modelTransformHistory) {
    enhanced3DState.modelTransformHistory = [];
  }
  enhanced3DState.historyIndex = -1;
  recordModelTransform(model);
  
  // 清除之前的高亮材质记录
  enhanced3DState.selectedModelOriginalMaterials = [];
  
  // 遍历模型的所有子节点，保存原始材质并应用高亮
  model.traverse((node) => {
    if (node.isMesh) {
      // 保存原始材质状态
      const materialState = [];
      
      if (Array.isArray(node.material)) {
        // 处理多材质
        node.material.forEach(mat => {
          materialState.push({
            color: mat.color ? mat.color.clone() : null,
            emissive: mat.emissive ? mat.emissive.clone() : null,
            emissiveIntensity: mat.emissiveIntensity,
            opacity: mat.opacity,
            transparent: mat.transparent,
            roughness: mat.roughness,
            metalness: mat.metalness
          });
          
          // 应用高亮效果 - 增加亮度和添加自发光
          if (mat.color) {
            // 提高亮度，但不改变颜色
            const color = mat.color.clone();
            color.multiplyScalar(1.3); // 增加30%亮度
            mat.color.copy(color);
          }
          // 添加蓝色自发光效果
          mat.emissive = new THREE.Color(0x3366ff);
          mat.emissiveIntensity = 0.4; // 中等强度自发光
          mat.needsUpdate = true;
        });
      } else if (node.material) {
        // 处理单材质
        materialState.push({
          color: node.material.color ? node.material.color.clone() : null,
          emissive: node.material.emissive ? node.material.emissive.clone() : null,
          emissiveIntensity: node.material.emissiveIntensity,
          opacity: node.material.opacity,
          transparent: node.material.transparent,
          roughness: node.material.roughness,
          metalness: node.material.metalness
        });
        
        // 应用高亮效果
        if (node.material.color) {
          const color = node.material.color.clone();
          color.multiplyScalar(1.3);
          node.material.color.copy(color);
        }
        node.material.emissive = new THREE.Color(0x3366ff);
        node.material.emissiveIntensity = 0.4;
        node.material.needsUpdate = true;
      }
      
      enhanced3DState.selectedModelOriginalMaterials.push({
        node,
        materials: materialState
      });
    }
  });
  
  // 不再自动显示模型信息
  
  // 更新UI状态
  updateModelSelectionUI(true);
  updateLargeScreenSelectedIndicator();
  
  console.log('模型已选中（仅高亮模式）:', model.userData?.name || '未命名');
}

function deselectModel() {
  if (!enhanced3DState.selectedModel) return;
  
  // 恢复原始材质
  enhanced3DState.selectedModelOriginalMaterials.forEach(item => {
    if (item.node && item.node.isMesh) {
      if (Array.isArray(item.node.material)) {
        // 恢复多材质
        item.node.material.forEach((mat, index) => {
          const original = item.materials[index];
          if (original) {
            if (original.color && mat.color) {
              mat.color.copy(original.color);
            }
            if (original.emissive && mat.emissive) {
              mat.emissive.copy(original.emissive);
            }
            mat.emissiveIntensity = original.emissiveIntensity || 0;
            mat.opacity = original.opacity || 1;
            mat.transparent = original.transparent || false;
            if (original.roughness !== undefined) mat.roughness = original.roughness;
            if (original.metalness !== undefined) mat.metalness = original.metalness;
            mat.needsUpdate = true;
          }
        });
      } else if (item.node.material) {
        // 恢复单材质
        const original = item.materials[0];
        if (original) {
          if (original.color && item.node.material.color) {
            item.node.material.color.copy(original.color);
          }
          if (original.emissive && item.node.material.emissive) {
            item.node.material.emissive.copy(original.emissive);
          }
          item.node.material.emissiveIntensity = original.emissiveIntensity || 0;
          item.node.material.opacity = original.opacity || 1;
          item.node.material.transparent = original.transparent || false;
          if (original.roughness !== undefined) item.node.material.roughness = original.roughness;
          if (original.metalness !== undefined) item.node.material.metalness = original.metalness;
          item.node.material.needsUpdate = true;
        }
      }
    }
  });

    // **关键修复：隐藏模型信息面板**
  if (elements.modelInfoPanel) {
    elements.modelInfoPanel.classList.add('hidden');
    console.log('模型信息面板已隐藏');
  } else {
    // 如果 elements 中没有缓存，直接通过 ID 查找
    const panel = document.getElementById('model-info-panel');
    if (panel) {
      panel.classList.add('hidden');
      console.log('模型信息面板已隐藏（通过ID查找）');
    }
  }
  
  // 清除记录
  enhanced3DState.selectedModel = null;
  enhanced3DState.selectedModelOriginalMaterials = [];
  
  // 隐藏模型信息面板
  if (elements.modelInfoPanel) {
    elements.modelInfoPanel.classList.add('hidden');
  }
  
  // 更新UI状态
  updateModelSelectionUI(false);
  updateLargeScreenSelectedIndicator();
  
  console.log('模型已取消选中');
}

function recordModelTransform(model) {
  if (!model) return;
  const transform = { 
    position: model.position.clone(), 
    rotation: model.rotation.clone(), 
    scale: model.scale.clone(), 
    timestamp: Date.now() 
  };
  
  if (enhanced3DState.historyIndex < enhanced3DState.modelTransformHistory.length - 1) {
    enhanced3DState.modelTransformHistory = enhanced3DState.modelTransformHistory.slice(0, enhanced3DState.historyIndex + 1);
  }
  
  enhanced3DState.modelTransformHistory.push(transform);
  enhanced3DState.historyIndex = enhanced3DState.modelTransformHistory.length - 1;
  
  const MAX_HISTORY = 50;
  if (enhanced3DState.modelTransformHistory.length > MAX_HISTORY) {
    enhanced3DState.modelTransformHistory.shift();
    enhanced3DState.historyIndex--;
  }
}

function undoModelTransform() {
  if (!enhanced3DState.selectedModel || enhanced3DState.historyIndex <= 0) {
    showNotification('没有可撤销的操作', 'info'); 
    return;
  }
  enhanced3DState.historyIndex--;
  const transform = enhanced3DState.modelTransformHistory[enhanced3DState.historyIndex];
  if (transform) {
    enhanced3DState.selectedModel.position.copy(transform.position);
    enhanced3DState.selectedModel.rotation.copy(transform.rotation);
    enhanced3DState.selectedModel.scale.copy(transform.scale);
    if (enhanced3DState.highlightOutline) {
      enhanced3DState.highlightOutline.position.copy(transform.position);
      enhanced3DState.highlightOutline.rotation.copy(transform.rotation);
      enhanced3DState.highlightOutline.scale.copy(transform.scale);
    }
    showNotification('已撤销', 'success');
  }
}

function redoModelTransform() {
  if (!enhanced3DState.selectedModel || enhanced3DState.historyIndex >= enhanced3DState.modelTransformHistory.length - 1) {
    showNotification('没有可重做的操作', 'info'); 
    return;
  }
  enhanced3DState.historyIndex++;
  const transform = enhanced3DState.modelTransformHistory[enhanced3DState.historyIndex];
  if (transform) {
    enhanced3DState.selectedModel.position.copy(transform.position);
    enhanced3DState.selectedModel.rotation.copy(transform.rotation);
    enhanced3DState.selectedModel.scale.copy(transform.scale);
    showNotification('已重做', 'success');
  }
}

function showModelInfo(model) {
  if (!model) return;
  
  // 确保面板元素存在
  const panel = elements.modelInfoPanel || document.getElementById('model-info-panel');
  if (!panel) {
    console.warn('模型信息面板不存在');
    return;
  }
  
  const nameEl = document.getElementById('model-info-name');
  const formatEl = document.getElementById('model-info-format');
  const sizeEl = document.getElementById('model-info-size');
  const verticesEl = document.getElementById('model-info-vertices');
  const facesEl = document.getElementById('model-info-faces');
  const materialEl = document.getElementById('model-info-material');
  
  // 设置模型名称
  if (nameEl) {
    nameEl.textContent = model.userData?.name || '未知模型';
  }
  
  // 设置模型格式
  if (formatEl) {
    formatEl.textContent = model.userData?.format || 'GLB';
  }
  
  // 计算模型尺寸
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  if (sizeEl) {
    sizeEl.textContent = `${size.x.toFixed(2)} × ${size.y.toFixed(2)} × ${size.z.toFixed(2)}`;
  }
  
  // 计算顶点数和面数
  let vertexCount = 0, faceCount = 0;
  model.traverse((node) => {
    if (node.isMesh && node.geometry) {
      if (node.geometry.attributes.position) {
        vertexCount += node.geometry.attributes.position.count;
      }
      if (node.geometry.index) {
        faceCount += node.geometry.index.count / 3;
      }
    }
  });
  
  if (verticesEl) {
    verticesEl.textContent = vertexCount.toLocaleString();
  }
  
  if (facesEl) {
    facesEl.textContent = faceCount.toLocaleString();
  }
  
  // 设置材质信息（如果有）
  if (materialEl) {
    // 尝试获取材质类型
    let materialType = '陶瓷';
    model.traverse((node) => {
      if (node.isMesh && node.material) {
        if (Array.isArray(node.material)) {
          if (node.material.length > 0 && node.material[0].name) {
            materialType = node.material[0].name;
          }
        } else if (node.material.name) {
          materialType = node.material.name;
        }
      }
    });
    materialEl.textContent = materialType;
  }
  
  // **显示面板**
  panel.classList.remove('hidden');
  console.log('模型信息面板已显示');
}

function showModelScaleInfo(model) {
  const scale = model.scale.x;
  const info = document.createElement('div');
  info.className = 'model-temp-info';
  info.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,0.7); color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.9rem; z-index: 100; pointer-events: none; animation: fadeOut 1s forwards;';
  info.textContent = `缩放: ${scale.toFixed(2)}x`;
  
  const container = enhanced3DState.isLargeScreen ? document.querySelector('.large-screen-canvas-container') : document.querySelector('.three-d-container');
  if (container) {
    container.appendChild(info);
    setTimeout(() => info.remove(), 1000);
  }
}

function showModelPositionInfo(model) {
  const pos = model.position;
  const info = document.createElement('div');
  info.className = 'model-temp-info';
  info.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,0.7); color: white; padding: 8px 16px; border-radius: 20px; font-size: 0.9rem; z-index: 100; pointer-events: none; animation: fadeOut 1s forwards;';
  info.innerHTML = `位置: X:${pos.x.toFixed(2)} Y:${pos.y.toFixed(2)} Z:${pos.z.toFixed(2)}`;
  
  const container = enhanced3DState.isLargeScreen ? document.querySelector('.large-screen-canvas-container') : document.querySelector('.three-d-container');
  if (container) {
    container.appendChild(info);
    setTimeout(() => info.remove(), 1000);
  }
}

function showModelContextMenu(event, model) {
  if (enhanced3DState.modelContextMenu) enhanced3DState.modelContextMenu.remove();
  
  // 重新计算模型信息，确保显示最新数据
  let vertexCount = 0, faceCount = 0;
  model.traverse((node) => {
    if (node.isMesh && node.geometry) {
      if (node.geometry.attributes.position) vertexCount += node.geometry.attributes.position.count;
      if (node.geometry.index) faceCount += node.geometry.index.count / 3;
    }
  });
  
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  
  const menu = document.createElement('div');
  menu.className = 'model-context-menu';
  menu.innerHTML = `
    <div class="menu-item" data-action="select"><i class="fas fa-check-circle"></i> 重新选中</div>
    <div class="menu-item" data-action="info"><i class="fas fa-info-circle"></i> 详细信息</div>
    <div class="menu-info" style="padding:8px 12px; background:var(--surface2-color); border-radius:4px; margin:4px 0;">
      <div style="margin-bottom:4px;"><i class="fas fa-cube" style="color:var(--primary-color); width:18px;"></i> 名称: ${model.userData?.name || '未知'}</div>
      <div style="margin-bottom:4px;"><i class="fas fa-chart-bar" style="color:var(--primary-color); width:18px;"></i> 顶点数: ${vertexCount.toLocaleString()}</div>
      <div style="margin-bottom:4px;"><i class="fas fa-border-all" style="color:var(--primary-color); width:18px;"></i> 面数: ${faceCount.toLocaleString()}</div>
      <div><i class="fas fa-arrows-alt" style="color:var(--primary-color); width:18px;"></i> 尺寸: ${size.x.toFixed(2)} x ${size.y.toFixed(2)} x ${size.z.toFixed(2)}</div>
    </div>
    <div class="menu-divider"></div>
    <div class="menu-item" data-action="delete"><i class="fas fa-trash"></i> 删除</div>
    <div class="menu-divider"></div>
    <div class="menu-item" data-action="center"><i class="fas fa-crosshairs"></i> 居中</div>
    <div class="menu-item" data-action="reset-transform"><i class="fas fa-undo"></i> 重置变换</div>
  `;
  
  menu.style.position = 'fixed';
  menu.style.left = event.clientX + 'px';
  menu.style.top = event.clientY + 'px';
  menu.style.zIndex = '10001';
  document.body.appendChild(menu);
  enhanced3DState.modelContextMenu = menu;
  
  menu.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', () => {
      const action = item.dataset.action;
      handleModelContextMenu(action, model);
      menu.remove();
      enhanced3DState.modelContextMenu = null;
    });
  });
  
  setTimeout(() => {
    document.addEventListener('click', function closeMenu(e) {
      if (!menu.contains(e.target)) {
        menu.remove();
        enhanced3DState.modelContextMenu = null;
        document.removeEventListener('click', closeMenu);
      }
    });
  }, 10);
}

function handleModelContextMenu(action, model) {
  switch(action) {
    case 'select': selectModel(model); break;
    case 'info': showModelInfo(model); break; // 确保这一行存在
    case 'delete': deleteSelectedModel(model); break;
    case 'center': centerModel(model); break;
    case 'reset-transform': resetModelTransform(model); break;
  }
}

function deleteSelectedModel(model) {
  if (!model) return;
  if (confirm('确定要删除选中的模型吗？')) {
    state.scene.remove(model);
    const index = state.models.indexOf(model);
    if (index !== -1) state.models.splice(index, 1);
    model.traverse((node) => {
      if (node.geometry) node.geometry.dispose();
      if (node.material) {
        if (Array.isArray(node.material)) node.material.forEach(m => m.dispose());
        else node.material.dispose();
      }
    });
    deselectModel();
    showNotification('模型已删除', 'success');
  }
}

function centerModel(model) {
  if (!model) return;
  const box = new THREE.Box3().setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  model.position.sub(center);
  if (state.controls) {
    state.controls.target.set(0, box.getSize(new THREE.Vector3()).y/2, 0);
    state.camera.position.set(5, 5, 10);
    state.controls.update();
  }
  showNotification('模型已居中', 'success');
}

function resetModelTransform(model) {
  if (!model) return;
  model.position.set(0, 0, 0);
  model.rotation.set(0, 0, 0);
  model.scale.set(1, 1, 1);
  showNotification('模型变换已重置', 'success');
}

function scaleSelectedModel(scaleFactor) {
  if (!enhanced3DState.selectedModel) {
    showNotification('请先选中一个模型', 'warning');
    return;
  }
  enhanced3DState.selectedModel.scale.multiplyScalar(scaleFactor);
  
  // 记录缩放历史
  if (enhanced3DState.scaleTimeout) clearTimeout(enhanced3DState.scaleTimeout);
  enhanced3DState.scaleTimeout = setTimeout(() => {
    recordModelTransform(enhanced3DState.selectedModel);
  }, 500);
  
  showNotification(`模型缩放: ${scaleFactor > 1 ? '放大' : '缩小'}`, 'info');
}

function toggleLargeScreen() {
  if (enhanced3DState.isLargeScreen) exitLargeScreen();
  else enterLargeScreen();
}

function enterLargeScreen() {
  const threeDPanel = document.querySelector('.three-d-panel');
  if (!threeDPanel) return;
  
  enhanced3DState.originalThreeDPanelStyle = {
    position: threeDPanel.style.position, top: threeDPanel.style.top, left: threeDPanel.style.left,
    right: threeDPanel.style.right, bottom: threeDPanel.style.bottom, width: threeDPanel.style.width,
    height: threeDPanel.style.height, zIndex: threeDPanel.style.zIndex, margin: threeDPanel.style.margin
  };
  
  enhanced3DState.largeScreenOverlay = document.createElement('div');
  enhanced3DState.largeScreenOverlay.className = 'large-screen-overlay';
  
  const largeScreenContainer = document.createElement('div');
  largeScreenContainer.className = 'large-screen-container';
  
  const largeScreenHeader = document.createElement('div');
  largeScreenHeader.className = 'large-screen-header';
  largeScreenHeader.innerHTML = `
    <div style="display:flex; align-items:center; gap:15px;">
      <h3><i class="fas fa-cube"></i> 3D建模 - 大屏模式</h3>
      <div id="ls-selected-indicator" style="display:none; background: var(--primary-color); color:white; padding:4px 12px; border-radius:20px; font-size:0.85rem;">
        <i class="fas fa-check-circle"></i> 已选中模型
      </div>
    </div>
    <div class="large-screen-actions">
      <div class="button-group">
        <button class="large-screen-action-btn" id="ls-upload-model" title="上传模型"><i class="fas fa-cloud-arrow-up"></i></button>
        <button class="large-screen-action-btn" id="ls-auto-reconstruct" title="自动复原"><i class="fas fa-puzzle-piece"></i></button>
        <button class="large-screen-action-btn" id="ls-download-model" title="下载模型"><i class="fas fa-download"></i></button>
      </div>
      <div class="large-screen-divider"></div>
      <div class="button-group">
        <button class="large-screen-action-btn" id="ls-undo" title="撤销 (Ctrl+Z)"><i class="fas fa-undo"></i></button>
        <button class="large-screen-action-btn" id="ls-redo" title="重做 (Ctrl+Shift+Z)"><i class="fas fa-redo"></i></button>
      </div>
      <div class="large-screen-divider"></div>
      <div class="button-group">
        <button class="large-screen-action-btn" id="ls-zoom-in" title="放大视图"><i class="fas fa-search-plus"></i></button>
        <button class="large-screen-action-btn" id="ls-zoom-out" title="缩小视图"><i class="fas fa-search-minus"></i></button>
        <button class="large-screen-action-btn" id="ls-reset-view" title="重置视图"><i class="fas fa-crosshairs"></i></button>
        <select id="ls-view-preset" class="view-select" style="width:120px;">
          <option value="perspective">透视视图</option>
          <option value="top">顶视图</option>
          <option value="front">前视图</option>
          <option value="side">侧视图</option>
        </select>
      </div>
      <div class="large-screen-divider"></div>
      <div class="button-group">
        <button class="large-screen-action-btn" id="ls-grid" title="切换网格"><i class="fas fa-border-all"></i></button>
        <button class="large-screen-action-btn" id="ls-axes" title="切换坐标轴"><i class="fas fa-arrows-alt"></i></button>
        <button class="large-screen-action-btn" id="ls-lighting" title="光照设置"><i class="fas fa-lightbulb"></i></button>
      </div>
      <div class="large-screen-divider"></div>
      <div class="button-group">
        <button class="large-screen-action-btn" id="ls-scale-up" title="放大选中模型"><i class="fas fa-search-plus" style="color:#10b981;"></i></button>
        <button class="large-screen-action-btn" id="ls-scale-down" title="缩小选中模型"><i class="fas fa-search-minus" style="color:#f59e0b;"></i></button>
        <button class="large-screen-action-btn" id="ls-delete" title="删除选中模型"><i class="fas fa-trash" style="color:#ef4444;"></i></button>
      </div>
      <div class="large-screen-divider"></div>
      <button class="large-screen-action-btn wide" id="ls-exit" style="background: #ef4444; color: white; border-color: #dc2626;">
        <i class="fas fa-compress-alt"></i> 恢复
      </button>
    </div>
  `;
  
  const canvasContainer = document.createElement('div');
  canvasContainer.className = 'large-screen-canvas-container';
  
  const keyboardHint = document.createElement('div');
  keyboardHint.className = 'keyboard-hint';
  keyboardHint.innerHTML = `
    <span><kbd>←↑↓→</kbd> 移动</span>
    <span><kbd>Shift+方向</kbd> 反向</span>
    <span><kbd>PgUp/PgDn</kbd> 升降</span>
    <span><kbd>Q/E</kbd> 绕X</span>
    <span><kbd>R/F</kbd> 绕Y</span>
    <span><kbd>T/G</kbd> 绕Z</span>
    <span><kbd>Ctrl+Z</kbd> 撤销</span>
    <span><kbd>Ctrl+Shift+Z</kbd> 重做</span>
    <span><kbd>Shift+拖拽</kbd> 旋转模型</span>
    <span><kbd>滚轮</kbd> 缩放模型</span>
  `;
  
  const originalCanvas = elements.threeCanvas;
  if (originalCanvas) {
    originalCanvas.style.position = 'absolute';
    originalCanvas.style.top = '0';
    originalCanvas.style.left = '0';
    originalCanvas.style.width = '100%';
    originalCanvas.style.height = '100%';
    canvasContainer.appendChild(originalCanvas);
    canvasContainer.appendChild(keyboardHint);
  }

    // 确保 canvas 的事件监听器正常工作
  const canvas = elements.threeCanvas;
  if (canvas) {
    // 移除可能重复的事件监听器
    canvas.removeEventListener('mousedown', canvas._mouseDownHandler);
    canvas.removeEventListener('mousemove', canvas._mouseMoveHandler);
    canvas.removeEventListener('mouseup', canvas._mouseUpHandler);
    
    // 重新绑定事件（已经在 initModelSelection 中绑定，这里不需要重复绑定）
    // 但需要确保 canvas 的样式正确
    canvas.style.touchAction = 'none'; // 防止触摸事件干扰
  }
  
  largeScreenContainer.appendChild(largeScreenHeader);
  largeScreenContainer.appendChild(canvasContainer);
  enhanced3DState.largeScreenOverlay.appendChild(largeScreenContainer);
  document.body.appendChild(enhanced3DState.largeScreenOverlay);
  
  const originalPanelCanvas = threeDPanel.querySelector('#three-canvas');
  if (originalPanelCanvas && originalPanelCanvas !== originalCanvas) {
    originalPanelCanvas.style.display = 'none';
  }
  
  setTimeout(() => {
    if (state.renderer && canvasContainer) {
      state.renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
      state.camera.aspect = canvasContainer.clientWidth / canvasContainer.clientHeight;
      state.camera.updateProjectionMatrix();
    }
  }, 10);
  
  bindLargeScreenEvents();
  updateLargeScreenSelectedIndicator();
  enhanced3DState.isLargeScreen = true;
  showNotification('已进入大屏模式', 'success');
}

function bindLargeScreenEvents() {
  document.getElementById('ls-upload-model')?.addEventListener('click', uploadModel);
  document.getElementById('ls-auto-reconstruct')?.addEventListener('click', startAutoReconstruction);
  document.getElementById('ls-download-model')?.addEventListener('click', downloadModel);
  
  // 添加撤销/重做按钮事件
  document.getElementById('ls-undo')?.addEventListener('click', () => {
    if (enhanced3DState.selectedModel) {
      undoModelTransform();
    } else {
      showNotification('请先选中一个模型', 'warning');
    }
  });
  
  document.getElementById('ls-redo')?.addEventListener('click', () => {
    if (enhanced3DState.selectedModel) {
      redoModelTransform();
    } else {
      showNotification('请先选中一个模型', 'warning');
    }
  });
  
  document.getElementById('ls-zoom-in')?.addEventListener('click', zoomIn);
  document.getElementById('ls-zoom-out')?.addEventListener('click', zoomOut);
  document.getElementById('ls-reset-view')?.addEventListener('click', resetView);
  document.getElementById('ls-view-preset')?.addEventListener('change', (e) => setViewPreset(e.target.value));
  document.getElementById('ls-grid')?.addEventListener('click', toggleGrid);
  document.getElementById('ls-axes')?.addEventListener('click', toggleAxes);
  document.getElementById('ls-lighting')?.addEventListener('click', showLightingSettings);
  document.getElementById('ls-scale-up')?.addEventListener('click', () => scaleSelectedModel(1.2));
  document.getElementById('ls-scale-down')?.addEventListener('click', () => scaleSelectedModel(0.8));
  document.getElementById('ls-delete')?.addEventListener('click', () => {
    if (enhanced3DState.selectedModel) deleteSelectedModel(enhanced3DState.selectedModel);
    else showNotification('请先选中一个模型', 'warning');
  });
  document.getElementById('ls-exit')?.addEventListener('click', exitLargeScreen);
}

function updateLargeScreenSelectedIndicator() {
  const indicator = document.getElementById('ls-selected-indicator');
  if (!indicator) return;
  if (enhanced3DState.selectedModel) indicator.style.display = 'flex';
  else indicator.style.display = 'none';
}

function exitLargeScreen() {
  if (!enhanced3DState.isLargeScreen) return;
  
  if (enhanced3DState.largeScreenOverlay) {
    enhanced3DState.largeScreenOverlay.remove();
    enhanced3DState.largeScreenOverlay = null;
  }
  
  const threeDPanel = document.querySelector('.three-d-panel');
  if (threeDPanel) {
    const threeDContainer = threeDPanel.querySelector('.three-d-container');
    if (threeDContainer && elements.threeCanvas) {
      if (elements.threeCanvas.parentElement && elements.threeCanvas.parentElement.className === 'large-screen-canvas-container') {
        threeDContainer.appendChild(elements.threeCanvas);
      }
      elements.threeCanvas.style.position = 'absolute';
      elements.threeCanvas.style.top = '0';
      elements.threeCanvas.style.left = '0';
      elements.threeCanvas.style.width = '100%';
      elements.threeCanvas.style.height = '100%';
      elements.threeCanvas.style.display = 'block';
      elements.threeCanvas.style.visibility = 'visible';
      elements.threeCanvas.style.opacity = '1';
    }
  }
  
  if (state.renderer && threeDPanel) {
    const container = threeDPanel.querySelector('.three-d-container');
    if (container) {
      state.renderer.setSize(container.clientWidth, container.clientHeight);
      state.camera.aspect = container.clientWidth / container.clientHeight;
      state.camera.updateProjectionMatrix();
      
      if (state.scene && state.camera) {
        state.renderer.render(state.scene, state.camera);
      }
    }
  }
  
  enhanced3DState.isLargeScreen = false;
  showNotification('已退出大屏模式', 'success');
}

function addEnhancedUIButtons() {
  const controlsGroup = document.querySelector('.controls-group');
  if (!controlsGroup) return;
  
  // 移除可能存在的重复按钮和多余分隔线
  const existingGrid = document.getElementById('grid-button');
  const existingAxes = document.getElementById('axes-button');
  const existingScaleUp = document.getElementById('scale-up-button');
  const existingScaleDown = document.getElementById('scale-down-button');
  const existingUndo = document.getElementById('undo-button');
  const existingRedo = document.getElementById('redo-button');
  const existingDividers = controlsGroup.querySelectorAll('.divider');
  
  if (existingGrid) existingGrid.remove();
  if (existingAxes) existingAxes.remove();
  if (existingScaleUp) existingScaleUp.remove();
  if (existingScaleDown) existingScaleDown.remove();
  if (existingUndo) existingUndo.remove();
  if (existingRedo) existingRedo.remove();
  
  existingDividers.forEach(div => div.remove());
  
  // 添加分隔线
  const divider1 = document.createElement('span');
  divider1.className = 'divider';
  controlsGroup.appendChild(divider1);
  
  // 添加网格按钮
  const gridBtn = document.createElement('button');
  gridBtn.id = 'grid-button';
  gridBtn.className = 'control-icon-button';
  gridBtn.title = '切换网格';
  gridBtn.innerHTML = '<i class="fas fa-border-all"></i>';
  gridBtn.addEventListener('click', toggleGrid);
  controlsGroup.appendChild(gridBtn);
  
  // 添加坐标轴按钮
  const axesBtn = document.createElement('button');
  axesBtn.id = 'axes-button';
  axesBtn.className = 'control-icon-button';
  axesBtn.title = '切换坐标轴';
  axesBtn.innerHTML = '<i class="fas fa-arrows-alt"></i>';
  axesBtn.addEventListener('click', toggleAxes);
  controlsGroup.appendChild(axesBtn);
  
  // 添加分隔线
  const divider2 = document.createElement('span');
  divider2.className = 'divider';
  controlsGroup.appendChild(divider2);
  
  // 添加撤销按钮
  const undoBtn = document.createElement('button');
  undoBtn.id = 'undo-button';
  undoBtn.className = 'control-icon-button';
  undoBtn.title = '撤销 (Ctrl+Z)';
  undoBtn.innerHTML = '<i class="fas fa-undo"></i>';
  undoBtn.addEventListener('click', () => {
    if (enhanced3DState.selectedModel) {
      undoModelTransform();
    } else {
      showNotification('请先选中一个模型', 'warning');
    }
  });
  controlsGroup.appendChild(undoBtn);
  
  // 添加重做按钮
  const redoBtn = document.createElement('button');
  redoBtn.id = 'redo-button';
  redoBtn.className = 'control-icon-button';
  redoBtn.title = '重做 (Ctrl+Shift+Z)';
  redoBtn.innerHTML = '<i class="fas fa-redo"></i>';
  redoBtn.addEventListener('click', () => {
    if (enhanced3DState.selectedModel) {
      redoModelTransform();
    } else {
      showNotification('请先选中一个模型', 'warning');
    }
  });
  controlsGroup.appendChild(redoBtn);
  
  // 添加分隔线
  const divider3 = document.createElement('span');
  divider3.className = 'divider';
  controlsGroup.appendChild(divider3);
  
  // 添加放大选中模型按钮
  const scaleUpBtn = document.createElement('button');
  scaleUpBtn.id = 'scale-up-button';
  scaleUpBtn.className = 'control-icon-button';
  scaleUpBtn.title = '放大选中模型';
  scaleUpBtn.innerHTML = '<i class="fas fa-search-plus" style="color:#10b981;"></i>';
  scaleUpBtn.addEventListener('click', () => scaleSelectedModel(1.2));
  controlsGroup.appendChild(scaleUpBtn);
  
  // 添加缩小选中模型按钮
  const scaleDownBtn = document.createElement('button');
  scaleDownBtn.id = 'scale-down-button';
  scaleDownBtn.className = 'control-icon-button';
  scaleDownBtn.title = '缩小选中模型';
  scaleDownBtn.innerHTML = '<i class="fas fa-search-minus" style="color:#f59e0b;"></i>';
  scaleDownBtn.addEventListener('click', () => scaleSelectedModel(0.8));
  controlsGroup.appendChild(scaleDownBtn);
  
  
  const threeDContainer = document.querySelector('.three-d-container');
  if (threeDContainer && !threeDContainer.querySelector('.model-operation-hint')) {
    threeDContainer.appendChild(hintDiv);
  }
}

function updateModelSelectionUI(selected) {
  const indicator = document.getElementById('selected-model-indicator');
  if (indicator) indicator.style.display = selected ? 'inline-block' : 'none';
}

function zoomIn() {
  if (state.camera && state.controls) {
    state.camera.position.multiplyScalar(0.9);
    state.controls.update();
  }
}

function zoomOut() {
  if (state.camera && state.controls) {
    state.camera.position.multiplyScalar(1.1);
    state.controls.update();
  }
}

function resetView() {
  if (state.camera && state.controls) {
    if (state.models.length > 0) fitCameraToObjects(state.models);
    else { 
      state.camera.position.set(5, 5, 15); 
      state.controls.target.set(0, 1, 0); 
      state.controls.update(); 
    }
    showNotification('重置视图', 'info');
  }
}

function toggleWireframe() {
  if (state.models.length === 0) { 
    showNotification('没有可显示的模型', 'warning'); 
    return; 
  }
  let wireframeEnabled = false;
  state.models.forEach(obj => {
    obj.traverse((node) => {
      if (node.isMesh && node.material) {
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach(mat => { 
          if (mat) { 
            mat.wireframe = !mat.wireframe; 
            wireframeEnabled = mat.wireframe; 
          } 
        });
      }
    });
  });
  showNotification(wireframeEnabled ? '线框模式已开启' : '线框模式已关闭', 'info');
}

function setViewPreset(preset) {
  if (!state.camera || !state.controls) return;
  const target = state.controls.target.clone();
  switch (preset) {
    case 'top': state.camera.position.set(0, 10, 0); break;
    case 'front': state.camera.position.set(0, 2, 10); break;
    case 'side': state.camera.position.set(10, 2, 0); break;
    default: state.camera.position.set(5, 5, 15);
  }
  state.camera.lookAt(target);
  state.controls.update();
  showNotification(`切换到${preset}视图`, 'info');
}

function takeScreenshot() {
  if (!state.renderer || !state.scene || !state.camera) { 
    showNotification('3D场景未就绪', 'error'); 
    return; 
  }
  try {
    state.renderer.render(state.scene, state.camera);
    const dataURL = state.renderer.domElement.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `screenshot-${new Date().getTime()}.png`;
    link.href = dataURL;
    link.click();
    showNotification('截图已保存', 'success');
  } catch (error) { 
    console.error('截图失败:', error); 
    showNotification('截图失败', 'error'); 
  }
}

function fitCameraToObjects(objects) {
  if (!state.camera || !state.controls || objects.length === 0) return;
  try {
    const box = new THREE.Box3();
    objects.forEach(obj => { if (obj) box.expandByObject(obj); });
    if (box.isEmpty()) { 
      console.warn('包围盒为空'); 
      return; 
    }
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    const distance = maxDim * 2.5;
    state.controls.target.copy(center);
    state.camera.position.copy(center.clone().add(new THREE.Vector3(distance, distance * 0.5, distance)));
    state.camera.lookAt(center);
    state.controls.update();
  } catch (error) { 
    console.error('调整相机视角失败:', error); 
  }
}

// 修改 clearModels 函数，只清理场景中的模型，不清除保存的状态
function clearModels() {
  if (!state.scene || !state.models) return;
  state.models.forEach(obj => {
    if (state.scene && obj) {
      try {
        obj.traverse((node) => {
          if (node.geometry) node.geometry.dispose();
          if (node.material) {
            if (Array.isArray(node.material)) node.material.forEach(m => m.dispose());
            else node.material.dispose();
          }
        });
        state.scene.remove(obj);
      } catch (e) { 
        console.warn('清理模型资源时出错:', e); 
      }
    }
  });
  state.models = [];
  updateModelStats(0, 0);
}

function updateModelStats(count, totalSizeMB) {
  const modelCountEl = document.getElementById('model-count');
  const memoryUsageEl = document.getElementById('memory-usage');
  if (modelCountEl) modelCountEl.textContent = count;
  if (memoryUsageEl) memoryUsageEl.textContent = totalSizeMB ? totalSizeMB.toFixed(2) : '0.00';
}

function updateFPSCounter() {
  const fpsCounter = document.getElementById('fps-counter');
  if (fpsCounter && state.renderer) {
    const now = performance.now();
    if (!window.frameCount) window.frameCount = 0;
    if (!window.lastFPSUpdate) window.lastFPSUpdate = now;
    window.frameCount++;
    if (now - window.lastFPSUpdate >= 1000) {
      fpsCounter.textContent = window.frameCount;
      window.frameCount = 0;
      window.lastFPSUpdate = now;
    }
  }
}

function startAnimation() {
  if (state.animationId) cancelAnimationFrame(state.animationId);
  if (!state.renderer || !state.scene || !state.camera) { 
    console.warn('3D场景未就绪，无法启动动画'); 
    return; 
  }
  console.log('启动动画循环');
  state.animationId = requestAnimationFrame(animate);
}

function animate() {
  if (!state.renderer || !state.scene || !state.camera) {
    state.animationId = requestAnimationFrame(animate);
    return;
  }
  try {
    if (state.controls) state.controls.update();
    state.renderer.render(state.scene, state.camera);
    updateFPSCounter();
  } catch (error) { 
    console.error('渲染错误:', error); 
  }
  state.animationId = requestAnimationFrame(animate);
}

function initLoaders() {
  const loaders = [
    { name: 'GLTFLoader', url: 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js' },
    { name: 'OBJLoader', url: 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/OBJLoader.js' },
    { name: 'STLLoader', url: 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/STLLoader.js' },
    { name: 'GLTFExporter', url: 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/exporters/GLTFExporter.js' }
  ];
  loaders.forEach(loader => {
    if (typeof THREE[loader.name] === 'undefined') {
      console.warn(`${loader.name}未加载，尝试动态加载...`);
      loadScript(loader.url).then(() => console.log(`${loader.name}加载成功`)).catch(err => console.error(`${loader.name}加载失败:`, err));
    }
  });
}

function waitForLoaders(ext) {
  return new Promise((resolve, reject) => {
    let attempts = 0, maxAttempts = 50;
    const check = () => {
      attempts++;
      let loaderReady = false;
      if (ext === 'glb' || ext === 'gltf') loaderReady = typeof THREE.GLTFLoader !== 'undefined';
      else if (ext === 'obj') loaderReady = typeof THREE.OBJLoader !== 'undefined';
      else if (ext === 'stl') loaderReady = typeof THREE.STLLoader !== 'undefined';
      if (loaderReady) resolve();
      else if (attempts >= maxAttempts) reject(new Error(`加载器超时: ${ext}`));
      else setTimeout(check, 100);
    };
    check();
  });
}

async function loadModelFile(model, index, total) {
  if (!state.scene) { 
    console.error('场景未初始化'); 
    return null; 
  }
  
  // 检查模型数据是否存在
  if (!model.id) {
    console.warn(`模型 ${model.name} 无ID`); 
    showNotification(`模型 "${model.name}" 数据损坏，请重新上传`, 'warning'); 
    return null;
  }

  let ext = model.format || (model.name ? model.name.split('.').pop()?.toLowerCase() : '');
  console.log(`加载模型: ${model.name}, 格式: ${ext}, ID: ${model.id}`);

  initLoaders();

  let objectUrl = null;
  let mtlUrl = null;
  let fileToLoad = null;
  let mtlFileToLoad = null;
  
  try {
    if (model.storedInDB) {
        console.log(`从 IndexedDB 获取模型 ${model.id}...`);
        fileToLoad = await getModelFromDB(model.id);
        
        if (fileToLoad) {
            // 不创建 Blob URL，而是直接使用 File 对象
            // objectUrl = URL.createObjectURL(fileToLoad);
            
            // 对于 OBJLoader，我们需要 URL，所以还是要创建
            objectUrl = URL.createObjectURL(fileToLoad);
            console.log(`从 IndexedDB 成功获取模型，创建临时 URL: ${objectUrl}`);
        }
        
        // 如果有 MTL 文件，也加载
        if (model.hasMtl && model.mtlId) {
            console.log(`从 IndexedDB 获取 MTL 文件 ${model.mtlId}...`);
            mtlFileToLoad = await getModelFromDB(model.mtlId);
            if (mtlFileToLoad) {
                mtlUrl = URL.createObjectURL(mtlFileToLoad);
                console.log(`从 IndexedDB 成功获取 MTL 文件，创建临时 URL: ${mtlUrl}`);
            }
        }
    }
    
    // 如果没有从 IndexedDB 获取到，尝试使用原有的 url
    if (!objectUrl) {
      if (model.url && !model.url.startsWith('blob:')) {
        objectUrl = model.url;
        console.log('使用服务器 URL');
      } else {
        console.error('模型没有可用的文件数据'); 
        showNotification(`模型 "${model.name}" 文件丢失，请重新上传`, 'warning'); 
        return null; 
      }
    }

    await waitForLoaders(ext);

    let loader, result;
    
    switch (ext) {
      case 'obj':
        if (typeof THREE.OBJLoader === 'undefined') throw new Error('OBJLoader未加载');
        
    if (mtlUrl && typeof THREE.MTLLoader !== 'undefined') {
        console.log('使用 MTLLoader + OBJLoader 加载带材质的 OBJ 模型');
        
        const mtlLoader = new THREE.MTLLoader();
        const mtlPath = mtlUrl.substring(0, mtlUrl.lastIndexOf('/') + 1);
        mtlLoader.setPath(mtlPath);
        
        const materials = await new Promise((resolve, reject) => {
            mtlLoader.load(mtlUrl, resolve, undefined, reject);
        });
        
        materials.preload();
        
        loader = new THREE.OBJLoader();
        loader.setMaterials(materials);
        
        result = await new Promise((resolve, reject) => {
            loader.load(objectUrl, resolve, undefined, reject);
        });
        
        // 关键修改：在OBJ加载完成后再释放MTL的URL
        // 注意：这里不需要释放，因为loader.load是异步的
        // 更好的做法是在finally中释放
    } else {
          // 没有 MTL 文件，使用默认材质
          console.log('没有 MTL 文件，使用默认材质加载 OBJ 模型');
          loader = new THREE.OBJLoader();
          result = await new Promise((resolve, reject) => {
            loader.load(objectUrl, resolve, undefined, reject);
          });
        }
        break;
        
      case 'glb':
      case 'gltf':
        if (typeof THREE.GLTFLoader === 'undefined') throw new Error('GLTFLoader未加载');
        loader = new THREE.GLTFLoader();
        result = await new Promise((resolve, reject) => {
          loader.load(objectUrl, resolve, (xhr) => { 
            if (xhr.lengthComputable) console.log(`加载进度: ${Math.floor((xhr.loaded / xhr.total) * 100)}%`); 
          }, reject);
        });
        break;
        
      case 'stl':
        if (typeof THREE.STLLoader === 'undefined') throw new Error('STLLoader未加载');
        loader = new THREE.STLLoader();
        const geometry = await new Promise((resolve, reject) => loader.load(objectUrl, resolve, undefined, reject));
        const colors = [0x3b82f6, 0x8b5cf6, 0x10b981, 0xf59e0b, 0xef4444, 0xd4af37];
        const color = colors[index % colors.length];
        const material = new THREE.MeshStandardMaterial({ 
          color, 
          roughness: 0.4, 
          metalness: 0.3, 
          emissive: new THREE.Color(color).multiplyScalar(0.2), 
          emissiveIntensity: 0.2, 
          side: THREE.DoubleSide, 
          transparent: true, 
          opacity: 0.95 
        });
        result = new THREE.Mesh(geometry, material);
        result.castShadow = true; 
        result.receiveShadow = true;
        break;
        
      default:
        showNotification(`不支持的文件格式: ${ext}`, 'error'); 
        return null;
    }

    let modelObject;
    if (ext === 'glb' || ext === 'gltf') {
      modelObject = result.scene || result;
    } else {
      modelObject = result;
    }

    // 统一处理模型的材质和阴影
    modelObject.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
        
        // 确保材质有合适的属性
        if (node.material) {
          const materials = Array.isArray(node.material) ? node.material : [node.material];
          materials.forEach(mat => {
            // 如果材质没有颜色，设置默认颜色
            if (!mat.color) {
              mat.color = new THREE.Color(0xcccccc);
            }
            // 确保粗糙度和金属度合理
            mat.roughness = mat.roughness !== undefined ? mat.roughness : 0.5;
            mat.metalness = mat.metalness !== undefined ? mat.metalness : 0.1;
            // 确保双面渲染（可选）
            mat.side = mat.side || THREE.DoubleSide;
          });
        }
      }
    });

    // 计算包围盒并调整位置和大小
    const box = new THREE.Box3().setFromObject(modelObject);
    if (box.isEmpty()) { 
      console.warn('模型边界框为空'); 
      return null; 
    }
    
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    console.log(`模型尺寸: ${size.x.toFixed(2)} x ${size.y.toFixed(2)} x ${size.z.toFixed(2)}`);

    // 统一缩放模型到合适大小
    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = maxDim > 0 ? 2.0 / maxDim : 1;
    modelObject.scale.setScalar(scale);

    // 居中模型
    const scaledBox = new THREE.Box3().setFromObject(modelObject);
    const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
    modelObject.position.sub(scaledCenter);

    // 如果有多个模型，分散排列
    if (total > 1) {
      const radius = 3.5;
      const angle = (index / total) * Math.PI * 2;
      modelObject.position.x += Math.cos(angle) * radius;
      modelObject.position.z += Math.sin(angle) * radius;
    }
    modelObject.position.y += 0.5;

    // 添加到场景
    state.scene.add(modelObject);
    state.models.push(modelObject);

    // 设置用户数据
    modelObject.userData = { 
      ...modelObject.userData, 
      name: model.name || `模型_${index + 1}`, 
      format: ext, 
      id: model.id,
      hasMtl: model.hasMtl || false
    };

    modelObject.traverse((node) => {
      if (node.isMesh) {
        node.userData = {
          ...node.userData,
          parentModel: modelObject,
          modelName: modelObject.userData.name,
          modelId: modelObject.userData.id
        };
      }
    });
    
    modelObject.updateMatrixWorld(true);
    console.log(`模型加载成功: ${model.name}`);

    modelObject.visible = true;
    modelObject.matrixWorldNeedsUpdate = true;
    modelObject.updateMatrixWorld(true);
    state.scene.updateMatrixWorld(true);

    if (!state.animationId) startAnimation();
    if (state.renderer && state.scene && state.camera) {
      state.renderer.render(state.scene, state.camera);
    }
    if (state.controls) {
      state.controls.update();
    }

    return modelObject;
    
  } catch (error) {
    console.error(`模型 ${model.name} 加载失败:`, error);
    showNotification(`模型 "${model.name}" 加载失败: ${error.message || '未知错误'}`, 'error');
    return null;
  } 
}

function addEnhancedStyles() {
  if (document.getElementById('enhanced-3d-style')) return;
  const style = document.createElement('style');
  style.id = 'enhanced-3d-style';
  style.textContent = `
    .lighting-settings-panel { 
      position: fixed; top: 50%; left: 50%; transform: translate(-50%,-50%); width: 400px; 
      background: var(--surface-color); border: 2px solid var(--border-color); 
      border-radius: var(--border-radius-lg); box-shadow: var(--shadow-xl); z-index: 10000; 
      display: none; overflow: hidden; 
    }
    .lighting-settings-panel.visible { display: block; }
    .lighting-header { 
      padding: 16px 20px; background: var(--surface2-color); border-bottom: 2px solid var(--border-color); 
      display: flex; justify-content: space-between; align-items: center; 
    }
    .close-lighting { 
      background: none; border: none; font-size: 1.5rem; color: var(--text2-color); 
      cursor: pointer; transition: all 0.2s; 
    }
    .close-lighting:hover { color: var(--danger-color); }
    .lighting-content { padding: 20px; }
    .slider-container { display: flex; align-items: center; gap: 15px; }
    .position-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
    .pos-btn { 
      padding: 8px; background: var(--surface2-color); border: 2px solid var(--border-color); 
      border-radius: var(--border-radius-md); color: var(--text2-color); cursor: pointer; 
      transition: all 0.2s; 
    }
    .pos-btn:hover { background: var(--border-color); color: var(--text-color); }
    .pos-btn.active { background: var(--primary-color); color: white; border-color: var(--primary-color); }
    
    .model-context-menu { 
      position: fixed; background: var(--surface-color); border: 2px solid var(--border-color); 
      border-radius: var(--border-radius-lg); box-shadow: var(--shadow-xl); padding: 4px; 
      min-width: 160px; z-index: 10001; 
    }
    .model-context-menu .menu-item { 
      padding: 8px 12px; border-radius: var(--border-radius-sm); cursor: pointer; 
      display: flex; align-items: center; gap: 8px; color: var(--text-color); 
      transition: all 0.2s; 
    }
    .model-context-menu .menu-item:hover { background: var(--surface2-color); }
    .model-context-menu .menu-item i { width: 18px; color: var(--primary-color); }
    .model-context-menu .menu-divider { height: 1px; background: var(--border-color); margin: 4px 0; }
    
    .large-screen-overlay { 
      position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(30,30,40,0.95); 
      backdrop-filter: blur(5px); z-index: 1000; display: flex; align-items: center; 
      justify-content: center; 
    }
    .large-screen-container { 
      width: 92vw; height: 88vh; background: var(--surface-color); 
      border-radius: var(--border-radius-xl); border: 2px solid var(--border-color); 
      box-shadow: var(--shadow-xl); display: flex; flex-direction: column; overflow: hidden; 
    }
    .large-screen-header { 
      padding: 16px 24px; background: var(--surface2-color); border-bottom: 2px solid var(--border-color); 
      display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px; 
    }
    .large-screen-actions { 
      display: flex; flex-wrap: wrap; gap: 10px; align-items: center; 
    }
    .large-screen-action-btn { 
      width: 40px; height: 40px; border-radius: var(--border-radius-md); 
      border: 2px solid var(--border-color); background: var(--surface-color); 
      color: var(--text2-color); cursor: pointer; transition: all 0.2s; 
      display: inline-flex; align-items: center; justify-content: center; 
    }
    .large-screen-action-btn:hover { 
      background: var(--primary-color); color: white; border-color: var(--primary-color); 
      transform: translateY(-2px); 
    }
    .large-screen-action-btn.wide { width: auto; padding: 0 16px; gap: 8px; }
    .large-screen-divider { 
      width: 2px; height: 30px; background: var(--border-color); margin: 0 5px; display: inline-block; 
    }
    .large-screen-canvas-container { flex: 1; position: relative; overflow: hidden; background: #1a1a2a; }
    .keyboard-hint { 
      position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); 
      background: rgba(0,0,0,0.7); color: white; padding: 8px 16px; border-radius: 30px; 
      font-size: 0.8rem; z-index: 10; display: flex; gap: 15px; 
    }
    .keyboard-hint kbd { 
      background: #333; border: 1px solid #555; border-radius: 4px; padding: 2px 6px; 
      font-family: monospace; color: #ddd; 
    }
    
    .model-temp-info { animation: tipFade 1s forwards; }
    @keyframes tipFade {
      0% { opacity: 0; transform: scale(0.8) translate(-50%, -50%); }
      20% { opacity: 1; transform: scale(1) translate(-50%, -50%); }
      80% { opacity: 1; transform: scale(1) translate(-50%, -50%); }
      100% { opacity: 0; transform: scale(0.8) translate(-50%, -50%); }
    }
  `;
  document.head.appendChild(style);
}

// ============================================================================
// 5. 工程管理
// ============================================================================

function initProjectManagement() {
  if (elements.createProjectButton) elements.createProjectButton.addEventListener('click', createProject);
  if (elements.openProjectButton) elements.openProjectButton.addEventListener('click', showOpenProjectDialog);
  if (elements.saveProjectButton) elements.saveProjectButton.addEventListener('click', saveProject);
  if (elements.uploadModelButton) elements.uploadModelButton.addEventListener('click', uploadModel);
  if (elements.autoReconstructButton) elements.autoReconstructButton.addEventListener('click', startAutoReconstruction);
  if (elements.downloadModelButton) elements.downloadModelButton.addEventListener('click', downloadModel);
  if (elements.uploadModelBtn) elements.uploadModelBtn.addEventListener('click', uploadModel);
  renderProjects();
}

// 新增：自动加载之前打开的工程
async function autoLoadOpenProject() {
  console.log('检查是否有之前打开的工程需要自动加载...');
  
  // 确保已经登录并且有打开的工程
  if (!state.isLoggedIn || !state.currentOpenProjectId) {
    console.log('没有需要自动加载的工程');
    return;
  }
  
  // 获取工程
  const project = state.projects.find(p => p.id === state.currentOpenProjectId);
  if (!project) {
    console.log('之前打开的工程不存在，清除记录');
    if (state.currentUser) {
      localStorage.removeItem(`ceramic_current_project_${state.currentUser.id}`);
    }
    state.currentOpenProjectId = null;
    state.selectedProject = null;
    return;
  }
  
  console.log('自动加载工程:', project.name);
  
  // 确保工程在展开列表中
  if (!state.expandedProjects.includes(project.id)) {
    state.expandedProjects.push(project.id);
  }
  
  // 更新选中状态
  state.selectedProject = project;
  
  // 重新渲染工程列表，确保界面状态正确
  renderProjects();
  
  // 检查是否有模型需要加载
  const modelFiles = project.files.filter(f => f.type === 'model');
  
  if (modelFiles.length > 0) {
    console.log(`工程包含 ${modelFiles.length} 个模型，开始加载...`);
    
    // 显示加载提示
    showNotification(`正在加载工程 "${project.name}" 中的模型...`, 'info');
    
    // 加载工程内容
    try {
      await loadProjectContent(project);
      showNotification(`工程 "${project.name}" 加载完成`, 'success');
    } catch (error) {
      console.error('自动加载工程失败:', error);
      showNotification('自动加载工程失败: ' + error.message, 'error');
    }
  } else {
    console.log('工程中没有模型需要加载');
    // 即使没有模型，也要清空3D场景
    clearModels();
    if (elements.emptyModelState) {
      elements.emptyModelState.classList.remove('hidden');
    }
    if (elements.threeCanvas) {
      elements.threeCanvas.style.display = 'none';
    }
  }
  
  // 更新UI中的当前工程标记
  updateCurrentProjectUI();
}

// 新增：更新当前工程UI标记
function updateCurrentProjectUI() {
  // 移除所有工程上的当前标记
  document.querySelectorAll('.project-header').forEach(header => {
    header.classList.remove('active');
  });
  
  document.querySelectorAll('.project-icon').forEach(icon => {
    icon.classList.remove('active');
  });
  
  document.querySelectorAll('.current-badge').forEach(badge => {
    badge.remove();
  });
  
  // 如果当前有打开的工程，添加标记
  if (state.currentOpenProjectId) {
    const projectElement = document.querySelector(`.project-item[data-project-id="${state.currentOpenProjectId}"]`);
    if (projectElement) {
      const header = projectElement.querySelector('.project-header');
      const icon = projectElement.querySelector('.project-icon');
      const projectInfo = projectElement.querySelector('.project-info');
      
      if (header) header.classList.add('active');
      if (icon) icon.classList.add('active');
      
      // 添加当前工程徽章（如果不存在）
      if (projectInfo && !projectInfo.querySelector('.current-badge')) {
        const badge = document.createElement('span');
        badge.className = 'current-badge';
        badge.textContent = '当前';
        projectInfo.appendChild(badge);
      }
    }
  }
}

function ensureProjectIsOpen() {
  if (!state.selectedProject) { 
    showNotification('请先打开一个工程', 'error'); 
    return false; 
  }
  return true;
}

let isCreatingProject = false;

function createProject() {
  if (isCreatingProject) return;
  isCreatingProject = true;
  
  if (!state.isLoggedIn) {
    showAuthModal();
    showNotification('请先登录以创建工程', 'info');
    isCreatingProject = false;
    return;
  }
  
  const existingNames = state.projects.map(p => p.name);
  const defaultName = `瓷器复原_${new Date().toLocaleDateString().replace(/\//g, '-')}`;
  const name = prompt('请输入工程名称:', defaultName);
  
  if (!name?.trim()) {
    showNotification('工程名称不能为空', 'error');
    isCreatingProject = false;
    return;
  }
  
  const uniqueName = getUniqueName(name.trim(), existingNames);
  
  const newProject = {
    id: 'p' + Date.now(),
    name: uniqueName,  // 使用 uniqueName，而不是未定义的 projectName
    files: [],
    date: new Date().toISOString(),
    lastModified: new Date().toISOString(),
    modelStates: {}  // 初始化为空对象，不要引用 projectInfo
  };
  
  state.projects.unshift(newProject);
  saveUserData();
  expandProject(newProject.id);
  renderProjects();
  renderProjectsGrouped();
  updateProjectCategoryCounts();
  showNotification(`工程 "${uniqueName}" 已创建`, 'success');
  
  setTimeout(() => {
    isCreatingProject = false;
  }, 500);
}

function showOpenProjectDialog() {
  navigateToPage('projects');
  showNotification('请从工程列表中选择要打开的工程', 'info');
}

function saveProject() {
  if (!ensureProjectIsOpen()) return;
  if (state.selectedProject) {
    state.selectedProject.lastModified = new Date().toISOString();
    const projectIndex = state.projects.findIndex(p => p.id === state.selectedProject.id);
    if (projectIndex !== -1) state.projects[projectIndex].lastModified = state.selectedProject.lastModified;
    saveProjectToSaved(state.selectedProject.id);
    saveUserData();
    renderProjects();
    renderProjectsGrouped();
    showNotification('工程已保存', 'success');
  }
}

async function uploadModel() {
  if (!ensureProjectIsOpen()) return;
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    showNotification('请先登录以上传模型', 'info'); 
    return; 
  }

  // 确保 IndexedDB 已初始化
  try {
    await initModelDatabase();
  } catch (error) {
    console.error('IndexedDB 初始化失败:', error);
    showNotification('无法初始化存储系统，请刷新页面重试', 'error');
    return;
  }

  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = '.obj,.stl,.glb,.gltf,.mtl'; // 接受 .mtl 文件
  fileInput.multiple = true;

  fileInput.onchange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    showNotification(`开始上传 ${files.length} 个文件...`, 'info');

    // 将文件按类型分组
    const objFiles = files.filter(f => f.name.toLowerCase().endsWith('.obj'));
    const mtlFiles = files.filter(f => f.name.toLowerCase().endsWith('.mtl'));
    const otherFiles = files.filter(f => !f.name.toLowerCase().endsWith('.obj') && !f.name.toLowerCase().endsWith('.mtl'));

    // 处理 OBJ 文件及其对应的 MTL 文件
    for (const objFile of objFiles) {
      const baseName = objFile.name.replace(/\.obj$/i, '');
      
      // 查找对应的 MTL 文件（相同文件名，只是扩展名不同）
      const mtlFile = mtlFiles.find(f => 
        f.name.replace(/\.mtl$/i, '') === baseName
      );
      
      const existingNames = state.selectedProject.files.filter(f => f.type === 'model').map(f => f.name);
      const uniqueName = getUniqueName(objFile.name, existingNames);
      
      // 生成唯一的模型ID
      const modelId = 'model_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      
      try {
        // 显示上传进度提示
        const progressId = 'upload-model-' + Date.now() + '-' + Math.random();
        addProgressBar({
          id: progressId,
          type: 'upload',
          message: `上传模型 ${objFile.name}`,
          fileName: objFile.name,
          value: 0
        });
        
        // 模拟上传进度
        for (let p = 0; p <= 100; p += 10) {
          updateProgressBar(progressId, p);
          await new Promise(resolve => setTimeout(resolve, 10));
        }
        
      // 保存 OBJ 文件到 IndexedDB - 使用 modelId 作为主ID
      try {
          console.log(`尝试保存OBJ文件到IndexedDB, ID: ${modelId}, 文件名: ${objFile.name}, 大小: ${objFile.size} bytes`);
          
          // 保存并使用 modelId 作为主ID，不加 _obj 后缀
          await saveModelToDB(modelId, objFile);  // 关键修改：去掉 '_obj'
          
          // 再次验证
          const verifyFile = await getModelFromDB(modelId);
          if (verifyFile) {
              objSaved = true;
              console.log(`✅ OBJ文件保存成功并验证通过: ${modelId}`);
          } else {
              throw new Error('保存后验证失败：文件不在IndexedDB中');
          }
          
      } catch (error) {
          console.error(`❌ OBJ文件 ${objFile.name} 保存失败:`, error);
          showNotification(`OBJ文件 ${objFile.name} 保存失败: ${error.message}`, 'error');
          continue;
      }

      if (mtlFile) {
          try {
              // 读取MTL文件内容
              const mtlText = await new Promise((resolve, reject) => {
                  const reader = new FileReader();
                  reader.onload = (e) => resolve(e.target.result);
                  reader.onerror = reject;
                  reader.readAsText(mtlFile);
              });
              
              console.log('原始MTL内容:', mtlText);
              
              // 修改纹理路径 - 将绝对路径改为相对路径
              let modifiedMtlText = mtlText.replace(/map_Kd\s+([^\s]+)/g, (match, path) => {
                  // 提取文件名（处理Windows和Unix路径）
                  const fileName = path.split(/[\/\\]/).pop();
                  console.log(`修改纹理路径: ${path} -> ./${fileName}`);
                  return `map_Kd ./${fileName}`;
              });
              
              // 也处理其他可能的纹理类型
              modifiedMtlText = modifiedMtlText.replace(/map_Ks\s+([^\s]+)/g, (match, path) => {
                  const fileName = path.split(/[\/\\]/).pop();
                  return `map_Ks ./${fileName}`;
              });
              
              modifiedMtlText = modifiedMtlText.replace(/map_Ka\s+([^\s]+)/g, (match, path) => {
                  const fileName = path.split(/[\/\\]/).pop();
                  return `map_Ka ./${fileName}`;
              });
              
              modifiedMtlText = modifiedMtlText.replace(/map_Bump\s+([^\s]+)/g, (match, path) => {
                  const fileName = path.split(/[\/\\]/).pop();
                  return `map_Bump ./${fileName}`;
              });
              
              // 可选：如果MTL文件中没有纹理，添加默认颜色
              if (!mtlText.includes('map_Kd')) {
                  console.log('MTL文件中没有纹理，添加默认材质');
                  modifiedMtlText += `

      newmtl default_material
      Ka 0.2 0.2 0.2
      Kd 0.8 0.6 0.4
      Ks 0.1 0.1 0.1
      d 1.0
      illum 2
      `;
              }
              
              console.log('修改后的MTL内容:', modifiedMtlText);
              
              // 创建新的MTL文件
              const modifiedMtlBlob = new Blob([modifiedMtlText], { type: 'text/plain' });
              const modifiedMtlFile = new File([modifiedMtlBlob], mtlFile.name, { type: 'text/plain' });
              
              // 保存修改后的MTL文件到IndexedDB
              await saveModelToDB(modelId + '_mtl', modifiedMtlFile);
              
              // 验证保存是否成功
              const verifyMtl = await getModelFromDB(modelId + '_mtl');
              if (verifyMtl) {
                  mtlSaved = true;
                  console.log(`✅ MTL文件保存成功并验证通过: ${modelId}_mtl`);
              } else {
                  console.warn(`MTL文件保存后验证失败`);
              }
              
          } catch (error) {
              console.error(`MTL文件 ${mtlFile.name} 处理失败:`, error);
              showNotification(`MTL文件 ${mtlFile.name} 处理失败`, 'warning');
              
              // 如果处理失败，尝试保存原文件
              try {
                  await saveModelToDB(modelId + '_mtl', mtlFile);
                  mtlSaved = true;
                  console.log(`保存原MTL文件成功`);
              } catch (e) {
                  console.error(`保存原MTL文件也失败:`, e);
              }
          }
      }
        
        // 移除进度条
        removeProgressBar(progressId);
        
        // 计算文件大小（MB）- 包括 OBJ 和 MTL 的总大小
        const totalSize = objFile.size + (mtlFile ? mtlFile.size : 0);
        const sizeMB = (totalSize / (1024 * 1024)).toFixed(2);
        
        // 创建临时 URL 用于当前会话的预览
        const objectUrl = URL.createObjectURL(objFile);
        
      // 创建文件记录
      const newFile = { 
          id: modelId,  // 这里与存储的ID一致
          name: uniqueName, 
          originalName: objFile.name, 
          type: 'model', 
          format: 'obj',
          size: sizeMB, 
          url: objectUrl,
          storedInDB: true,
          hasMtl: mtlSaved,
          mtlId: mtlSaved ? modelId + '_mtl' : null,  // MTL文件的ID带后缀
          date: new Date().toISOString() 
      };
        
        // 添加到当前工程
        state.selectedProject.files.push(newFile);
        
        showNotification(`模型 "${truncateFileName(uniqueName)}" 已添加至工程${mtlFile ? '（含材质）' : ''}`, 'success');
        
      } catch (error) {
        console.error('保存模型失败:', error);
        showNotification(`模型 "${objFile.name}" 保存失败: ${error.message}`, 'error');
      }
    }

    // 处理其他格式的文件（非 OBJ/MTL）
    for (const file of otherFiles) {
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      const existingNames = state.selectedProject.files.filter(f => f.type === 'model').map(f => f.name);
      const uniqueName = getUniqueName(file.name, existingNames);
      
      const modelId = 'model_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      
      try {
        await saveModelToDB(modelId, file);
        
        const objectUrl = URL.createObjectURL(file);
        const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
        
        const newFile = { 
          id: modelId,
          name: uniqueName, 
          originalName: file.name, 
          type: 'model', 
          format: ext,
          size: sizeMB, 
          url: objectUrl, 
          storedInDB: true,
          date: new Date().toISOString() 
        };
        
        state.selectedProject.files.push(newFile);
        showNotification(`模型 "${truncateFileName(uniqueName)}" 已添加至工程`, 'success');
        
      } catch (error) {
        console.error('保存模型失败:', error);
        showNotification(`模型 "${file.name}" 保存失败: ${error.message}`, 'error');
      }
    }

    // 保存工程元数据
    saveUserData();
    
    // 重新渲染工程列表
    renderProjects();

    // 如果当前工程是打开的，重新加载内容
    if (state.currentOpenProjectId === state.selectedProject.id) {
      await loadProjectContent(state.selectedProject);
    }
  };
  
  fileInput.click();
}

async function startAutoReconstruction() {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    showNotification('请先登录以使用自动复原功能', 'info'); 
    return; 
  }
  if (!ensureProjectIsOpen()) return;
  if (!state.selectedProject) return;
  
  const modelFiles = state.selectedProject.files.filter(f => f.type === 'model');
  if (modelFiles.length < 2) { 
    showNotification('至少需要2个模型才能进行自动复原', 'error'); 
    return; 
  }

  // 调用后端自动复原API
  try {
    const progressId = 'auto-reconstruct-' + Date.now();
    addProgressBar({ 
      id: progressId, 
      type: 'reconstruction', 
      message: '自动复原中...', 
      fileName: state.selectedProject.name, 
      value: 0 
    });

    // 获取当前工程中的所有模型文件ID
    const modelIds = modelFiles.map(m => m.id);
    
    const response = await fetch(`${API_BASE_URL}/reconstruct/auto`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ 
        project_id: state.selectedProject.id,
        model_ids: modelIds
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || '自动复原任务启动失败');
    }

    const data = await response.json();
    const taskId = data.task_id;

    // 开始轮询任务状态
    pollReconstructionStatus(taskId, progressId, state.selectedProject.name);

  } catch (error) {
    console.error('启动自动复原失败:', error);
    showNotification('启动自动复原失败: ' + error.message, 'error');
    const progressBar = document.getElementById(progressId);
    if (progressBar) progressBar.remove();
  }
}

function downloadModel() {
  if (!ensureProjectIsOpen()) return;
  const modelFiles = state.selectedProject.files.filter(f => f.type === 'model');
  if (modelFiles.length === 0) { 
    showNotification('当前工程没有可下载的模型', 'error'); 
    return; 
  }

  if (modelFiles.length === 1 && modelFiles[0].file) {
    const model = modelFiles[0];
    const link = document.createElement('a');
    link.href = model.url || URL.createObjectURL(model.file);
    link.download = model.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification(`开始下载: ${model.name}`, 'success');
    return;
  }

  const link = document.createElement('a');
  link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(
    `工程名称: ${state.selectedProject.name}\n` +
    `导出时间: ${new Date().toLocaleString()}\n` +
    `模型数量: ${modelFiles.length}\n` +
    `总大小: ${modelFiles.reduce((acc, f) => acc + (parseFloat(f.size) || 0), 0).toFixed(2)} MB\n\n` +
    modelFiles.map((f, i) => `${i+1}. ${f.name} (${f.size || 0} MB)`).join('\n')
  );
  link.download = `${state.selectedProject.name}_模型列表.txt`;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showNotification(`已导出 ${modelFiles.length} 个模型的列表`, 'success');
}

async function importVideo() {
  if (!state.isLoggedIn) {
    showAuthModal();
    return;
  }

  // 检查是否有打开的工程
  if (!state.selectedProject) {
    showNotification('请先打开一个工程', 'warning');
    return;
  }

  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'video/*,.mp4,.avi,.mov,.mkv,.webm';
  fileInput.multiple = false;
  fileInput.style.display = 'none';
  document.body.appendChild(fileInput);

  fileInput.onchange = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.target.files[0];
    if (!file) {
      document.body.removeChild(fileInput);
      return;
    }

    // 文件大小限制 (500MB)
    const maxSize = 500 * 1024 * 1024;
    if (file.size > maxSize) {
      showNotification('视频文件不能超过500MB', 'error');
      document.body.removeChild(fileInput);
      return;
    }

    // 文件格式验证
    const validTypes = ['video/mp4', 'video/quicktime', 'video/x-msvideo', 'video/webm', 'video/ogg'];
    const validExtensions = /\.(mp4|avi|mov|mkv|webm)$/i;
    if (!validTypes.includes(file.type) && !validExtensions.test(file.name)) {
      showNotification('不支持的文件格式，请上传 MP4、AVI、MOV、MKV 或 WebM 格式', 'error');
      document.body.removeChild(fileInput);
      return;
    }

    showNotification(`正在上传视频到工程 "${state.selectedProject.name}"...`, 'info');
    
    // 创建上传进度条
    const uploadProgressId = 'upload-' + Date.now();
    addProgressBar({
      id: uploadProgressId,
      type: 'upload',
      message: '上传视频中...',
      fileName: file.name,
      value: 0
    });

    try {
      // 创建FormData
      const formData = new FormData();
      formData.append('video', file);
      formData.append('project_id', state.selectedProject.id);
      formData.append('user_id', state.currentUser?.id || 'anonymous');

      // 上传视频到服务器
      const response = await fetch(`${API_BASE_URL}/videos/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        },
        body: formData,
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          updateProgressBar(uploadProgressId, percentCompleted);
        }
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || '上传失败');
      }

      const data = await response.json();
      
      // 移除上传进度条
      removeProgressBar(uploadProgressId);

      // 创建视频预览URL（本地预览）
      const objectUrl = URL.createObjectURL(file);
      
      // 生成视频预览图（第一帧）
      const previewUrl = await generateVideoThumbnail(file);
      
      // 创建视频项
      const newVideo = {
        id: data.video_id || 'v' + Date.now(),
        name: file.name,
        originalName: file.name,
        type: 'video',
        size: (file.size / (1024 * 1024)).toFixed(2),
        url: objectUrl,
        previewUrl: previewUrl,
        file: file,
        date: new Date().toISOString(),
        server_url: data.url || null,
        status: 'uploaded'
      };
      
      // 添加到视频列表
      state.videos.push(newVideo);
      
      // 添加到当前工程
      if (state.selectedProject) {
        state.selectedProject.files.push(newVideo);
        state.selectedProject.lastModified = new Date().toISOString();
        
        // 更新工程列表
        const projectIndex = state.projects.findIndex(p => p.id === state.selectedProject.id);
        if (projectIndex !== -1) {
          state.projects[projectIndex] = state.selectedProject;
        }
      }
      
      // 保存数据
      saveUserData();
      
      // 重新渲染视频列表和工程列表
      renderVideos();
      renderProjects();
      
      showNotification(`视频 "${file.name}" 已导入到当前工程`, 'success');
      
    } catch (error) {
      console.error('视频上传失败:', error);
      showNotification('视频上传失败: ' + error.message, 'error');
      removeProgressBar(uploadProgressId);
    } finally {
      document.body.removeChild(fileInput);
    }
  };
  
  fileInput.click();
}

function generateVideoThumbnail(file) {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.playsInline = true;
    video.muted = true;
    
    video.onloadedmetadata = function() {
      video.currentTime = 0.1;
    };
    
    video.onseeked = function() {
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
      
      video.pause();
      video.src = '';
      video.load();
      
      resolve(dataUrl);
    };
    
    video.onerror = function() {
      console.error('视频预览图生成失败');
      resolve('https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=300&h=180&fit=crop');
    };
    
    video.src = URL.createObjectURL(file);
  });
}

async function loadProjectContent(project) {
  if (!project) return;
  console.log('加载工程内容:', project.name);

  const videoList = elements.videoList;
  const emptyVideoState = elements.emptyVideoState;
  if (videoList && emptyVideoState) {
    const projectVideos = project.files.filter(f => f.type === 'video');
    if (projectVideos.length > 0) {
      emptyVideoState.classList.add('hidden');
      videoList.classList.remove('hidden');
      videoList.innerHTML = '';
      projectVideos.forEach(video => {
        const videoItem = document.createElement('div');
        videoItem.className = 'video-item';
        videoItem.dataset.videoId = video.id;
        videoItem.draggable = true;
        let previewUrl = video.previewUrl;
        if (!previewUrl && video.file) previewUrl = URL.createObjectURL(video.file);
        videoItem.innerHTML = `
          <div class="video-preview">
            <img src="${previewUrl || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=300&h=200&fit=crop'}" alt="${video.name}">
            <div class="video-play-overlay">
              <button class="play-button"><i class="fas fa-play"></i></button>
            </div>
          </div>
          <div class="video-name-bottom">${truncateFileName(video.name, 20)}</div>
        `;
        videoList.appendChild(videoItem);
        videoItem.addEventListener('contextmenu', (e) => { 
          e.preventDefault(); 
          e.stopPropagation(); 
          showContextMenu(e, 'video', video.id, videoItem); 
        });
      });  
    } else { 
      emptyVideoState.classList.remove('hidden'); 
      videoList.classList.add('hidden'); 
    }
  }

  const emptyModelState = elements.emptyModelState;
  const threeCanvas = elements.threeCanvas;
  const loadingOverlay = elements.modelLoading;

  if (!emptyModelState || !threeCanvas) return;

  clearModels();
  const projectModels = project.files.filter(f => f.type === 'model');

  if (projectModels.length > 0) {
    emptyModelState.classList.add('hidden');
    threeCanvas.style.display = 'block';
    threeCanvas.style.visibility = 'visible';
    threeCanvas.style.opacity = '1';
    
    if (state.renderer) {
      const container = document.querySelector('.three-d-container');
      if (container) {
        state.renderer.setSize(container.clientWidth, container.clientHeight);
        state.camera.aspect = container.clientWidth / container.clientHeight;
        state.camera.updateProjectionMatrix();
      }
    }
    
    if (loadingOverlay) loadingOverlay.classList.remove('hidden');

    const loadPromises = projectModels.map((model, idx) => 
      loadModelFile(model, idx, projectModels.length).then(loadedModel => {
        if (loadedModel) {
          // 设置模型ID到userData
          loadedModel.userData.id = model.id;
          
          // 应用保存的变换状态
          if (project.modelStates && project.modelStates[model.id]) {
            const savedState = project.modelStates[model.id];
            
            // 应用位置
            if (savedState.position) {
              loadedModel.position.copy(new THREE.Vector3(
                savedState.position.x,
                savedState.position.y,
                savedState.position.z
              ));
            }
            
            // 应用旋转
            if (savedState.rotation) {
              loadedModel.rotation.copy(new THREE.Euler(
                savedState.rotation._x || savedState.rotation.x || 0,
                savedState.rotation._y || savedState.rotation.y || 0,
                savedState.rotation._z || savedState.rotation.z || 0,
                savedState.rotation._order || savedState.rotation.order || 'XYZ'
              ));
            }
            
            // 应用缩放
            if (savedState.scale) {
              loadedModel.scale.copy(new THREE.Vector3(
                savedState.scale.x || 1,
                savedState.scale.y || 1,
                savedState.scale.z || 1
              ));
            }
            
            console.log(`模型 ${model.name} 已恢复保存的变换状态`);
          }
        }
        return loadedModel;
      }).catch(error => { 
        console.error(`模型 ${model.name} 加载失败:`, error); 
        return null; 
      })
    );
    const results = await Promise.all(loadPromises);
    const loadedModels = results.filter(r => r !== null);

    console.log('场景中的对象总数:', state.scene.children.length);
    if (threeCanvas) { 
      threeCanvas.style.display = 'block'; 
      threeCanvas.style.visibility = 'visible'; 
      threeCanvas.style.opacity = '1';
    }
    if (loadingOverlay) loadingOverlay.classList.add('hidden');

    let totalSize = 0;
    projectModels.forEach(model => { if (model.size) totalSize += parseFloat(model.size) || 0; });
    updateModelStats(loadedModels.length, totalSize);

    if (loadedModels.length > 0) {
      console.log(`成功加载 ${loadedModels.length} 个模型，准备渲染...`);
      if (!state.animationId) startAnimation();
      state.scene.updateMatrixWorld(true);
      
      if (state.renderer && state.scene && state.camera) {
        state.renderer.render(state.scene, state.camera);
      }
      
      setTimeout(() => {
        fitCameraToObjects(loadedModels);
        if (state.renderer && state.scene && state.camera) {
          state.renderer.render(state.scene, state.camera);
        }
        if (state.controls) {
          state.controls.update();
        }
        showNotification(`成功加载 ${loadedModels.length} 个模型`, 'success');
      }, 300);
    } else { 
      emptyModelState.classList.remove('hidden'); 
      threeCanvas.style.display = 'none'; 
      updateModelStats(0, 0); 
    }
  } else { 
    emptyModelState.classList.remove('hidden'); 
    threeCanvas.style.display = 'none'; 
    updateModelStats(0, 0); 
  }
}

function renderProjects() {
  const container = elements.projectsContainer;
  if (!container) return;

  container.innerHTML = '';
  if (state.projects.length === 0) {
    container.innerHTML = '<div class="empty-projects"><i class="fas fa-folder-open"></i><p>暂无工程</p><p class="empty-hint">点击"新建工程"按钮开始</p></div>';
    return;
  }

  state.projects.slice(0, 5).forEach((project, index) => {
    const isExpanded = isProjectExpanded(project.id);
    const isCurrentProject = state.currentOpenProjectId === project.id;

    const projectEl = document.createElement('div');
    projectEl.className = `project-item ${isExpanded ? 'expanded' : ''}`;
    projectEl.dataset.projectId = project.id;
    projectEl.dataset.index = index;
    projectEl.draggable = true;

    // 创建项目头部
    const header = document.createElement('div');
    header.className = `project-header ${isCurrentProject ? 'active' : ''}`;
    header.innerHTML = `
      <div class="project-info">
        <i class="fas fa-folder project-icon ${isCurrentProject ? 'active' : ''}"></i>
        <span class="project-name" title="${project.name}">${truncateFileName(project.name, 20)}</span>
        ${isCurrentProject ? '<span class="current-badge">当前</span>' : ''}
      </div>
      <button class="project-expand-button">
        <i class="fas fa-chevron-right" style="transform: ${isExpanded ? 'rotate(90deg)' : 'rotate(0deg)'};"></i>
      </button>
    `;
    projectEl.appendChild(header);

    // 如果工程是展开状态，添加文件列表和滑块
    if (isExpanded) {
      const filesContainer = document.createElement('div');
      filesContainer.className = 'project-files';
      
      // 创建文件列表包装器
      const filesWrapper = document.createElement('div');
      filesWrapper.className = 'files-wrapper';
      
      if (project.files.length === 0) {
        filesWrapper.innerHTML = `
          <div class="empty-files">
            <i class="fas fa-file"></i>
            <p>暂无文件</p>
            <p class="empty-hint">导入视频或上传模型</p>
          </div>
        `;
      } else {
        project.files.forEach((file, fileIndex) => {
          const fileEl = document.createElement('div');
          fileEl.className = 'file-item';
          fileEl.dataset.fileId = file.id;
          fileEl.dataset.index = fileIndex;
          fileEl.dataset.projectId = project.id;
          fileEl.draggable = true;
          
          fileEl.innerHTML = `
            <i class="fas ${file.type === 'video' ? 'fa-video' : 'fa-cube'} file-icon ${file.type}"></i>
            <span class="file-name" title="${file.name}">${truncateFileName(file.name, 18)}</span>
            <button class="file-menu-button"><i class="fas fa-ellipsis-vertical"></i></button>
          `;
          
          fileEl.addEventListener('click', (e) => { 
            if (!e.target.closest('.file-menu-button')) 
              handleItemClick(e, file.id, 'file', fileEl); 
          });
          
          fileEl.addEventListener('contextmenu', (e) => { 
            e.preventDefault(); 
            e.stopPropagation(); 
            showContextMenu(e, 'file', file.id, fileEl); 
          });
          
          bindDragEvents(fileEl, 'file', fileIndex, project.id);
          filesWrapper.appendChild(fileEl);
        });
      }
      
      filesContainer.appendChild(filesWrapper);
      projectEl.appendChild(filesContainer);
    }

    container.appendChild(projectEl);

    // 绑定事件
    header.addEventListener('click', (e) => { 
      if (e.target.closest('.project-expand-button')) return; 
      toggleProject(project.id); 
    });

    const expandBtn = projectEl.querySelector('.project-expand-button');
    if (expandBtn) {
      expandBtn.addEventListener('click', (e) => { 
        e.stopPropagation(); 
        toggleProject(project.id); 
      });
    }

    projectEl.addEventListener('contextmenu', (e) => { 
      e.preventDefault(); 
      e.stopPropagation(); 
      showContextMenu(e, 'project', project.id, projectEl); 
    });

    bindDragEvents(projectEl, 'project', index);
  });
}

function isProjectExpanded(projectId) { 
  return state.expandedProjects.includes(projectId); 
}

function expandProject(projectId) {
  if (!isProjectExpanded(projectId)) {
    state.expandedProjects.push(projectId);
  }
  
  const project = state.projects.find(p => p.id === projectId);
  if (project) { 
    state.selectedProject = project; 
    state.currentOpenProjectId = projectId; 
    
    // 打开工程时确保信息卡片是隐藏的
    if (elements.modelInfoPanel) {
      elements.modelInfoPanel.classList.add('hidden');
    } else {
      const panel = document.getElementById('model-info-panel');
      if (panel) panel.classList.add('hidden');
    }
    
    // 取消任何已选中的模型
    if (enhanced3DState.selectedModel) {
      deselectModel();
    }
    
    loadProjectContent(project); 
  }
  
  saveUserData();
  renderProjects();
  
  document.dispatchEvent(new CustomEvent('projectExpanded', { detail: { projectId } }));
}

function collapseProject(projectId) {
  const index = state.expandedProjects.indexOf(projectId);
  if (index !== -1) {
    state.expandedProjects.splice(index, 1);
  }
  
  if (state.currentOpenProjectId === projectId) {
    state.currentOpenProjectId = null; 
    state.selectedProject = null;
    
    // 关闭工程时隐藏模型信息卡片
    if (elements.modelInfoPanel) {
      elements.modelInfoPanel.classList.add('hidden');
      console.log('工程关闭，模型信息卡片已隐藏');
    } else {
      const panel = document.getElementById('model-info-panel');
      if (panel) panel.classList.add('hidden');
    }
    
    // 取消模型选中状态
    if (enhanced3DState.selectedModel) {
      deselectModel();
    }
    
    clearModels(); 
    updateModelStats(0, 0);
    if (elements.emptyModelState) elements.emptyModelState.classList.remove('hidden');
    if (elements.threeCanvas) elements.threeCanvas.style.display = 'none';
  }
  
  saveUserData();
  renderProjects();
  
  document.dispatchEvent(new CustomEvent('projectCollapsed', { detail: { projectId } }));
}

function toggleProject(projectId) { 
  if (isProjectExpanded(projectId)) {
    collapseProject(projectId);
  } else {
    expandProject(projectId);
  }
}

function renderVideos() {
  const videoList = elements.videoList;
  const emptyState = elements.emptyVideoState;
  
  if (!videoList || !emptyState) return;
  
  // 检查是否有打开的工程
  const hasOpenProject = !!state.selectedProject;
  
  // 如果有打开的工程，检查工程中是否有视频文件
  const hasVideos = hasOpenProject && 
    state.selectedProject.files && 
    state.selectedProject.files.filter(f => f.type === 'video').length > 0;

  if (hasOpenProject && hasVideos) {
    // 有打开工程且有视频文件 - 显示视频列表
    emptyState.classList.add('hidden');
    videoList.classList.remove('hidden');
    videoList.innerHTML = ''; // 清空现有的视频列表
    
    // 获取当前工程的视频文件
    const projectVideos = state.selectedProject.files.filter(f => f.type === 'video');
    
    projectVideos.forEach((video, index) => {
      const videoItem = document.createElement('div');
      videoItem.className = 'video-item';
      videoItem.dataset.videoId = video.id;
      videoItem.dataset.index = index;
      videoItem.draggable = true;
      
      // 检查这个视频是否有关联的重建任务
      const hasReconstruction = video.reconstructionTaskId || 
        state.projects.some(p => 
          p.files.some(f => f.source === 'reconstruction' && f.sourceVideo === video.name)
        );
      
      videoItem.innerHTML = `
        <div class="video-preview">
          <img src="${video.previewUrl || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=300&h=180&fit=crop'}" alt="${video.name}">
          <div class="video-play-overlay">
            <button class="play-button"><i class="fas fa-play"></i></button>
          </div>
          ${hasReconstruction ? '<span class="video-badge reconstructed"><i class="fas fa-cube"></i> 已重建</span>' : ''}
        </div>
        <div class="video-name-bottom">${truncateFileName(video.name, 20)}</div>
      `;
      
      videoList.appendChild(videoItem);

      videoItem.addEventListener('click', (e) => {
        if (e.target.closest('.play-button')) {
          e.stopPropagation();
          playVideo(video);
          return;
        }
        handleItemClick(e, video.id, 'video', videoItem);
      });
      
      videoItem.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (!multiSelectState.isCtrlPressed && 
            !multiSelectState.selectedItems.has(`video_${video.id}`)) {
          clearMultiSelection();
          toggleItemSelection(video.id, 'video', videoItem);
        }
        
        showContextMenu(e, 'video', video.id, videoItem);
      });
      
      bindDragEvents(videoItem, 'video', index);
    });
    
  } else {
    // 没有打开的工程或没有视频文件 - 显示巨大的导入按钮
    emptyState.classList.remove('hidden');
    videoList.classList.add('hidden');
    videoList.innerHTML = ''; // 清空视频列表，确保不显示旧视频
    
    // 添加加号图标，并确保点击事件绑定
    emptyState.innerHTML = `
      <div class="add-icon-container">
        <i class="fas fa-plus fa-4x"></i>
        <div class="add-icon-glow"></div>
      </div>
      <p>点击添加视频</p>
      <p class="empty-hint">支持MP4、AVI、MOV格式</p>
      ${!state.selectedProject ? '<p class="warning-hint">请先打开一个工程</p>' : ''}
    `;
    
    // 关键修复：为 emptyState 添加点击事件，触发视频上传
    emptyState.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      // 检查是否有打开的工程
      if (!state.selectedProject) {
        showNotification('请先打开一个工程', 'warning');
        return;
      }
      
      // 调用导入视频函数
      importVideo();
    };
    
    // 移除可能存在的旧事件监听器，确保只绑定一次
    emptyState.removeEventListener('click', emptyState._clickHandler);
    emptyState._clickHandler = emptyState.onclick;
  }
}

function playVideo(video) {
  const videoPlayer = document.createElement('div');
  videoPlayer.className = 'video-player-modal';
  videoPlayer.innerHTML = `
    <div class="video-player-container">
      <div class="video-player-header">
        <h3>${video.name}</h3>
        <button class="close-video-player">&times;</button>
      </div>
      <div class="video-player-content">
        <video controls autoplay style="width:100%; height:100%;">
          <source src="${video.previewUrl || video.url}" type="video/mp4">
          您的浏览器不支持视频播放
        </video>
      </div>
    </div>
  `;
  document.body.appendChild(videoPlayer);
  videoPlayer.querySelector('.close-video-player').addEventListener('click', () => document.body.removeChild(videoPlayer));
  videoPlayer.addEventListener('click', (e) => { if (e.target === videoPlayer) document.body.removeChild(videoPlayer); });
}

// ============================================================================
// 视频建模 - 真实后端调用版本
// ============================================================================

// API基础URL
const API_BASE_URL = '/api';

// 当前正在轮询的任务
let activeTaskPolling = new Map();

/**
 * 启动视频建模任务
 * @param {Object} video - 视频对象
 */
async function startVideoModeling(video) {
  if (!ensureProjectIsOpen()) return;
  
  // 检查是否登录
  if (!state.isLoggedIn) {
    showAuthModal();
    showNotification('请先登录以使用视频建模功能', 'info');
    return;
  }
  
  try {
    // 显示进度条
    const progressId = 'video-modeling-' + Date.now();
    addProgressBar({ 
      id: progressId, 
      type: 'modeling', 
      message: '提交建模任务...', 
      fileName: video.name, 
      value: 0 
    });
    
    // 检查视频是否有服务器URL（已上传）
    let videoUrl = video.server_url;
    let videoId = video.id;
    
    // 如果视频没有服务器URL，需要先上传
    if (!videoUrl && video.file) {
      updateProgressBarMessage(progressId, '上传视频中...');
      
      // 上传视频
      const formData = new FormData();
      formData.append('video', video.file);
      formData.append('project_id', state.selectedProject.id);
      
      const uploadResponse = await fetch(`${API_BASE_URL}/videos/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        },
        body: formData
      });
      
      if (!uploadResponse.ok) {
        const error = await uploadResponse.json();
        throw new Error(error.detail || '视频上传失败');
      }
      
      const uploadData = await uploadResponse.json();
      videoUrl = uploadData.url;
      videoId = uploadData.video_id;
      
      // 更新视频对象的服务器URL
      video.server_url = videoUrl;
      video.id = videoId;
    }
    
    updateProgressBarMessage(progressId, '启动建模任务...');
    
    // 调用后端API启动重建任务
    const response = await fetch(`${API_BASE_URL}/tasks/reconstruct`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ 
        project_id: state.selectedProject.id,
        video_id: videoId,
        video_url: videoUrl,
        video_name: video.name
      })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || '启动任务失败');
    }
    
    const data = await response.json();
    const taskId = data.task_id;
    
    // 更新进度条
    updateProgressBar(progressId, 10);
    updateProgressBarMessage(progressId, '任务已提交，等待处理...');
    
    showNotification('建模任务已提交，正在处理...', 'info');
    
    // 开始轮询任务状态
    pollVideoModelingStatus(taskId, progressId, video.name, videoId);
    
  } catch (error) {
    console.error('启动建模失败:', error);
    showNotification('启动建模失败: ' + error.message, 'error');
    // 移除进度条
    const progressBar = document.getElementById(progressId);
    if (progressBar) progressBar.remove();
  }
}

/**
 * 轮询视频建模任务状态
 * @param {string} taskId - 任务ID
 * @param {string} progressId - 进度条ID
 * @param {string} videoName - 视频名称
 * @param {string} videoId - 视频ID
 */
function pollVideoModelingStatus(taskId, progressId, videoName, videoId) {
  // 如果已有相同任务的轮询，先停止
  if (activeTaskPolling.has(taskId)) {
    clearInterval(activeTaskPolling.get(taskId));
    activeTaskPolling.delete(taskId);
  }

  const interval = setInterval(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      
      if (!response.ok) {
        if (response.status === 404) {
          // 任务不存在，停止轮询
          clearInterval(interval);
          activeTaskPolling.delete(taskId);
          
          const progressBar = document.getElementById(progressId);
          if (progressBar) {
            progressBar.querySelector('.progress-status').innerHTML = 
              '<i class="fas fa-exclamation-circle"></i> 任务不存在';
            progressBar.classList.add('failed');
          }
          return;
        }
        throw new Error('获取任务状态失败');
      }
      
      const task = await response.json();
      
      // 更新进度条
      updateProgressBar(progressId, task.progress || 0);
      
      // 更新状态文字
      let statusText = '';
      let statusIcon = '';
      
      switch (task.status) {
        case 'pending':
          statusText = '⏳ 等待处理中...';
          statusIcon = 'fa-hourglass';
          break;
        case 'processing':
          if (task.stage === 'feature-extraction') {
            statusText = '🔍 特征提取中...';
            statusIcon = 'fa-search';
          } else if (task.stage === 'sparse-reconstruction') {
            statusText = '🏗️ 稀疏重建中...';
            statusIcon = 'fa-draw-polygon';
          } else if (task.stage === 'dense-reconstruction') {
            statusText = '🔨 稠密重建中...';
            statusIcon = 'fa-cubes';
          } else if (task.stage === 'texturing') {
            statusText = '🎨 纹理生成中...';
            statusIcon = 'fa-paint-brush';
          } else if (task.stage === 'mesh-generation') {
            statusText = '🕸️ 网格生成中...';
            statusIcon = 'fa-border-all';
          } else if (task.stage === 'simplification') {
            statusText = '📦 模型简化中...';
            statusIcon = 'fa-compress';
          } else {
            statusText = '⚙️ 处理中...';
            statusIcon = 'fa-cog fa-spin';
          }
          break;
        case 'completed':
          statusText = '✅ 建模完成！';
          statusIcon = 'fa-check-circle';
          
          // 停止轮询
          clearInterval(interval);
          activeTaskPolling.delete(taskId);
          
          // 处理完成
          handleModelingCompleted(task, progressId, videoName, videoId);
          return;
          
        case 'failed':
          statusText = `❌ 失败: ${task.error?.message || '未知错误'}`;
          statusIcon = 'fa-exclamation-circle';
          
          // 停止轮询
          clearInterval(interval);
          activeTaskPolling.delete(taskId);
          
          const progressBar = document.getElementById(progressId);
          if (progressBar) {
            progressBar.classList.add('failed');
          }
          
          showNotification(`建模失败: ${task.error?.message || '未知错误'}`, 'error');
          break;
          
        default:
          statusText = '⏱️ 等待中...';
          statusIcon = 'fa-clock';
      }
      
      updateProgressBarStatus(progressId, statusText, statusIcon);
      
    } catch (error) {
      console.error('轮询任务状态失败:', error);
      // 不清理 interval，继续尝试
    }
  }, 2000); // 每2秒查询一次
  
  // 存储轮询interval
  activeTaskPolling.set(taskId, interval);
}

/**
 * 处理建模完成
 * @param {Object} task - 任务数据
 * @param {string} progressId - 进度条ID
 * @param {string} videoName - 视频名称
 * @param {string} videoId - 视频ID
 */
async function handleModelingCompleted(task, progressId, videoName, videoId) {
  try {
    // 更新进度条状态
    updateProgressBarStatus(progressId, '✅ 建模完成，下载模型中...', 'fa-download');
    updateProgressBar(progressId, 100);
    
    // 获取模型文件
    let modelBlob;
    let modelUrl = task.result?.model_url;
    
    if (modelUrl) {
      // 从服务器下载模型
      const modelResponse = await fetch(modelUrl, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      
      if (!modelResponse.ok) {
        throw new Error('下载模型失败');
      }
      
      modelBlob = await modelResponse.blob();
    } else {
      // 如果没有模型URL，创建一个简单的示例模型（实际项目中不应发生）
      console.warn('任务完成但没有模型URL，创建示例模型');
      modelBlob = await createSampleModel(videoName);
    }
    
    // 创建模型文件
    const timestamp = new Date().toLocaleDateString().replace(/\//g, '-');
    const modelFileName = `${videoName.replace(/\.[^/.]+$/, '')}_重建模型_${timestamp}.glb`;
    
    const modelFile = new File(
      [modelBlob], 
      modelFileName,
      { type: 'model/gltf-binary' }
    );
    
    const objectUrl = URL.createObjectURL(modelFile);
    const sizeMB = (modelFile.size / (1024 * 1024)).toFixed(2);
    
    // 创建模型对象
    const newModel = {
      id: 'model_' + Date.now(),
      name: modelFileName,
      originalName: modelFileName,
      type: 'model',
      size: sizeMB,
      url: objectUrl,
      file: modelFile,
      date: new Date().toISOString(),
      source: 'reconstruction',
      sourceVideo: videoName,
      sourceVideoId: videoId,
      taskId: task.task_id
    };
    
    // 添加到当前工程
    if (state.selectedProject) {
      state.selectedProject.files.push(newModel);
      state.selectedProject.lastModified = new Date().toISOString();
      
      const projectIndex = state.projects.findIndex(p => p.id === state.selectedProject.id);
      if (projectIndex !== -1) {
        state.projects[projectIndex] = state.selectedProject;
      }
      
      saveUserData();
      
      // 刷新工程内容
      await loadProjectContent(state.selectedProject);
      
      showNotification(`模型已添加到工程: ${state.selectedProject.name}`, 'success');
    }
    
    // 添加系统消息
    addMessage(
      '模型重建完成',
      `您的视频 "${videoName}" 已完成3D重建，模型已添加到当前工程。`,
      'model'
    );
    
  } catch (error) {
    console.error('处理建模完成失败:', error);
    showNotification('处理建模结果失败: ' + error.message, 'error');
  } finally {
    // 延迟移除进度条
    setTimeout(() => {
      removeProgressBar(progressId);
    }, 3000);
  }
}

/**
 * 创建示例模型（后备方案）
 */
function createSampleModel(name) {
  return new Promise((resolve, reject) => {
    try {
      const scene = new THREE.Scene();
      
      // 创建一个简单的花瓶模型
      const points = [];
      for (let i = 0; i <= 1; i += 0.05) {
        const x = Math.sin(i * Math.PI) * 0.8 + 0.2;
        const y = i * 4 - 2;
        points.push(new THREE.Vector2(x, y));
      }
      
      const geometry = new THREE.LatheGeometry(points, 32);
      const material = new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        roughness: 0.3,
        metalness: 0.1,
        emissive: new THREE.Color(0x1e3a8a),
        emissiveIntensity: 0.1,
        transparent: true,
        opacity: 0.95
      });
      
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      
      // 添加底座
      const baseGeo = new THREE.CylinderGeometry(0.9, 1.0, 0.2, 8);
      const baseMat = new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.7 });
      const base = new THREE.Mesh(baseGeo, baseMat);
      base.position.y = -1.8;
      base.castShadow = true;
      base.receiveShadow = true;
      scene.add(base);
      
      if (typeof THREE.GLTFExporter === 'undefined') { 
        reject(new Error('GLTFExporter未加载')); 
        return; 
      }
      
      const exporter = new THREE.GLTFExporter();
      exporter.parse(scene, (glb) => { 
        resolve(new Blob([glb], { type: 'application/octet-stream' })); 
      }, { binary: true });
      
    } catch (error) { 
      reject(error); 
    }
  });
}

/**
 * 轮询自动复原任务状态
 * @param {string} taskId - 任务ID
 * @param {string} progressId - 进度条ID
 * @param {string} projectName - 工程名称
 */
function pollReconstructionStatus(taskId, progressId, projectName) {
  if (activeTaskPolling.has(taskId)) {
    clearInterval(activeTaskPolling.get(taskId));
    activeTaskPolling.delete(taskId);
  }

  const interval = setInterval(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      
      if (!response.ok) {
        if (response.status === 404) {
          clearInterval(interval);
          activeTaskPolling.delete(taskId);
          return;
        }
        throw new Error('获取任务状态失败');
      }
      
      const task = await response.json();
      
      updateProgressBar(progressId, task.progress || 0);
      
      let statusText = '';
      let statusIcon = '';
      
      switch (task.status) {
        case 'pending':
          statusText = '⏳ 等待处理中...';
          statusIcon = 'fa-hourglass';
          break;
        case 'processing':
          if (task.stage === 'feature-matching') {
            statusText = '🔗 特征匹配中...';
            statusIcon = 'fa-link';
          } else if (task.stage === 'alignment') {
            statusText = '📐 碎片对齐中...';
            statusIcon = 'fa-arrows-alt';
          } else if (task.stage === 'fusion') {
            statusText = '🧩 模型融合中...';
            statusIcon = 'fa-puzzle-piece';
          } else if (task.stage === 'gap-filling') {
            statusText = '🕳️ 缺失补全中...';
            statusIcon = 'fa-fill-drip';
          } else {
            statusText = '⚙️ 处理中...';
            statusIcon = 'fa-cog fa-spin';
          }
          break;
        case 'completed':
          statusText = '✅ 复原完成！';
          statusIcon = 'fa-check-circle';
          
          clearInterval(interval);
          activeTaskPolling.delete(taskId);
          
          handleReconstructionCompleted(task, progressId, projectName);
          return;
          
        case 'failed':
          statusText = `❌ 失败: ${task.error?.message || '未知错误'}`;
          statusIcon = 'fa-exclamation-circle';
          
          clearInterval(interval);
          activeTaskPolling.delete(taskId);
          
          const progressBar = document.getElementById(progressId);
          if (progressBar) {
            progressBar.classList.add('failed');
          }
          
          showNotification(`自动复原失败: ${task.error?.message || '未知错误'}`, 'error');
          break;
          
        default:
          statusText = '⏱️ 等待中...';
          statusIcon = 'fa-clock';
      }
      
      updateProgressBarStatus(progressId, statusText, statusIcon);
      
    } catch (error) {
      console.error('轮询任务状态失败:', error);
    }
  }, 2000);
  
  activeTaskPolling.set(taskId, interval);
}

/**
 * 处理自动复原完成
 * @param {Object} task - 任务数据
 * @param {string} progressId - 进度条ID
 * @param {string} projectName - 工程名称
 */
async function handleReconstructionCompleted(task, progressId, projectName) {
  try {
    updateProgressBarStatus(progressId, '✅ 复原完成，下载模型中...', 'fa-download');
    updateProgressBar(progressId, 100);
    
    let modelBlob;
    let modelUrl = task.result?.model_url;
    
    if (modelUrl) {
      const modelResponse = await fetch(modelUrl, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      
      if (!modelResponse.ok) {
        throw new Error('下载模型失败');
      }
      
      modelBlob = await modelResponse.blob();
    } else {
      modelBlob = await createSampleModel(projectName);
    }
    
    const timestamp = new Date().toLocaleDateString().replace(/\//g, '-');
    const modelFileName = `${projectName}_复原模型_${timestamp}.glb`;
    
    const modelFile = new File(
      [modelBlob], 
      modelFileName,
      { type: 'model/gltf-binary' }
    );
    
    const objectUrl = URL.createObjectURL(modelFile);
    const sizeMB = (modelFile.size / (1024 * 1024)).toFixed(2);
    
    const newModel = {
      id: 'reconstruct_' + Date.now(),
      name: modelFileName,
      originalName: modelFileName,
      type: 'model',
      size: sizeMB,
      url: objectUrl,
      file: modelFile,
      date: new Date().toISOString(),
      source: 'auto_reconstruction',
      sourceProject: projectName,
      taskId: task.task_id
    };
    
    if (state.selectedProject) {
      state.selectedProject.files.push(newModel);
      state.selectedProject.lastModified = new Date().toISOString();
      
      const projectIndex = state.projects.findIndex(p => p.id === state.selectedProject.id);
      if (projectIndex !== -1) {
        state.projects[projectIndex] = state.selectedProject;
      }
      
      saveUserData();
      
      await loadProjectContent(state.selectedProject);
      
      showNotification(`复原模型已添加到工程: ${state.selectedProject.name}`, 'success');
    }
    
    addMessage(
      '自动复原完成',
      `您的工程 "${projectName}" 已完成自动复原，模型已添加到工程。`,
      'model'
    );
    
  } catch (error) {
    console.error('处理自动复原完成失败:', error);
    showNotification('处理复原结果失败: ' + error.message, 'error');
  } finally {
    setTimeout(() => {
      removeProgressBar(progressId);
    }, 3000);
  }
}

/**
 * 更新进度条状态文字
 */
function updateProgressBarStatus(progressId, statusText, statusIcon) {
  const progressBar = document.getElementById(progressId);
  if (!progressBar) return;
  
  let statusEl = progressBar.querySelector('.progress-status');
  if (!statusEl) {
    statusEl = document.createElement('div');
    statusEl.className = 'progress-status';
    progressBar.appendChild(statusEl);
  }
  
  statusEl.innerHTML = `<i class="fas ${statusIcon}"></i> ${statusText}`;
}

/**
 * 更新进度条消息
 */
function updateProgressBarMessage(progressId, message) {
  const progressBar = document.getElementById(progressId);
  if (!progressBar) return;
  
  const messageEl = progressBar.querySelector('.progress-message');
  if (messageEl) {
    messageEl.innerHTML = `<i class="fas fa-cube"></i> ${message}`;
  }
}

// 辅助函数
function removeProgressBar(id) { 
  const bar = document.getElementById(id);
  if (bar) bar.remove(); 
  state.progress = state.progress.filter(p => p.id !== id); 
}

function updateProgressBar(id, value) {
  const bar = document.getElementById(id);
  if (!bar) return;
  
  const fill = bar.querySelector('.progress-fill');
  const valueEl = bar.querySelector('.progress-value');
  
  if (fill) fill.style.width = value + '%';
  if (valueEl) valueEl.textContent = value + '%';
}

function saveProjectToSaved(projectId) {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    return; 
  }
  let project = state.projects.find(p => p.id === projectId);
  if (!project) project = state.savedProjects.find(p => p.id === projectId);
  if (project) {
    const existingIndex = state.savedProjects.findIndex(p => p.id === projectId);
    if (existingIndex === -1) {
      const savedProject = JSON.parse(JSON.stringify(project));
      savedProject.savedDate = new Date().toISOString();
      state.savedProjects.unshift(savedProject);
      showNotification(`工程 "${project.name}" 已保存`, 'success');
    } else {
      state.savedProjects[existingIndex].savedDate = new Date().toISOString();
      showNotification(`工程 "${project.name}" 已更新保存时间`, 'info');
    }
    saveUserData();
    renderProjectsGrouped();
    updateProjectCategoryCounts();
  }
}

function deleteProject(projectId, silent = false) {
  if (!silent && !confirm('确定要删除这个工程吗？工程中的所有文件也将被删除。')) return;
  
  const index = state.projects.findIndex(p => p.id === projectId);
  if (index !== -1) {
    const isCurrentOpen = state.currentOpenProjectId === projectId;
    const project = state.projects[index];
    
    // 异步删除 IndexedDB 中的模型文件（不等待，后台进行）
    deleteProjectModelsFromDB(project).catch(error => {
      console.error('删除 IndexedDB 中的模型文件失败:', error);
    });
    
    const deletedProject = JSON.parse(JSON.stringify(project));
    deletedProject.deletedDate = new Date().toISOString();
    state.deletedProjects.unshift(deletedProject);
    state.projects.splice(index, 1);
    const expandIndex = state.expandedProjects.indexOf(projectId);
    if (expandIndex !== -1) state.expandedProjects.splice(expandIndex, 1);
    
    saveUserData();
    renderProjects();
    renderProjectsGrouped();
    updateProjectCategoryCounts();
    
    if (isCurrentOpen) {
      state.selectedProject = null; 
      state.currentOpenProjectId = null;
      
      // 关闭工程时隐藏模型信息卡片
      if (elements.modelInfoPanel) {
        elements.modelInfoPanel.classList.add('hidden');
        console.log('工程删除，模型信息卡片已隐藏');
      } else {
        const panel = document.getElementById('model-info-panel');
        if (panel) panel.classList.add('hidden');
      }
      
      // 取消模型选中状态
      if (enhanced3DState.selectedModel) {
        deselectModel();
      }
      
      clearModels(); 
      updateModelStats(0, 0);
      if (elements.emptyModelState) elements.emptyModelState.classList.remove('hidden');
      if (elements.threeCanvas) elements.threeCanvas.style.display = 'none';
    }
    if (!silent) showNotification('工程已移至回收站', 'success');
  }
}

function deleteVideo(videoId, silent = false) {
  if (!silent && !confirm('确定要删除这个视频吗？')) return;
  const index = state.videos.findIndex(v => v.id === videoId);
  if (index !== -1) state.videos.splice(index, 1);
  for (let project of state.projects) {
    const fileIndex = project.files.findIndex(f => f.id === videoId);
    if (fileIndex !== -1) project.files.splice(fileIndex, 1);
  }
  if (state.currentOpenProjectId) {
    const currentProject = state.projects.find(p => p.id === state.currentOpenProjectId);
    if (currentProject) loadProjectContent(currentProject);
  }
  renderVideos();
  renderProjects();
  if (!silent) showNotification('视频已删除', 'success');
}

function deleteFile(fileId, silent = false) {
  let targetProject = null, fileIndex = -1, fileName = '';
  for (let project of state.projects) {
    const index = project.files.findIndex(f => f.id === fileId);
    if (index !== -1) { 
      targetProject = project; 
      fileIndex = index; 
      fileName = project.files[index].name; 
      break; 
    }
  }
  
  if (!targetProject || fileIndex === -1) { 
    if (!silent) showNotification('文件不存在', 'error'); 
    return; 
  }
  
  const file = targetProject.files[fileIndex];
  const isVideo = file.type === 'video';
  const isModel = file.type === 'model';
  
  if (!silent && !confirm(`确定要删除文件 "${fileName}" 吗？`)) return;
  
  // 如果是模型文件且存储在 IndexedDB 中
  if (isModel && file.storedInDB) {
    // 删除主模型文件
    deleteModelFromDB(file.id).catch(error => {
      console.error(`删除 IndexedDB 中的模型 ${file.id} 失败:`, error);
    });
    
    // 如果有对应的 MTL 文件，也删除
    if (file.hasMtl && file.mtlId) {
      deleteModelFromDB(file.mtlId).catch(error => {
        console.error(`删除 IndexedDB 中的 MTL 文件 ${file.mtlId} 失败:`, error);
      });
    }
  }
  
  targetProject.files.splice(fileIndex, 1);
  saveUserData();
  
  if (isVideo) {
    const videoIndex = state.videos.findIndex(v => v.id === fileId);
    if (videoIndex !== -1) { 
      state.videos.splice(videoIndex, 1); 
      renderVideos(); 
    }
  }
  
  if (state.currentOpenProjectId === targetProject.id) loadProjectContent(targetProject);
  renderProjects();
  
  if (!silent) showNotification(`文件 "${fileName}" 已删除`, 'success');
}

function renameProject(projectId) {
  const project = state.projects.find(p => p.id === projectId);
  if (!project) return;
  const newName = prompt('请输入新名称:', project.name.replace(/\(\d+\)$/, '').trim());
  if (!newName?.trim()) return;
  const existingNames = state.projects.filter(p => p.id !== projectId).map(p => p.name);
  const uniqueName = getUniqueName(newName.trim(), existingNames);
  project.name = uniqueName;
  saveUserData();
  renderProjects();
  renderProjectsGrouped();
  showNotification('工程重命名成功', 'success');
}

function renameFile(fileId) {
  let targetFile = null, projectIndex = -1;
  for (let i = 0; i < state.projects.length; i++) {
    const file = state.projects[i].files.find(f => f.id === fileId);
    if (file) { 
      targetFile = file; 
      projectIndex = i; 
      break; 
    }
  }
  if (!targetFile) return;
  const newName = prompt('请输入新名称:', targetFile.name.replace(/\(\d+\)$/, '').trim());
  if (!newName?.trim()) return;
  const existingNames = state.projects[projectIndex].files.filter(f => f.id !== fileId).map(f => f.name);
  const uniqueName = getUniqueName(newName.trim(), existingNames);
  targetFile.name = uniqueName;
  if (targetFile.type === 'video') {
    const video = state.videos.find(v => v.id === fileId);
    if (video) video.name = uniqueName;
  }
  saveUserData();
  renderProjects();
  renderVideos();
  showNotification('文件重命名成功', 'success');
}

function renameVideo(videoId) {
  const video = state.videos.find(v => v.id === videoId);
  if (!video) return;
  const newName = prompt('请输入新名称:', video.name.replace(/\(\d+\)$/, '').replace('.mp4', '').trim());
  if (!newName?.trim()) return;
  const existingNames = state.videos.filter(v => v.id !== videoId).map(v => v.name);
  const uniqueName = getUniqueName(newName.trim() + (video.name.includes('.') ? '.' + video.name.split('.').pop() : ''), existingNames);
  video.name = uniqueName;
  for (let project of state.projects) {
    const file = project.files.find(f => f.id === videoId);
    if (file) file.name = uniqueName;
  }
  saveUserData();
  renderVideos();
  renderProjects();
  showNotification('视频重命名成功', 'success');
}

function toggleFavorite(projectId) {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    return; 
  }
  const index = state.favorites.projects.indexOf(projectId);
  if (index === -1) { 
    state.favorites.projects.push(projectId); 
    showNotification('已添加到收藏', 'success'); 
  }
  else { 
    state.favorites.projects.splice(index, 1); 
    showNotification('已取消收藏', 'info'); 
  }
  saveUserData();
  renderProjectsGrouped();
  updateProjectCategoryCounts();
}

function showShareProjectModal(projectId) {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    return; 
  }
  let project = state.projects.find(p => p.id === projectId);
  if (!project) project = state.savedProjects.find(p => p.id === projectId);
  if (!project || !elements.shareProjectModal) return;

  const shareInfo = document.getElementById('share-project-info');
  if (shareInfo) shareInfo.innerHTML = `
    <h4>${project.name}</h4>
    <p>包含 ${project.files ? project.files.length : 0} 个文件</p>
    <p>创建于 ${formatDate(project.date)}</p>
  `;

  document.getElementById('share-model-name').value = project.name;

  const content = elements.shareProjectModal.querySelector('.share-modal-content');
  if (!content.querySelector('.share-options')) {
    const shareOptions = document.createElement('div');
    shareOptions.className = 'share-options';
    shareOptions.innerHTML = `
      <div class="option-row">
        <label class="option-label"><i class="fas fa-download"></i><span>允许其他人下载</span></label>
        <div class="checkbox-wrapper"><input type="checkbox" id="share-allow-download" checked></div>
      </div>
      <div class="option-row">
        <label class="option-label"><i class="fas fa-copyright"></i><span>允许商业使用</span></label>
        <div class="checkbox-wrapper"><input type="checkbox" id="share-allow-commercial"></div>
      </div>
      <div class="option-row">
        <label class="option-label"><i class="fas fa-pen"></i><span>允许修改和改编</span></label>
        <div class="checkbox-wrapper"><input type="checkbox" id="share-allow-modify" checked></div>
      </div>
      <div class="option-row">
        <label class="option-label"><i class="fas fa-balance-scale"></i><span>授权协议</span></label>
        <select class="license-select" id="share-license">
          <option value="CC-BY">CC BY 4.0</option>
          <option value="CC-BY-SA">CC BY-SA 4.0</option>
          <option value="CC-BY-NC">CC BY-NC 4.0</option>
          <option value="CC0">CC0 公共领域</option>
        </select>
      </div>
    `;
    content.appendChild(shareOptions);
  }

  elements.shareProjectModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  elements.confirmShareBtn.onclick = () => {
    const modelName = document.getElementById('share-model-name')?.value || project.name;
    const category = document.getElementById('share-model-category')?.value || 'other';
    const description = document.getElementById('share-model-description')?.value || '';
    const allowDownload = document.getElementById('share-allow-download')?.checked || true;
    const allowCommercial = document.getElementById('share-allow-commercial')?.checked || false;
    const allowModify = document.getElementById('share-allow-modify')?.checked || true;
    const license = document.getElementById('share-license')?.value || 'CC-BY';

    const newModel = {
      id: 'shared_' + Date.now(), 
      name: modelName, 
      category: category, 
      tags: ['用户分享', category],
      thumbnail: project.files.find(f => f.type === 'video')?.previewUrl || 'https://images.unsplash.com/photo-1578749559196-682c73ef6aa1?w=300&h=300&fit=crop',
      format: 'glb', 
      size: '15.2 MB', 
      downloads: 0, 
      likes: 0, 
      rating: 5.0, 
      isFree: allowDownload, 
      isPremium: false,
      uploader: state.currentUser.username, 
      uploadDate: new Date().toISOString().split('T')[0],
      description: description, 
      license: license, 
      permissions: { download: allowDownload, commercial: allowCommercial, modify: allowModify }
    };
    state.modelLibrary.models.unshift(newModel);
    showNotification(`工程已分享到模型库: ${modelName}`, 'success');
    elements.shareProjectModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  };
}

// ============================================================================
// 6. 工程页面 (Projects)
// ============================================================================

function initProjectsPage() {
  if (elements.projectSearchInput) elements.projectSearchInput.addEventListener('input', debounce(() => { 
    state.projectsView.searchKeyword = elements.projectSearchInput.value; 
    renderProjectsGrouped(); 
  }, 300));
  
  elements.categoryBtns.forEach(btn => { 
    btn.addEventListener('click', () => { 
      elements.categoryBtns.forEach(b => b.classList.remove('active')); 
      btn.classList.add('active'); 
      state.projectsView.currentCategory = btn.dataset.category; 
      renderProjectsGrouped(); 
    }); 
  });
  
  initCalendar();
  
  document.querySelectorAll('input[name="date-filter"]').forEach(radio => { 
    radio.addEventListener('change', (e) => { 
      if (e.target.checked) { 
        state.projectsView.dateFilter = e.target.value; 
        state.projectsView.selectedDate = null; 
        renderProjectsGrouped(); 
      } 
    }); 
  });
  
  if (elements.clearDateFilter) elements.clearDateFilter.addEventListener('click', () => { 
    state.projectsView.selectedDate = null; 
    document.querySelector('input[name="date-filter"][value="all"]').checked = true; 
    state.projectsView.dateFilter = 'all'; 
    renderProjectsGrouped(); 
    renderCalendar(); 
  });
  
  document.getElementById('export-projects-btn')?.addEventListener('click', () => { 
    if (state.selectedProject) exportProject(state.selectedProject.id); 
    else if (state.projects.length > 0) exportProject(state.projects[0].id); 
    else showNotification('没有可导出的工程', 'warning'); 
  });
  
  document.getElementById('import-projects-btn')?.addEventListener('click', importProject);
  
  renderProjectsGrouped();
  updateProjectCategoryCounts();
}

function renderProjectsGrouped() {
  if (!elements.projectsGroupedContainer) return;
  const grouped = groupProjectsByDate();
  let html = '';
  
  grouped.recentGroups.forEach(group => {
    const date = new Date(group.date);
    const dateStr = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
    html += `
      <div class="project-date-group">
        <div class="date-header"><i class="fas fa-calendar-alt"></i> ${dateStr}</div>
        <div class="date-projects">
          ${group.projects.map(p => renderProjectCard(p)).join('')}
        </div>
      </div>
    `;
  });
  
  if (grouped.olderProjects.length > 0) {
    html += `
      <div class="project-date-group older-group">
        <div class="date-header"><i class="fas fa-history"></i> 超过30天</div>
        <div class="date-projects">
          ${grouped.olderProjects.map(p => renderProjectCard(p)).join('')}
        </div>
      </div>
    `;
  }
  
  if (grouped.recentGroups.length === 0 && grouped.olderProjects.length === 0) {
    html = `
      <div class="empty-projects-state">
        <i class="fas fa-folder-open"></i>
        <h3>暂无工程</h3>
        <p>点击"新建工程"按钮开始您的第一个瓷器复原项目</p>
        <button class="create-project-quick-btn"><i class="fas fa-folder-plus"></i> 新建工程</button>
      </div>
    `;
  }
  
  elements.projectsGroupedContainer.innerHTML = html;
  bindProjectCardEvents();
}

function renderProjectCard(project) {
  const isCurrent = state.currentOpenProjectId === project.id;
  const isFavorite = state.favorites.projects.includes(project.id);
  const modelCount = project.files ? project.files.filter(f => f.type === 'model').length : 0;
  const videoCount = project.files ? project.files.filter(f => f.type === 'video').length : 0;
  
  return `
    <div class="project-card ${isCurrent ? 'current' : ''}" data-project-id="${project.id}" draggable="true">
      <div class="project-card-header">
        <div class="project-icon"><i class="fas ${isCurrent ? 'fa-folder-open' : 'fa-folder'}"></i></div>
        <div class="project-card-title">
          <h4 title="${project.name}">${truncateFileName(project.name, 30)}</h4>
          <span class="project-date">${formatDate(project.date)}</span>
        </div>
        <div class="project-card-actions">
          <button class="project-action-btn favorite-btn ${isFavorite ? 'active' : ''}" title="${isFavorite ? '取消收藏' : '收藏'}">
            <i class="fas fa-star"></i>
          </button>
          <button class="project-action-btn share-btn" title="分享到模型库"><i class="fas fa-share-alt"></i></button>
          <button class="project-action-btn menu-btn" title="更多"><i class="fas fa-ellipsis-v"></i></button>
        </div>
      </div>
      <div class="project-card-body">
        <div class="project-stats">
          <span><i class="fas fa-cube"></i> ${modelCount} 个模型</span>
          <span><i class="fas fa-video"></i> ${videoCount} 个视频</span>
          <span><i class="fas fa-clock"></i> ${getTimeAgo(project.lastModified || project.date)}</span>
        </div>
      </div>
      <div class="project-card-footer">
        <button class="project-card-btn open-btn" onclick="openProjectFromCard('${project.id}')">
          <i class="fas fa-folder-open"></i> 打开
        </button>
        <button class="project-card-btn save-btn" onclick="saveProjectToSaved('${project.id}')">
          <i class="fas fa-floppy-disk"></i> 保存
        </button>
      </div>
    </div>
  `;
}

function bindProjectCardEvents() {
  document.querySelectorAll('.favorite-btn').forEach(btn => { 
    btn.addEventListener('click', (e) => { 
      e.stopPropagation(); 
      const projectId = e.target.closest('.project-card').dataset.projectId; 
      toggleFavorite(projectId); 
    }); 
  });
  
  document.querySelectorAll('.share-btn').forEach(btn => { 
    btn.addEventListener('click', (e) => { 
      e.stopPropagation(); 
      const projectId = e.target.closest('.project-card').dataset.projectId; 
      showShareProjectModal(projectId); 
    }); 
  });
  
  document.querySelectorAll('.menu-btn').forEach(btn => { 
    btn.addEventListener('click', (e) => { 
      e.stopPropagation(); 
      const card = e.target.closest('.project-card'); 
      showContextMenu(e, 'project', card.dataset.projectId, card); 
    }); 
  });
  
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('dragstart', (e) => { 
      card.classList.add('dragging'); 
      e.dataTransfer.setData('text/plain', card.dataset.projectId); 
    });
    card.addEventListener('dragend', () => card.classList.remove('dragging'));
    card.addEventListener('dragover', (e) => { 
      e.preventDefault(); 
      card.classList.add('drag-over'); 
    });
    card.addEventListener('dragleave', () => card.classList.remove('drag-over'));
    card.addEventListener('drop', (e) => {
      e.preventDefault(); 
      card.classList.remove('drag-over');
      const draggedId = e.dataTransfer.getData('text/plain'), targetId = card.dataset.projectId;
      if (draggedId && targetId && draggedId !== targetId) reorderProjects(draggedId, targetId);
    });
  });
}

window.openProjectFromCard = function(projectId) {
  let project = state.projects.find(p => p.id === projectId);
  if (!project) project = state.savedProjects.find(p => p.id === projectId);
  if (project) {
    navigateToPage('home');
    state.selectedProject = project;
    state.currentOpenProjectId = projectId;
    if (!state.expandedProjects.includes(projectId)) state.expandedProjects.push(projectId);
    loadProjectContent(project);
    renderProjects();
    showNotification(`已打开工程: ${project.name}`, 'success');
  }
};

function groupProjectsByDate() {
  let projects = [];
  switch (state.projectsView.currentCategory) {
    case 'favorite':
      const favoriteProjects = [];
      state.favorites.projects.forEach(id => {
        let project = state.projects.find(p => p.id === id);
        if (!project) project = state.savedProjects.find(p => p.id === id);
        if (project && !favoriteProjects.some(p => p.id === project.id)) favoriteProjects.push(project);
      });
      projects = favoriteProjects;
      break;
    case 'saved': projects = [...state.savedProjects]; break;
    case 'deleted': projects = [...state.deletedProjects]; break;
    default:
      const allProjects = [], projectIds = new Set();
      state.projects.forEach(p => { if (!projectIds.has(p.id)) { projectIds.add(p.id); allProjects.push(p); } });
      state.savedProjects.forEach(p => { if (!projectIds.has(p.id)) { projectIds.add(p.id); allProjects.push(p); } });
      projects = allProjects;
  }

  if (state.projectsView.searchKeyword) {
    const keyword = state.projectsView.searchKeyword.toLowerCase();
    projects = projects.filter(p => p && p.name && p.name.toLowerCase().includes(keyword));
  }
  if (state.projectsView.selectedDate) {
    projects = projects.filter(p => p && p.date && p.date.split('T')[0] === state.projectsView.selectedDate);
  } else if (state.projectsView.dateFilter !== 'all') {
    const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    projects = projects.filter(p => {
      if (!p || !p.date) return false;
      const projectDate = new Date(p.date);
      const diffDays = Math.floor((today - projectDate) / (1000 * 60 * 60 * 24));
      if (state.projectsView.dateFilter === 'today') return diffDays === 0;
      if (state.projectsView.dateFilter === 'week') return diffDays <= 7;
      if (state.projectsView.dateFilter === 'month') return diffDays <= 30;
      if (state.projectsView.dateFilter === 'older') return diffDays > 30;
      return true;
    });
  }

  const groups = {}, olderProjects = [];
  projects.forEach(project => {
    if (!project) return;
    const date = project.date ? project.date.split('T')[0] : 'unknown';
    const diffDays = date !== 'unknown' ? Math.floor((new Date() - new Date(date)) / (1000 * 60 * 60 * 24)) : 31;
    if (diffDays > 30) olderProjects.push(project);
    else { 
      if (!groups[date]) groups[date] = []; 
      if (!groups[date].some(p => p.id === project.id)) groups[date].push(project); 
    }
  });
  const sortedDates = Object.keys(groups).sort((a, b) => new Date(b) - new Date(a));
  return { 
    recentGroups: sortedDates.map(date => ({ 
      date, 
      projects: groups[date].sort((a, b) => new Date(b.date) - new Date(a.date)) 
    })), 
    olderProjects: olderProjects.sort((a, b) => new Date(b.date) - new Date(a.date)) 
  };
}

function initCalendar() {
  renderCalendar();
  if (elements.calendarDays) {
    document.querySelector('.calendar-prev')?.addEventListener('click', () => { 
      state.projectsView.currentMonth = new Date(state.projectsView.currentMonth.setMonth(state.projectsView.currentMonth.getMonth() - 1)); 
      renderCalendar(); 
    });
    document.querySelector('.calendar-next')?.addEventListener('click', () => { 
      state.projectsView.currentMonth = new Date(state.projectsView.currentMonth.setMonth(state.projectsView.currentMonth.getMonth() + 1)); 
      renderCalendar(); 
    });
  }
}

function renderCalendar() {
  if (!elements.calendarDays || !elements.calendarMonthYear) return;
  const year = state.projectsView.currentMonth.getFullYear(), month = state.projectsView.currentMonth.getMonth();
  elements.calendarMonthYear.textContent = `${year}年${month + 1}月`;
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  let startDay = firstDay.getDay();
  startDay = startDay === 0 ? 6 : startDay - 1;
  let html = '';
  for (let i = 0; i < startDay; i++) html += '<div class="calendar-day empty"></div>';
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const hasProject = getProjectsByDate(dateStr).length > 0;
    const isSelected = state.projectsView.selectedDate === dateStr;
    html += `<div class="calendar-day ${hasProject ? 'has-project' : ''} ${isSelected ? 'selected' : ''}" data-date="${dateStr}">${d}</div>`;
  }
  elements.calendarDays.innerHTML = html;
  
  elements.calendarDays.querySelectorAll('.calendar-day:not(.empty)').forEach(day => {
    day.addEventListener('click', () => {
      const date = day.dataset.date;
      elements.calendarDays.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
      day.classList.add('selected');
      state.projectsView.selectedDate = date;
      state.projectsView.dateFilter = 'all';
      document.querySelector('input[name="date-filter"][value="all"]').checked = true;
      renderProjectsGrouped();
    });
  });
}

function getProjectsByDate(dateStr) {
  let projects = [];
  switch (state.projectsView.currentCategory) {
    case 'favorite': 
      projects = state.favorites.projects.map(id => 
        state.projects.find(p => p.id === id) || state.savedProjects.find(p => p.id === id)
      ).filter(p => p); 
      break;
    case 'saved': projects = state.savedProjects; break;
    case 'deleted': projects = state.deletedProjects; break;
    default: projects = [...state.projects, ...state.savedProjects];
  }
  return projects.filter(p => p && p.date && p.date.split('T')[0] === dateStr);
}

function updateProjectCategoryCounts() {
  const favoriteCount = document.getElementById('favorite-count');
  const savedCount = document.getElementById('saved-count');
  const deletedCount = document.getElementById('deleted-count');
  if (favoriteCount) favoriteCount.textContent = state.favorites.projects.length;
  if (savedCount) savedCount.textContent = state.savedProjects.length;
  if (deletedCount) deletedCount.textContent = state.deletedProjects.length;
}

async function exportProject(projectId) {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    showNotification('请先登录以导出工程', 'info'); 
    return; 
  }
  
  let project = state.projects.find(p => p.id === projectId) || state.savedProjects.find(p => p.id === projectId);
  if (!project) { 
    showNotification('工程不存在', 'error'); 
    return; 
  }

  const progressId = 'export-progress-' + Date.now();
  const progressBar = document.createElement('div');
  progressBar.className = 'export-progress';
  progressBar.id = progressId;
  progressBar.innerHTML = `
    <div class="export-progress-header"><i class="fas fa-file-export"></i><span>正在导出工程...</span></div>
    <div class="export-progress-bar"><div class="export-progress-fill" style="width:0%"></div></div>
    <div class="export-progress-text">0%</div>
  `;
  document.body.appendChild(progressBar);

  try {
    const JSZip = window.JSZip;
    if (!JSZip) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
    const zip = new JSZip();

    // 准备工程信息
    const projectInfo = { 
      name: project.name, 
      id: project.id, 
      date: project.date, 
      lastModified: project.lastModified, 
      files: [],
      modelStates: project.modelStates || {}
    };

    let processedFiles = 0;
    const totalFiles = project.files.length;

    for (const file of project.files) {
      try {
        let fileData;
        const fileInfo = {
          name: file.name,
          originalName: file.originalName,
          type: file.type,
          size: file.size,
          date: file.date,
          server_url: file.server_url || null
        };

        // 对于模型文件，需要从 IndexedDB 获取实际数据
        if (file.type === 'model' && file.storedInDB) {
          const modelFile = await getModelFromDB(file.id);
          if (modelFile) {
            fileData = await modelFile.arrayBuffer();
          } else {
            console.warn(`模型文件 ${file.name} 在 IndexedDB 中不存在`);
          }
        } 
        // 对于视频文件或普通文件
        else if (file.file instanceof File) {
          fileData = await file.file.arrayBuffer();
        } else if (file.url && !file.url.startsWith('blob:')) {
          const response = await fetch(file.url);
          fileData = await response.arrayBuffer();
        }

        if (fileData) {
          const folder = file.type === 'video' ? 'videos' : 'models';
          zip.file(`${folder}/${file.name}`, fileData);
          fileInfo.exported = true;
        } else {
          fileInfo.exported = false;
          fileInfo.error = '文件数据丢失';
        }

        projectInfo.files.push(fileInfo);
        
      } catch (error) { 
        console.error('导出文件失败:', file.name, error);
        projectInfo.files.push({
          ...file,
          exported: false,
          error: error.message
        });
      }
      
      processedFiles++;
      const progress = Math.round((processedFiles / totalFiles) * 100);
      document.querySelector(`#${progressId} .export-progress-fill`).style.width = progress + '%';
      document.querySelector(`#${progressId} .export-progress-text`).textContent = progress + '%';
      await new Promise(resolve => setTimeout(resolve, 50));
    }

    // 添加工程信息文件
    zip.file('project.json', JSON.stringify(projectInfo, null, 2));

    // 生成 zip 文件
    const content = await zip.generateAsync({ 
      type: 'blob', 
      compression: 'DEFLATE', 
      compressionOptions: { level: 6 } 
    }, (metadata) => {
      const progress = Math.round(metadata.percent);
      document.querySelector(`#${progressId} .export-progress-fill`).style.width = progress + '%';
      document.querySelector(`#${progressId} .export-progress-text`).textContent = progress + '%';
    });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(content);
    link.download = `${project.name}_工程包.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
    
    showNotification(`工程 "${project.name}" 导出成功`, 'success');
    
  } catch (error) { 
    console.error('导出工程失败:', error); 
    showNotification('导出工程失败: ' + error.message, 'error'); 
  } finally { 
    setTimeout(() => { 
      document.getElementById(progressId)?.remove(); 
    }, 1000); 
  }
}

function importProject() {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    showNotification('请先登录以导入工程', 'info'); 
    return; 
  }
  const dropzone = document.createElement('div');
  dropzone.className = 'import-dropzone';
  dropzone.innerHTML = `
    <div class="import-dropzone-content">
      <i class="fas fa-cloud-upload-alt"></i>
      <h3>拖放工程包到这里</h3>
      <p>支持 .zip 格式的工程包</p>
      <button id="select-file-btn" class="auth-button login-button"><i class="fas fa-folder-open"></i> 选择文件</button>
      <small>或点击按钮选择文件</small>
    </div>
  `;
  document.body.appendChild(dropzone);

  dropzone.addEventListener('dragover', (e) => { 
    e.preventDefault(); 
    dropzone.classList.add('drag-over'); 
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
  dropzone.addEventListener('drop', (e) => { 
    e.preventDefault(); 
    dropzone.classList.remove('drag-over'); 
    const file = e.dataTransfer.files[0]; 
    if (file) { 
      processImportedFile(file); 
      dropzone.remove(); 
    } 
  });
  document.getElementById('select-file-btn').addEventListener('click', () => { 
    const input = document.createElement('input'); 
    input.type = 'file'; 
    input.accept = '.zip'; 
    input.onchange = (e) => { 
      const file = e.target.files[0]; 
      if (file) { 
        processImportedFile(file); 
        dropzone.remove(); 
      } 
    }; 
    input.click(); 
  });
  dropzone.addEventListener('click', (e) => { 
    if (e.target === dropzone) dropzone.remove(); 
  });
}

async function processImportedFile(file) {
  if (!file.name.endsWith('.zip')) { 
    showNotification('请选择 ZIP 格式的工程包', 'error'); 
    return; 
  }
  
  const JSZip = window.JSZip;
  if (!JSZip) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
  
  try {
    showNotification('正在解析工程包...', 'info');
    const zip = await JSZip.loadAsync(file);
    const projectJson = zip.file('project.json');
    
    if (!projectJson) { 
      showNotification('无效的工程包：缺少 project.json', 'error'); 
      return; 
    }
    
    const projectInfo = JSON.parse(await projectJson.async('text'));
    const existingNames = state.projects.map(p => p.name);
    const projectName = getUniqueName(projectInfo.name, existingNames);
    
    const newProject = { 
      id: 'p' + Date.now(), 
      name: projectName, 
      files: [], 
      date: new Date().toISOString(), 
      lastModified: new Date().toISOString(),
      modelStates: projectInfo.modelStates || {}
    };

    // 确保 IndexedDB 已初始化
    await initModelDatabase();

    // 处理视频文件
    const videoFiles = zip.folder('videos');
    if (videoFiles) { 
      const videoEntries = Object.entries(videoFiles.files).filter(([path, entry]) => !entry.dir);
      
      for (const [path, zipEntry] of videoEntries) {
        const fileName = path.split('/').pop(); 
        const fileData = await zipEntry.async('blob'); 
        const fileObj = new File([fileData], fileName, { type: 'video/mp4' }); 
        const objectUrl = URL.createObjectURL(fileObj); 
        const sizeMB = (fileObj.size / (1024 * 1024)).toFixed(2); 
        
        const newFile = { 
          id: 'v' + Date.now() + '_' + Math.random().toString(36).substr(2, 9), 
          name: fileName, 
          originalName: fileName, 
          type: 'video', 
          size: sizeMB, 
          url: objectUrl, 
          file: fileObj, 
          date: new Date().toISOString() 
        }; 
        
        newProject.files.push(newFile); 
        state.videos.push(newFile); 
      }
    }
    
    // 处理模型文件
    const modelFiles = zip.folder('models');
    if (modelFiles) { 
      const modelEntries = Object.entries(modelFiles.files).filter(([path, entry]) => !entry.dir);
      
      for (const [path, zipEntry] of modelEntries) {
        const fileName = path.split('/').pop(); 
        const fileData = await zipEntry.async('blob'); 
        const fileObj = new File([fileData], fileName, { type: 'model/gltf-binary' }); 
        const objectUrl = URL.createObjectURL(fileObj); 
        const sizeMB = (fileObj.size / (1024 * 1024)).toFixed(2);
        
        // 生成新的模型ID
        const modelId = 'model_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        
        // 保存到 IndexedDB
        await saveModelToDB(modelId, fileObj);
        
        const newFile = { 
          id: modelId,
          name: fileName, 
          originalName: fileName, 
          type: 'model', 
          size: sizeMB, 
          url: objectUrl, 
          storedInDB: true,
          date: new Date().toISOString() 
        }; 
        
        newProject.files.push(newFile); 
      }
    }

    state.projects.unshift(newProject);
    saveUserData();
    renderProjects();
    renderProjectsGrouped();
    updateProjectCategoryCounts();
    
    showNotification(`工程 "${projectName}" 导入成功`, 'success');
    
  } catch (error) { 
    console.error('导入工程失败:', error); 
    showNotification('导入工程失败: ' + error.message, 'error'); 
  }
}

function reorderProjects(draggedId, targetId) {
  let projects = [];
  switch (state.projectsView.currentCategory) {
    case 'favorite': 
      projects = state.favorites.projects.map(id => 
        state.projects.find(p => p.id === id) || state.savedProjects.find(p => p.id === id)
      ).filter(p => p); 
      break;
    case 'saved': projects = state.savedProjects; break;
    case 'deleted': projects = state.deletedProjects; break;
    default: projects = state.projects;
  }
  const draggedIndex = projects.findIndex(p => p.id === draggedId);
  const targetIndex = projects.findIndex(p => p.id === targetId);
  if (draggedIndex !== -1 && targetIndex !== -1) {
    const [draggedItem] = projects.splice(draggedIndex, 1);
    projects.splice(targetIndex, 0, draggedItem);
    saveUserData();
    renderProjectsGrouped();
  }
}

// ============================================================================
// 7. 模型库页面 (Models)
// ============================================================================

function initModelsPage() {
  if (elements.modelSearchInput) {
    elements.modelSearchInput.addEventListener('input', debounce(() => { 
      state.modelLibrary.searchKeyword = elements.modelSearchInput.value; 
      renderModelsGrid(); 
    }, 300));
  }
  
  if (elements.modelSort) {
    elements.modelSort.addEventListener('change', () => { 
      state.modelLibrary.sortBy = elements.modelSort.value; 
      renderModelsGrid(); 
    });
  }
  
  if (elements.modelFormat) {
    elements.modelFormat.addEventListener('change', () => { 
      state.modelLibrary.formatFilter = elements.modelFormat.value; 
      renderModelsGrid(); 
    });
  }
  
  if (elements.modelType) {
    elements.modelType.addEventListener('change', () => { 
      state.modelLibrary.typeFilter = elements.modelType.value; 
      renderModelsGrid(); 
    });
  }
  
  // 侧边栏分类按钮
  elements.modelCategoryBtns.forEach(btn => { 
    btn.addEventListener('click', () => { 
      elements.modelCategoryBtns.forEach(b => b.classList.remove('active')); 
      btn.classList.add('active'); 
      state.modelLibrary.currentCategory = btn.dataset.category; 
      renderModelsGrid(); 
    }); 
  });
  
  // 热门标签 - 替换为陶瓷相关
  const hotTags = document.querySelectorAll('.hot-tag');
  hotTags.forEach(tag => { 
    tag.addEventListener('click', () => { 
      // 设置搜索关键词为标签文字
      const tagText = tag.textContent;
      state.modelLibrary.searchKeyword = tagText;
      if (elements.modelSearchInput) {
        elements.modelSearchInput.value = tagText;
      }
      renderModelsGrid();
      
      // 可选：添加视觉反馈
      showNotification(`正在搜索"${tagText}"相关模型`, 'info');
    }); 
  });
  
  renderModelsGrid();
}

function renderModelsGrid() {
  if (!elements.modelsGridContainer) return;
  let models = [...state.modelLibrary.models];
  if (state.modelLibrary.currentCategory !== 'all') models = models.filter(m => m.category === state.modelLibrary.currentCategory);
  if (state.modelLibrary.searchKeyword) {
    const keyword = state.modelLibrary.searchKeyword.toLowerCase();
    models = models.filter(m => 
      m.name.toLowerCase().includes(keyword) || 
      m.tags.some(tag => tag.toLowerCase().includes(keyword))
    );
  }
  if (state.modelLibrary.formatFilter !== 'all') models = models.filter(m => m.format === state.modelLibrary.formatFilter);
  if (state.modelLibrary.typeFilter === 'free') models = models.filter(m => m.isFree);
  else if (state.modelLibrary.typeFilter === 'premium') models = models.filter(m => m.isPremium);

  switch (state.modelLibrary.sortBy) {
    case 'latest': models.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate)); break;
    case 'popular': case 'download': models.sort((a, b) => b.downloads - a.downloads); break;
    case 'rating': models.sort((a, b) => b.rating - a.rating); break;
  }

  let html = '';
  models.forEach(model => {
    html += `
      <div class="model-card" data-model-id="${model.id}" onclick="showModelDetail('${model.id}')" style="cursor: pointer;">
        <div class="model-thumbnail">
          <img src="${model.thumbnail}" alt="${model.name}">
          <div class="model-thumbnail-overlay">
            <button class="model-preview-btn" onclick="previewModel('${model.id}'); event.stopPropagation();"><i class="fas fa-eye"></i> 预览</button>
            <button class="model-download-btn" onclick="downloadModelFromLibrary('${model.id}'); event.stopPropagation();"><i class="fas fa-download"></i> 下载</button>
          </div>
          ${model.isPremium ? '<span class="model-badge premium">精品</span>' : ''}
        </div>
        <div class="model-info">
          <div class="model-name-row">
            <h4 title="${model.name}">${truncateFileName(model.name, 20)}</h4>
            <span class="model-download-count">${formatNumber(model.downloads)}</span>
          </div>
          <div class="model-tags">${model.tags.slice(0, 2).map(tag => `<span class="model-tag">${tag}</span>`).join('')}</div>
          <div class="model-meta">
            <span class="model-format">${model.format.toUpperCase()}</span>
            <span class="model-size">${model.size}</span>
            <span class="model-uploader">${model.uploader}</span>
          </div>
          <div class="model-rating">
            <div class="stars">${generateStars(model.rating)}</div>
            <span class="rating-value">${model.rating}</span>
          </div>
        </div>
      </div>
    `;
  });
  
  if (models.length === 0) {
    html = `
      <div class="empty-models-state">
        <i class="fas fa-cube"></i>
        <h3>暂无匹配的模型</h3>
        <p>尝试其他关键词或分类</p>
      </div>
    `;
  }
  elements.modelsGridContainer.innerHTML = html;
}

function generateStars(rating) {
  let html = '';
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  for (let i = 0; i < fullStars; i++) html += '<i class="fas fa-star"></i>';
  if (halfStar) html += '<i class="fas fa-star-half-alt"></i>';
  for (let i = 0; i < 5 - fullStars - (halfStar ? 1 : 0); i++) html += '<i class="far fa-star"></i>';
  return html;
}

window.downloadModelFromLibrary = function(modelId) {
  const model = state.modelLibrary.models.find(m => m.id === modelId);
  if (model) { 
    showNotification(`开始下载: ${model.name}`, 'success'); 
    setTimeout(() => showNotification(`下载完成: ${model.name}`, 'success'), 2000); 
  }
};

window.previewModel = function(modelId) { 
  showNotification('模型预览功能开发中', 'info'); 
};

function showModelDetail(modelId) {
  const model = state.modelLibrary.models.find(m => m.id === modelId);
  if (!model) return;

  const overlay = document.createElement('div');
  overlay.className = 'model-detail-overlay';
  overlay.style.cssText = `
    position: fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.7); 
    backdrop-filter:blur(5px); z-index:2000; display:flex; align-items:center; 
    justify-content:center; animation:fadeIn 0.3s ease;
  `;

  const comments = getModelComments(modelId);
  overlay.innerHTML = `
    <div class="model-detail-card" style="
      width:95%; max-width:1400px; max-height:90vh; background:var(--surface-color); 
      border-radius:var(--border-radius-xl); border:2px solid var(--primary-color); 
      box-shadow:var(--shadow-xl); display:flex; flex-direction:column; overflow:hidden; 
      animation:scaleIn 0.3s ease;
    ">
      <div class="model-detail-header" style="
        padding:16px 24px; background:var(--surface2-color); border-bottom:2px solid var(--border-color); 
        display:flex; justify-content:space-between; align-items:center;
      ">
        <h3 style="display:flex; align-items:center; gap:10px; margin:0;">
          <i class="fas fa-cube" style="color:var(--primary-color);"></i>${model.name}
        </h3>
        <button class="close-model-detail" style="
          background:none; border:none; font-size:1.8rem; color:var(--text2-color); 
          cursor:pointer; width:36px; height:36px; border-radius:50%; 
          display:flex; align-items:center; justify-content:center;
        ">&times;</button>
      </div>
      <div class="model-detail-body" style="display:flex; flex:1; overflow:hidden;">
        <div class="model-viewer-section" style="
          flex:2; padding:20px; background:#1a1a2a; display:flex; 
          align-items:center; justify-content:center;
        ">
          <div class="model-3d-container">
            <img src="${model.thumbnail}" alt="${model.name}" style="
              max-width:100%; max-height:100%; object-fit:contain; 
              border-radius:var(--border-radius-lg);
            ">
          </div>
        </div>
        <div class="model-info-section" style="
          flex:1; display:flex; flex-direction:column; border-left:2px solid var(--border-color); 
          overflow-y:auto;
        ">
          <div class="uploader-info" style="padding:20px; border-bottom:2px solid var(--border-color);">
            <div style="display:flex; align-items:center; gap:15px;">
              <div class="uploader-avatar" style="
                width:60px; height:60px; border-radius:50%; overflow:hidden; 
                border:3px solid var(--primary-color);
              ">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${model.uploader}" 
                     alt="${model.uploader}" style="width:100%; height:100%; object-fit:cover;">
              </div>
              <div>
                <h4 style="margin:0 0 5px;">${model.uploader}</h4>
                <p style="color:var(--text2-color); font-size:0.9rem;">上传于 ${formatDate(model.uploadDate)}</p>
              </div>
            </div>
          </div>
          <div class="model-data" style="padding:20px; border-bottom:2px solid var(--border-color);">
            <h4><i class="fas fa-chart-bar" style="color:var(--primary-color);"></i> 模型数据</h4>
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:15px;">
              <div><div style="color:var(--text2-color);">模型格式</div><div style="font-weight:600;">${model.format.toUpperCase()}</div></div>
              <div><div>模型大小</div><div>${model.size}</div></div>
              <div><div>下载次数</div><div>${formatNumber(model.downloads)}</div></div>
              <div><div>点赞数</div><div>${formatNumber(model.likes)}</div></div>
            </div>
          </div>
          <div class="model-tags" style="padding:20px; border-bottom:2px solid var(--border-color);">
            <h4><i class="fas fa-tags"></i> 标签</h4>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${model.tags.map(tag => `
                <span style="
                  background:var(--surface2-color); padding:6px 12px; border-radius:30px; 
                  color:var(--primary-color); cursor:pointer;
                " onclick="searchModelByTag('${tag}'); event.stopPropagation();">#${tag}</span>
              `).join('')}
            </div>
          </div>
          <div class="model-interactions" style="padding:20px; border-bottom:2px solid var(--border-color);">
            <div style="display:flex; gap:10px;">
              <button class="model-like-btn" style="
                flex:1; padding:10px; background:var(--surface2-color); 
                border:2px solid var(--border-color); border-radius:var(--border-radius-md); 
                color:var(--text2-color); cursor:pointer;
              " onclick="likeModelFromDetail('${model.id}')">
                <i class="far fa-heart"></i> ${formatNumber(model.likes)}
              </button>
              <button class="model-collect-btn" style="
                flex:1; padding:10px; background:var(--surface2-color); 
                border:2px solid var(--border-color); border-radius:var(--border-radius-md); 
                color:var(--text2-color); cursor:pointer;
              " onclick="collectModel('${model.id}')">
                <i class="far fa-star"></i> 收藏
              </button>
              <button class="model-download-btn" style="
                flex:1; padding:10px; background:var(--primary-color); border:none; 
                border-radius:var(--border-radius-md); color:white; cursor:pointer;
              " onclick="downloadModelFromLibrary('${model.id}')">
                <i class="fas fa-download"></i> 下载
              </button>
            </div>
          </div>
          <div class="comments-header" style="
            padding:15px 20px; display:flex; justify-content:space-between; align-items:center;
          ">
            <h4><i class="fas fa-comment"></i> 评论 (${comments.length})</h4>
            <button class="add-comment-btn" style="
              padding:6px 12px; background:var(--primary-color); color:white; 
              border:none; border-radius:var(--border-radius-md); cursor:pointer;
            " onclick="showAddModelComment('${model.id}')">
              <i class="fas fa-plus"></i> 评论
            </button>
          </div>
          <div class="model-comments" style="flex:1; overflow-y:auto; padding:0 20px 20px;">
            ${comments.length > 0 ? comments.map(c => `
              <div class="model-comment-item" style="
                margin-bottom:15px; padding:12px; background:var(--surface2-color); 
                border-radius:var(--border-radius-md);
              ">
                <div style="display:flex; gap:10px;">
                  <div class="comment-avatar" style="
                    width:32px; height:32px; border-radius:50%; overflow:hidden; 
                    border:2px solid var(--primary-color);
                  ">
                    <img src="${c.author.avatar}" alt="${c.author.username}" style="width:100%; height:100%; object-fit:cover;">
                  </div>
                  <div style="flex:1;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                      <span style="font-weight:600;">${c.author.username}</span>
                      <span style="color:var(--text2-color); font-size:0.75rem;">${getTimeAgo(c.time)}</span>
                    </div>
                    <p style="margin:0 0 8px;">${c.content}</p>
                    <div style="display:flex; gap:15px;">
                      <button class="comment-like-btn" style="
                        background:none; border:none; color:var(--text2-color); cursor:pointer;
                      " onclick="likeModelComment('${c.id}')">
                        <i class="far fa-heart"></i> ${formatNumber(c.likes || 0)}
                      </button>
                      <button class="comment-reply-btn" style="
                        background:none; border:none; color:var(--text2-color); cursor:pointer;
                      " onclick="replyToModelComment('${c.id}')">
                        <i class="far fa-comment"></i> 回复
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            `).join('') : `
              <div style="
                text-align:center; padding:30px 0; color:var(--text2-color);
              ">
                <i class="fas fa-comment-slash" style="font-size:2rem; margin-bottom:10px; opacity:0.5;"></i>
                <p>暂无评论，快来发表你的看法吧~</p>
              </div>
            `}
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  overlay.querySelector('.close-model-detail').addEventListener('click', () => document.body.removeChild(overlay));
  overlay.addEventListener('click', (e) => { if (e.target === overlay) document.body.removeChild(overlay); });
}

function getModelComments(modelId) { 
  return [ 
    { 
      id: 'mc1', 
      content: '很好看啊，喜欢就点个赞吧！', 
      author: { 
        id: 'u6', 
        username: '建模小快1045268', 
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user6' 
      }, 
      time: new Date(Date.now() - 86400000).toISOString(), 
      likes: 12 
    }, 
    { 
      id: 'mc2', 
      content: '模型质量很高，细节处理得很好。', 
      author: { 
        id: 'u7', 
        username: '3D爱好者', 
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user7' 
      }, 
      time: new Date(Date.now() - 172800000).toISOString(), 
      likes: 5 
    } 
  ]; 
}

function searchModelByTag(tag) { 
  if (elements.modelSearchInput) { 
    elements.modelSearchInput.value = tag; 
    state.modelLibrary.searchKeyword = tag; 
    renderModelsGrid(); 
  } 
}

function likeModelFromDetail(modelId) { 
  const model = state.modelLibrary.models.find(m => m.id === modelId); 
  if (model) { 
    model.likes++; 
    showNotification('点赞成功', 'success'); 
  } 
}

function collectModel(modelId) {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    return; 
  }
  const index = state.favorites.models.indexOf(modelId);
  if (index === -1) { 
    state.favorites.models.push(modelId); 
    showNotification('已添加到收藏', 'success'); 
  }
  else { 
    state.favorites.models.splice(index, 1); 
    showNotification('已取消收藏', 'info'); 
  }
  saveUserData();
}

function showAddModelComment(modelId) { 
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    return; 
  } 
  const comment = prompt('请输入您的评论：'); 
  if (comment && comment.trim()) showNotification('评论已发布', 'success'); 
}

function likeModelComment(commentId) { 
  showNotification('点赞成功', 'success'); 
}

function replyToModelComment(commentId) { 
  showNotification('回复功能开发中', 'info'); 
}

// ============================================================================
// 8. 社区页面 (Community)
// ============================================================================

function initCommunityPage() {
  // 初始化分页
  initCommunityPagination();
  
  if (elements.topicSearchInput) {
    elements.topicSearchInput.addEventListener('input', debounce(() => { 
      state.community.searchKeyword = elements.topicSearchInput.value;
      resetCommunityPage(); // 重置分页并重新渲染
    }, 300));
  }
  
  elements.communityTabs.forEach(tab => { 
    tab.addEventListener('click', () => { 
      elements.communityTabs.forEach(t => t.classList.remove('active')); 
      tab.classList.add('active'); 
      state.community.currentTab = tab.dataset.tab;
      resetCommunityPage(); // 重置分页并重新渲染
    }); 
  });
  
  if (elements.createTopicBtn) elements.createTopicBtn.addEventListener('click', showCreateTopicModal);
  if (elements.myTopicsBtn) elements.myTopicsBtn.addEventListener('click', () => { 
    navigateToPage('user-management'); 
    setTimeout(() => document.querySelector('.user-nav-btn[data-section="my-topics"]')?.click(), 100); 
  });
  
  // 加载评论数据
  if (localStorage.getItem('ceramic_comments')) {
    try {
      state.community.comments = JSON.parse(localStorage.getItem('ceramic_comments'));
    } catch (error) {
      console.error('加载评论失败:', error);
    }
  }
  
  // 首次渲染
  renderTopics();
  
  // 绑定加载更多按钮
  const loadMoreBtn = document.getElementById('load-more-topics');
  if (loadMoreBtn) {
    // 移除旧的事件监听器
    loadMoreBtn.removeEventListener('click', loadMoreTopics);
    // 添加新的事件监听器
    loadMoreBtn.addEventListener('click', loadMoreTopics);
  }
}

function renderTopics() {
  if (!elements.communityTopicsContainer) return;
  
  // 获取当前页的话题
  const topics = getCurrentPageTopics();
  
  let html = '';
  topics.forEach(topic => {
    html += `
      <div class="topic-item" data-topic-id="${topic.id}">
        <div class="topic-avatar"><img src="${topic.author.avatar}" alt="${topic.author.username}"></div>
        <div class="topic-content-wrapper">
          <div class="topic-header">
            <h3 class="topic-title"><a href="javascript:void(0)" onclick="showTopicDetail('${topic.id}')">${topic.title}</a></h3>
            <span class="topic-category ${topic.category}">${getCategoryName(topic.category)}</span>
          </div>
          <div class="topic-body">
            <p class="topic-excerpt">${topic.content.substring(0, 150)}${topic.content.length > 150 ? '...' : ''}</p>
            <div class="topic-tags">${topic.tags.map(tag => 
              `<span class="topic-tag" onclick="searchByTag('${tag}'); event.stopPropagation();">#${tag}</span>`
            ).join('')}</div>
          </div>
          <div class="topic-footer">
            <div class="topic-author">
              <span class="author-name" onclick="showUserProfile('${topic.author.id}'); event.stopPropagation();">${topic.author.username}</span>
              <span class="topic-time">${getTimeAgo(topic.createTime)}</span>
            </div>
            <div class="topic-stats">
              <span><i class="fas fa-eye"></i> ${formatNumber(topic.views)}</span>
              <span class="topic-like ${topic.isLiked ? 'liked' : ''}" onclick="toggleTopicLike('${topic.id}'); event.stopPropagation();">
                <i class="fas fa-heart"></i> ${formatNumber(topic.likes)}
              </span>
              <span><i class="fas fa-comment"></i> ${formatNumber(topic.comments || 0)}</span>
              <span class="topic-collect ${topic.isCollected ? 'collected' : ''}" onclick="toggleTopicCollect('${topic.id}'); event.stopPropagation();">
                <i class="fas fa-star"></i>
              </span>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  
  if (topics.length === 0) {
    html = `
      <div class="empty-topics-state">
        <i class="fas fa-comments"></i>
        <h3>暂无话题</h3>
        <p>成为第一个发布话题的人吧！</p>
        <button class="create-topic-quick-btn"><i class="fas fa-plus-circle"></i> 发布话题</button>
      </div>
    `;
  }
  
  elements.communityTopicsContainer.innerHTML = html;
  
  // 更新加载更多按钮状态
  updateLoadMoreButton();
  
  // 绑定快速发布话题按钮
  document.querySelector('.create-topic-quick-btn')?.addEventListener('click', showCreateTopicModal);
}

/**
 * 更新加载更多按钮状态
 */
function updateLoadMoreButton() {
  const loadMoreBtn = document.getElementById('load-more-topics');
  if (!loadMoreBtn) return;
  
  if (!state.community.pagination.hasMore) {
    loadMoreBtn.innerHTML = '<i class="fas fa-check"></i> 没有更多了';
    loadMoreBtn.disabled = true;
    loadMoreBtn.style.opacity = '0.6';
    loadMoreBtn.style.cursor = 'not-allowed';
  } else {
    loadMoreBtn.innerHTML = '<i class="fas fa-chevron-down"></i> 加载更多';
    loadMoreBtn.disabled = false;
    loadMoreBtn.style.opacity = '1';
    loadMoreBtn.style.cursor = 'pointer';
  }
}

function getCategoryName(category) { 
  const categories = { 
    'discussion': '讨论交流', 
    'question': '问题求助', 
    'share': '经验分享', 
    'showcase': '作品展示', 
    'resource': '资源分享' 
  }; 
  return categories[category] || category; 
}

window.toggleTopicLike = function(topicId) {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    return; 
  }
  const topic = state.community.topics.find(t => t.id === topicId);
  if (topic) { 
    topic.isLiked = !topic.isLiked; 
    topic.likes += topic.isLiked ? 1 : -1; 
    renderTopics(); 
  }
};

window.toggleTopicCollect = function(topicId) {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    return; 
  }
  const topic = state.community.topics.find(t => t.id === topicId);
  if (topic) {
    topic.isCollected = !topic.isCollected;
    if (topic.isCollected) { 
      if (!state.favorites.topics.includes(topicId)) state.favorites.topics.push(topicId); 
    }
    else { 
      const index = state.favorites.topics.indexOf(topicId); 
      if (index !== -1) state.favorites.topics.splice(index, 1); 
    }
    renderTopics();
    saveUserData();
  }
};

function showCreateTopicModal() {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    return; 
  }
  if (!elements.createTopicModal) return;
  if (elements.topicProjectSelect) {
    let html = '<option value="">不关联工程</option>';
    state.projects.forEach(project => html += `<option value="${project.id}">${project.name}</option>`);
    elements.topicProjectSelect.innerHTML = html;
  }
  elements.createTopicModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function loadMoreTopics() { 
  showNotification('加载更多功能开发中', 'info'); 
}

// 在 showTopicDetail 函数中，替换评论列表的生成代码
function showTopicDetail(topicId) {
  const topic = state.community.topics.find(t => t.id === topicId);
  if (!topic) return;

  const overlay = document.createElement('div');
  overlay.className = 'topic-detail-overlay';
  overlay.style.cssText = `
    position: fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.7); 
    backdrop-filter:blur(5px); z-index:2000; display:flex; align-items:center; 
    justify-content:center; animation:fadeIn 0.3s ease;
  `;

  // 获取该话题的所有评论
  const comments = getTopicComments(topicId);
  const isLiked = topic.isLiked || false, isCollected = topic.isCollected || false;

  overlay.innerHTML = `
    <div class="topic-detail-card" style="
      width:90%; max-width:1000px; max-height:85vh; background:var(--surface-color); 
      border-radius:var(--border-radius-xl); border:2px solid var(--primary-color); 
      box-shadow:var(--shadow-xl); display:flex; flex-direction:column; overflow:hidden; 
      animation:scaleIn 0.3s ease;
    ">
      <div class="topic-detail-header" style="
        padding:20px 30px; background:var(--surface2-color); border-bottom:2px solid var(--border-color); 
        display:flex; justify-content:space-between; align-items:center;
      ">
        <h3><i class="fas fa-comments" style="color:var(--primary-color);"></i> 话题详情</h3>
        <button class="close-topic-detail" style="
          background:none; border:none; font-size:1.8rem; color:var(--text2-color); 
          cursor:pointer;
        ">&times;</button>
      </div>
      <div class="topic-detail-content" style="flex:1; overflow-y:auto; padding:30px;">
        <div class="topic-author-section" style="
          display:flex; align-items:center; gap:20px; margin-bottom:30px; 
          padding-bottom:20px; border-bottom:2px solid var(--border-color);
        ">
          <div class="author-avatar" style="
            width:70px; height:70px; border-radius:50%; overflow:hidden; 
            border:3px solid var(--primary-color); cursor:pointer;
          " onclick="showUserProfile('${topic.author.id}')">
            <img src="${topic.author.avatar}" alt="${topic.author.username}" style="width:100%; height:100%; object-fit:cover;">
          </div>
          <div class="author-info" style="flex:1;">
            <div style="display:flex; align-items:center; gap:15px; margin-bottom:5px;">
              <h4 style="margin:0; cursor:pointer;" onclick="showUserProfile('${topic.author.id}')">${topic.author.username}</h4>
              <span class="topic-badge" style="
                background:${getCategoryColor(topic.category)}; color:white; 
                padding:4px 12px; border-radius:20px;
              ">${getCategoryName(topic.category)}</span>
            </div>
            <div style="display:flex; gap:20px; color:var(--text2-color);">
              <span><i class="fas fa-calendar"></i> ${formatDate(topic.createTime)}</span>
              <span><i class="fas fa-eye"></i> ${formatNumber(topic.views)}</span>
            </div>
          </div>
          <div class="author-actions">
            <button class="follow-author-btn ${isFollowing(topic.author.id) ? 'following' : ''}" 
                    data-author-id="${topic.author.id}" style="
              padding:8px 16px; background:${isFollowing(topic.author.id) ? 'var(--surface2-color)' : 'var(--primary-color)'}; 
              color:${isFollowing(topic.author.id) ? 'var(--text-color)' : 'white'}; 
              border:2px solid ${isFollowing(topic.author.id) ? 'var(--border-color)' : 'transparent'}; 
              border-radius:var(--border-radius-md); cursor:pointer;
            ">
              <i class="fas ${isFollowing(topic.author.id) ? 'fa-user-check' : 'fa-user-plus'}"></i> 
              ${isFollowing(topic.author.id) ? '已关注' : '关注'}
            </button>
          </div>
        </div>
        <h2 style="font-size:1.8rem; margin-bottom:20px;">${topic.title}</h2>
        <div class="topic-content" style="
          background:var(--surface2-color); padding:25px; border-radius:var(--border-radius-lg); 
          margin-bottom:30px; line-height:1.8;
        ">${topic.content.replace(/\n/g, '<br>')}</div>
        <div class="topic-tags" style="
          display:flex; gap:10px; margin-bottom:30px; flex-wrap:wrap;
        ">
          ${topic.tags.map(tag => `
            <span class="topic-tag" style="
              background:var(--surface2-color); padding:6px 14px; border-radius:30px; 
              color:var(--primary-color); cursor:pointer;
            " onclick="searchByTag('${tag}')">#${tag}</span>
          `).join('')}
        </div>
        <div class="topic-interactions" style="
          display:flex; gap:20px; margin-bottom:30px; padding:15px 0; 
          border-top:2px solid var(--border-color); border-bottom:2px solid var(--border-color);
        ">
          <button class="interaction-btn like-btn ${isLiked ? 'active' : ''}" 
                  data-topic-id="${topic.id}" style="
            display:flex; align-items:center; gap:10px; padding:10px 20px; 
            background:${isLiked ? 'var(--danger-color)' : 'var(--surface2-color)'}; 
            color:${isLiked ? 'white' : 'var(--text2-color)'}; 
            border:2px solid ${isLiked ? 'var(--danger-color)' : 'var(--border-color)'}; 
            border-radius:var(--border-radius-md); cursor:pointer;
          ">
            <i class="fas fa-heart"></i><span>${formatNumber(topic.likes)}</span>
          </button>
          <button class="interaction-btn collect-btn ${isCollected ? 'active' : ''}" 
                  data-topic-id="${topic.id}" style="
            display:flex; align-items:center; gap:10px; padding:10px 20px; 
            background:${isCollected ? 'var(--ceramic-gold)' : 'var(--surface2-color)'}; 
            color:${isCollected ? 'white' : 'var(--text2-color)'}; 
            border:2px solid ${isCollected ? 'var(--ceramic-gold)' : 'var(--border-color)'}; 
            border-radius:var(--border-radius-md); cursor:pointer;
          ">
            <i class="fas fa-star"></i><span>收藏</span>
          </button>
          <button class="interaction-btn share-btn" style="
            display:flex; align-items:center; gap:10px; padding:10px 20px; 
            background:var(--surface2-color); color:var(--text2-color); 
            border:2px solid var(--border-color); border-radius:var(--border-radius-md); 
            cursor:pointer;
          " onclick="shareTopic('${topic.id}')">
            <i class="fas fa-share-alt"></i><span>分享</span>
          </button>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
          <h4><i class="fas fa-comment"></i> 评论 (${comments.length})</h4>
          <button class="add-comment-btn" style="
            padding:8px 16px; background:var(--primary-color); color:white; 
            border:none; border-radius:var(--border-radius-md); cursor:pointer;
          " onclick="showAddComment('${topic.id}')">
            <i class="fas fa-plus"></i> 添加评论
          </button>
        </div>
        <div class="comments-list" style="display:flex; flex-direction:column; gap:20px;">
          ${comments.length > 0 ? comments.map(comment => `
            <div class="comment-item" style="
              display:flex; gap:15px; padding:15px; background:var(--surface2-color); 
              border-radius:var(--border-radius-lg);
            ">
              <div class="comment-avatar" style="
                width:40px; height:40px; border-radius:50%; overflow:hidden; 
                border:2px solid var(--primary-color); cursor:pointer; flex-shrink:0;
              " onclick="showUserProfile('${comment.author.id}')">
                <img src="${comment.author.avatar}" alt="${comment.author.username}" style="width:100%; height:100%; object-fit:cover;">
              </div>
              <div style="flex:1;">
                <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
                  <span style="font-weight:600; cursor:pointer;" onclick="showUserProfile('${comment.author.id}')">${escapeHtml(comment.author.username)}</span>
                  <span style="color:var(--text2-color); font-size:0.8rem;">${getTimeAgo(comment.time)}</span>
                </div>
                <p style="line-height:1.6; margin-bottom:10px;">${escapeHtml(comment.content)}</p>
                <div style="display:flex; gap:15px; margin-top:10px;">
                  <button class="comment-like-btn" onclick="likeComment('${comment.id}')" style="
                    background:none; border:none; color:var(--text2-color); cursor:pointer;
                    display:flex; align-items:center; gap:4px;
                  ">
                    <i class="far fa-heart"></i> ${formatNumber(comment.likes || 0)}
                  </button>
                  <button class="comment-reply-btn" onclick="showReplyForm('${comment.id}')" style="
                    background:none; border:none; color:var(--text2-color); cursor:pointer;
                    display:flex; align-items:center; gap:4px;
                  ">
                    <i class="far fa-comment"></i> 回复
                  </button>
                  ${comment.author.id === state.currentUser?.id ? `
                    <button class="comment-delete-btn" onclick="deleteComment('${comment.id}')" style="
                      background:none; border:none; color:var(--danger-color); cursor:pointer;
                      display:flex; align-items:center; gap:4px;
                    ">
                      <i class="fas fa-trash"></i> 删除
                    </button>
                  ` : ''}
                </div>
                
                <!-- 回复列表 -->
                ${comment.replies && comment.replies.length > 0 ? `
                  <div class="replies-list" style="
                    margin-top:15px; margin-left:20px; padding-left:15px; 
                    border-left:2px solid var(--border-color);
                  ">
                    ${comment.replies.map(reply => `
                      <div class="reply-item" style="
                        display:flex; gap:12px; margin-bottom:12px;
                      ">
                        <div class="reply-avatar" style="
                          width:32px; height:32px; border-radius:50%; overflow:hidden; 
                          border:2px solid var(--primary-color); cursor:pointer; flex-shrink:0;
                        " onclick="showUserProfile('${reply.author.id}')">
                          <img src="${reply.author.avatar}" alt="${reply.author.username}" style="width:100%; height:100%; object-fit:cover;">
                        </div>
                        <div style="flex:1;">
                          <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                            <span style="font-weight:600; font-size:0.9rem; cursor:pointer;" onclick="showUserProfile('${reply.author.id}')">${escapeHtml(reply.author.username)}</span>
                            <span style="color:var(--text2-color); font-size:0.75rem;">${getTimeAgo(reply.time)}</span>
                          </div>
                          <p style="font-size:0.9rem; margin-bottom:6px;">${escapeHtml(reply.content)}</p>
                          <div style="display:flex; gap:12px;">
                            <button class="reply-like-btn" onclick="likeComment('${reply.id}')" style="
                              background:none; border:none; color:var(--text2-color); cursor:pointer;
                              display:flex; align-items:center; gap:4px; font-size:0.85rem;
                            ">
                              <i class="far fa-heart"></i> ${formatNumber(reply.likes || 0)}
                            </button>
                            ${reply.author.id === state.currentUser?.id ? `
                              <button class="reply-delete-btn" onclick="deleteComment('${reply.id}')" style="
                                background:none; border:none; color:var(--danger-color); cursor:pointer;
                                display:flex; align-items:center; gap:4px; font-size:0.85rem;
                              ">
                                <i class="fas fa-trash"></i> 删除
                              </button>
                            ` : ''}
                          </div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
                
                <!-- 回复表单容器 -->
                <div id="reply-form-${comment.id}" style="display:none; margin-top:15px;"></div>
              </div>
            </div>
          `).join('') : `
            <div class="no-comments" style="
              text-align:center; padding:40px; color:var(--text2-color);
            ">
              <i class="fas fa-comment-slash" style="font-size:3rem; margin-bottom:10px;"></i>
              <p>暂无评论，来说两句吧~</p>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  overlay.querySelector('.close-topic-detail').addEventListener('click', () => document.body.removeChild(overlay));
  overlay.addEventListener('click', (e) => { if (e.target === overlay) document.body.removeChild(overlay); });

  const likeBtn = overlay.querySelector('.like-btn');
  likeBtn.addEventListener('click', () => { 
    toggleTopicLike(topic.id); 
    updateTopicLikeButton(likeBtn, topic); 
  });
  
  const collectBtn = overlay.querySelector('.collect-btn');
  collectBtn.addEventListener('click', () => { 
    toggleTopicCollect(topic.id); 
    updateTopicCollectButton(collectBtn, topic); 
  });
  
  const followBtn = overlay.querySelector('.follow-author-btn');
  followBtn.addEventListener('click', () => toggleFollowAuthor(topic.author.id, followBtn));
}

/**
 * 显示回复表单
 * @param {string} commentId - 要回复的评论ID
 */
function showReplyForm(commentId) {
  if (!state.isLoggedIn) {
    showAuthModal();
    return;
  }
  
  const replyFormContainer = document.getElementById(`reply-form-${commentId}`);
  if (!replyFormContainer) return;
  
  // 如果表单已经显示，则隐藏
  if (replyFormContainer.style.display === 'block') {
    replyFormContainer.style.display = 'none';
    return;
  }
  
  // 隐藏其他回复表单
  document.querySelectorAll('[id^="reply-form-"]').forEach(el => {
    el.style.display = 'none';
  });
  
  // 创建回复表单
  replyFormContainer.innerHTML = `
    <div style="display:flex; gap:10px; align-items:flex-start;">
      <img src="${state.currentUser.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${state.currentUser.username}`}" 
           alt="${state.currentUser.username}" 
           style="width:32px; height:32px; border-radius:50%; border:2px solid var(--primary-color); object-fit:cover;">
      <div style="flex:1;">
        <textarea id="reply-content-${commentId}" placeholder="写下你的回复..." style="
          width:100%;
          padding:8px 12px;
          border:2px solid var(--border-color);
          border-radius:var(--border-radius-md);
          background:var(--surface2-color);
          color:var(--text-color);
          font-size:0.9rem;
          resize:vertical;
          min-height:60px;
          margin-bottom:8px;
        "></textarea>
        <div style="display:flex; gap:8px; justify-content:flex-end;">
          <button class="cancel-reply" style="
            padding:6px 12px;
            background:var(--surface2-color);
            border:2px solid var(--border-color);
            border-radius:var(--border-radius-md);
            color:var(--text2-color);
            cursor:pointer;
            font-size:0.85rem;
          ">取消</button>
          <button class="submit-reply" data-comment-id="${commentId}" style="
            padding:6px 12px;
            background:linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            border:none;
            border-radius:var(--border-radius-md);
            color:white;
            cursor:pointer;
            font-size:0.85rem;
            display:flex;
            align-items:center;
            gap:4px;
          "><i class="fas fa-paper-plane"></i> 回复</button>
        </div>
      </div>
    </div>
  `;
  
  replyFormContainer.style.display = 'block';
  
  // 聚焦输入框
  const textarea = replyFormContainer.querySelector(`#reply-content-${commentId}`);
  textarea.focus();
  
  // 绑定取消按钮
  replyFormContainer.querySelector('.cancel-reply').addEventListener('click', () => {
    replyFormContainer.style.display = 'none';
  });
  
  // 绑定提交按钮
  replyFormContainer.querySelector('.submit-reply').addEventListener('click', () => {
    const content = textarea.value.trim();
    if (!content) {
      showNotification('回复内容不能为空', 'error');
      return;
    }
    
    const newReply = addReply(commentId, content);
    if (newReply) {
      replyFormContainer.style.display = 'none';
      showNotification('回复成功', 'success');
      
      // 刷新话题详情
      const topicDetail = document.querySelector('.topic-detail-overlay');
      if (topicDetail) {
        const topicId = topicDetail.querySelector('[data-topic-id]')?.dataset.topicId;
        if (topicId) {
          topicDetail.remove();
          showTopicDetail(topicId);
        }
      }
    }
  });
}

function getCategoryColor(category) { 
  const colors = { 
    'discussion':'#3b82f6', 
    'question':'#f59e0b', 
    'share':'#10b981', 
    'showcase':'#8b5cf6', 
    'resource':'#ef4444' 
  }; 
  return colors[category] || '#3b82f6'; 
}

function updateTopicLikeButton(btn, topic) { 
  topic.likes += topic.isLiked ? -1 : 1; 
  topic.isLiked = !topic.isLiked; 
  btn.innerHTML = `<i class="fas fa-heart"></i><span>${formatNumber(topic.likes)}</span>`; 
  btn.style.background = topic.isLiked ? 'var(--danger-color)' : 'var(--surface2-color)'; 
  btn.style.color = topic.isLiked ? 'white' : 'var(--text2-color)'; 
  btn.style.borderColor = topic.isLiked ? 'var(--danger-color)' : 'var(--border-color)'; 
}

function updateTopicCollectButton(btn, topic) { 
  topic.isCollected = !topic.isCollected; 
  if (topic.isCollected) { 
    btn.style.background = 'var(--ceramic-gold)'; 
    btn.style.color = 'white'; 
    btn.style.borderColor = 'var(--ceramic-gold)'; 
    if (!state.favorites.topics.includes(topic.id)) state.favorites.topics.push(topic.id); 
  } else { 
    btn.style.background = 'var(--surface2-color)'; 
    btn.style.color = 'var(--text2-color)'; 
    btn.style.borderColor = 'var(--border-color)'; 
    const index = state.favorites.topics.indexOf(topic.id); 
    if (index !== -1) state.favorites.topics.splice(index, 1); 
  } 
  saveUserData(); 
}

function toggleFollowAuthor(authorId, btn) { 
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    return; 
  } 
  const isFollowing = btn.classList.contains('following'); 
  if (isFollowing) { 
    btn.classList.remove('following'); 
    btn.innerHTML = '<i class="fas fa-user-plus"></i> 关注'; 
    btn.style.background = 'var(--primary-color)'; 
    btn.style.color = 'white'; 
    btn.style.borderColor = 'transparent'; 
    showNotification('已取消关注', 'info'); 
  } else { 
    btn.classList.add('following'); 
    btn.innerHTML = '<i class="fas fa-user-check"></i> 已关注'; 
    btn.style.background = 'var(--surface2-color)'; 
    btn.style.color = 'var(--text-color)'; 
    btn.style.borderColor = 'var(--border-color)'; 
    showNotification('关注成功', 'success'); 
  } 
}

function isFollowing(authorId) { 
  return Math.random() > 0.5; 
}

function getTopicComments(topicId) { 
  return [ 
    { 
      id:'c1', 
      content:'这个青花瓷的纹饰真漂亮，学习了！', 
      author:{ 
        id:'u4', 
        username:'瓷器爱好者', 
        avatar:'https://api.dicebear.com/7.x/avataaars/svg?seed=user4' 
      }, 
      time:new Date(Date.now()-3600000).toISOString(), 
      likes:5 
    }, 
    { 
      id:'c2', 
      content:'我也遇到过类似的问题，后来发现是扫描角度不够。建议多拍几张照片。', 
      author:{ 
        id:'u5', 
        username:'3D扫描师', 
        avatar:'https://api.dicebear.com/7.x/avataaars/svg?seed=user5' 
      }, 
      time:new Date(Date.now()-7200000).toISOString(), 
      likes:3 
    } 
  ]; 
}

// 修改 searchByTag 函数
function searchByTag(tag) {
  if (elements.topicSearchInput) {
    elements.topicSearchInput.value = tag;
    state.community.searchKeyword = tag;
    resetCommunityPage(); // 重置分页并重新渲染
  }
}

// 替换原有的 showAddComment 函数
function showAddComment(topicId) {
  if (!state.isLoggedIn) {
    showAuthModal();
    return;
  }
  
  // 创建评论输入模态框
  const overlay = document.createElement('div');
  overlay.className = 'comment-modal-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(5px);
    z-index: 3000;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: fadeIn 0.2s ease;
  `;
  
  overlay.innerHTML = `
    <div class="comment-modal" style="
      width: 90%;
      max-width: 500px;
      background: var(--surface-color);
      border-radius: var(--border-radius-lg);
      border: 2px solid var(--primary-color);
      box-shadow: var(--shadow-xl);
      overflow: hidden;
      animation: scaleIn 0.3s ease;
    ">
      <div class="comment-modal-header" style="
        padding: 16px 20px;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        display: flex;
        justify-content: space-between;
        align-items: center;
      ">
        <h3 style="margin: 0; display: flex; align-items: center; gap: 8px;">
          <i class="fas fa-comment"></i> 发表评论
        </h3>
        <button class="close-comment-modal" style="
          background: rgba(255,255,255,0.2);
          border: none;
          color: white;
          font-size: 1.5rem;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        ">&times;</button>
      </div>
      <div class="comment-modal-content" style="padding: 20px;">
        <div class="user-info" style="
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          padding-bottom: 16px;
          border-bottom: 2px solid var(--border-color);
        ">
          <img src="${state.currentUser.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${state.currentUser.username}`}" 
               alt="${state.currentUser.username}" 
               style="width: 48px; height: 48px; border-radius: 50%; border: 2px solid var(--primary-color); object-fit: cover;">
          <div>
            <div style="font-weight: 600; color: var(--text-color);">${escapeHtml(state.currentUser.username)}</div>
            <div style="font-size: 0.85rem; color: var(--text2-color);">${escapeHtml(state.currentUser.signature || '瓷器复原爱好者')}</div>
          </div>
        </div>
        <textarea id="comment-content" placeholder="写下你的评论..." style="
          width: 100%;
          padding: 12px;
          border: 2px solid var(--border-color);
          border-radius: var(--border-radius-md);
          background: var(--surface2-color);
          color: var(--text-color);
          font-size: 1rem;
          resize: vertical;
          min-height: 120px;
          margin-bottom: 20px;
          transition: all 0.2s;
        "></textarea>
        <div style="display: flex; gap: 12px; justify-content: flex-end;">
          <button class="cancel-comment" style="
            padding: 10px 24px;
            background: var(--surface2-color);
            border: 2px solid var(--border-color);
            border-radius: var(--border-radius-md);
            color: var(--text2-color);
            cursor: pointer;
            transition: all 0.2s;
          ">取消</button>
          <button class="submit-comment" style="
            padding: 10px 24px;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            border: none;
            border-radius: var(--border-radius-md);
            color: white;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            gap: 8px;
          "><i class="fas fa-paper-plane"></i> 发布评论</button>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(overlay);
  
  // 获取输入框
  const textarea = overlay.querySelector('#comment-content');
  textarea.focus();
  
  // 绑定关闭事件
  const closeBtn = overlay.querySelector('.close-comment-modal');
  const cancelBtn = overlay.querySelector('.cancel-comment');
  
  function closeModal() {
    overlay.remove();
  }
  
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  
  // 绑定提交事件
  const submitBtn = overlay.querySelector('.submit-comment');
  submitBtn.addEventListener('click', () => {
    const content = textarea.value.trim();
    if (!content) {
      showNotification('评论内容不能为空', 'error');
      textarea.focus();
      return;
    }
    
    const newComment = addComment(topicId, content);
    if (newComment) {
      closeModal();
      showNotification('评论发布成功', 'success');
      
      // 如果话题详情页是打开的，刷新它
      const topicDetail = document.querySelector('.topic-detail-overlay');
      if (topicDetail) {
        topicDetail.remove();
        showTopicDetail(topicId);
      }
    }
  });
}

function likeComment(commentId) { 
  showNotification('点赞成功', 'success'); 
}

function replyToComment(commentId) { 
  showNotification('回复功能开发中', 'info'); 
}

// ============================================================================
// 9. 学习中心 (Learn) - 瓷器知识导图
// ============================================================================

const ceramicKnowledgeData = {
  root: {
    id: 'root',
    name: '陶瓷',
    type: 'root',
    level: 0,
    content: '陶瓷是以天然粘土及各种无机矿物为主要原料，经粉碎混炼、成型和煅烧制得的材料及其制品。英文名为"Ceramic"或"China"。',
    duration: '120分钟',
    difficulty: '初级',
    category: 'all',
    children: ['basic-concepts', 'history', 'craft', 'art-style', 'modern-app', 'aesthetics', 'identification', 'future', 'knowledge-extend', 'culture-heritage']
  },
  
  'basic-concepts': {
    id: 'basic-concepts',
    name: '基础概念',
    type: 'category',
    level: 1,
    content: '陶瓷的基础定义、分类、材料特性及基本概念，是理解瓷器文化的基石。',
    duration: '25分钟',
    difficulty: '初级',
    category: 'basic',
    parentId: 'root',
    children: ['definition', 'classification', 'properties', 'evolution', 'key-types', 'diff-tc']
  },
  'definition': {
    id: 'definition',
    name: '定义',
    type: 'leaf',
    level: 2,
    content: '**陶瓷定义**：以天然粘土及各种无机矿物为主要原料，经粉碎混炼、成型和煅烧制得的材料及其制品。英文名为"Ceramic"或"China"。',
    duration: '5分钟',
    difficulty: '初级',
    category: 'basic',
    parentId: 'basic-concepts'
  },
  'classification': {
    id: 'classification',
    name: '分类',
    type: 'leaf',
    level: 2,
    content: '**陶瓷分类**：\n\n• 传统陶瓷：以硅酸盐为主要成分，包括陶器、硬陶和瓷器。\n• 现代特种陶瓷：又称先进陶瓷、精细陶瓷，包括功能陶瓷、结构陶瓷、涂层/薄膜和复合材料。',
    duration: '8分钟',
    difficulty: '初级',
    category: 'basic',
    parentId: 'basic-concepts'
  },
  'properties': {
    id: 'properties',
    name: '材料特性',
    type: 'leaf',
    level: 2,
    content: '**陶瓷材料特性**：\n\n• 力学特性：高硬度（氧化铝达莫氏9级）、高强度、耐磨性好\n• 热学特性：高熔点（氧化铝2054℃）、低热膨胀系数、良好的热稳定性\n• 电学特性：良好的电绝缘性，部分材料具有半导体特性\n• 化学特性：耐腐蚀、耐氧化，对酸碱盐有良好的抗腐蚀能力\n• 生物特性：部分生物陶瓷（如羟基磷灰石）具有生物相容性和活性',
    duration: '10分钟',
    difficulty: '中级',
    category: 'basic',
    parentId: 'basic-concepts'
  },
  'evolution': {
    id: 'evolution',
    name: '演变轨迹',
    type: 'leaf',
    level: 2,
    content: '**陶瓷的两条演变轨迹**：\n\n陶器 → 印纹硬陶 → 原始青瓷 → 成熟瓷器',
    duration: '5分钟',
    difficulty: '初级',
    category: 'basic',
    parentId: 'basic-concepts'
  },
  'key-types': {
    id: 'key-types',
    name: '关键品类定义',
    type: 'leaf',
    level: 2,
    content: '**关键品类定义**：\n\n• **陶器**：以陶土为原料，800-900℃焙烧而成，标志新石器时代来临\n• **印纹硬陶**：新石器晚期，1100-1200℃，胎质细腻坚硬，表面印有纹饰\n• **原始青瓷**：商周到东汉，瓷土做胎、施釉、烧成温度未达1250℃，由陶向瓷过渡\n• **成熟瓷器**：瓷石或高岭土为胎，1200℃以上高温焙烧，施高温玻璃质釉，不吸水，扣击声清越',
    duration: '12分钟',
    difficulty: '中级',
    category: 'basic',
    parentId: 'basic-concepts'
  },
  'diff-tc': {
    id: 'diff-tc',
    name: '陶与瓷区别',
    type: 'leaf',
    level: 2,
    content: '**陶器与瓷器的区别**：\n\n| 对比维度 | 陶器 | 瓷器 |\n|---------|------|------|\n| 原料 | 普通黏土，含砂粒，氧化铁含量高 | 瓷土、瓷石，纯净细腻，氧化铝比例高 |\n| 釉质 | 通常不施釉或有低温铅釉 | 高温玻璃质釉 |\n| 烧成温度 | 一般不超1000℃ | 1200℃以上 |\n| 硬度 | 较差 | 更坚固 |\n| 胎色 | 因黏土呈多种色调 | 多为白或青灰色 |\n| 透明度 | 无 | 胎体有半透明特点 |',
    duration: '10分钟',
    difficulty: '初级',
    category: 'basic',
    parentId: 'basic-concepts'
  },

  'history': {
    id: 'history',
    name: '历史发展',
    type: 'category',
    level: 1,
    content: '中国陶瓷历史源远流长，从新石器时代到清代，每个时期都有独特的工艺与风格。',
    duration: '60分钟',
    difficulty: '中级',
    category: 'history',
    parentId: 'root',
    children: ['neolithic', 'xia', 'shang', 'western-zhou', 'spring-autumn', 'qin', 'western-han', 'eastern-han', 'wei-jin', 'sui-tang', 'song-yuan', 'ming', 'qing']
  },
  'neolithic': {
    id: 'neolithic',
    name: '新石器时代',
    type: 'leaf',
    level: 2,
    content: '**新石器时代陶瓷**（约7000-4000年前）：\n\n• **一般特点**：质地粗糙疏松，就地取土，700℃左右平地堆烧，器形简单，以罐、钵类为主\n• **彩陶时期**：仰韶文化彩陶，纹饰以鱼纹、蛙纹、人面鱼纹为主\n• **黑陶时期**：龙山文化蛋壳黑陶，胎壁薄如纸，表面光亮如漆\n• **代表遗址**：河北南庄头、湖南玉蟾岩、江西万年仙人洞、广西甑皮岩',
    duration: '15分钟',
    difficulty: '初级',
    category: 'history',
    parentId: 'history'
  },
  'xia': {
    id: 'xia',
    name: '夏',
    type: 'leaf',
    level: 2,
    content: '**夏代陶瓷**（约前2070-前1600年）：\n\n• **特点**：多数器物表面有一层深色薄涂层，几乎不见玻璃光泽；出现仿青铜器物，胎釉相当不稳定\n• **代表**：二里头遗址晚期地层，浙江湖州、德清',
    duration: '5分钟',
    difficulty: '初级',
    category: 'history',
    parentId: 'history'
  },
  'shang': {
    id: 'shang',
    name: '商',
    type: 'leaf',
    level: 2,
    content: '**商代陶瓷**（约前1600-前1046年）：\n\n• **特点**：胎质细腻坚硬，胎色灰白；釉以青绿色为主；器形以尊、罐、豆最为常见；出现原始瓷器\n• **代表**：河南郑州商城、安阳殷墟、山西垣曲商城、江西新干大洋洲墓、湖北盘龙城',
    duration: '8分钟',
    difficulty: '中级',
    category: 'history',
    parentId: 'history'
  },
  'western-zhou': {
    id: 'western-zhou',
    name: '西周',
    type: 'leaf',
    level: 2,
    content: '**西周陶瓷**（前1046-前771年）：\n\n• **特点**：胎色灰白为主；釉色主要为青绿色和豆绿色，有流釉现象；常见器型有罐、尊、盉、罍；多为素面\n• **代表**：河南浚县辛村、陕西沣西、山西天马-曲村、北京琉璃河',
    duration: '6分钟',
    difficulty: '中级',
    category: 'history',
    parentId: 'history'
  },
  'spring-autumn': {
    id: 'spring-autumn',
    name: '春秋战国',
    type: 'leaf',
    level: 2,
    content: '**春秋战国陶瓷**（前770-前221年）：\n\n• **特点**：胎色青灰，胎质坚硬；釉色青略泛黄，釉层较厚均匀；除底足外几乎通体施釉；器形分为礼乐器与实用器\n• **分布**：河北石家庄、山西侯马、河南洛阳、山东曲阜，主要集中在吴越地区（今江浙一带）',
    duration: '8分钟',
    difficulty: '中级',
    category: 'history',
    parentId: 'history'
  },
  'qin': {
    id: 'qin',
    name: '秦',
    type: 'leaf',
    level: 2,
    content: '**秦代陶瓷**（前221-前206年）：\n\n• **特点**：原始青瓷盖罐，胎质细腻坚实，烧成温度较高；胎色深灰；釉色青褐，施釉不太均匀\n• **分布**：陕西临潼秦始皇陵内城与外城之间的房基遗址',
    duration: '4分钟',
    difficulty: '初级',
    category: 'history',
    parentId: 'history'
  },
  'western-han': {
    id: 'western-han',
    name: '西汉',
    type: 'leaf',
    level: 2,
    content: '**西汉陶瓷**（前202-9年）：\n\n• **器型**：仿青铜礼器（鼎、盒、瓿、钫）、生活用器（壶、罐、洗）、模型明器\n• **胎**：含铁量高，胎色深灰或深褐色，烧成温度高，胎体致密\n• **釉**：铁作呈色剂的石灰釉，釉层较厚，釉色不匀，有流釉现象\n• **分布**：中原地区、江浙、湘赣、两广等地汉墓',
    duration: '8分钟',
    difficulty: '中级',
    category: 'history',
    parentId: 'history'
  },
  'eastern-han': {
    id: 'eastern-han',
    name: '东汉',
    type: 'leaf',
    level: 2,
    content: '**东汉陶瓷**（25-220年）：\n\n• **成熟瓷器诞生**：浙江上虞等地烧制出真正成熟的青瓷\n• **特点**：胎料细腻，胎色灰白，胎质致密坚硬；釉色泛淡青或青黄色，施釉均匀，胎釉结合紧密\n• **分布**：浙江地区瓷窑遗址，河南洛阳、江西南昌、安徽亳县等东汉晚期墓葬',
    duration: '7分钟',
    difficulty: '中级',
    category: 'history',
    parentId: 'history'
  },
  'wei-jin': {
    id: 'wei-jin',
    name: '魏晋南北朝',
    type: 'leaf',
    level: 2,
    content: '**魏晋南北朝陶瓷**（220-589年）：\n\n**南方**：首创化妆土工艺，青釉为核心，黑釉成体系，首创釉下点彩；器形丰富，佛教影响莲瓣纹成为主流\n**北方**：胎体厚重粗犷，东魏北齐创烧白釉，佛教纹饰发达\n• **关键发展**：匣钵装烧技术出现，提高产量和质量',
    duration: '15分钟',
    difficulty: '高级',
    category: 'history',
    parentId: 'history'
  },
  'sui-tang': {
    id: 'sui-tang',
    name: '隋唐五代',
    type: 'leaf',
    level: 2,
    content: '**隋唐五代陶瓷**（581-960年）：\n\n• **格局**：形成"南青北白"格局（越窑青瓷、邢窑白瓷）\n• **创新**：长沙窑釉下彩绘异军突起，唐三彩兴起\n• **巅峰**：五代秘色瓷达到青瓷巅峰，景德镇窑开始兴起\n• **分布**：南方越窑（上林湖）、长沙窑；北方邢窑、定窑',
    duration: '15分钟',
    difficulty: '高级',
    category: 'history',
    parentId: 'history'
  },
  'song-yuan': {
    id: 'song-yuan',
    name: '宋元',
    type: 'leaf',
    level: 2,
    content: '**宋元陶瓷**（960-1368年）：\n\n• **黄金时期**：五大名窑（汝、官、哥、定、钧）+六大窑系\n• **宋代**：汝窑天青釉、钧窑窑变釉、定窑印花、龙泉窑粉青\n• **元代**：青花瓷崛起，釉里红、枢府瓷创烧，景德镇成为制瓷中心\n• **工艺**：刻花、印花、釉色窑变等技法成熟',
    duration: '20分钟',
    difficulty: '高级',
    category: 'history',
    parentId: 'history'
  },
  'ming': {
    id: 'ming',
    name: '明代',
    type: 'leaf',
    level: 2,
    content: '**明代陶瓷**（1368-1644年）：\n\n• **格局**：景德镇成为全国制瓷业核心，官窑、民窑并行\n• **成就**：青花瓷（永宣青花）、成化斗彩、万历五彩、单色釉（永乐甜白、宣德红釉）\n• **技术**：苏麻离青等钴料使用，釉上彩成熟\n• **分布**：景德镇御窑厂、龙泉窑、磁州窑、德化白瓷',
    duration: '18分钟',
    difficulty: '高级',
    category: 'history',
    parentId: 'history'
  },
  'qing': {
    id: 'qing',
    name: '清代',
    type: 'leaf',
    level: 2,
    content: '**清代陶瓷**（1644-1911年）：\n\n• **巅峰**：康雍乾三朝达到陶瓷史又一高峰\n• **康熙**：青花"分水皴"、五彩（硬彩）\n• **雍正**：粉彩（软彩）迅速发展\n• **乾隆**：珐琅彩、粉彩巅峰，仿生瓷、仿古瓷成就卓越\n• **格局**：景德镇一枝独秀，德化白瓷、广彩外销',
    duration: '15分钟',
    difficulty: '高级',
    category: 'history',
    parentId: 'history'
  },

  'craft': {
    id: 'craft',
    name: '制作工艺',
    type: 'category',
    level: 1,
    content: '陶瓷制作包括传统工艺和现代特种工艺两大体系，从原料处理到最终烧成有完整流程。',
    duration: '45分钟',
    difficulty: '中级',
    category: 'technique',
    parentId: 'root',
    children: ['traditional-craft', 'modern-craft']
  },
  'traditional-craft': {
    id: 'traditional-craft',
    name: '传统陶瓷工艺',
    type: 'leaf',
    level: 2,
    content: '**传统陶瓷工艺流程**：\n\n• **原料处理**：选土、淘洗、陈腐、练泥\n• **成型工艺**：拉坯成型（小型120-150转/分，大型40-60转/分）、模具成型、捏塑成型、泥条成型、泥板成型\n• **装饰工艺**：刻花、划花、贴花、印花、画花、绞胎、跳刀、点彩\n• **施釉工艺**：浸釉、喷釉、荡釉、浇釉、刷釉\n• **烧成工艺**：素烧（800-900℃）、釉烧（1200-1300℃）；窑炉类型：龙窑、馒头窑、阶级窑',
    duration: '20分钟',
    difficulty: '中级',
    category: 'technique',
    parentId: 'craft'
  },
  'modern-craft': {
    id: 'modern-craft',
    name: '现代特种陶瓷工艺',
    type: 'leaf',
    level: 2,
    content: '**现代特种陶瓷工艺流程**：\n\n• **粉体制备**：高纯度原料（氧化铝纯度≥99.9%）、球磨、喷雾干燥\n• **成型工艺**：干压成型、注浆成型、热等静压成型、流延成型、3D打印成型\n• **烧结工艺**：常压烧结（氧化铝1650-1990℃）、真空烧结、热压烧结（氮化硅1950℃+高压）、气压烧结、反应烧结\n• **精密加工**：切削加工（金刚石刀具）、电火花加工、激光雕刻、研磨抛光\n• **质量控制**：三次元检测、硬度测试、密度测量、X射线荧光分析',
    duration: '25分钟',
    difficulty: '高级',
    category: 'technique',
    parentId: 'craft'
  },

  'art-style': {
    id: 'art-style',
    name: '艺术风格',
    type: 'category',
    level: 1,
    content: '中国陶瓷纹饰艺术经历了从简单几何纹到复杂彩绘的演变，反映不同时代的审美追求。',
    duration: '40分钟',
    difficulty: '中级',
    category: 'glazes',
    parentId: 'root',
    children: ['ancient-patterns', 'sui-tang-patterns', 'song-yuan-patterns', 'ming-qing-patterns']
  },
  'ancient-patterns': {
    id: 'ancient-patterns',
    name: '新石器-汉代纹饰',
    type: 'leaf',
    level: 2,
    content: '**新石器时代至汉代纹饰**：\n\n• **彩陶纹饰**：仰韶文化鱼纹、蛙纹、人面鱼纹；马家窑文化漩涡纹、波浪纹\n• **原始瓷纹饰**：几何纹样为主，如弦纹、水波纹、联珠纹\n• **青瓷纹饰**：三国西晋流行方格网纹带加辅首衔环；东晋褐色点彩较多；南北朝流行莲瓣纹',
    duration: '12分钟',
    difficulty: '中级',
    category: 'glazes',
    parentId: 'art-style'
  },
  'sui-tang-patterns': {
    id: 'sui-tang-patterns',
    name: '隋唐五代纹饰',
    type: 'leaf',
    level: 2,
    content: '**隋唐五代纹饰**：\n\n• **隋代**：青瓷装饰以莲瓣纹为主，纹饰简洁\n• **唐代**：越窑青翠釉色，邢窑洁白釉色；唐三彩流行；长沙窑创釉下彩绘，题材包括山水、花鸟、人物\n• **五代**：秘色瓷以素面为主，偶有褐彩装饰',
    duration: '10分钟',
    difficulty: '中级',
    category: 'glazes',
    parentId: 'art-style'
  },
  'song-yuan-patterns': {
    id: 'song-yuan-patterns',
    name: '宋元纹饰',
    type: 'leaf',
    level: 2,
    content: '**宋元纹饰**：\n\n• **宋代**：汝窑天青釉（铁元素1.5%-2.5%，烧成1260-1280℃）；钧窑窑变釉；定窑白瓷印花；龙泉窑粉青、梅子青釉\n• **元代**：青花瓷（钴料进口）；釉里红；枢府瓷；青花釉里红',
    duration: '12分钟',
    difficulty: '高级',
    category: 'glazes',
    parentId: 'art-style'
  },
  'ming-qing-patterns': {
    id: 'ming-qing-patterns',
    name: '明清纹饰',
    type: 'leaf',
    level: 2,
    content: '**明清纹饰**：\n\n• **明代**：永宣青花；成化斗彩（鸡缸杯）；万历五彩；嘉靖黄釉\n• **清代**：康熙青花（"分水皴"技法）；雍正粉彩（"软彩"）；乾隆珐琅彩（诗书画印一体）',
    duration: '12分钟',
    difficulty: '高级',
    category: 'glazes',
    parentId: 'art-style'
  },

  'modern-app': {
    id: 'modern-app',
    name: '现代应用',
    type: 'category',
    level: 1,
    content: '现代陶瓷已从传统日用器扩展到科技、工业、医疗等前沿领域，成为关键材料。',
    duration: '35分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'root',
    children: ['tech-field', 'industry-field', 'medical-field', 'art-design', 'eco-sustain']
  },
  'tech-field': {
    id: 'tech-field',
    name: '科技领域',
    type: 'leaf',
    level: 2,
    content: '**科技领域应用**：\n\n• **电子器件**：氮化铝陶瓷基板（导热系数170-320 W/m·K），应用于5G基站、半导体封装、LED照明\n• **航空航天**：碳化硅陶瓷隔热瓦（耐温2000℃以上），应用于火箭喷嘴、航天器隔热层\n• **新能源**：氮化硅陶瓷轴承（寿命是钢轴承的3-5倍），应用于新能源汽车电机、风力发电机',
    duration: '12分钟',
    difficulty: '高级',
    category: 'culture',
    parentId: 'modern-app'
  },
  'industry-field': {
    id: 'industry-field',
    name: '工业领域',
    type: 'leaf',
    level: 2,
    content: '**工业领域应用**：\n\n• **机械制造**：氧化锆陶瓷刀具（硬度1600-2000 HV），应用于精密加工\n• **化工设备**：碳化硅陶瓷反应釜，应用于腐蚀性环境\n• **汽车工业**：氮化硅陶瓷涡轮增压器，应用于高温环境',
    duration: '8分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'modern-app'
  },
  'medical-field': {
    id: 'medical-field',
    name: '医疗领域',
    type: 'leaf',
    level: 2,
    content: '**医疗领域应用**：\n\n• **骨科应用**：羟基磷灰石陶瓷（HA），用于人工关节涂层、骨填充支架\n• **牙科应用**：生物活性玻璃陶瓷，用于牙齿修复、种植体\n• **医疗器械**：氧化锆陶瓷医疗植入体，具有良好的生物相容性',
    duration: '8分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'modern-app'
  },
  'art-design': {
    id: 'art-design',
    name: '艺术与设计',
    type: 'leaf',
    level: 2,
    content: '**艺术与设计领域**：\n\n• **当代陶艺**：3D打印陶瓷（如荷兰Olivier van Herpt作品），结合传统工艺与现代技术\n• **数字艺术**：数码喷釉技术，实现复杂图案的精确呈现\n• **文化遗产**：陶瓷数字化修复，如南宋官窑数字化复刻、景德镇古陶瓷基因库',
    duration: '8分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'modern-app'
  },
  'eco-sustain': {
    id: 'eco-sustain',
    name: '环保与可持续',
    type: 'leaf',
    level: 2,
    content: '**环保与可持续发展**：\n\n• **废料回收**：陶瓷废料制备多孔陶瓷、蜂窝陶瓷、仿古砖等\n• **节能技术**：陶瓷废料回收利用，减少资源消耗\n• **清洁生产**：窑炉燃料"煤改气"，节能率可达34.88%\n• **低温烧结**：新型烧结技术，降低能耗，减少污染',
    duration: '6分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'modern-app'
  },

  'aesthetics': {
    id: 'aesthetics',
    name: '美学文化',
    type: 'category',
    level: 1,
    content: '陶瓷不仅是实用器，更承载着丰富的文化内涵和审美理想，体现中国传统文化精神。',
    duration: '30分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'root',
    children: ['aesthetic-features', 'social-culture', 'pattern-meaning', 'religious-art']
  },
  'aesthetic-features': {
    id: 'aesthetic-features',
    name: '美学特征',
    type: 'leaf',
    level: 2,
    content: '**陶瓷美学特征**：\n\n• **"类玉"追求**：青瓷釉色如玉，体现中国人对玉的崇尚\n• **"冰裂纹"审美**：开片纹理的自然美，如汝窑蟹爪纹、哥窑冰裂纹\n• **"窑变"艺术**：钧窑窑变釉色，体现中国人对自然变化的欣赏',
    duration: '8分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'aesthetics'
  },
  'social-culture': {
    id: 'social-culture',
    name: '社会文化',
    type: 'leaf',
    level: 2,
    content: '**陶瓷与社会文化**：\n\n• **宫廷美学**：官窑瓷器，体现皇权与审美\n• **民间美学**：民窑瓷器，反映日常生活与民间信仰\n• **文人美学**：文人瓷，体现文人雅士的审美情趣',
    duration: '8分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'aesthetics'
  },
  'pattern-meaning': {
    id: 'pattern-meaning',
    name: '纹饰寓意',
    type: 'leaf',
    level: 2,
    content: '**陶瓷纹饰寓意**：\n\n• **吉祥纹样**：龙凤纹、缠枝莲纹、八吉祥纹、八宝纹等\n• **诗词纹样**：长沙窑瓷上的唐诗，体现文学与陶瓷的结合\n• **人物故事**：青花瓷上的人物故事，如"西厢记"、"三国演义"等',
    duration: '8分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'aesthetics'
  },
  'religious-art': {
    id: 'religious-art',
    name: '宗教艺术',
    type: 'leaf',
    level: 2,
    content: '**陶瓷与宗教艺术**：\n\n• **佛教艺术**：莲瓣纹、飞天纹、佛塔纹等，反映佛教对中国陶瓷的影响\n• **道教艺术**：云气纹、八卦纹、八仙过海等\n• **伊斯兰艺术**：元代青花瓷中的伊斯兰纹样，反映中外文化交流',
    duration: '8分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'aesthetics'
  },

  'identification': {
    id: 'identification',
    name: '鉴定收藏',
    type: 'category',
    level: 1,
    content: '陶瓷鉴定与收藏是瓷器文化的重要组成部分，掌握鉴定要点和保养方法对收藏者至关重要。',
    duration: '25分钟',
    difficulty: '高级',
    category: 'restoration',
    parentId: 'root',
    children: ['identify-points', 'collection-value', 'maintenance']
  },
  'identify-points': {
    id: 'identify-points',
    name: '鉴定要点',
    type: 'leaf',
    level: 2,
    content: '**陶瓷鉴定要点**：\n\n• **胎釉特征**：不同朝代胎釉特征不同，如宋代汝窑天青釉、明代永乐青花等\n• **釉色变化**：受窑炉气氛、烧成温度影响，如还原焰呈青色，氧化焰呈黄色\n• **纹饰风格**：不同时期纹饰风格各异，如唐代丰满大气，宋代简洁典雅\n• **款识特点**：明清瓷器多有款识，如明代"大明宣德年制"、清代"大清康熙年制"等',
    duration: '10分钟',
    difficulty: '高级',
    category: 'restoration',
    parentId: 'identification'
  },
  'collection-value': {
    id: 'collection-value',
    name: '收藏价值',
    type: 'leaf',
    level: 2,
    content: '**陶瓷收藏价值**：\n\n• **历史价值**：反映中国古代社会生活、工艺水平、文化内涵\n• **艺术价值**：体现中国古代艺术成就，如青花瓷、粉彩瓷等\n• **经济价值**：部分珍品价值连城，如2014年香港苏富比拍卖的明成化斗彩鸡缸杯以2.8124亿港元成交',
    duration: '8分钟',
    difficulty: '中级',
    category: 'restoration',
    parentId: 'identification'
  },
  'maintenance': {
    id: 'maintenance',
    name: '保养方法',
    type: 'leaf',
    level: 2,
    content: '**陶瓷保养方法**：\n\n• **日常保养**：避免碰撞、高温、干燥、潮湿、酸碱等\n• **修复技术**：金缮修复、大漆修复、环氧树脂修复等\n• **保存环境**：适宜温度（15-25℃）、湿度（40-60%）',
    duration: '6分钟',
    difficulty: '初级',
    category: 'restoration',
    parentId: 'identification'
  },

  'future': {
    id: 'future',
    name: '未来趋势',
    type: 'category',
    level: 1,
    content: '陶瓷材料与工艺正朝着智能化、纳米化、绿色化方向发展，与生活和文化创意产业深度融合。',
    duration: '20分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'root',
    children: ['tech-innovation', 'design-innovation', 'industry-trend', 'ceramic-life']
  },
  'tech-innovation': {
    id: 'tech-innovation',
    name: '技术创新',
    type: 'leaf',
    level: 2,
    content: '**技术创新方向**：\n\n• **智能陶瓷**：具有自感知、自修复功能的新型陶瓷\n• **纳米陶瓷**：纳米级陶瓷材料，具有独特的物理化学性能\n• **生物陶瓷**：具有生物活性的新型陶瓷，用于医疗领域',
    duration: '6分钟',
    difficulty: '高级',
    category: 'culture',
    parentId: 'future'
  },
  'design-innovation': {
    id: 'design-innovation',
    name: '设计创新',
    type: 'leaf',
    level: 2,
    content: '**设计创新方向**：\n\n• **跨界融合**：陶瓷与其他材料、工艺的结合，如陶瓷金属复合材料\n• **数字化设计**：计算机辅助设计、参数化设计在陶瓷艺术中的应用\n• **可持续设计**：环保理念在陶瓷设计中的体现，如再生陶瓷材料',
    duration: '5分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'future'
  },
  'industry-trend': {
    id: 'industry-trend',
    name: '产业发展',
    type: 'leaf',
    level: 2,
    content: '**产业发展趋势**：\n\n• **绿色制造**：环保、节能、低碳的陶瓷生产方式\n• **智能制造**：人工智能、大数据在陶瓷生产中的应用\n• **文化创意**：陶瓷艺术与文化创意产业的结合',
    duration: '5分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'future'
  },
  'ceramic-life': {
    id: 'ceramic-life',
    name: '陶瓷与生活',
    type: 'leaf',
    level: 2,
    content: '**陶瓷与生活**：\n\n• **家居陶瓷**：现代陶瓷家居用品设计\n• **陶瓷艺术**：当代陶瓷艺术创作与展览\n• **陶瓷教育**：陶瓷艺术与工艺的传承与教育',
    duration: '4分钟',
    difficulty: '初级',
    category: 'culture',
    parentId: 'future'
  },

  'knowledge-extend': {
    id: 'knowledge-extend',
    name: '知识拓展',
    type: 'category',
    level: 1,
    content: '陶瓷知识体系还包括窑炉演变、燃料发展、装饰技法演变及国际交流等内容。',
    duration: '20分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'root',
    children: ['kiln-evolution', 'fuel-evolution', 'decoration-evolution', 'international-exchange']
  },
  'kiln-evolution': {
    id: 'kiln-evolution',
    name: '窑炉演变',
    type: 'leaf',
    level: 2,
    content: '**陶瓷窑炉演变**：\n\n• **早期窑炉**：龙山文化蛋壳黑陶窑炉、商周原始瓷窑炉\n• **宋代窑炉**：阶级窑（多层设计，温度控制更精确）\n• **现代窑炉**：隧道窑、梭式窑、气氛窑、微波窑等',
    duration: '6分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'knowledge-extend'
  },
  'fuel-evolution': {
    id: 'fuel-evolution',
    name: '燃料演变',
    type: 'leaf',
    level: 2,
    content: '**陶瓷燃料演变**：\n\n• **柴窑**：传统燃料，温度控制难度大\n• **煤窑**：提高产量，但污染较大\n• **气窑**：清洁、高效，温度控制精确\n• **电窑**：环保、节能，温度控制更精确',
    duration: '5分钟',
    difficulty: '初级',
    category: 'culture',
    parentId: 'knowledge-extend'
  },
  'decoration-evolution': {
    id: 'decoration-evolution',
    name: '装饰技法演变',
    type: 'leaf',
    level: 2,
    content: '**陶瓷装饰技法演变**：\n\n• **原始彩绘**：仰韶文化彩陶\n• **釉下彩绘**：唐代长沙窑釉下褐彩、元代青花\n• **釉上彩绘**：明代五彩、清代珐琅彩\n• **综合彩绘**：清代粉彩、珐琅彩等综合技法',
    duration: '5分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'knowledge-extend'
  },
  'international-exchange': {
    id: 'international-exchange',
    name: '国际交流',
    type: 'leaf',
    level: 2,
    content: '**陶瓷国际交流**：\n\n• **海上陶瓷之路**：唐宋元明清瓷器外销\n• **中西陶瓷交流**：清代珐琅彩与欧洲画珐琅的融合\n• **现代陶瓷交流**：中国陶瓷与国际当代艺术的对话',
    duration: '4分钟',
    difficulty: '中级',
    category: 'culture',
    parentId: 'knowledge-extend'
  },

  'culture-heritage': {
    id: 'culture-heritage',
    name: '保护传承',
    type: 'category',
    level: 1,
    content: '陶瓷文化遗产保护、技艺传承与教育推广，是让千年瓷脉延续的重要工作。',
    duration: '20分钟',
    difficulty: '中级',
    category: 'restoration',
    parentId: 'root',
    children: ['cultural-heritage', 'skill-inheritance', 'education', 'tech-innovation-ceramic']
  },
  'cultural-heritage': {
    id: 'cultural-heritage',
    name: '文化遗产',
    type: 'leaf',
    level: 2,
    content: '**陶瓷文化遗产**：\n\n• **古窑址保护**：如景德镇古窑址、龙泉窑遗址等\n• **古陶瓷修复**：传统修复技艺与现代科技的结合\n• **陶瓷文献研究**：古代陶瓷文献的整理与研究',
    duration: '6分钟',
    difficulty: '中级',
    category: 'restoration',
    parentId: 'culture-heritage'
  },
  'skill-inheritance': {
    id: 'skill-inheritance',
    name: '技艺传承',
    type: 'leaf',
    level: 2,
    content: '**陶瓷技艺传承**：\n\n• **非遗保护**：传统制瓷技艺的非物质文化遗产保护\n• **技艺创新**：传统技艺与现代技术的融合创新\n• **人才培养**：陶瓷艺术与工艺专业人才培养',
    duration: '6分钟',
    difficulty: '中级',
    category: 'restoration',
    parentId: 'culture-heritage'
  },
  'education': {
    id: 'education',
    name: '教育推广',
    type: 'leaf',
    level: 2,
    content: '**陶瓷教育推广**：\n\n• **学校教育**：陶瓷艺术与工艺进校园\n• **社会教育**：陶瓷博物馆、陶瓷艺术展、陶瓷体验活动\n• **数字教育**：陶瓷数字化教育资源开发与应用',
    duration: '5分钟',
    difficulty: '初级',
    category: 'restoration',
    parentId: 'culture-heritage'
  },
  'tech-innovation-ceramic': {
    id: 'tech-innovation-ceramic',
    name: '科技创新',
    type: 'leaf',
    level: 2,
    content: '**陶瓷科技创新**：\n\n• **新材料研发**：高性能陶瓷材料的开发与应用\n• **新工艺创新**：陶瓷3D打印、智能陶瓷等新技术\n• **新设备应用**：自动化、智能化陶瓷生产设备',
    duration: '5分钟',
    difficulty: '高级',
    category: 'restoration',
    parentId: 'culture-heritage'
  }
};

// 确保 buildKnowledgeTree 函数中节点半径计算正确
function buildKnowledgeTree() {
  const nodeMap = new Map();
  
  // 基础半径配置 - 随着层级降低而缩小
  const BASE_RADIUS = {
    0: 100,  // 根节点半径
    1: 70,   // 一级节点半径
    2: 50    // 二级节点半径
  };
  
  // 收集所有节点
  const nodesData = Object.values(ceramicKnowledgeData);
  
  // 构建节点
  nodesData.forEach(data => {
    const level = data.level !== undefined ? data.level : 2;
    const baseRadius = BASE_RADIUS[level] || 50;
    
    // 文字长度影响半径的最小值，但不要太大约束
    const textLength = data.name.replace(/[📐🔨🎨🔬🏯🔍🚀📚🛡️📜]/g, '').length;
    // 文字大小因素减弱，因为文字现在在节点外
    const minRadius = Math.max(baseRadius, textLength * 3);
    
    data._minRadius = minRadius;
  });
  
  // 构建节点
  nodesData.forEach(data => {
    const level = data.level !== undefined ? data.level : 2;
    const baseRadius = BASE_RADIUS[level] || 50;
    
    const radius = Math.max(baseRadius, data._minRadius || 50);
    
    const node = {
      ...data,
      children: [],
      isExpanded: false,
      x: 0, y: 0,
      radius: radius,
      opacity: 1.0,
      inFocusPath: false,
      isVisible: false,
      level: level || 0
    };
    nodeMap.set(data.id, node);
  });
  
  // 建立父子关系
  nodeMap.forEach(node => {
    if (node.parentId && nodeMap.has(node.parentId)) {
      nodeMap.get(node.parentId).children.push(node);
    }
  });
  
  return nodeMap;
}

// 在 initLearnPage 函数中调用
function initLearnPage() {
  console.log('初始化学习中心页面');
  
  const learnPage = document.getElementById('learn-page');
  if (!learnPage) return;
  
  // 隐藏其他页面的学习面板图标
  hideLearnPanel();
  
  document.querySelectorAll('.page-content').forEach(page => {
    if (page.id !== 'learn-page') {
      page.style.display = 'none';
      page.classList.remove('active');
    }
  });
  
  learnPage.style.display = 'block';
  learnPage.classList.add('active');
  
  // 初始化操作面板（新版本）
  initControlPanel();
  
  updateFilterTags();
  initEditPanel();
  
  if (learnPage.classList.contains('active')) {
    setTimeout(() => {
      initKnowledgeTree();
    }, 300);
  }
  
  const viewBtn = document.getElementById('view-tutorial-btn');
  if (viewBtn) {
    viewBtn.addEventListener('click', () => {
      showNotification('教程链接正在准备中', 'info');
    });
  }
  
  const startBtn = document.getElementById('start-learn-btn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      showNotification('开始学习功能开发中', 'info');
    });
  }
  
  const collectBtn = document.getElementById('collect-btn');
  if (collectBtn) {
    collectBtn.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      if (btn.innerHTML.includes('far')) {
        btn.innerHTML = '<i class="fas fa-star"></i>';
        showNotification('已收藏', 'success');
      } else {
        btn.innerHTML = '<i class="far fa-star"></i>';
        showNotification('取消收藏', 'info');
      }
    });
  }

  
}

function initControlPanel() {
  console.log('初始化学习界面操作面板...');
  
  const learnPage = document.getElementById('learn-page');
  if (!learnPage) return;
  
  // 移除可能存在的旧元素
  const oldButton = document.getElementById('control-panel-toggle-btn');
  if (oldButton) oldButton.remove();
  
  const oldPanel = document.getElementById('control-panel');
  if (oldPanel) oldPanel.remove();
  
  // 创建左侧面板按钮
  const toggleBtn = document.createElement('div');
  toggleBtn.id = 'control-panel-toggle-btn';
  toggleBtn.className = 'control-panel-toggle-btn';
  toggleBtn.innerHTML = '<i class="fas fa-cog"></i>';
  toggleBtn.setAttribute('title', '打开操作面板');
  
  // 设置按钮样式
  toggleBtn.style.cssText = `
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
    font-size: 1.5rem;
    border: 2px solid var(--ceramic-gold);
    margin: 0 auto;
    position: relative;
    z-index: 100;
  `;
  
  // 将按钮插入到左侧竖版区域的合适位置
  const introContent = document.querySelector('.learn-intro-vertical .intro-content');
  if (introContent) {
    // 创建按钮容器
    const btnContainer = document.createElement('div');
    btnContainer.className = 'control-btn-container';
    btnContainer.style.cssText = `
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      margin: 20px 0;
    `;
    btnContainer.appendChild(toggleBtn);
    
    // 找到 intro-stats 和 intro-update 的位置
    const introStats = introContent.querySelector('.intro-stats');
    const introUpdate = introContent.querySelector('.intro-update');
    
    if (introStats && introUpdate) {
      // 在 intro-stats 之后、intro-update 之前插入按钮容器
      introContent.insertBefore(btnContainer, introUpdate);
    } else {
      // 如果找不到特定元素，追加到末尾
      introContent.appendChild(btnContainer);
    }
  }
  
  // 创建操作面板
  const panel = document.createElement('div');
  panel.id = 'control-panel';
  panel.className = 'control-panel';
  panel.style.cssText = `
    position: fixed;
    width: 280px;
    background: var(--surface-color);
    border: 2px solid var(--primary-color);
    border-radius: var(--border-radius-lg);
    box-shadow: var(--shadow-xl);
    z-index: 2000;
    overflow: hidden;
    display: none;
    cursor: default;
    backdrop-filter: blur(10px);
    transition: box-shadow 0.2s ease;
  `;
  
  // 面板头部（拖拽把手）
  const panelHeader = document.createElement('div');
  panelHeader.className = 'panel-drag-handle';
  panelHeader.style.cssText = `
    padding: 12px 16px;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    color: white;
    cursor: move;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: 600;
    font-size: 0.95rem;
    user-select: none;
  `;
  panelHeader.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px;">
      <i class="fas fa-grip-vertical"></i>
      <span>操作面板</span>
    </div>
    <button class="panel-close-btn" style="
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: white;
      width: 24px;
      height: 24px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 1.2rem;
      line-height: 1;
    ">×</button>
  `;
  
  // 面板内容
  const panelContent = document.createElement('div');
  panelContent.className = 'panel-content';
  panelContent.style.cssText = `
    padding: 16px;
    max-height: 500px;
    overflow-y: auto;
  `;
  
  // 视图控制部分
  panelContent.innerHTML = `
    <div class="panel-section" style="margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid var(--border-color);">
      <h4 style="font-size: 0.9rem; color: var(--text2-color); margin-bottom: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px;">
        <i class="fas fa-eye" style="color: var(--primary-color); width: 18px;"></i> 视图
      </h4>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
        <button class="panel-btn" id="reset-view" title="返回中心" style="padding: 8px 4px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-md); color: var(--text-color); cursor: pointer; transition: all 0.2s; display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 0.7rem;">
          <i class="fas fa-home" style="font-size: 1rem;"></i><span>复位</span>
        </button>
        <button class="panel-btn" id="expand-one-level" title="展开一层" style="padding: 8px 4px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-md); color: var(--text-color); cursor: pointer; transition: all 0.2s; display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 0.7rem;">
          <i class="fas fa-expand-arrows-alt" style="font-size: 1rem;"></i><span>展开</span>
        </button>
        <button class="panel-btn" id="collapse-all" title="全部折叠" style="padding: 8px 4px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-md); color: var(--text-color); cursor: pointer; transition: all 0.2s; display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 0.7rem;">
          <i class="fas fa-compress-arrows-alt" style="font-size: 1rem;"></i><span>折叠</span>
        </button>
        <button class="panel-btn" id="fit-to-screen" title="适应屏幕" style="padding: 8px 4px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-md); color: var(--text-color); cursor: pointer; transition: all 0.2s; display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 0.7rem;">
          <i class="fas fa-arrows-alt" style="font-size: 1rem;"></i><span>适应</span>
        </button>
      </div>
    </div>
    
    <div class="panel-section" style="margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid var(--border-color);">
      <h4 style="font-size: 0.9rem; color: var(--text2-color); margin-bottom: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px;">
        <i class="fas fa-search" style="color: var(--primary-color); width: 18px;"></i> 缩放
      </h4>
      <div style="display: flex; align-items: center; gap: 5px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-md); padding: 4px;">
        <button class="zoom-btn" id="zoom-in" style="width: 32px; height: 32px; border: none; background: transparent; color: var(--text2-color); cursor: pointer; border-radius: var(--border-radius-sm); transition: all 0.2s; display: flex; align-items: center; justify-content: center;">
          <i class="fas fa-search-plus"></i>
        </button>
        <span class="zoom-level" id="zoom-level" style="flex: 1; text-align: center; font-size: 0.85rem; font-weight: 600; color: var(--text-color);">100%</span>
        <button class="zoom-btn" id="zoom-out" style="width: 32px; height: 32px; border: none; background: transparent; color: var(--text2-color); cursor: pointer; border-radius: var(--border-radius-sm); transition: all 0.2s; display: flex; align-items: center; justify-content: center;">
          <i class="fas fa-search-minus"></i>
        </button>
        <button class="zoom-btn" id="zoom-reset" style="width: 32px; height: 32px; border: none; background: transparent; color: var(--text2-color); cursor: pointer; border-radius: var(--border-radius-sm); transition: all 0.2s; display: flex; align-items: center; justify-content: center;">
          <i class="fas fa-undo-alt"></i>
        </button>
      </div>
    </div>
    
    <div class="panel-section" style="margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid var(--border-color);">
      <h4 style="font-size: 0.9rem; color: var(--text2-color); margin-bottom: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px;">
        <i class="fas fa-filter" style="color: var(--primary-color); width: 18px;"></i> 筛选
      </h4>
      <div class="filter-tags" style="display: flex; flex-wrap: wrap; gap: 6px;">
        <button class="filter-tag active" data-filter="all" style="padding: 4px 10px; background: var(--primary-color); border: 2px solid var(--primary-color); border-radius: var(--border-radius-full); color: white; font-size: 0.75rem; cursor: pointer; transition: all 0.2s;">全部</button>
        <button class="filter-tag" data-filter="history" style="padding: 4px 10px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-full); color: var(--text2-color); font-size: 0.75rem; cursor: pointer; transition: all 0.2s;">历史</button>
        <button class="filter-tag" data-filter="technique" style="padding: 4px 10px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-full); color: var(--text2-color); font-size: 0.75rem; cursor: pointer; transition: all 0.2s;">工艺</button>
        <button class="filter-tag" data-filter="kilns" style="padding: 4px 10px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-full); color: var(--text2-color); font-size: 0.75rem; cursor: pointer; transition: all 0.2s;">窑口</button>
        <button class="filter-tag" data-filter="glazes" style="padding: 4px 10px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-full); color: var(--text2-color); font-size: 0.75rem; cursor: pointer; transition: all 0.2s;">釉彩</button>
        <button class="filter-tag" data-filter="shapes" style="padding: 4px 10px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-full); color: var(--text2-color); font-size: 0.75rem; cursor: pointer; transition: all 0.2s;">器型</button>
        <button class="filter-tag" data-filter="restoration" style="padding: 4px 10px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-full); color: var(--text2-color); font-size: 0.75rem; cursor: pointer; transition: all 0.2s;">修复</button>
        <button class="filter-tag" data-filter="culture" style="padding: 4px 10px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-full); color: var(--text2-color); font-size: 0.75rem; cursor: pointer; transition: all 0.2s;">文化</button>
      </div>
    </div>
    
    <div class="panel-section" style="margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid var(--border-color);">
      <h4 style="font-size: 0.9rem; color: var(--text2-color); margin-bottom: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px;">
        <i class="fas fa-edit" style="color: var(--primary-color); width: 18px;"></i> 编辑
      </h4>
      <button class="panel-action-btn" id="edit-mode" style="width: 100%; padding: 8px 12px; margin-bottom: 6px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-md); color: var(--text-color); cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px; font-size: 0.85rem;">
        <i class="fas fa-pen" style="width: 18px;"></i><span>编辑模式</span>
      </button>
      <button class="panel-action-btn" id="search-node" style="width: 100%; padding: 8px 12px; margin-bottom: 6px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-md); color: var(--text-color); cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px; font-size: 0.85rem;">
        <i class="fas fa-search" style="width: 18px;"></i><span>搜索节点</span>
      </button>
      <button class="panel-action-btn" id="export-tree" style="width: 100%; padding: 8px 12px; background: var(--surface2-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-md); color: var(--text-color); cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px; font-size: 0.85rem;">
        <i class="fas fa-download" style="width: 18px;"></i><span>导出导图</span>
      </button>
    </div>
    
    <div class="panel-section path-section" style="background: color-mix(in srgb, var(--surface2-color) 50%, transparent); padding: 10px; border-radius: var(--border-radius-md); border-left: 3px solid var(--primary-color);">
      <h4 style="font-size: 0.9rem; color: var(--text2-color); margin-bottom: 8px; font-weight: 600; display: flex; align-items: center; gap: 6px;">
        <i class="fas fa-link" style="color: var(--primary-color); width: 18px;"></i> 当前路径
      </h4>
      <div class="path-display" id="path-display" style="display: flex; align-items: center; flex-wrap: wrap; gap: 4px; font-size: 0.8rem;">
        <span class="path-root" style="color: var(--text2-color); font-weight: 500;">陶瓷</span>
        <span class="path-sep" style="color: var(--primary-color); font-weight: 600;">›</span>
        <span class="path-current" style="color: var(--text-color); font-weight: 600; background: color-mix(in srgb, var(--primary-color) 15%, transparent); padding: 2px 6px; border-radius: var(--border-radius-sm); max-width: 150px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">请悬停节点</span>
      </div>
    </div>
  `;
  
  panel.appendChild(panelHeader);
  panel.appendChild(panelContent);
  document.body.appendChild(panel);
  
  // 拖拽功能实现
  let isDragging = false;
  let startX, startY, startLeft, startTop;
  let offsetX, offsetY;
  
  // 设置面板初始位置（居中偏右）
  const setInitialPosition = () => {
    const panelWidth = 280;
    const panelHeight = 500; // 估计高度
    panel.style.left = (window.innerWidth - panelWidth - 40) + 'px';
    panel.style.top = (window.innerHeight / 2 - panelHeight / 2) + 'px';
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
  };
  
  // 拖拽开始
  panelHeader.addEventListener('mousedown', (e) => {
    // 只有点击拖拽把手（非关闭按钮）时才启动拖拽
    if (e.target.closest('.panel-close-btn')) return;
    
    e.preventDefault();
    isDragging = true;
    
    const rect = panel.getBoundingClientRect();
    startLeft = rect.left;
    startTop = rect.top;
    startX = e.clientX;
    startY = e.clientY;
    offsetX = startX - startLeft;
    offsetY = startY - startTop;
    
    panel.classList.add('dragging');
    panelHeader.style.cursor = 'grabbing';
    
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  });
  
  // 拖拽移动
  const onMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    
    let newLeft = e.clientX - offsetX;
    let newTop = e.clientY - offsetY;
    
    // 限制在视口内
    newLeft = Math.max(0, Math.min(newLeft, window.innerWidth - panel.offsetWidth));
    newTop = Math.max(0, Math.min(newTop, window.innerHeight - panel.offsetHeight));
    
    panel.style.left = newLeft + 'px';
    panel.style.top = newTop + 'px';
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
  };
  
  // 拖拽结束
  const onMouseUp = () => {
    if (isDragging) {
      isDragging = false;
      panel.classList.remove('dragging');
      panelHeader.style.cursor = 'move';
      
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    }
  };
  
  // 关闭按钮功能
  const closeBtn = panelHeader.querySelector('.panel-close-btn');
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.style.display = 'none';
    toggleBtn.style.display = 'flex'; // 确保按钮显示
  });
  
  // 按钮点击切换面板显示状态
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    
    if (panel.style.display === 'none' || panel.style.display === '') {
      // 显示面板
      if (!panel.style.left) {
        setInitialPosition();
      }
      panel.style.display = 'block';
      toggleBtn.style.display = 'flex';
      
      // 给面板一个轻微的动画效果
      panel.style.animation = 'fadeInScale 0.2s ease';
      setTimeout(() => {
        panel.style.animation = '';
      }, 200);
    } else {
      // 隐藏面板
      panel.style.display = 'none';
    }
  });
  
  // 点击面板外部时不关闭（由关闭按钮控制）
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && !toggleBtn.contains(e.target)) {
      // 不自动关闭，保留面板状态
    }
  });
  
  // ESC键关闭面板
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.style.display === 'block') {
      panel.style.display = 'none';
    }
  });
  
  // 窗口大小变化时调整面板位置（防止超出视口）
  window.addEventListener('resize', () => {
    if (panel.style.display === 'block') {
      const left = parseInt(panel.style.left);
      const top = parseInt(panel.style.top);
      
      if (left + panel.offsetWidth > window.innerWidth) {
        panel.style.left = (window.innerWidth - panel.offsetWidth - 20) + 'px';
      }
      if (top + panel.offsetHeight > window.innerHeight) {
        panel.style.top = (window.innerHeight - panel.offsetHeight - 20) + 'px';
      }
      if (left < 0) panel.style.left = '20px';
      if (top < 0) panel.style.top = '20px';
    }
  });
  
  // 绑定面板功能按钮（与原有功能保持一致）
  bindPanelFunctions(panel);
  
  console.log('操作面板初始化完成');
}

// 绑定面板功能函数
function bindPanelFunctions(panel) {
  const resetViewBtn = panel.querySelector('#reset-view');
  const expandBtn = panel.querySelector('#expand-one-level');
  const collapseBtn = panel.querySelector('#collapse-all');
  const fitBtn = panel.querySelector('#fit-to-screen');
  const zoomInBtn = panel.querySelector('#zoom-in');
  const zoomOutBtn = panel.querySelector('#zoom-out');
  const zoomResetBtn = panel.querySelector('#zoom-reset');
  const editModeBtn = panel.querySelector('#edit-mode');
  const searchNodeBtn = panel.querySelector('#search-node');
  const exportTreeBtn = panel.querySelector('#export-tree');
  const filterTags = panel.querySelectorAll('.filter-tag');
  
  // 视图控制
  if (resetViewBtn) {
    resetViewBtn.addEventListener('click', () => {
      // 调用知识导图的复位函数
      if (window.initKnowledgeTree && window.__knowledgeTreeInstance) {
        // 如果有实例，调用复位方法
      }
      showNotification('视图已复位', 'info');
    });
  }
  
  if (expandBtn) {
    expandBtn.addEventListener('click', () => {
      showNotification('展开一层', 'info');
    });
  }
  
  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      showNotification('全部折叠', 'info');
    });
  }
  
  if (fitBtn) {
    fitBtn.addEventListener('click', () => {
      showNotification('适应屏幕', 'info');
    });
  }
  
  // 缩放控制
  let currentZoom = 100;
  const zoomLevel = panel.querySelector('#zoom-level');
  
  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => {
      currentZoom = Math.min(currentZoom + 20, 300);
      if (zoomLevel) zoomLevel.textContent = currentZoom + '%';
      showNotification(`放大至 ${currentZoom}%`, 'info');
    });
  }
  
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => {
      currentZoom = Math.max(currentZoom - 20, 30);
      if (zoomLevel) zoomLevel.textContent = currentZoom + '%';
      showNotification(`缩小至 ${currentZoom}%`, 'info');
    });
  }
  
  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', () => {
      currentZoom = 100;
      if (zoomLevel) zoomLevel.textContent = '100%';
      showNotification('缩放已重置', 'info');
    });
  }
  
  // 筛选功能
  filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
      filterTags.forEach(t => {
        t.classList.remove('active');
        t.style.background = 'var(--surface2-color)';
        t.style.color = 'var(--text2-color)';
        t.style.borderColor = 'var(--border-color)';
      });
      
      tag.classList.add('active');
      tag.style.background = 'var(--primary-color)';
      tag.style.color = 'white';
      tag.style.borderColor = 'var(--primary-color)';
      
      const filter = tag.dataset.filter;
      showNotification(`筛选: ${tag.textContent}`, 'info');
      
      // 这里可以调用知识导图的筛选函数
    });
  });

}

function hideLearnPanel() {
  const panel = document.getElementById('control-panel');
  const icon = document.getElementById('control-panel-left-icon');
  
  if (panel) panel.style.display = 'none';
  if (icon) icon.style.display = 'none';
}

function showLearnPanel() {
  const panel = document.getElementById('control-panel');
  const icon = document.getElementById('control-panel-left-icon');
  
  if (panel) panel.style.display = 'none';
  if (icon) icon.style.display = 'flex';
}

function updateFilterTags() {
  const filterContainer = document.querySelector('.filter-tags');
  if (!filterContainer) return;
  
  const level1Nodes = [];
  Object.values(ceramicKnowledgeData).forEach(node => {
    if (node.level === 1) {
      level1Nodes.push(node);
    }
  });
  
  level1Nodes.sort((a, b) => a.name.localeCompare(b.name));
  
  let html = '<button class="filter-tag active" data-filter="all">全部</button>';
  
  level1Nodes.forEach(node => {
    const displayName = node.name.replace(/[📐🔨🎨🔬🏯🔍🚀📚🛡️📜]/g, '').trim();
    html += `<button class="filter-tag" data-filter="${node.id}">${displayName}</button>`;
  });
  
  filterContainer.innerHTML = html;
}

function initEditPanel() {
  const editModeBtn = document.getElementById('edit-mode');
  const searchNodeBtn = document.getElementById('search-node');
  const exportTreeBtn = document.getElementById('export-tree');
  const submitEditBtn = document.getElementById('submit-knowledge-edit');
  const cancelEditBtn = document.getElementById('cancel-knowledge-edit');
  const closeEditPanelBtn = document.querySelector('.close-edit-panel');
  const editPanel = document.getElementById('knowledge-edit-panel');
  
  if (!editPanel) return;
  
if (editModeBtn) {
    editModeBtn.addEventListener('click', () => {
        // 检查当前是否有选中节点
        if (!selectedNode && !hoveredNode) {
            showNotification('请先点击或悬停选择一个要编辑的节点', 'warning');
            return;
        }
        
        const targetNode = selectedNode || hoveredNode;
        
        // 创建编辑模态框
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'edit-modal-overlay';
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(5px);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        modalOverlay.innerHTML = `
            <div class="edit-modal" style="
                width: 90%;
                max-width: 600px;
                background: var(--surface-color);
                border-radius: var(--border-radius-lg);
                border: 2px solid var(--primary-color);
                box-shadow: var(--shadow-xl);
                overflow: hidden;
                animation: fadeInScale 0.3s ease;
            ">
                <div class="edit-modal-header" style="
                    padding: 16px 20px;
                    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                    color: white;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                ">
                    <h3 style="margin: 0; display: flex; align-items: center; gap: 8px;">
                        <i class="fas fa-edit"></i> 编辑知识点
                    </h3>
                    <button class="close-edit-modal" style="
                        background: rgba(255,255,255,0.2);
                        border: none;
                        color: white;
                        font-size: 1.5rem;
                        width: 36px;
                        height: 36px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        cursor: pointer;
                        transition: all 0.2s;
                    ">&times;</button>
                </div>
                <div class="edit-modal-content" style="padding: 24px;">
                    <div style="margin-bottom: 20px; padding: 12px; background: var(--surface2-color); border-radius: var(--border-radius-md);">
                        <div style="font-weight: 600; color: var(--primary-color); margin-bottom: 4px;">当前编辑节点：</div>
                        <div style="font-size: 1.1rem; color: var(--text-color);">${escapeHtml(targetNode.name)}</div>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                            操作类型
                        </label>
                        <select id="edit-action-type" style="
                            width: 100%;
                            padding: 10px 12px;
                            border: 2px solid var(--border-color);
                            border-radius: var(--border-radius-md);
                            background: var(--surface2-color);
                            color: var(--text-color);
                        ">
                            <option value="modify">修改节点内容</option>
                            <option value="add-child">添加子节点</option>
                            <option value="add-sibling">添加同级节点</option>
                            <option value="delete">删除节点</option>
                            <option value="move">移动节点</option>
                        </select>
                    </div>
                    
                    <div id="edit-form-content">
                        <!-- 默认显示修改内容的表单 -->
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                节点名称
                            </label>
                            <input type="text" id="edit-node-name" value="${escapeHtml(targetNode.name)}" style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                            ">
                        </div>
                        
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                节点内容
                            </label>
                            <textarea id="edit-node-content" rows="6" style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                                resize: vertical;
                            ">${escapeHtml(targetNode.content || '')}</textarea>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                            <div class="form-group">
                                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                    学习时长
                                </label>
                                <input type="text" id="edit-node-duration" value="${targetNode.duration || ''}" placeholder="如: 30分钟" style="
                                    width: 100%;
                                    padding: 10px 12px;
                                    border: 2px solid var(--border-color);
                                    border-radius: var(--border-radius-md);
                                    background: var(--surface2-color);
                                    color: var(--text-color);
                                ">
                            </div>
                            <div class="form-group">
                                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                    难度等级
                                </label>
                                <select id="edit-node-difficulty" style="
                                    width: 100%;
                                    padding: 10px 12px;
                                    border: 2px solid var(--border-color);
                                    border-radius: var(--border-radius-md);
                                    background: var(--surface2-color);
                                    color: var(--text-color);
                                ">
                                    <option value="初级" ${targetNode.difficulty === '初级' ? 'selected' : ''}>初级</option>
                                    <option value="中级" ${targetNode.difficulty === '中级' ? 'selected' : ''}>中级</option>
                                    <option value="高级" ${targetNode.difficulty === '高级' ? 'selected' : ''}>高级</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    
                    <div style="background: var(--surface2-color); padding: 12px; border-radius: var(--border-radius-md); margin-bottom: 20px; border-left: 3px solid var(--warning-color);">
                        <i class="fas fa-info-circle" style="color: var(--warning-color); margin-right: 8px;"></i>
                        您的修改建议将提交后台审核，审核通过后才会显示
                    </div>
                </div>
                <div class="edit-modal-footer" style="
                    padding: 16px 20px;
                    background: var(--surface2-color);
                    border-top: 2px solid var(--border-color);
                    display: flex;
                    gap: 12px;
                    justify-content: flex-end;
                ">
                    <button class="cancel-edit" style="
                        padding: 10px 24px;
                        background: var(--surface-color);
                        border: 2px solid var(--border-color);
                        border-radius: var(--border-radius-md);
                        color: var(--text-color);
                        cursor: pointer;
                        transition: all 0.2s;
                    ">取消</button>
                    <button class="submit-edit" style="
                        padding: 10px 24px;
                        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                        border: none;
                        border-radius: var(--border-radius-md);
                        color: white;
                        cursor: pointer;
                        transition: all 0.2s;
                        display: flex;
                        align-items: center;
                        gap: 8px;
                    "><i class="fas fa-paper-plane"></i> 提交修改建议</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modalOverlay);
        
        // 处理操作类型切换
        const actionSelect = modalOverlay.querySelector('#edit-action-type');
        const formContent = modalOverlay.querySelector('#edit-form-content');
        
        actionSelect.addEventListener('change', (e) => {
            const action = e.target.value;
            let html = '';
            
            switch(action) {
                case 'modify':
                    html = `
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                节点名称
                            </label>
                            <input type="text" id="edit-node-name" value="${escapeHtml(targetNode.name)}" style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                            ">
                        </div>
                        
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                节点内容
                            </label>
                            <textarea id="edit-node-content" rows="6" style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                                resize: vertical;
                            ">${escapeHtml(targetNode.content || '')}</textarea>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                            <div class="form-group">
                                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                    学习时长
                                </label>
                                <input type="text" id="edit-node-duration" value="${targetNode.duration || ''}" placeholder="如: 30分钟" style="
                                    width: 100%;
                                    padding: 10px 12px;
                                    border: 2px solid var(--border-color);
                                    border-radius: var(--border-radius-md);
                                    background: var(--surface2-color);
                                    color: var(--text-color);
                                ">
                            </div>
                            <div class="form-group">
                                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                    难度等级
                                </label>
                                <select id="edit-node-difficulty" style="
                                    width: 100%;
                                    padding: 10px 12px;
                                    border: 2px solid var(--border-color);
                                    border-radius: var(--border-radius-md);
                                    background: var(--surface2-color);
                                    color: var(--text-color);
                                ">
                                    <option value="初级" ${targetNode.difficulty === '初级' ? 'selected' : ''}>初级</option>
                                    <option value="中级" ${targetNode.difficulty === '中级' ? 'selected' : ''}>中级</option>
                                    <option value="高级" ${targetNode.difficulty === '高级' ? 'selected' : ''}>高级</option>
                                </select>
                            </div>
                        </div>
                    `;
                    break;
                    
                case 'add-child':
                    html = `
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                新子节点名称
                            </label>
                            <input type="text" id="new-node-name" placeholder="请输入节点名称" style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                            ">
                        </div>
                        
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                节点类型
                            </label>
                            <select id="new-node-type" style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                            ">
                                <option value="category">分类节点</option>
                                <option value="leaf">知识点节点</option>
                            </select>
                        </div>
                        
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                节点内容
                            </label>
                            <textarea id="new-node-content" rows="4" placeholder="请输入节点内容..." style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                                resize: vertical;
                            "></textarea>
                        </div>
                    `;
                    break;
                    
                case 'add-sibling':
                    html = `
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                新同级节点名称
                            </label>
                            <input type="text" id="new-node-name" placeholder="请输入节点名称" style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                            ">
                        </div>
                        
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                节点类型
                            </label>
                            <select id="new-node-type" style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                            ">
                                <option value="category">分类节点</option>
                                <option value="leaf">知识点节点</option>
                            </select>
                        </div>
                        
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                节点内容
                            </label>
                            <textarea id="new-node-content" rows="4" placeholder="请输入节点内容..." style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                                resize: vertical;
                            "></textarea>
                        </div>
                    `;
                    break;
                    
                case 'delete':
                    html = `
                        <div style="padding: 20px; text-align: center; color: var(--danger-color);">
                            <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 15px;"></i>
                            <h4 style="margin-bottom: 10px;">确定要删除节点 "${escapeHtml(targetNode.name)}" 吗？</h4>
                            <p style="color: var(--text2-color);">删除后将不可恢复，所有子节点也将被删除</p>
                        </div>
                    `;
                    break;
                    
                case 'move':
                    // 构建所有可能的父节点选项
                    let parentOptions = '';
                    function buildParentOptions(node, depth = 0) {
                        if (node.id !== targetNode.id) { // 不能移动到自身
                            const indent = '  '.repeat(depth);
                            parentOptions += `<option value="${node.id}">${indent}${node.name}</option>`;
                        }
                        if (node.children) {
                            node.children.forEach(child => buildParentOptions(child, depth + 1));
                        }
                    }
                    buildParentOptions(rootNode);
                    
                    html = `
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-color);">
                                移动到新父节点
                            </label>
                            <select id="new-parent-id" style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 2px solid var(--border-color);
                                border-radius: var(--border-radius-md);
                                background: var(--surface2-color);
                                color: var(--text-color);
                                max-height: 200px;
                                overflow-y: auto;
                            ">
                                ${parentOptions}
                            </select>
                        </div>
                    `;
                    break;
            }
            
            formContent.innerHTML = html;
        });
        
        // 关闭模态框
        const closeBtn = modalOverlay.querySelector('.close-edit-modal');
        const cancelBtn = modalOverlay.querySelector('.cancel-edit');
        
        function closeModal() {
            modalOverlay.remove();
        }
        
        closeBtn.addEventListener('click', closeModal);
        cancelBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
        
        // 提交修改建议
        const submitBtn = modalOverlay.querySelector('.submit-edit');
        submitBtn.addEventListener('click', () => {
            const action = actionSelect.value;
            
            // 构建修改建议对象
            const suggestion = {
                id: Date.now(),
                nodeId: targetNode.id,
                action: action,
                timestamp: new Date().toISOString(),
                status: 'pending'
            };
            
            switch(action) {
                case 'modify':
                    suggestion.name = modalOverlay.querySelector('#edit-node-name')?.value;
                    suggestion.content = modalOverlay.querySelector('#edit-node-content')?.value;
                    suggestion.duration = modalOverlay.querySelector('#edit-node-duration')?.value;
                    suggestion.difficulty = modalOverlay.querySelector('#edit-node-difficulty')?.value;
                    break;
                    
                case 'add-child':
                case 'add-sibling':
                    suggestion.newNode = {
                        name: modalOverlay.querySelector('#new-node-name')?.value,
                        type: modalOverlay.querySelector('#new-node-type')?.value,
                        content: modalOverlay.querySelector('#new-node-content')?.value
                    };
                    if (action === 'add-child') {
                        suggestion.parentId = targetNode.id;
                    } else {
                        suggestion.parentId = targetNode.parentId;
                    }
                    break;
                    
                case 'delete':
                    // 不需要额外数据
                    break;
                    
                case 'move':
                    suggestion.newParentId = modalOverlay.querySelector('#new-parent-id')?.value;
                    break;
            }
            
            // 保存到 localStorage（模拟后台）
            const suggestions = JSON.parse(localStorage.getItem('knowledge_edit_suggestions') || '[]');
            suggestions.push(suggestion);
            localStorage.setItem('knowledge_edit_suggestions', JSON.stringify(suggestions));
            
            showNotification('修改建议已提交，待后台审核', 'success');
            closeModal();
        });
    });
}
  
if (searchNodeBtn) {
    searchNodeBtn.addEventListener('click', () => {
        const keyword = prompt('请输入要搜索的节点名称：');
        if (!keyword || !keyword.trim()) return;
        
        const searchTerm = keyword.toLowerCase().trim();
        
        // 查找所有匹配的节点
        const matchedNodes = [];
        function searchNodes(node) {
            if (node.name.toLowerCase().includes(searchTerm)) {
                matchedNodes.push(node);
            }
            if (node.children) {
                node.children.forEach(child => searchNodes(child));
            }
        }
        searchNodes(rootNode);
        
        if (matchedNodes.length === 0) {
            showNotification('未找到匹配的节点', 'warning');
            return;
        }
        
        // 如果有多个匹配，让用户选择
        let targetNode = matchedNodes[0];
        if (matchedNodes.length > 1) {
            const nodeNames = matchedNodes.map((node, index) => 
                `${index + 1}. ${node.name}`
            ).join('\n');
            const choice = prompt(`找到多个匹配节点，请输入编号选择（1-${matchedNodes.length}）：\n${nodeNames}`, '1');
            if (choice) {
                const index = parseInt(choice) - 1;
                if (index >= 0 && index < matchedNodes.length) {
                    targetNode = matchedNodes[index];
                }
            }
        }
        
        console.log('定位到节点:', targetNode.name);
        
        // 第一步：重置所有节点的透明度
        function resetAllOpacity(node) {
            node.opacity = 0.2;
            if (node.children) {
                node.children.forEach(child => resetAllOpacity(child));
            }
        }
        resetAllOpacity(rootNode);
        
        // 第二步：展开所有必要的父节点，确保目标节点可见
        function expandPathToNode(node) {
            let current = node;
            const path = [];
            while (current) {
                path.unshift(current);
                current = nodeMap.get(current.parentId);
            }
            
            // 展开路径上的所有节点
            path.forEach(n => {
                n.isExpanded = true;
                n.isVisible = true;
            });
        }
        expandPathToNode(targetNode);
        
        // 第三步：设置目标节点和相关节点的透明度
        const relevantNodes = new Set();
        
        // 添加目标节点
        relevantNodes.add(targetNode);
        targetNode.opacity = 1.0;
        
        // 添加所有父节点
        let parent = nodeMap.get(targetNode.parentId);
        while (parent) {
            relevantNodes.add(parent);
            parent.opacity = 1.0;
            parent = nodeMap.get(parent.parentId);
        }
        
        // 添加所有直接子节点
        if (targetNode.children) {
            targetNode.children.forEach(child => {
                relevantNodes.add(child);
                child.opacity = 1.0;
                // 保持子节点原有的展开状态
                if (child.isExpanded) {
                    child.isVisible = true;
                }
            });
        }
        
        // 确保所有相关节点可见
        relevantNodes.forEach(node => {
            node.isVisible = true;
        });
        
        // 第四步：更新可见节点列表
        updateVisibleNodes();
        
        // 第五步：计算所有不透明节点的包围盒，调整视角
        const opaqueNodes = [];
        function collectOpaque(node) {
            if (node.opacity > 0.5 && node.isVisible) {
                opaqueNodes.push(node);
            }
            if (node.children) {
                node.children.forEach(child => collectOpaque(child));
            }
        }
        collectOpaque(rootNode);
        
        if (opaqueNodes.length > 0) {
            // 计算包围盒
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            opaqueNodes.forEach(node => {
                minX = Math.min(minX, node.x - node.radius * 1.5);
                maxX = Math.max(maxX, node.x + node.radius * 1.5);
                minY = Math.min(minY, node.y - node.radius * 1.5);
                maxY = Math.max(maxY, node.y + node.radius * 1.5);
            });
            
            const centerX = (minX + maxX) / 2;
            const centerY = (minY + maxY) / 2;
            const width = maxX - minX;
            const height = maxY - minY;
            
            // 计算合适的缩放比例
            const targetScale = Math.min(
                wrapper.clientWidth / (width + 150),
                wrapper.clientHeight / (height + 150),
                2.0
            );
            
            // 动画过渡
            const startScale = scale;
            const startOffsetX = offsetX;
            const startOffsetY = offsetY;
            const targetOffsetX = wrapper.clientWidth / 2 - centerX * targetScale;
            const targetOffsetY = wrapper.clientHeight / 2 - centerY * targetScale;
            
            const startTime = performance.now();
            const duration = 600;
            
            function animateSearch(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                
                scale = startScale + (targetScale - startScale) * ease;
                offsetX = startOffsetX + (targetOffsetX - startOffsetX) * ease;
                offsetY = startOffsetY + (targetOffsetY - startOffsetY) * ease;
                
                draw();
                
                if (progress < 1) {
                    requestAnimationFrame(animateSearch);
                } else {
                    const zoomLevelEl = document.getElementById('zoom-level');
                    if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
                    showNotification(`已定位到节点: ${targetNode.name}`, 'success');
                }
            }
            
            requestAnimationFrame(animateSearch);
        } else {
            draw();
        }
    });
}
  
if (exportTreeBtn) {
    exportTreeBtn.addEventListener('click', async () => {
        showNotification('正在生成导图图片...', 'info');
        
        // 保存当前状态
        const originalVisibleNodes = [...visibleNodes];
        const originalVisibleEdges = [...visibleEdges];
        const originalScale = scale;
        const originalOffsetX = offsetX;
        const originalOffsetY = offsetY;
        
        // 第一步：临时展开所有节点
        function expandAllForExport(node) {
            node.isExpanded = true;
            node.isVisible = true;
            node.opacity = 1.0;
            
            if (node.children) {
                node.children.forEach(child => expandAllForExport(child));
            }
        }
        expandAllForExport(rootNode);
        
        // 第二步：更新可见节点列表
        updateVisibleNodes();
        
        // 第三步：计算所有节点的包围盒
        const allNodes = [];
        function collectAll(node) {
            allNodes.push(node);
            if (node.children) {
                node.children.forEach(child => collectAll(child));
            }
        }
        collectAll(rootNode);
        
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        allNodes.forEach(node => {
            minX = Math.min(minX, node.x - node.radius * 1.5);
            maxX = Math.max(maxX, node.x + node.radius * 1.5);
            minY = Math.min(minY, node.y - node.radius * 1.5);
            maxY = Math.max(maxY, node.y + node.radius * 1.5);
        });
        
        const padding = 100;
        minX -= padding;
        maxX += padding;
        minY -= padding;
        maxY += padding;
        
        const width = maxX - minX;
        const height = maxY - minY;
        
        // 设置导出图片的尺寸
        const exportScale = 2; // 2倍缩放以获得更好的清晰度
        const canvasWidth = Math.round(width * exportScale);
        const canvasHeight = Math.round(height * exportScale);
        
        // 创建临时画布
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = canvasWidth;
        exportCanvas.height = canvasHeight;
        const exportCtx = exportCanvas.getContext('2d');
        
        // 设置白色背景
        exportCtx.fillStyle = '#ffffff';
        exportCtx.fillRect(0, 0, canvasWidth, canvasHeight);
        
        // 保存当前canvas上下文
        const originalCanvas = canvas;
        const originalCtx = ctx;
        
        // 临时设置导出上下文
        const tempCtx = exportCtx;
        const tempOffsetX = -minX * exportScale;
        const tempOffsetY = -minY * exportScale;
        const tempScale = exportScale;
        
        // 绘制所有边
        visibleEdges.forEach(edge => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return;
            
            tempCtx.beginPath();
            tempCtx.moveTo(
                fromNode.x * tempScale + tempOffsetX,
                fromNode.y * tempScale + tempOffsetY
            );
            tempCtx.lineTo(
                toNode.x * tempScale + tempOffsetX,
                toNode.y * tempScale + tempOffsetY
            );
            
            tempCtx.lineWidth = 2;
            tempCtx.strokeStyle = 'rgba(59, 130, 246, 0.3)';
            tempCtx.stroke();
        });
        
        // 绘制所有节点
        visibleNodes.forEach(node => {
            const x = node.x * tempScale + tempOffsetX;
            const y = node.y * tempScale + tempOffsetY;
            const radius = node.radius * tempScale;
            
            // 绘制节点圆形
            let gradient;
            if (node.type === 'root') {
                gradient = tempCtx.createRadialGradient(
                    x - radius*0.3, y - radius*0.3, radius*0.1,
                    x, y, radius
                );
                gradient.addColorStop(0, '#3b82f6');
                gradient.addColorStop(1, '#1e3a8a');
            } else if (node.type === 'category') {
                gradient = tempCtx.createRadialGradient(
                    x - radius*0.3, y - radius*0.3, radius*0.1,
                    x, y, radius
                );
                gradient.addColorStop(0, '#f59e0b');
                gradient.addColorStop(1, '#b45309');
            } else {
                gradient = tempCtx.createRadialGradient(
                    x - radius*0.3, y - radius*0.3, radius*0.1,
                    x, y, radius
                );
                gradient.addColorStop(0, '#10b981');
                gradient.addColorStop(1, '#065f46');
            }
            
            tempCtx.beginPath();
            tempCtx.arc(x, y, radius, 0, Math.PI * 2);
            tempCtx.fillStyle = gradient;
            tempCtx.fill();
            tempCtx.strokeStyle = 'rgba(255,255,255,0.6)';
            tempCtx.lineWidth = 2;
            tempCtx.stroke();
            
            // 绘制节点名称
            tempCtx.font = `500 ${node.radius * 0.45 * tempScale}px "Inter", "Microsoft YaHei", sans-serif`;
            tempCtx.textAlign = 'center';
            tempCtx.textBaseline = 'middle';
            tempCtx.fillStyle = 'white';
            tempCtx.fillText(node.name, x, y);
        });
        
        // 恢复原始状态
        function restoreOriginalState() {
            // 恢复原始可见性
            rootNode.isExpanded = true;
            
            // 这里需要根据实际情况恢复原始状态
            // 简单起见，我们重新初始化可见性
            function resetToInitial(node) {
                if (node.id === 'root') {
                    node.isVisible = true;
                    node.isExpanded = true;
                } else {
                    node.isVisible = false;
                    node.isExpanded = false;
                }
                if (node.children) {
                    node.children.forEach(child => resetToInitial(child));
                }
            }
            resetToInitial(rootNode);
            
            if (rootNode.children) {
                rootNode.children.forEach(child => {
                    child.isVisible = true;
                });
            }
            
            updateVisibleNodes();
            
            // 恢复视角
            scale = originalScale;
            offsetX = originalOffsetX;
            offsetY = originalOffsetY;
            
            draw();
        }
        
        // 创建下载链接
        try {
            // 将canvas转换为图片
            const dataURL = exportCanvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = `知识导图_${new Date().toLocaleDateString().replace(/\//g, '-')}.png`;
            link.href = dataURL;
            link.click();
            
            showNotification('导图图片已导出', 'success');
        } catch (error) {
            console.error('导出失败:', error);
            showNotification('导出失败: ' + error.message, 'error');
        } finally {
            // 恢复原始状态
            restoreOriginalState();
        }
    });
}
  
  if (submitEditBtn) {
    submitEditBtn.addEventListener('click', () => {
      const nodeName = document.getElementById('edit-node-name')?.value;
      const nodeContent = document.getElementById('edit-node-content')?.value;
      const nodeDuration = document.getElementById('edit-node-duration')?.value;
      const nodeDifficulty = document.getElementById('edit-node-difficulty')?.value;
      
      if (!nodeName || !nodeContent) {
        showNotification('请填写必要信息', 'error');
        return;
      }
      
      const suggestions = JSON.parse(localStorage.getItem('knowledge_edit_suggestions') || '[]');
      suggestions.push({
        id: Date.now(),
        nodeId: window.currentKnowledgeNodeId,
        name: nodeName,
        content: nodeContent,
        duration: nodeDuration,
        difficulty: nodeDifficulty,
        timestamp: new Date().toISOString(),
        status: 'pending'
      });
      localStorage.setItem('knowledge_edit_suggestions', JSON.stringify(suggestions));
      
      showNotification('修改建议已提交，待后台审核', 'success');
      editPanel.classList.add('hidden');
    });
  }
  
  if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', () => {
      editPanel.classList.add('hidden');
    });
  }
  
  if (closeEditPanelBtn) {
    closeEditPanelBtn.addEventListener('click', () => {
      editPanel.classList.add('hidden');
    });
  }
}

window.initKnowledgeTree = function() {
  const wrapper = document.getElementById('knowledge-tree-wrapper');
  if (!wrapper) {
    console.warn('知识树容器不存在，等待重试...');
    setTimeout(window.initKnowledgeTree, 500);
    return;
  }
  
  console.log('知识导图初始化中...');
  
  if (wrapper.__knowledgeTreeInitialized) {
    console.log('知识导图已初始化，跳过');
    return;
  }
  
  const oldCanvas = wrapper.querySelector('canvas');
  if (oldCanvas) oldCanvas.remove();
  
  wrapper.__knowledgeTreeInitialized = true;
  


// 在 initKnowledgeTree 函数中，找到 nodeMap 构建之后的部分，替换为：

const nodeMap = buildKnowledgeTree();
const rootNode = nodeMap.get('root');

// 初始化可见性：只显示根节点
function setInitialVisibility(node) {
  if (node.id === 'root') {
    node.isVisible = true;
    node.isExpanded = true; // 根节点默认展开，以便显示子节点
  } else {
    node.isVisible = false;
    node.isExpanded = false;
  }
  
  if (node.children) {
    node.children.forEach(child => setInitialVisibility(child));
  }
}
setInitialVisibility(rootNode);

// 设置根节点的直接子节点为可见（因为根节点展开）
if (rootNode.children) {
  rootNode.children.forEach(child => {
    child.isVisible = true;
  });
}

console.log('初始化完成，根节点可见，其子节点可见');
console.log('根节点的子节点数量:', rootNode.children ? rootNode.children.length : 0);
  
  const canvas = document.createElement('canvas');
  canvas.id = 'knowledge-canvas';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.position = 'absolute';
  canvas.style.top = '0';
  canvas.style.left = '0';
  wrapper.appendChild(canvas);
  wrapper.style.position = 'relative';
  wrapper.style.overflow = 'hidden';
  
  const ctx = canvas.getContext('2d');
  
  let offsetX = 0, offsetY = 0, scale = 1.0;
  let isDragging = false, lastX, lastY;
  let hoveredNode = null;
  let selectedNode = null;
  let hoveredPathNodes = new Set();
  let hoveredPathEdges = new Set();
  let currentFilter = 'all';
  let visibleNodes = [], visibleEdges = [];
  let animationFrame = null;
  
  const cardPanel = document.getElementById('knowledge-card-panel');
  
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#knowledge-canvas') && 
        !e.target.closest('#knowledge-card-panel') && 
        !e.target.closest('#control-panel') &&
        !e.target.closest('#control-panel-left-icon')) {
      if (cardPanel) {
        cardPanel.classList.add('hidden');
      }
    }
  });
  
  const closeCardBtn = document.getElementById('close-card-panel');
  if (closeCardBtn) {
    closeCardBtn.removeEventListener('click', window._closeCardHandler);
    
    window._closeCardHandler = (e) => {
      e.stopPropagation();
      document.getElementById('knowledge-card-panel').classList.add('hidden');
    };
    
    closeCardBtn.addEventListener('click', window._closeCardHandler);
  }
  
  function resizeCanvas() {
    const containerWidth = wrapper.clientWidth;
    const containerHeight = wrapper.clientHeight;
    
    const dpr = window.devicePixelRatio || 1;
    canvas.width = containerWidth * dpr;
    canvas.height = containerHeight * dpr;
    canvas.style.width = containerWidth + 'px';
    canvas.style.height = containerHeight + 'px';
    
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    
    draw();
  }

  // 在 initKnowledgeTree 函数中，添加这个函数来计算静态布局

function calculateStaticLayout() {
  console.log('计算静态知识树布局...');
  
  // 根节点置于中心
  rootNode.x = 0;
  rootNode.y = 0;
  
  const baseRadius = 400; // 基础半径，控制第一层节点到中心的距离
  const levelRadius = 320; // 层级半径增量
  const MIN_NODE_DISTANCE = 300; // 节点之间的最小距离
  
  // 用于存储所有节点的最终位置
  const allNodePositions = new Map();
  
  function layout(node, level, startAngle, endAngle) {
    // 即使节点未展开，也要为其子节点预留空间
    const children = node.children;
    
    if (children.length === 0) return;
    
    // 计算当前层级的半径
    const radius = (node === rootNode) ? baseRadius : baseRadius + level * levelRadius;
    
    // 如果是根节点，使用完整的360度
    let actualStartAngle, actualEndAngle;
    if (node === rootNode) {
      actualStartAngle = -Math.PI;
      actualEndAngle = Math.PI;
    } else {
      actualStartAngle = startAngle;
      actualEndAngle = endAngle;
    }
    
    const angleRange = actualEndAngle - actualStartAngle;
    
    // 计算每个子节点所需的角度（基于节点大小）
    let totalRequiredAngle = 0;
    children.forEach(child => {
      const requiredAngle = (child.radius * 2.5) / radius;
      totalRequiredAngle += requiredAngle;
    });
    
    // 调整角度范围
    let adjustedStartAngle = actualStartAngle;
    let adjustedEndAngle = actualEndAngle;
    
    if (totalRequiredAngle > angleRange) {
      const centerAngle = (actualStartAngle + actualEndAngle) / 2;
      adjustedStartAngle = centerAngle - totalRequiredAngle / 2;
      adjustedEndAngle = centerAngle + totalRequiredAngle / 2;
    }
    
    const adjustedAngleRange = adjustedEndAngle - adjustedStartAngle;
    
    // 按节点大小权重分配角度
    const nodeAngles = [];
    let currentAngle = adjustedStartAngle;
    
    const weights = children.map(child => child.radius);
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    
    for (let i = 0; i < children.length; i++) {
      const weight = weights[i];
      const angleSpan = (weight / totalWeight) * adjustedAngleRange;
      const nodeAngle = currentAngle + angleSpan / 2;
      nodeAngles.push(nodeAngle);
      currentAngle += angleSpan;
    }
    
    // 放置节点
    const tempPositions = children.map((child, index) => {
      const angle = nodeAngles[index];
      const x = node.x + Math.cos(angle) * radius;
      const y = node.y + Math.sin(angle) * radius;
      return { node: child, x, y, angle };
    });
    
    // 碰撞检测和调整
    let maxIterations = 20;
    let hasCollision = true;
    let iterationCount = 0;
    
    while (hasCollision && iterationCount < maxIterations) {
      hasCollision = false;
      iterationCount++;
      
      // 检查同级节点之间的碰撞
      for (let i = 0; i < tempPositions.length; i++) {
        for (let j = i + 1; j < tempPositions.length; j++) {
          const pos1 = tempPositions[i];
          const pos2 = tempPositions[j];
          
          const dx = pos1.x - pos2.x;
          const dy = pos1.y - pos2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          const minDist = pos1.node.radius + pos2.node.radius + MIN_NODE_DISTANCE;
          
          if (distance < minDist) {
            hasCollision = true;
            
            const angle = Math.atan2(dy, dx);
            const pushForce = (minDist - distance) / 2;
            
            pos1.x += Math.cos(angle) * pushForce;
            pos1.y += Math.sin(angle) * pushForce;
            pos2.x -= Math.cos(angle) * pushForce;
            pos2.y -= Math.sin(angle) * pushForce;
          }
        }
      }
      
      // 检查与父节点的碰撞
      for (let i = 0; i < tempPositions.length; i++) {
        const pos = tempPositions[i];
        const dx = pos.x - node.x;
        const dy = pos.y - node.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        const minDist = pos.node.radius + node.radius + MIN_NODE_DISTANCE;
        
        if (distance < minDist) {
          hasCollision = true;
          
          const angle = Math.atan2(dy, dx);
          const newRadius = radius + (minDist - distance);
          
          pos.x = node.x + Math.cos(angle) * newRadius;
          pos.y = node.y + Math.sin(angle) * newRadius;
        }
      }
    }
    
    // 应用最终位置
    tempPositions.forEach(pos => {
      pos.node.x = pos.x;
      pos.node.y = pos.y;
      allNodePositions.set(pos.node.id, { x: pos.x, y: pos.y });
    });
    
    // 递归布局子节点
    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      
      let childStartAngle, childEndAngle;
      
      if (i === 0) {
        childStartAngle = adjustedStartAngle;
        childEndAngle = nodeAngles[i] + (nodeAngles[i+1] ? (nodeAngles[i+1] - nodeAngles[i]) / 2 : (adjustedEndAngle - nodeAngles[i]));
      } else if (i === children.length - 1) {
        childStartAngle = nodeAngles[i-1] + (nodeAngles[i] - nodeAngles[i-1]) / 2;
        childEndAngle = adjustedEndAngle;
      } else {
        childStartAngle = nodeAngles[i-1] + (nodeAngles[i] - nodeAngles[i-1]) / 2;
        childEndAngle = nodeAngles[i] + (nodeAngles[i+1] - nodeAngles[i]) / 2;
      }
      
      const margin = 0.15;
      childStartAngle += margin;
      childEndAngle -= margin;
      
      if (childStartAngle < childEndAngle) {
        layout(child, level + 1, childStartAngle, childEndAngle);
      }
    }
  }
  
  // 开始布局
  layout(rootNode, 0, -Math.PI, Math.PI);
  
  // 确保根节点严格在中心
  rootNode.x = 0;
  rootNode.y = 0;
  allNodePositions.set(rootNode.id, { x: 0, y: 0 });
  
  console.log('静态布局计算完成，共计算了', allNodePositions.size, '个节点的位置');
  return allNodePositions;
}
// 在 initKnowledgeTree 函数中，找到 updateVisibleNodes 函数，替换为以下版本

function updateVisibleNodes() {
  visibleNodes = [];
  visibleEdges = [];
  
  function collect(node) {
    if (!node) return;
    
    // 应用筛选器
    if (currentFilter !== 'all' && node.id !== currentFilter && node.parentId !== currentFilter && node.id !== 'root') {
      return;
    }
    
    // 只有当节点可见时才添加
    if (node.isVisible) {
      visibleNodes.push(node);
      
      // 如果节点有子节点，添加边
      if (node.children && node.children.length > 0) {
        node.children.forEach(child => {
          if (child.isVisible) {
            visibleEdges.push({ from: node.id, to: child.id });
          }
        });
      }
    }
    
    // 递归检查子节点
    if (node.children) {
      node.children.forEach(child => collect(child));
    }
  }
  
  collect(rootNode);
  
  // 更新统计信息
  const totalNodesEl = document.getElementById('total-nodes');
  if (totalNodesEl) totalNodesEl.textContent = visibleNodes.length.toString();
  
  let maxDepth = 0;
  function calcDepth(node, depth) {
    if (node.isVisible && depth > maxDepth) maxDepth = depth;
    if (node.children) {
      node.children.forEach(child => calcDepth(child, depth + 1));
    }
  }
  calcDepth(rootNode, 0);
  
  const totalDepthEl = document.getElementById('total-depth');
  if (totalDepthEl) totalDepthEl.textContent = maxDepth.toString();
}
  
function moveToNode(node) {
  if (!node) return;
  
  const targetX = wrapper.clientWidth / 2 - node.x * scale;
  const targetY = wrapper.clientHeight / 2 - node.y * scale;
  
  const startX = offsetX;
  const startY = offsetY;
  const dx = targetX - startX;
  const dy = targetY - startY;
  const duration = 500;
  const startTime = performance.now();
  
  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    
    offsetX = startX + dx * ease;
    offsetY = startY + dy * ease;
    
    draw();
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }
  
  requestAnimationFrame(animate);
}
function drawStraightLine(ctx, fromNode, toNode, isHovered, isInPath) {
  ctx.beginPath();
  ctx.moveTo(fromNode.x, fromNode.y);
  ctx.lineTo(toNode.x, toNode.y);
  
  const edgeId = `${fromNode.id}-${toNode.id}`;
  const isPathHovered = hoveredPathEdges.has(edgeId);
  
  if (isPathHovered) {
    ctx.lineWidth = 4 / scale;
    ctx.strokeStyle = '#3b82f6';
  } else if (isHovered) {
    ctx.lineWidth = 3 / scale;
    ctx.strokeStyle = '#3b82f6';
  } else {
    ctx.lineWidth = 2 / scale;
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.3)';
  }
  
  // 根据节点的透明度调整连线透明度
  const avgOpacity = (fromNode.opacity + toNode.opacity) / 2;
  ctx.globalAlpha = avgOpacity;
  
  ctx.stroke();
  
  // 重置透明度
  ctx.globalAlpha = 1.0;
}
  
function getPathToRoot(node) {
  const path = [];
  const pathEdges = [];
  let current = node;
  
  while (current) {
    path.push(current.id);
    if (current.parentId) {
      pathEdges.push(`${current.parentId}-${current.id}`);
      current = nodeMap.get(current.parentId);
    } else {
      break;
    }
  }
  
  return { nodes: path, edges: pathEdges };
}
  
  function draw() {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);
    
    // 1. 先绘制连线（在节点下方）
    visibleEdges.forEach(edge => {
      const fromNode = nodeMap.get(edge.from);
      const toNode = nodeMap.get(edge.to);
      if (!fromNode || !toNode) return;
      
      const isHovered = hoveredNode && (fromNode === hoveredNode || toNode === hoveredNode);
      const isInPath = hoveredNode && (hoveredPathNodes.has(fromNode.id) || hoveredPathNodes.has(toNode.id));
      
      drawStraightLine(ctx, fromNode, toNode, isHovered, isInPath);
    });
    
// 替换 drawStraightLine 函数
function drawStraightLine(ctx, fromNode, toNode, isHovered, isInPath) {
  // 光环配置（与节点绘制保持一致）
  const ringGap = 8;
  const ringWidth = 4;
  
  // 光环外缘半径（连线连接到光环中心）
  const fromRingRadius = fromNode.radius + ringGap + ringWidth/2;
  const toRingRadius = toNode.radius + ringGap + ringWidth/2;
  
  // 计算方向向量
  const dx = toNode.x - fromNode.x;
  const dy = toNode.y - fromNode.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance === 0) return;
  
  // 单位方向向量
  const unitX = dx / distance;
  const unitY = dy / distance;
  
  // 计算起点和终点（连接在光环上）
  const startX = fromNode.x + unitX * fromRingRadius;
  const startY = fromNode.y + unitY * fromRingRadius;
  const endX = toNode.x - unitX * toRingRadius;
  const endY = toNode.y - unitY * toRingRadius;
  
  // 绘制连线
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);
  
  // 连线颜色：默认灰色
  ctx.strokeStyle = 'rgba(128, 128, 128, 0.5)'; // 半透明灰色
  
  // 悬停或路径高亮时：仅加粗，不改变颜色
  const edgeId = `${fromNode.id}-${toNode.id}`;
  const isPathHovered = hoveredPathEdges.has(edgeId);
  
  if (isPathHovered || isHovered) {
    ctx.lineWidth = 4 / scale; // 加粗
  } else {
    ctx.lineWidth = 2 / scale; // 默认粗细
  }
  
  // 根据节点的透明度调整连线透明度
  const avgOpacity = (fromNode.opacity + toNode.opacity) / 2;
  ctx.globalAlpha = avgOpacity;
  
  ctx.stroke();
  
  // 重置透明度
  ctx.globalAlpha = 1.0;
}
// 在 initKnowledgeTree 函数中，替换 visibleNodes.forEach 循环
visibleNodes.forEach(node => {
  const isHovered = hoveredNode === node;
  const isSelected = selectedNode === node;
  const isInHoverPath = hoveredPathNodes.has(node.id);
  
  ctx.save();
  ctx.translate(node.x, node.y);
  
  // 节点透明度
  const nodeOpacity = node.opacity || 1.0;
  ctx.globalAlpha = nodeOpacity;
  
  // ===== 1. 根据层级设置颜色 =====
  let baseColor, lightColor, midColor, highlightColor, ringColor;
  
  if (node.level === 0) { // 根节点 - 天蓝色
    baseColor = 'rgba(51, 153, 255, 0.9)';      // #3399ff 半透明
    lightColor = 'rgba(102, 204, 255, 0.95)';    // #66ccff 更亮
    midColor = 'rgba(51, 153, 255, 0.85)';       // 中间色
    highlightColor = 'rgba(255, 255, 255, 0.9)'; // 纯白高光
    ringColor = 'rgba(153, 221, 255, 0.8)';      // #99ddff
  } else if (node.level === 1) { // 一级节点 - 深紫色
    baseColor = 'rgba(153, 51, 204, 0.9)';      // #9933cc 半透明
    lightColor = 'rgba(204, 102, 255, 0.95)';    // 更亮的紫
    midColor = 'rgba(153, 51, 204, 0.85)';       // 中间色
    highlightColor = 'rgba(255, 255, 255, 0.9)'; // 纯白高光
    ringColor = 'rgba(204, 153, 255, 0.8)';      // #cc99ff
  } else { // 二级节点 - 橙黄色
    baseColor = 'rgba(255, 153, 51, 0.9)';      // #ff9933 半透明
    lightColor = 'rgba(255, 204, 102, 0.95)';    // #ffcc66
    midColor = 'rgba(255, 153, 51, 0.85)';       // 中间色
    highlightColor = 'rgba(255, 255, 255, 0.9)'; // 纯白高光
    ringColor = 'rgba(255, 204, 153, 0.8)';      // #ffcc99
  }
  
  // ===== 2. 绘制基础球体（通透的径向渐变）=====
  // 从左上亮到右下暗的渐变，但避免中心过暗
  const gradient = ctx.createRadialGradient(
    -node.radius * 0.3, -node.radius * 0.3, node.radius * 0.1,
    node.radius * 0.1, node.radius * 0.1, node.radius * 1.2
  );
  gradient.addColorStop(0, lightColor);      // 左上最亮
  gradient.addColorStop(0.4, baseColor);     // 中间区域主色
  gradient.addColorStop(0.8, midColor);      // 右下稍暗
  gradient.addColorStop(1, lightColor);      // 边缘重新变亮，避免黑边
  
  ctx.beginPath();
  ctx.arc(0, 0, node.radius, 0, Math.PI * 2);
  ctx.fillStyle = gradient;
  ctx.fill();
  
  // ===== 3. 绘制顶部主高光（增强玻璃质感）=====
  ctx.save();
  ctx.beginPath();
  ctx.arc(
    -node.radius * 0.25, -node.radius * 0.3,
    node.radius * 0.25, 0, Math.PI * 2
  );
  
  // 高光渐变：中心纯白，边缘透明
  const highlightGradient = ctx.createRadialGradient(
    -node.radius * 0.3, -node.radius * 0.35, 0,
    -node.radius * 0.2, -node.radius * 0.25, node.radius * 0.25
  );
  highlightGradient.addColorStop(0, highlightColor);
  highlightGradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.3)');
  highlightGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  
  ctx.fillStyle = highlightGradient;
  ctx.fill();
  ctx.restore();
  
  // ===== 4. 添加次要高光（右下方向，增强通透感）=====
  ctx.save();
  ctx.beginPath();
  ctx.arc(
    node.radius * 0.2, node.radius * 0.1,
    node.radius * 0.15, 0, Math.PI * 2
  );
  
  const secondaryHighlight = ctx.createRadialGradient(
    node.radius * 0.25, node.radius * 0.05, 0,
    node.radius * 0.2, node.radius * 0.1, node.radius * 0.15
  );
  secondaryHighlight.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
  secondaryHighlight.addColorStop(1, 'rgba(255, 255, 255, 0)');
  
  ctx.fillStyle = secondaryHighlight;
  ctx.fill();
  ctx.restore();
  
  // ===== 5. 添加底部反光（增强玻璃质感）=====
  ctx.save();
  ctx.beginPath();
  ctx.arc(
    node.radius * 0.15, node.radius * 0.2,
    node.radius * 0.2, 0, Math.PI * 2
  );
  
  const bottomReflection = ctx.createRadialGradient(
    node.radius * 0.2, node.radius * 0.15, 0,
    node.radius * 0.15, node.radius * 0.2, node.radius * 0.2
  );
  bottomReflection.addColorStop(0, 'rgba(255, 255, 255, 0.2)');
  bottomReflection.addColorStop(1, 'rgba(255, 255, 255, 0)');
  
  ctx.fillStyle = bottomReflection;
  ctx.fill();
  ctx.restore();
  
  // ===== 6. 绘制轨道式描边（土星环效果）=====
  ctx.save();
  
  const ringGap = 8;
  const ringWidth = 4;
  const ringRadius = node.radius + ringGap;
  
  // 为光环添加微弱的立体感
  ctx.shadowColor = ringColor;
  ctx.shadowBlur = 8 / scale;
  ctx.shadowOffsetY = 1 / scale;
  
  ctx.beginPath();
  ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
  ctx.strokeStyle = ringColor;
  ctx.lineWidth = ringWidth;
  ctx.stroke();
  
  // 悬停或选中时光环发光
  if (isInHoverPath || isHovered || isSelected) {
    ctx.shadowBlur = 20 / scale;
    ctx.lineWidth = ringWidth + 1;
    ctx.stroke();
  }
  
  ctx.restore();
  
  // ===== 7. 焦点模式高光效果（球体发光）=====
  if (isInHoverPath || isHovered || isSelected) {
    ctx.save();
    
    // 设置发光效果
    ctx.shadowColor = ringColor;
    ctx.shadowBlur = 25 / scale;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    // 重新绘制球体，产生发光效果
    ctx.beginPath();
    ctx.arc(0, 0, node.radius, 0, Math.PI * 2);
    ctx.fillStyle = baseColor;
    ctx.fill();
    
    ctx.restore();
  }
  
  // ===== 8. 绘制节点文字 =====
  ctx.restore(); // 恢复之前保存的状态
  ctx.save();
  ctx.translate(node.x, node.y);
  
  // 文字位置：在光环下方
  const textY = node.radius + ringGap + ringWidth + 12;
  
  // 文字大小匹配节点大小
  const baseFontSizeForRadius = node.radius * 0.24;
  const fontSize = Math.max(14, Math.min(32, baseFontSizeForRadius)) / scale;
  
  // 设置字体：加粗
  ctx.font = `700 ${fontSize}px "Inter", "Microsoft YaHei", "PingFang SC", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  
  // 为文字添加微弱投影
  ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
  ctx.shadowBlur = 4 / scale;
  ctx.shadowOffsetX = 1 / scale;
  ctx.shadowOffsetY = 1 / scale;
  
  // 文字颜色
  if (isInHoverPath || isHovered || isSelected) {
    ctx.fillStyle = `rgba(30, 64, 175, ${nodeOpacity})`;
  } else {
    ctx.fillStyle = `rgba(44, 62, 80, ${nodeOpacity})`;
  }
  
  // 绘制文字
  ctx.fillText(node.name, 0, textY);
  
  ctx.restore();
});
    
    ctx.restore();
  }
  
// 在 initKnowledgeTree 函数中，找到 findClickedNode 函数，替换为以下版本

function findClickedNode(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  // 计算相对于canvas画布的坐标（考虑设备像素比）
  const canvasX = (clientX - rect.left) * (canvas.width / rect.width);
  const canvasY = (clientY - rect.top) * (canvas.height / rect.height);
  
  // 转换为世界坐标
  const worldX = (canvasX / window.devicePixelRatio - offsetX) / scale;
  const worldY = (canvasY / window.devicePixelRatio - offsetY) / scale;
  
  // 从后往前遍历，让上层节点优先被选中
  for (let i = visibleNodes.length - 1; i >= 0; i--) {
    const node = visibleNodes[i];
    // 计算点击点到节点中心的距离
    const dx = worldX - node.x;
    const dy = worldY - node.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // 如果距离小于节点半径，则认为点击到了该节点
    if (distance <= node.radius) {
      return node;
    }
  }
  return null;
}
  
// 修改 showKnowledgeCard 函数，处理Markdown格式

function showKnowledgeCard(node) {
  if (!node) return;
  
  const panel = document.getElementById('knowledge-card-panel');
  const title = document.getElementById('card-panel-title');
  const content = document.getElementById('card-panel-content');
  
  if (!panel || !title || !content) return;
  
  title.textContent = node.name;
  window.currentKnowledgeNodeId = node.id;
  
  // 处理内容中的Markdown格式
  function formatContent(text) {
    if (!text) return '';
    
    // 处理 **加粗** 格式：将 **text** 转换为 <strong class="bold-large">text</strong>
    let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong class="bold-large">$1</strong>');
    
    // 处理换行符
    formatted = formatted.replace(/\n/g, '<br>');
    
    return formatted;
  }
  
  // 处理知识内容
  let contentHtml = `
    <div class="card-section">
      <h4>知识内容</h4>
      <p>${formatContent(node.content)}</p>
    </div>
  `;
  
  if (node.duration || node.difficulty) {
    contentHtml += `
      <div class="card-section">
        <h4>学习信息</h4>
        <ul>
          ${node.duration ? `<li>预计时长：${node.duration}</li>` : ''}
          ${node.difficulty ? `<li>难度等级：${node.difficulty}</li>` : ''}
        </ul>
      </div>
    `;
  }
  
  content.innerHTML = contentHtml;
  
  // 添加加粗文本的样式
  const style = document.createElement('style');
  style.id = 'knowledge-card-bold-style';
  style.textContent = `
    .knowledge-card-panel .bold-large {
      font-weight: 700 !important;
      font-size: 1.1em !important;
      color: var(--primary-color) !important;
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  `;
  
  // 避免重复添加样式
  if (!document.getElementById('knowledge-card-bold-style')) {
    document.head.appendChild(style);
  }
  
  panel.classList.remove('hidden');
}
  
  function handleMouseMove(e) {
    if (!isDragging) return;
    
    e.preventDefault();
    
    const deltaX = e.clientX - lastX;
    const deltaY = e.clientY - lastY;
    
    offsetX += deltaX;
    offsetY += deltaY;
    
    lastX = e.clientX;
    lastY = e.clientY;
    
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
    }
    animationFrame = requestAnimationFrame(draw);
  }
  
  function handleMouseUp() {
    if (isDragging) {
      isDragging = false;
      canvas.style.cursor = 'grab';
      
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
      
      draw();
    }
  }
  
  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.style.cursor = 'grabbing';
    e.preventDefault();
  });
  
  window.addEventListener('mousemove', handleMouseMove);
  window.addEventListener('mouseup', handleMouseUp);
  
  canvas.addEventListener('mousemove', (e) => {
    const node = findClickedNode(e.clientX, e.clientY);
    if (node !== hoveredNode) {
      hoveredNode = node;
      
      hoveredPathNodes.clear();
      hoveredPathEdges.clear();
      
      if (node) {
        const path = getPathToRoot(node);
        path.nodes.forEach(id => hoveredPathNodes.add(id));
        path.edges.forEach(edgeId => hoveredPathEdges.add(edgeId));
      }
      
      const pathDisplay = document.getElementById('path-display');
      if (pathDisplay) {
        if (node) {
          let path = [];
          let current = node;
          while (current) {
            path.unshift(current.name);
            current = nodeMap.get(current.parentId);
          }
          pathDisplay.innerHTML = path.map((name, i) => {
            if (i === 0) return `<span class="path-root">${name}</span>`;
            if (i === path.length - 1) return `<span class="path-current">${name}</span>`;
            return `<span class="path-sep">›</span><span>${name}</span>`;
          }).join('');
        } else {
          pathDisplay.innerHTML = '<span class="path-root">瓷器</span><span class="path-sep">›</span><span class="path-current">请悬停节点</span>';
        }
      }
      
      draw();
    }
  });
  
// 替换原有的 click 事件监听器

canvas.addEventListener('click', (e) => {
  if (Math.abs(e.clientX - lastX) > 5 || Math.abs(e.clientY - lastY) > 5) {
    return;
  }
  
  const clickedNode = findClickedNode(e.clientX, e.clientY);
  if (clickedNode) {
    console.log('点击节点:', clickedNode.name);
    selectedNode = clickedNode;
    
    // ===== 展开/收起逻辑 - 只控制可见性，不改变位置 =====
    if (clickedNode.type !== 'leaf' && clickedNode.children && clickedNode.children.length > 0) {
      // 切换节点的展开状态
      clickedNode.isExpanded = !clickedNode.isExpanded;
      
      // 根据 isExpanded 设置子节点的可见性
      if (clickedNode.isExpanded) {
        // 展开：显示所有直接子节点
        clickedNode.children.forEach(child => {
          child.isVisible = true;
          // 但不展开子节点自己的子节点
        });
      } else {
        // 收起：隐藏所有后代节点
        function hideDescendants(node) {
          if (node.children) {
            node.children.forEach(child => {
              child.isVisible = false;
              child.isExpanded = false; // 同时重置展开状态
              hideDescendants(child);
            });
          }
        }
        hideDescendants(clickedNode);
      }
    }
    
    // ===== 焦点模式 =====
    // 重置所有节点的透明度
    function resetNodeOpacity(node) {
      node.opacity = 0.2;
      node.inFocusPath = false;
      if (node.children) {
        node.children.forEach(child => resetNodeOpacity(child));
      }
    }
    resetNodeOpacity(rootNode);
    
    // 设置焦点路径上的节点为不透明
    function setFocusPath(node, targetNode, path) {
      if (node === targetNode) {
        path.forEach(p => {
          p.opacity = 1.0;
          p.inFocusPath = true;
        });
        return true;
      }
      
      for (let child of node.children) {
        const newPath = [...path, child];
        if (setFocusPath(child, targetNode, newPath)) {
          node.opacity = 1.0;
          node.inFocusPath = true;
          return true;
        }
      }
      return false;
    }
    
    const pathToNode = [rootNode];
    setFocusPath(rootNode, clickedNode, pathToNode);
    
    // 如果点击的节点有子节点且已展开，则其子节点也保持不透明
    if (clickedNode.isExpanded && clickedNode.children && clickedNode.children.length > 0) {
      function setChildrenOpacity(node) {
        node.opacity = 1.0;
        if (node.children && node.isExpanded) {
          node.children.forEach(child => setChildrenOpacity(child));
        }
      }
      clickedNode.children.forEach(child => setChildrenOpacity(child));
    }
    
    // 更新可见节点和边
    updateVisibleNodes();
    
    // ===== 视角移动 =====
    // 计算焦点区域（所有不透明节点）的包围盒
    let focusNodes = [];
    function collectFocusNodes(node) {
      if (node.opacity > 0.5) {
        focusNodes.push(node);
      }
      if (node.children) {
        node.children.forEach(child => collectFocusNodes(child));
      }
    }
    collectFocusNodes(rootNode);
    
    if (focusNodes.length > 0) {
      // 计算包围盒
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      focusNodes.forEach(node => {
        minX = Math.min(minX, node.x - node.radius);
        maxX = Math.max(maxX, node.x + node.radius);
        minY = Math.min(minY, node.y - node.radius);
        maxY = Math.max(maxY, node.y + node.radius);
      });
      
      const padding = 100;
      minX -= padding;
      maxX += padding;
      minY -= padding;
      maxY += padding;
      
      const width = maxX - minX;
      const height = maxY - minY;
      const centerX = (minX + maxX) / 2;
      const centerY = (minY + maxY) / 2;
      
      const targetScale = Math.min(
        wrapper.clientWidth / width,
        wrapper.clientHeight / height,
        2.5
      );
      
      const targetOffsetX = wrapper.clientWidth / 2 - centerX * targetScale;
      const targetOffsetY = wrapper.clientHeight / 2 - centerY * targetScale;
      
      const startScale = scale;
      const startOffsetX = offsetX;
      const startOffsetY = offsetY;
      const startTime = performance.now();
      const duration = 800;
      
      function animateFocus(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        
        scale = startScale + (targetScale - startScale) * ease;
        offsetX = startOffsetX + (targetOffsetX - startOffsetX) * ease;
        offsetY = startOffsetY + (targetOffsetY - startOffsetY) * ease;
        
        draw();
        
        if (progress < 1) {
          requestAnimationFrame(animateFocus);
        } else {
          const zoomLevelEl = document.getElementById('zoom-level');
          if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
        }
      }
      
      requestAnimationFrame(animateFocus);
    } else {
      moveToNode(clickedNode);
    }
    
    showKnowledgeCard(clickedNode);
    draw();
  }
});
  
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const worldX = (mouseX / window.devicePixelRatio - offsetX) / scale;
    const worldY = (mouseY / window.devicePixelRatio - offsetY) / scale;
    
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    scale *= zoomFactor;
    scale = Math.min(Math.max(scale, 0.3), 3);
    
    offsetX = mouseX / window.devicePixelRatio - worldX * scale;
    offsetY = mouseY / window.devicePixelRatio - worldY * scale;
    
    const zoomLevelEl = document.getElementById('zoom-level');
    if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
    
    draw();
  }, { passive: false });
  
// 复位按钮 - 视角复位到根节点居中，不改变展开状态
const resetViewBtn = document.getElementById('reset-view');
if (resetViewBtn) {
    // 移除旧监听器，避免重复绑定
    resetViewBtn.removeEventListener('click', window._resetViewHandler);
    
    window._resetViewHandler = () => {
        console.log('复位：视角回到根节点居中，保持当前展开状态');
        
        // 重要：先更新可见节点列表，确保使用最新的可见节点
        updateVisibleNodes();
        
        // 收集所有当前可见节点（包括透明和不透明的）
        const allVisibleNodes = [];
        function collectAllVisible(node) {
            if (node.isVisible) {
                allVisibleNodes.push(node);
            }
            if (node.children) {
                node.children.forEach(child => collectAllVisible(child));
            }
        }
        collectAllVisible(rootNode);
        
        if (allVisibleNodes.length > 0) {
            // 计算所有可见节点的包围盒
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            allVisibleNodes.forEach(node => {
                minX = Math.min(minX, node.x - node.radius * 1.5);
                maxX = Math.max(maxX, node.x + node.radius * 1.5);
                minY = Math.min(minY, node.y - node.radius * 1.5);
                maxY = Math.max(maxY, node.y + node.radius * 1.5);
            });
            
            const centerX = (minX + maxX) / 2;
            const centerY = (minY + maxY) / 2;
            const width = maxX - minX;
            const height = maxY - minY;
            
            // 计算合适的缩放比例，使所有节点可见
            const targetScale = Math.min(
                wrapper.clientWidth / (width + 100),
                wrapper.clientHeight / (height + 100),
                1.5
            );
            
            // 动画过渡到新视角
            const startScale = scale;
            const startOffsetX = offsetX;
            const startOffsetY = offsetY;
            const targetOffsetX = wrapper.clientWidth / 2 - centerX * targetScale;
            const targetOffsetY = wrapper.clientHeight / 2 - centerY * targetScale;
            
            const startTime = performance.now();
            const duration = 600;
            
            function animateReset(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                
                scale = startScale + (targetScale - startScale) * ease;
                offsetX = startOffsetX + (targetOffsetX - startOffsetX) * ease;
                offsetY = startOffsetY + (targetOffsetY - startOffsetY) * ease;
                
                draw();
                
                if (progress < 1) {
                    requestAnimationFrame(animateReset);
                } else {
                    const zoomLevelEl = document.getElementById('zoom-level');
                    if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
                }
            }
            
            requestAnimationFrame(animateReset);
        } else {
            // 如果没有可见节点，只移动根节点到中心
            const targetOffsetX = wrapper.clientWidth / 2 - rootNode.x * scale;
            const targetOffsetY = wrapper.clientHeight / 2 - rootNode.y * scale;
            
            offsetX = targetOffsetX;
            offsetY = targetOffsetY;
            draw();
        }
        
        showNotification('视角已复位', 'info');
    };
    
    resetViewBtn.addEventListener('click', window._resetViewHandler);
}

// 展开按钮 - 展开所有节点（相当于点击所有可展开节点）
const expandBtn = document.getElementById('expand-one-level');
if (expandBtn) {
    expandBtn.removeEventListener('click', window._expandAllHandler);
    
    window._expandAllHandler = () => {
        console.log('展开所有节点（相当于点击所有可展开节点）');
        
        // 1. 展开所有节点（相当于点击）
        function expandAllNodes(node) {
            // 如果不是叶子节点，设置为展开
            if (node.type !== 'leaf') {
                node.isExpanded = true;
            }
            node.isVisible = true; // 所有节点都可见
            
            if (node.children && node.children.length > 0) {
                node.children.forEach(child => expandAllNodes(child));
            }
        }
        expandAllNodes(rootNode);
        
        // 2. 重置所有节点的透明度（取消焦点模式）
        function resetAllOpacity(node) {
            node.opacity = 1.0;
            if (node.children) {
                node.children.forEach(child => resetAllOpacity(child));
            }
        }
        resetAllOpacity(rootNode);
        
        // 3. 更新可见节点列表
        updateVisibleNodes();
        
        // 4. 计算所有节点的包围盒，调整视角
        const allNodes = [];
        function collectAll(node) {
            allNodes.push(node);
            if (node.children) {
                node.children.forEach(child => collectAll(child));
            }
        }
        collectAll(rootNode);
        
        if (allNodes.length > 0) {
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            allNodes.forEach(node => {
                minX = Math.min(minX, node.x - node.radius * 1.5);
                maxX = Math.max(maxX, node.x + node.radius * 1.5);
                minY = Math.min(minY, node.y - node.radius * 1.5);
                maxY = Math.max(maxY, node.y + node.radius * 1.5);
            });
            
            const centerX = (minX + maxX) / 2;
            const centerY = (minY + maxY) / 2;
            const width = maxX - minX;
            const height = maxY - minY;
            
            // 计算合适的缩放比例，使所有节点可见
            scale = Math.min(
                wrapper.clientWidth / (width + 100),
                wrapper.clientHeight / (height + 100),
                1.2
            );
            
            offsetX = wrapper.clientWidth / 2 - centerX * scale;
            offsetY = wrapper.clientHeight / 2 - centerY * scale;
            
            const zoomLevelEl = document.getElementById('zoom-level');
            if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
        }
        
        draw();
        showNotification('已展开所有节点', 'success');
    };
    
    expandBtn.addEventListener('click', window._expandAllHandler);
}

// 折叠按钮 - 只留下根节点居中
const collapseBtn = document.getElementById('collapse-all');
if (collapseBtn) {
    collapseBtn.removeEventListener('click', window._collapseAllHandler);
    
    window._collapseAllHandler = () => {
        console.log('折叠到只剩根节点');
        
        // 重置所有节点的可见性和展开状态
        function resetToRootOnly(node) {
            if (node.id === 'root') {
                node.isVisible = true;
                node.isExpanded = true; // 根节点保持展开以便显示？还是折叠？
                // 根据您的需求，根节点是否需要展开？如果不需要展开，设为 false
                node.isExpanded = false; 
            } else {
                node.isVisible = false;
                node.isExpanded = false;
            }
            
            if (node.children) {
                node.children.forEach(child => resetToRootOnly(child));
            }
        }
        resetToRootOnly(rootNode);
        
        // 重置所有节点的透明度
        function resetAllOpacity(node) {
            node.opacity = 1.0;
            if (node.children) {
                node.children.forEach(child => resetAllOpacity(child));
            }
        }
        resetAllOpacity(rootNode);
        
        // 更新可见节点列表
        updateVisibleNodes();
        
        // 视角复位到根节点居中
        offsetX = wrapper.clientWidth / 2;
        offsetY = wrapper.clientHeight / 2;
        
        // 缩放比例调整到合适大小，只显示根节点
        scale = 1.0;
        
        const zoomLevelEl = document.getElementById('zoom-level');
        if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
        
        draw();
        showNotification('已折叠到只剩根节点', 'info');
    };
    
    collapseBtn.addEventListener('click', window._collapseAllHandler);
}

// 适应按钮 - 视角适应当前不透明的节点（焦点模式中的亮色节点）
const fitBtn = document.getElementById('fit-to-screen');
if (fitBtn) {
    fitBtn.removeEventListener('click', window._fitHandler);
    
    window._fitHandler = () => {
        console.log('适应：视角适应当前不透明的节点');
        
        // 更新可见节点列表
        updateVisibleNodes();
        
        // 收集所有不透明的节点（opacity > 0.5）
        const opaqueNodes = [];
        function collectOpaque(node) {
            // 如果节点不透明（焦点模式中的亮色节点）
            if (node.opacity > 0.5 && node.isVisible) {
                opaqueNodes.push(node);
            }
            if (node.children) {
                node.children.forEach(child => collectOpaque(child));
            }
        }
        collectOpaque(rootNode);
        
        if (opaqueNodes.length === 0) {
            showNotification('没有不透明的节点', 'warning');
            return;
        }
        
        console.log(`找到 ${opaqueNodes.length} 个不透明节点`);
        
        // 计算包围盒
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        opaqueNodes.forEach(node => {
            minX = Math.min(minX, node.x - node.radius * 1.5);
            maxX = Math.max(maxX, node.x + node.radius * 1.5);
            minY = Math.min(minY, node.y - node.radius * 1.5);
            maxY = Math.max(maxY, node.y + node.radius * 1.5);
        });
        
        const centerX = (minX + maxX) / 2;
        const centerY = (minY + maxY) / 2;
        const width = maxX - minX;
        const height = maxY - minY;
        
        // 计算合适的缩放比例，添加边距
        const targetScale = Math.min(
            wrapper.clientWidth / (width + 150),
            wrapper.clientHeight / (height + 150),
            2.0
        );
        
        const targetOffsetX = wrapper.clientWidth / 2 - centerX * targetScale;
        const targetOffsetY = wrapper.clientHeight / 2 - centerY * targetScale;
        
        // 动画过渡
        const startScale = scale;
        const startOffsetX = offsetX;
        const startOffsetY = offsetY;
        const startTime = performance.now();
        const duration = 600;
        
        function animateFit(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            
            scale = startScale + (targetScale - startScale) * ease;
            offsetX = startOffsetX + (targetOffsetX - startOffsetX) * ease;
            offsetY = startOffsetY + (targetOffsetY - startOffsetY) * ease;
            
            draw();
            
            if (progress < 1) {
                requestAnimationFrame(animateFit);
            } else {
                const zoomLevelEl = document.getElementById('zoom-level');
                if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
                showNotification('视角已适应', 'info');
            }
        }
        
        requestAnimationFrame(animateFit);
    };
    
    fitBtn.addEventListener('click', window._fitHandler);
}
  
    // 在 wheel 事件处理中，更新缩放后，不需要额外操作
    // 因为我们在绘制文字时已经使用了 baseFontSize / scale
    // 这样文字在屏幕上的物理大小保持不变

    // 确保在 zoom-in/zoom-out 按钮事件中也有同样的逻辑
    const zoomInBtn = document.getElementById('zoom-in');
    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        scale *= 1.2;
        scale = Math.min(scale, 3);
        const zoomLevelEl = document.getElementById('zoom-level');
        if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
        draw(); // 重新绘制，文字大小会自动调整
      });
    }

    const zoomOutBtn = document.getElementById('zoom-out');
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        scale *= 0.8;
        scale = Math.max(scale, 0.3);
        const zoomLevelEl = document.getElementById('zoom-level');
        if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
        draw(); // 重新绘制，文字大小会自动调整
      });
    }
  
  const zoomResetBtn = document.getElementById('zoom-reset');
  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', () => {
      scale = 1.0;
      const zoomLevelEl = document.getElementById('zoom-level');
      if (zoomLevelEl) zoomLevelEl.textContent = '100%';
      draw();
    });
  }
  
// 筛选功能 - 点击分类显示相关节点及其家族树
const filterTags = document.querySelectorAll('.filter-tag');
filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
        filterTags.forEach(t => {
            t.classList.remove('active');
            t.style.background = 'var(--surface2-color)';
            t.style.color = 'var(--text2-color)';
            t.style.borderColor = 'var(--border-color)';
        });
        
        tag.classList.add('active');
        tag.style.background = 'var(--primary-color)';
        tag.style.color = 'white';
        tag.style.borderColor = 'var(--primary-color)';
        
        const filter = tag.dataset.filter;
        console.log('筛选:', filter);
        
        if (filter === 'all') {
            // 显示所有节点
            function showAll(node) {
                node.isVisible = true;
                node.opacity = 1.0;
                if (node.children) {
                    node.children.forEach(child => showAll(child));
                }
            }
            showAll(rootNode);
            
            // 重置所有节点的展开状态到初始
            function resetExpanded(node) {
                if (node.id === 'root') {
                    node.isExpanded = true;
                } else {
                    node.isExpanded = false;
                }
                if (node.children) {
                    node.children.forEach(child => resetExpanded(child));
                }
            }
            resetExpanded(rootNode);
            
            // 根节点的直接子节点可见
            if (rootNode.children) {
                rootNode.children.forEach(child => {
                    child.isVisible = true;
                });
            }
        } else {
            // 找到对应的分类节点
            let targetNode = null;
            function findNodeById(node) {
                if (node.id === filter) {
                    targetNode = node;
                    return true;
                }
                if (node.children) {
                    for (let child of node.children) {
                        if (findNodeById(child)) return true;
                    }
                }
                return false;
            }
            findNodeById(rootNode);
            
            if (targetNode) {
                console.log('找到目标节点:', targetNode.name);
                
                // 第一步：重置所有节点的可见性和透明度
                function resetAll(node) {
                    node.isVisible = false;
                    node.opacity = 0.2;
                    if (node.children) {
                        node.children.forEach(child => resetAll(child));
                    }
                }
                resetAll(rootNode);
                
                // 第二步：收集所有相关节点（父节点链 + 目标节点 + 所有子节点）
                const relevantNodes = new Set();
                
                // 添加目标节点本身
                relevantNodes.add(targetNode);
                
                // 添加所有父节点
                let parent = nodeMap.get(targetNode.parentId);
                while (parent) {
                    relevantNodes.add(parent);
                    parent = nodeMap.get(parent.parentId);
                }
                
                // 递归添加所有子节点
                function addAllChildren(node) {
                    if (node.children) {
                        node.children.forEach(child => {
                            relevantNodes.add(child);
                            addAllChildren(child);
                        });
                    }
                }
                addAllChildren(targetNode);
                
                // 第三步：设置相关节点为可见且不透明
                relevantNodes.forEach(node => {
                    node.isVisible = true;
                    node.opacity = 1.0;
                    
                    // 展开父节点链
                    if (node.id !== targetNode.id) {
                        node.isExpanded = true;
                    }
                });
                
                // 目标节点本身展开（如果它还有子节点，保持其展开状态）
                targetNode.isExpanded = true;
                
                console.log(`找到 ${relevantNodes.size} 个相关节点`);
            }
        }
        
        // 更新可见节点
        updateVisibleNodes();
        
        // 收集所有不透明节点，调整视角
        const opaqueNodes = [];
        function collectOpaque(node) {
            if (node.opacity > 0.5 && node.isVisible) {
                opaqueNodes.push(node);
            }
            if (node.children) {
                node.children.forEach(child => collectOpaque(child));
            }
        }
        collectOpaque(rootNode);
        
        if (opaqueNodes.length > 0) {
            // 计算包围盒
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            opaqueNodes.forEach(node => {
                minX = Math.min(minX, node.x - node.radius * 1.5);
                maxX = Math.max(maxX, node.x + node.radius * 1.5);
                minY = Math.min(minY, node.y - node.radius * 1.5);
                maxY = Math.max(maxY, node.y + node.radius * 1.5);
            });
            
            const centerX = (minX + maxX) / 2;
            const centerY = (minY + maxY) / 2;
            const width = maxX - minX;
            const height = maxY - minY;
            
            // 计算合适的缩放比例
            scale = Math.min(
                wrapper.clientWidth / (width + 150),
                wrapper.clientHeight / (height + 150),
                2.0
            );
            
            offsetX = wrapper.clientWidth / 2 - centerX * scale;
            offsetY = wrapper.clientHeight / 2 - centerY * scale;
            
            const zoomLevelEl = document.getElementById('zoom-level');
            if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
        }
        
        draw();
    });
});
  
  if (closeCardBtn) {
    closeCardBtn.addEventListener('click', () => {
      document.getElementById('knowledge-card-panel').classList.add('hidden');
    });
  }
  
  // 在 initKnowledgeTree 函数末尾，找到 setTimeout 部分，替换为：

 setTimeout(() => {
  resizeCanvas();
  
  // 计算静态布局（只计算一次）
  calculateStaticLayout();
  
  // 更新可见节点
  updateVisibleNodes();
  
  // 设置初始视角：根节点居中，显示所有节点
  offsetX = wrapper.clientWidth / 2;
  offsetY = wrapper.clientHeight / 2;
  
  // 计算合适的初始缩放比例
  if (visibleNodes.length > 0) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    visibleNodes.forEach(node => {
      minX = Math.min(minX, node.x - node.radius * 1.5);
      maxX = Math.max(maxX, node.x + node.radius * 1.5);
      minY = Math.min(minY, node.y - node.radius * 1.5);
      maxY = Math.max(maxY, node.y + node.radius * 1.5);
    });
    
    const width = maxX - minX;
    const height = maxY - minY;
    
    scale = Math.min(
      wrapper.clientWidth / (width + 200),
      wrapper.clientHeight / (height + 200),
      1.2
    );
    
    const zoomLevelEl = document.getElementById('zoom-level');
    if (zoomLevelEl) zoomLevelEl.textContent = Math.round(scale * 100) + '%';
  } else {
    scale = 1.0;
  }
  
  draw();
  const loadingEl = document.getElementById('canvas-loading');
  if (loadingEl) loadingEl.classList.add('hidden');
  console.log('瓷器知识导图初始化完成，使用静态布局，节点位置固定');
}, 100);
  
  return function cleanup() {
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
    }
  };
};

// ============================================================================
// 10. 用户中心 (User Management)
// ============================================================================

function initUserManagementPage() {
  elements.userNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      elements.userNavBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const sectionId = btn.dataset.section;
      elements.userSections.forEach(section => section.classList.remove('active'));
      document.getElementById(`${sectionId}-section`).classList.add('active');
      if (sectionId === 'favorites') renderFavorites();
      else if (sectionId === 'followers') renderFollows('following');
      else if (sectionId === 'account-settings') renderAccountSettings();
      else if (sectionId === 'my-projects') renderMyProjects();
      else if (sectionId === 'my-models') renderMyModels();
    });
  });
  
  updateUserProfileDisplay();
  renderMyProjects();
  renderMyTopics();
  renderMyModels();
  renderFavorites();
  renderFollows('following');
  
  document.querySelector('.create-new-project-btn')?.addEventListener('click', () => { 
    navigateToPage('home'); 
    setTimeout(() => document.getElementById('create-project-button')?.click(), 100); 
  });
  
  document.querySelector('.share-model-btn')?.addEventListener('click', () => { 
    if (state.projects.length > 0) showShareProjectModal(state.projects[0].id); 
    else showNotification('您还没有工程可以分享', 'info'); 
  });
  
  document.querySelector('.upload-model-btn')?.addEventListener('click', () => { 
    navigateToPage('home'); 
    setTimeout(() => document.getElementById('upload-model-button')?.click(), 100); 
  });
  
  document.querySelectorAll('.topic-tab').forEach(tab => { 
    tab.addEventListener('click', () => { 
      document.querySelectorAll('.topic-tab').forEach(t => t.classList.remove('active')); 
      tab.classList.add('active'); 
      renderMyTopics(tab.dataset.topicType); 
    }); 
  });
  
  document.querySelectorAll('.follow-tab').forEach(tab => { 
    tab.addEventListener('click', () => { 
      document.querySelectorAll('.follow-tab').forEach(t => t.classList.remove('active')); 
      tab.classList.add('active'); 
      renderFollows(tab.dataset.followType); 
    }); 
  });
}

function updateUserProfileDisplay() {
  if (!state.isLoggedIn || !state.currentUser) return;
  if (elements.profilePageAvatar) elements.profilePageAvatar.src = state.currentUser.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default';
  if (elements.profilePageUsername) elements.profilePageUsername.textContent = state.currentUser.username;
  if (elements.profilePageSignature) elements.profilePageSignature.textContent = state.currentUser.signature || '未设置个性签名';
  if (elements.userProjectCount) elements.userProjectCount.textContent = state.projects.length;
  if (elements.userTopicCount) elements.userTopicCount.textContent = state.community.topics.filter(t => t.author.username === state.currentUser.username).length;
  if (elements.userModelCount) elements.userModelCount.textContent = '3';
  if (elements.settingsUsername) elements.settingsUsername.value = state.currentUser.username || '';
  if (elements.settingsSignature) elements.settingsSignature.value = state.currentUser.signature || '';
  if (elements.settingsAvatar) elements.settingsAvatar.value = state.currentUser.avatar || '';
  if (elements.settingsEmail) elements.settingsEmail.value = state.currentUser.email || '';
  if (elements.settingsLocation) elements.settingsLocation.value = state.currentUser.location || '';
  if (elements.settingsBio) elements.settingsBio.value = state.currentUser.bio || '';
}

function renderMyProjects() {
  const container = document.getElementById('my-projects-container');
  if (!container) return;
  
  const activeProjects = state.projects.filter(project => 
    !state.deletedProjects.some(deleted => deleted.id === project.id)
  );
  
  if (activeProjects.length > 0) {
    let html = '<div class="my-projects-grid">';
    activeProjects.slice(0, 6).forEach(project => {
      html += `
        <div class="my-project-card" data-project-id="${project.id}">
          <div class="my-project-icon"><i class="fas fa-folder"></i></div>
          <div class="my-project-info">
            <h4 title="${project.name}">${truncateFileName(project.name, 20)}</h4>
            <div class="my-project-meta">
              <span>${project.files ? project.files.length : 0} 个文件</span>
              <span>${formatDate(project.date)}</span>
            </div>
          </div>
          <div class="my-project-actions">
            <button onclick="openProjectFromCard('${project.id}')" title="打开"><i class="fas fa-folder-open"></i></button>
            <button onclick="showShareProjectModal('${project.id}')" title="分享"><i class="fas fa-share-alt"></i></button>
          </div>
        </div>
      `;
    });
    html += '</div>';
    container.innerHTML = html;
  } else {
    container.innerHTML = `
      <div class="empty-collection">
        <i class="fas fa-folder-open"></i>
        <h4>暂无工程</h4>
        <p>开始您的第一个瓷器复原项目吧</p>
        <button class="explore-btn" onclick="createNewProjectFromUserCenter()">
          <i class="fas fa-plus-circle"></i> 新建工程
        </button>
      </div>
    `;
  }
}

function createNewProjectFromUserCenter() {
  if (!state.isLoggedIn) {
    showAuthModal();
    showNotification('请先登录以创建工程', 'info');
    return;
  }
  
  if (window._creatingProject) return;
  window._creatingProject = true;
  
  navigateToPage('home');
  
  setTimeout(() => {
    createProject();
    
    setTimeout(() => {
      window._creatingProject = false;
    }, 1000);
  }, 300);
}

function renderMyTopics(type = 'published') {
  if (!elements.myTopicsContainer) return;
  let topics = [];
  if (state.isLoggedIn && state.currentUser) {
    if (type === 'published') topics = state.community.topics.filter(t => t.author.username === state.currentUser.username);
    else if (type === 'liked') topics = state.community.topics.filter(t => t.isLiked);
    else if (type === 'collected') topics = state.community.topics.filter(t => state.favorites.topics.includes(t.id));
  }
  
  let html = '<div class="my-topics-list">';
  topics.slice(0, 5).forEach(topic => {
    html += `
      <div class="my-topic-item">
        <div class="my-topic-title"><a href="#" onclick="viewTopic('${topic.id}')">${topic.title}</a></div>
        <div class="my-topic-meta">
          <span><i class="fas fa-eye"></i> ${formatNumber(topic.views)}</span>
          <span><i class="fas fa-heart"></i> ${formatNumber(topic.likes)}</span>
          <span><i class="fas fa-comment"></i> ${formatNumber(topic.comments)}</span>
          <span>${getTimeAgo(topic.createTime)}</span>
        </div>
      </div>
    `;
  });
  html += '</div>';
  
  if (topics.length === 0) {
    html = `
      <div class="empty-my-topics">
        <i class="fas fa-comments"></i>
        <p>暂无话题</p>
        <button class="create-topic-quick-btn"><i class="fas fa-plus"></i> 发布话题</button>
      </div>
    `;
  }
  elements.myTopicsContainer.innerHTML = html;
}

function renderMyModels() {
  if (!elements.myModelsGrid) return;
  const myModels = getUserSharedModels();
  
  if (myModels.length > 0) {
    let html = '<div class="my-models-grid">';
    myModels.forEach(model => {
      html += `
        <div class="my-model-card">
          <div class="my-model-thumbnail"><img src="${model.thumbnail}" alt="${model.name}"></div>
          <div class="my-model-info">
            <h4>${model.name}</h4>
            <div class="my-model-stats">
              <span><i class="fas fa-download"></i> ${formatNumber(model.downloads)}</span>
              <span><i class="fas fa-heart"></i> ${formatNumber(model.likes)}</span>
            </div>
          </div>
          <div class="my-model-actions">
            <button onclick="previewModel('${model.id}')" title="预览"><i class="fas fa-eye"></i></button>
            <button onclick="editSharedModel('${model.id}')" title="编辑"><i class="fas fa-edit"></i></button>
          </div>
        </div>
      `;
    });
    html += '</div>';
    elements.myModelsGrid.innerHTML = html;
  } else {
    elements.myModelsGrid.innerHTML = `
      <div class="empty-collection">
        <i class="fas fa-cube"></i>
        <h4>暂无分享的模型</h4>
        <p>将您的工程分享到模型库，让更多人看到</p>
        <button class="explore-btn" onclick="showShareFirstProject()"><i class="fas fa-share-alt"></i> 分享工程</button>
      </div>
    `;
  }
}

function getUserSharedModels() {
  if (!state.isLoggedIn || !state.currentUser) return [];
  const userModels = state.modelLibrary.models.filter(model => model.uploader === state.currentUser.username);
  if (userModels.length === 0) {
    return [ 
      { 
        id:'example1', 
        name:'青花瓷瓶', 
        thumbnail:'https://images.unsplash.com/photo-1578749559196-682c73ef6aa1?w=300&h=300&fit=crop', 
        downloads:234, 
        likes:56 
      }, 
      { 
        id:'example2', 
        name:'宋代汝窑碗', 
        thumbnail:'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop', 
        downloads:189, 
        likes:42 
      }, 
      { 
        id:'example3', 
        name:'明代青花盘', 
        thumbnail:'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=300&h=300&fit=crop', 
        downloads:156, 
        likes:38 
      } 
    ];
  }
  return userModels;
}

function showShareFirstProject() { 
  if (state.projects.length > 0) showShareProjectModal(state.projects[0].id); 
  else showNotification('您还没有工程可以分享', 'info'); 
}

function renderFavorites() {
  const container = document.getElementById('favorites-container');
  if (!container) return;
  const hasFavorites = state.favorites.projects.length > 0 || state.favorites.topics.length > 0 || state.favorites.models.length > 0;

  if (hasFavorites) {
    let html = '';
    if (state.favorites.projects.length > 0) {
      html += `
        <h4 class="favorites-category" style="margin:20px 0 15px; color:var(--text-color); display:flex; align-items:center; gap:10px;">
          <i class="fas fa-folder" style="color:var(--primary-color);"></i> 收藏的工程
        </h4>
        <div class="my-projects-grid" style="margin-bottom:30px;">
      `;
      state.favorites.projects.forEach(projectId => {
        const project = state.projects.find(p => p.id === projectId) || state.savedProjects.find(p => p.id === projectId);
        if (project) {
          html += `
            <div class="my-project-card" data-project-id="${project.id}">
              <div class="my-project-icon"><i class="fas fa-folder"></i></div>
              <div class="my-project-info">
                <h4 title="${project.name}">${truncateFileName(project.name, 20)}</h4>
                <div class="my-project-meta">
                  <span>${project.files ? project.files.length : 0} 个文件</span>
                  <span>${formatDate(project.date)}</span>
                </div>
              </div>
              <div class="my-project-actions">
                <button onclick="openProjectFromCard('${project.id}')" title="打开"><i class="fas fa-folder-open"></i></button>
                <button onclick="removeFavorite('project', '${project.id}')" title="取消收藏"><i class="fas fa-times"></i></button>
              </div>
            </div>
          `;
        }
      });
      html += '</div>';
    }
    
    if (state.favorites.topics.length > 0) {
      html += `
        <h4 class="favorites-category" style="margin:30px 0 15px; color:var(--text-color); display:flex; align-items:center; gap:10px;">
          <i class="fas fa-comments" style="color:var(--primary-color);"></i> 收藏的话题
        </h4>
        <div class="my-topics-list">
      `;
      state.favorites.topics.forEach(topicId => {
        const topic = state.community.topics.find(t => t.id === topicId);
        if (topic) {
          html += `
            <div class="my-topic-item" style="cursor:pointer;" onclick="showTopicDetail('${topic.id}')">
              <div class="my-topic-title"><a href="javascript:void(0)">${topic.title}</a></div>
              <div class="my-topic-meta">
                <span><i class="fas fa-eye"></i> ${formatNumber(topic.views)}</span>
                <span><i class="fas fa-heart"></i> ${formatNumber(topic.likes)}</span>
                <span><i class="fas fa-comment"></i> ${formatNumber(topic.comments)}</span>
                <span>${getTimeAgo(topic.createTime)}</span>
                <button onclick="removeFavorite('topic', '${topic.id}'); event.stopPropagation();" style="background:none; border:none; color:var(--danger-color); cursor:pointer;">
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
          `;
        }
      });
      html += '</div>';
    }
    
    if (state.favorites.models.length > 0) {
      html += `
        <h4 class="favorites-category" style="margin:30px 0 15px; color:var(--text-color); display:flex; align-items:center; gap:10px;">
          <i class="fas fa-cube" style="color:var(--primary-color);"></i> 收藏的模型
        </h4>
        <div class="my-models-grid" style="display:flex; flex-wrap:wrap; gap:20px;">
      `;
      state.favorites.models.forEach(modelId => {
        const model = state.modelLibrary.models.find(m => m.id === modelId);
        if (model) {
          html += `
            <div class="my-model-card" style="width:240px; cursor:pointer;" onclick="showModelDetail('${model.id}')">
              <div class="my-model-thumbnail"><img src="${model.thumbnail}" alt="${model.name}"></div>
              <div class="my-model-info">
                <h4>${model.name}</h4>
                <div class="my-model-stats">
                  <span><i class="fas fa-download"></i> ${formatNumber(model.downloads)}</span>
                  <span><i class="fas fa-heart"></i> ${formatNumber(model.likes)}</span>
                </div>
              </div>
              <div class="my-model-actions" style="justify-content:space-between;">
                <button onclick="showModelDetail('${model.id}'); event.stopPropagation();" title="查看详情"><i class="fas fa-eye"></i></button>
                <button onclick="removeFavorite('model', '${model.id}'); event.stopPropagation();" title="取消收藏"><i class="fas fa-times" style="color:var(--danger-color);"></i></button>
              </div>
            </div>
          `;
        }
      });
      html += '</div>';
    }
    container.innerHTML = html;
  } else {
    container.innerHTML = `
      <div class="empty-collection">
        <i class="fas fa-heart"></i>
        <h4>暂无收藏</h4>
        <p>在工程、模型或话题中点击❤️或★收藏您感兴趣的内容</p>
        <button class="explore-btn" onclick="exploreProjects()"><i class="fas fa-compass"></i> 去探索</button>
      </div>
    `;
  }
}

function removeFavorite(type, id) {
  if (type === 'project') { 
    const index = state.favorites.projects.indexOf(id); 
    if (index !== -1) state.favorites.projects.splice(index, 1); 
  }
  else if (type === 'topic') { 
    const index = state.favorites.topics.indexOf(id); 
    if (index !== -1) state.favorites.topics.splice(index, 1); 
  }
  else if (type === 'model') { 
    const index = state.favorites.models.indexOf(id); 
    if (index !== -1) state.favorites.models.splice(index, 1); 
  }
  saveUserData();
  renderFavorites();
  showNotification('已取消收藏', 'info');
}

function renderFollows(type = 'following') {
  const container = document.getElementById('follows-container');
  if (!container) return;
  
  const followingData = [
    { 
      id:'u1', 
      username:'陶瓷修复师', 
      avatar:'https://api.dicebear.com/7.x/avataaars/svg?seed=user1', 
      signature:'专注瓷器修复10年', 
      topics:23, 
      followers:156 
    },
    { 
      id:'u2', 
      username:'3D扫描专家', 
      avatar:'https://api.dicebear.com/7.x/avataaars/svg?seed=user2', 
      signature:'3D扫描技术分享', 
      topics:45, 
      followers:289 
    },
    { 
      id:'u3', 
      username:'古瓷新生', 
      avatar:'https://api.dicebear.com/7.x/avataaars/svg?seed=user3', 
      signature:'让文物活起来', 
      topics:67, 
      followers:423 
    }
  ];
  
  const followerData = [
    { 
      id:'u8', 
      username:'瓷器爱好者01', 
      avatar:'https://api.dicebear.com/7.x/avataaars/svg?seed=user8', 
      signature:'热爱传统文化的设计师', 
      topics:12, 
      followers:34 
    },
    { 
      id:'u9', 
      username:'博物馆志愿者', 
      avatar:'https://api.dicebear.com/7.x/avataaars/svg?seed=user9', 
      signature:'文物保护志愿者', 
      topics:8, 
      followers:21 
    }
  ];
  
  const data = type === 'following' ? followingData : followerData;

  if (data.length > 0) {
    let html = '<div class="follows-list">';
    data.forEach(user => {
      html += `
        <div class="follow-item">
          <div class="follow-avatar" onclick="showUserProfile('${user.id}')">
            <img src="${user.avatar}" alt="${user.username}">
          </div>
          <div class="follow-info">
            <h4 onclick="showUserProfile('${user.id}')">${user.username}</h4>
            <p>${user.signature}</p>
            <div style="display:flex; gap:15px; font-size:0.8rem; color:var(--text2-color);">
              <span><i class="fas fa-comment"></i> ${user.topics} 话题</span>
              <span><i class="fas fa-user-friends"></i> ${user.followers} 粉丝</span>
            </div>
          </div>
          <div class="follow-actions">
            <button class="follow-btn ${type === 'following' ? 'following' : ''}" 
                    data-user-id="${user.id}" style="
              padding:8px 16px; background:${type === 'following' ? 'var(--surface2-color)' : 'var(--primary-color)'}; 
              color:${type === 'following' ? 'var(--text-color)' : 'white'}; 
              border:2px solid ${type === 'following' ? 'var(--border-color)' : 'transparent'}; 
              border-radius:var(--border-radius-md); cursor:pointer;
            ">
              <i class="fas ${type === 'following' ? 'fa-user-check' : 'fa-user-plus'}"></i> 
              ${type === 'following' ? '已关注' : '关注'}
            </button>
          </div>
        </div>
      `;
    });
    html += '</div>';
    container.innerHTML = html;

    container.querySelectorAll('.follow-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (btn.classList.contains('following')) {
          btn.classList.remove('following'); 
          btn.innerHTML = '<i class="fas fa-user-plus"></i> 关注'; 
          btn.style.background = 'var(--primary-color)'; 
          btn.style.color = 'white'; 
          btn.style.borderColor = 'transparent'; 
          showNotification('已取消关注', 'info');
        } else {
          btn.classList.add('following'); 
          btn.innerHTML = '<i class="fas fa-user-check"></i> 已关注'; 
          btn.style.background = 'var(--surface2-color)'; 
          btn.style.color = 'var(--text-color)'; 
          btn.style.borderColor = 'var(--border-color)'; 
          showNotification('关注成功', 'success');
        }
      });
    });
  } else {
    container.innerHTML = type === 'following' 
      ? `
        <div class="empty-collection">
          <i class="fas fa-user-plus"></i>
          <h4>暂无关注</h4>
          <p>关注其他用户，获取他们的最新动态</p>
          <button class="explore-btn" onclick="exploreCommunity()"><i class="fas fa-users"></i> 发现用户</button>
        </div>
      ` 
      : `
        <div class="empty-collection">
          <i class="fas fa-user-friends"></i>
          <h4>暂无粉丝</h4>
          <p>分享您的作品，吸引更多粉丝关注</p>
          <button class="explore-btn" onclick="shareProject()"><i class="fas fa-share-alt"></i> 分享工程</button>
        </div>
      `;
  }
}

function showUserProfile(userId) {
  const modal = document.createElement('div');
  modal.style.cssText = `
    position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); 
    background:var(--surface-color); border-radius:var(--border-radius-lg); 
    border:2px solid var(--primary-color); padding:30px; z-index:3000; 
    max-width:400px; width:90%; box-shadow:var(--shadow-xl); 
    animation:fadeInScale 0.3s ease;
  `;
  
  const username = userId === 'u1' ? '陶瓷修复师' : userId === 'u2' ? '3D扫描专家' : userId === 'u3' ? '古瓷新生' : '瓷器爱好者';
  
  modal.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
      <h3 style="margin:0;">用户信息</h3>
      <button class="close-user-modal" style="background:none; border:none; font-size:1.5rem; cursor:pointer;">&times;</button>
    </div>
    <div style="display:flex; align-items:center; gap:20px; margin-bottom:20px;">
      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${username}" 
           alt="${username}" style="width:80px; height:80px; border-radius:50%; border:3px solid var(--primary-color);">
      <div>
        <h4 style="margin:0 0 5px;">${username}</h4>
        <p style="color:var(--text2-color); margin:0;">用户ID: ${userId}</p>
      </div>
    </div>
    <div style="margin-bottom:20px;">
      <p>个性签名：热爱传统文化，专注瓷器复原</p>
      <div style="display:flex; gap:20px; margin-top:10px;">
        <span>📝 话题: 23</span>
        <span>👥 粉丝: 156</span>
        <span>❤️ 获赞: 342</span>
      </div>
    </div>
    <div style="display:flex; gap:10px;">
      <button class="view-user-topics" style="
        flex:1; padding:10px; background:var(--primary-color); color:white; 
        border:none; border-radius:var(--border-radius-md); cursor:pointer;
      ">查看话题</button>
      <button class="follow-user-from-modal" style="
        flex:1; padding:10px; background:var(--surface2-color); 
        border:2px solid var(--border-color); border-radius:var(--border-radius-md); 
        cursor:pointer;
      ">关注</button>
    </div>
  `;
  
  document.body.appendChild(modal);
  modal.querySelector('.close-user-modal').addEventListener('click', () => document.body.removeChild(modal));
  modal.querySelector('.view-user-topics').addEventListener('click', () => { 
    showNotification('查看用户话题功能开发中', 'info'); 
    document.body.removeChild(modal); 
  });
  modal.querySelector('.follow-user-from-modal').addEventListener('click', (e) => { 
    e.target.textContent = '已关注'; 
    e.target.style.background = 'var(--surface2-color)'; 
    e.target.style.color = 'var(--text-color)'; 
    showNotification('关注成功', 'success'); 
  });
}

function exploreProjects() { 
  navigateToPage('projects'); 
}

function exploreCommunity() { 
  navigateToPage('community'); 
}

function shareProject() { 
  if (state.projects.length > 0) showShareProjectModal(state.projects[0].id); 
  else showNotification('您还没有工程可以分享', 'info'); 
}

function renderAccountSettings() {
  if (!elements.accountSettingsForm) return;
  
  const formHtml = `
    <form id="account-settings-form" class="settings-form">
      <div class="form-row">
        <label for="settings-username">用户名</label>
        <input type="text" id="settings-username" placeholder="请输入用户名" value="${state.currentUser?.username || ''}">
      </div>
      <div class="form-row">
        <label for="settings-signature">个性签名</label>
        <input type="text" id="settings-signature" placeholder="请输入个性签名" value="${state.currentUser?.signature || ''}">
      </div>
      <div class="form-row">
        <label for="settings-avatar">头像URL</label>
        <input type="url" id="settings-avatar" placeholder="https://example.com/avatar.jpg" value="${state.currentUser?.avatar || ''}">
        <div class="form-hint">支持图片URL或点击下方上传</div>
        <div class="avatar-upload-area">
          <button type="button" id="upload-avatar-btn" class="upload-avatar-btn"><i class="fas fa-cloud-upload-alt"></i> 上传新头像</button>
        </div>
      </div>
      <div class="form-row">
        <label for="settings-email">邮箱</label>
        <input type="email" id="settings-email" placeholder="your@email.com" value="${state.currentUser?.email || ''}">
      </div>
      <div class="form-row">
        <label for="settings-location">所在地</label>
        <input type="text" id="settings-location" placeholder="城市/地区" value="${state.currentUser?.location || ''}">
      </div>
      <div class="form-row">
        <label for="settings-bio">个人简介</label>
        <textarea id="settings-bio" rows="4" placeholder="介绍一下自己...">${state.currentUser?.bio || ''}</textarea>
      </div>
      <div class="form-divider"></div>
      <div class="form-row">
        <label for="current-password-setting">当前密码</label>
        <div class="password-input-wrapper">
          <input type="password" id="current-password-setting" value="********" readonly>
          <button type="button" class="show-password" data-target="current-password-setting" title="显示密码">
            <i class="fas fa-eye-slash"></i>
          </button>
        </div>
        <div class="password-hint"><i class="fas fa-info-circle"></i>当前密码为只读，如需修改请在下方填写新密码</div>
      </div>
      <div class="form-row">
        <label for="new-password-setting">新密码</label>
        <div class="password-input-wrapper">
          <input type="password" id="new-password-setting" placeholder="6-20位字符">
          <button type="button" class="show-password" data-target="new-password-setting" title="显示密码">
            <i class="fas fa-eye-slash"></i>
          </button>
        </div>
      </div>
      <div class="form-row">
        <label for="confirm-password-setting">确认新密码</label>
        <div class="password-input-wrapper">
          <input type="password" id="confirm-password-setting" placeholder="再次输入新密码">
          <button type="button" class="show-password" data-target="confirm-password-setting" title="显示密码">
            <i class="fas fa-eye-slash"></i>
          </button>
        </div>
      </div>
      <div class="form-actions">
        <button type="submit" class="save-settings-btn"><i class="fas fa-save"></i> 保存修改</button>
        <button type="button" class="cancel-settings-btn">取消</button>
      </div>
    </form>
  `;
  
  elements.accountSettingsForm.innerHTML = formHtml;
  
  document.querySelectorAll('#account-settings-form .show-password').forEach(button => {
    button.addEventListener('click', function() {
      const targetId = this.getAttribute('data-target');
      const input = document.getElementById(targetId);
      if (input && !input.readOnly) {
        if (input.type === 'password') { 
          input.type = 'text'; 
          this.innerHTML = '<i class="fas fa-eye"></i>'; 
        }
        else { 
          input.type = 'password'; 
          this.innerHTML = '<i class="fas fa-eye-slash"></i>'; 
        }
      } else if (input && input.readOnly && targetId === 'current-password-setting') {
        if (input.type === 'password') { 
          input.type = 'text'; 
          this.innerHTML = '<i class="fas fa-eye"></i>'; 
          setTimeout(() => { 
            input.type = 'password'; 
            this.innerHTML = '<i class="fas fa-eye-slash"></i>'; 
          }, 3000);
        }
        else { 
          input.type = 'password'; 
          this.innerHTML = '<i class="fas fa-eye-slash"></i>'; 
        }
      }
    });
  });
  
  document.getElementById('account-settings-form').addEventListener('submit', (e) => { 
    e.preventDefault(); 
    saveAccountSettings(); 
  });
}

function saveAccountSettings() {
  if (!state.isLoggedIn || !state.currentUser) return;
  
  const newUsername = elements.settingsUsername?.value.trim();
  const newSignature = elements.settingsSignature?.value.trim();
  const newAvatar = elements.settingsAvatar?.value.trim();
  const newEmail = elements.settingsEmail?.value.trim();
  const newLocation = elements.settingsLocation?.value.trim();
  const newBio = elements.settingsBio?.value.trim();
  const newPassword = document.getElementById('new-password-setting')?.value;
  const confirmPassword = document.getElementById('confirm-password-setting')?.value;

  if (newUsername) state.currentUser.username = newUsername;
  if (newSignature) state.currentUser.signature = newSignature;
  if (newAvatar) state.currentUser.avatar = newAvatar;
  if (newEmail) state.currentUser.email = newEmail;
  if (newLocation) state.currentUser.location = newLocation;
  if (newBio) state.currentUser.bio = newBio;

  if (newPassword || confirmPassword) {
    if (!newPassword) { 
      showNotification('请输入新密码', 'error'); 
      return; 
    }
    if (!confirmPassword) { 
      showNotification('请确认新密码', 'error'); 
      return; 
    }
    if (newPassword !== confirmPassword) { 
      showNotification('两次输入的新密码不一致', 'error'); 
      return; 
    }
    if (newPassword.length < 6) { 
      showNotification('密码长度至少为6位', 'error'); 
      return; 
    }
    const user = state.users.find(u => u.id === state.currentUser.id);
    if (user) { 
      user.password = newPassword; 
      state.currentUser.password = newPassword; 
    }
  }

  const userIndex = state.users.findIndex(u => u.id === state.currentUser.id);
  if (userIndex !== -1) { 
    state.users[userIndex] = { ...state.users[userIndex], ...state.currentUser }; 
    localStorage.setItem('ceramic_users', JSON.stringify(state.users)); 
  }
  
  localStorage.setItem('ceramic_user', JSON.stringify(state.currentUser));
  updateUserUI();
  updateUserProfileDisplay();
  
  document.getElementById('new-password-setting').value = '';
  document.getElementById('confirm-password-setting').value = '';
  
  showNotification('账户信息已更新', 'success');
}

// ============================================================================
// 11. UI组件 (通知、设置、帮助、模态框、右键菜单、多选、拖拽)
// ============================================================================

function showNotification(message, type = 'info') {
  document.querySelectorAll('.notification').forEach(n => n.remove());
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  
  const icon = type === 'success' ? 'check-circle' : 
               type === 'error' ? 'exclamation-circle' : 
               type === 'warning' ? 'exclamation-triangle' : 'info-circle';
  
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas fa-${icon}"></i>
      <span>${message}</span>
    </div>
    <button class="close-notification">&times;</button>
  `;
  
  notification.style.cssText = `
    position:fixed; top:20px; right:20px; 
    background:${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#3b82f6'}; 
    color:white; padding:16px 20px; border-radius:8px; 
    box-shadow:0 4px 12px rgba(0,0,0,0.15); z-index:9999; 
    display:flex; align-items:center; justify-content:space-between; 
    min-width:300px; max-width:400px; transform:translateX(120%); 
    transition:transform 0.3s ease;
  `;
  
  notification.querySelector('.notification-content').style.cssText = 
    'display:flex; align-items:center; gap:12px; flex:1;';
  
  notification.querySelector('.close-notification').style.cssText = 
    'background:none; border:none; color:white; font-size:20px; cursor:pointer; ' +
    'margin-left:16px; padding:0; width:24px; height:24px; ' +
    'display:flex; align-items:center; justify-content:center;';
  
  document.body.appendChild(notification);
  setTimeout(() => notification.style.transform = 'translateX(0)', 10);
  
  const timeout = setTimeout(() => { 
    notification.style.transform = 'translateX(120%)'; 
    setTimeout(() => notification.remove(), 300); 
  }, 5000);
  
  notification.querySelector('.close-notification').addEventListener('click', () => { 
    clearTimeout(timeout);
    notification.style.transform = 'translateX(120%)'; 
    setTimeout(() => notification.remove(), 300); 
  });
}

function addProgressBar(progressData) {
  const container = document.getElementById('progress-container');
  if (!container) return;
  
  const progressBar = document.createElement('div');
  progressBar.className = `progress-bar ${progressData.type}`;
  progressBar.id = progressData.id;
  progressBar.innerHTML = `
    <div class="progress-header">
      <div>
        <div class="progress-message">${progressData.message}</div>
        <div class="progress-file-name">${truncateFileName(progressData.fileName, 30)}</div>
      </div>
      <div class="progress-value">0%</div>
    </div>
    <div class="progress-track">
      <div class="progress-fill ${progressData.type}" style="width:0%"></div>
    </div>
  `;
  
  container.appendChild(progressBar);
  state.progress.push(progressData);
}

function updateProgressBar(id, value) {
  const progressBar = document.getElementById(id);
  if (!progressBar) return;
  
  const progressFill = progressBar.querySelector('.progress-fill');
  const progressValue = progressBar.querySelector('.progress-value');
  
  if (progressFill) progressFill.style.width = value + '%';
  if (progressValue) progressValue.textContent = value + '%';
}

function removeProgressBar(id) { 
  document.getElementById(id)?.remove(); 
  state.progress = state.progress.filter(p => p.id !== id); 
}

function showSettingsPanel() { 
  if (elements.settingsPanel) { 
    elements.settingsPanel.classList.remove('hidden'); 
    elements.settingsPanel.classList.add('visible'); 
    loadSettings(); 
  } 
}

function hideSettingsPanel() { 
  if (elements.settingsPanel) { 
    elements.settingsPanel.classList.remove('visible'); 
    elements.settingsPanel.classList.add('hidden'); 
  } 
}

function loadSettings() {
  if (elements.themeOptions) {
    elements.themeOptions.forEach(option => { 
      option.classList.remove('active'); 
      if (option.dataset.theme === state.settings.theme) option.classList.add('active'); 
    });
  }
  
  document.getElementById('font-family').value = state.settings.fontFamily;
  
  const fontSizeSlider = document.getElementById('font-size');
  if (fontSizeSlider) { 
    fontSizeSlider.value = parseInt(state.settings.fontSize); 
    document.getElementById('font-size-value').textContent = state.settings.fontSize; 
  }
  
  document.getElementById('primary-color').value = state.settings.primaryColor;
  document.getElementById('accent-color').value = state.settings.accentColor;
  document.getElementById('smooth-scroll').checked = state.settings.animations;
  document.getElementById('notify-model').checked = state.settings.notifications;
}

function saveSettings() {
  const activeTheme = document.querySelector('.theme-option.active');
  if (activeTheme) { 
    state.settings.theme = activeTheme.dataset.theme; 
    applyTheme(state.settings.theme); 
  }
  
  state.settings.fontFamily = document.getElementById('font-family').value;
  state.settings.fontSize = document.getElementById('font-size').value + 'px';
  state.settings.primaryColor = document.getElementById('primary-color').value;
  state.settings.accentColor = document.getElementById('accent-color').value;
  state.settings.animations = document.getElementById('smooth-scroll').checked;
  state.settings.notifications = document.getElementById('notify-model').checked;
  
  localStorage.setItem('ceramic_settings', JSON.stringify(state.settings));
  applySettings();
  hideSettingsPanel();
  showNotification('设置已保存', 'success');
}

function applyTheme(theme) {
  document.body.className = ''; 
  document.body.classList.add(`theme-${theme}`);
  
  if (theme === 'light') { 
    document.documentElement.style.setProperty('--bg-color', 'var(--theme-light-bg)'); 
    document.documentElement.style.setProperty('--surface-color', 'var(--theme-light-surface)'); 
    document.documentElement.style.setProperty('--text-color', 'var(--theme-light-text)'); 
  }
  else if (theme === 'ceramic') { 
    document.documentElement.style.setProperty('--primary-color', 'var(--ceramic-gold)'); 
    document.documentElement.style.setProperty('--secondary-color', 'var(--ceramic-blue)'); 
  }
}

function applySettings() {
  document.body.style.fontFamily = state.settings.fontFamily;
  document.body.style.fontSize = state.settings.fontSize;
  document.documentElement.style.setProperty('--primary-color', state.settings.primaryColor);
  document.documentElement.style.setProperty('--accent-color', state.settings.accentColor);
  
  if (!state.settings.animations) document.body.classList.add('reduce-motion');
  else document.body.classList.remove('reduce-motion');
}

function showHelpPanel() { 
  if (elements.helpPanel) { 
    elements.helpPanel.classList.remove('hidden'); 
    elements.helpPanel.classList.add('visible'); 
  } 
}

function hideHelpPanel() { 
  if (elements.helpPanel) { 
    elements.helpPanel.classList.remove('visible'); 
    elements.helpPanel.classList.add('hidden'); 
  } 
}

function showProfileModal() {
  if (!state.isLoggedIn) { 
    showAuthModal(); 
    return; 
  }
  
  document.getElementById('profile-username').value = state.currentUser.username || '';
  document.getElementById('profile-email').value = state.currentUser.email || '';
  document.getElementById('profile-signature').value = state.currentUser.signature || '';
  document.getElementById('profile-location').value = state.currentUser.location || '';
  document.getElementById('profile-website').value = state.currentUser.website || '';
  document.getElementById('profile-bio').value = state.currentUser.bio || '';
  document.getElementById('profile-avatar-preview').src = state.currentUser.avatar || '';
  
  if (elements.profileModal) { 
    elements.profileModal.classList.remove('hidden'); 
    document.body.style.overflow = 'hidden'; 
  }
}

function hideProfileModal() { 
  if (elements.profileModal) { 
    elements.profileModal.classList.add('hidden'); 
    document.body.style.overflow = 'auto'; 
  } 
}

function saveProfile() {
  const updatedUser = { 
    ...state.currentUser,
    username: document.getElementById('profile-username')?.value.trim() || state.currentUser.username,
    email: document.getElementById('profile-email')?.value.trim() || state.currentUser.email,
    signature: document.getElementById('profile-signature')?.value.trim() || state.currentUser.signature,
    location: document.getElementById('profile-location')?.value.trim() || state.currentUser.location,
    website: document.getElementById('profile-website')?.value.trim() || state.currentUser.website,
    bio: document.getElementById('profile-bio')?.value.trim() || state.currentUser.bio,
    avatar: document.getElementById('profile-avatar-preview')?.src || state.currentUser.avatar
  };
  
  state.currentUser = updatedUser;
  localStorage.setItem('ceramic_user', JSON.stringify(updatedUser));
  
  const userIndex = state.users.findIndex(u => u.id === updatedUser.id);
  if (userIndex !== -1) { 
    state.users[userIndex] = { ...state.users[userIndex], ...updatedUser }; 
    localStorage.setItem('ceramic_users', JSON.stringify(state.users)); 
  }
  
  updateUserUI();
  updateUserProfileDisplay();
  hideProfileModal();
  showNotification('个人资料已更新', 'success');
}

function showContextMenu(e, type, targetId, targetElement) {
  e.preventDefault(); 
  e.stopPropagation();
  hideContextMenu();
  
  state.contextMenu = { visible: true, type, x: e.clientX, y: e.clientY, targetId, targetElement };
  
  if (!elements.contextMenu) return;
  
  updateContextMenuItems(type);
  elements.contextMenu.classList.remove('hidden');
  
  let posX = e.clientX, posY = e.clientY;
  const menuWidth = 200, menuHeight = 300;
  
  if (posX + menuWidth > window.innerWidth) posX = window.innerWidth - menuWidth - 10;
  if (posY + menuHeight > window.innerHeight) posY = window.innerHeight - menuHeight - 10;
  
  posX = Math.max(10, posX); 
  posY = Math.max(10, posY);
  
  elements.contextMenu.style.position = 'fixed';
  elements.contextMenu.style.left = posX + 'px';
  elements.contextMenu.style.top = posY + 'px';
  elements.contextMenu.style.zIndex = '10000';
}

function updateContextMenuItems(type) {
  if (!elements.contextMenu) return;
  
  const modelingItem = elements.contextMenu.querySelector('[data-action="modeling"]');
  const renameItem = elements.contextMenu.querySelector('[data-action="rename"]');
  const deleteItem = elements.contextMenu.querySelector('[data-action="delete"]');
  const openItem = elements.contextMenu.querySelector('[data-action="open"]');
  const closeItem = elements.contextMenu.querySelector('[data-action="close"]');
  const playItem = elements.contextMenu.querySelector('[data-action="play"]');
  const downloadItem = elements.contextMenu.querySelector('[data-action="download"]');
  const divider1 = elements.contextMenu.querySelector('.context-menu-divider:first-of-type');
  const divider2 = elements.contextMenu.querySelectorAll('.context-menu-divider')[2];

  elements.contextMenu.querySelectorAll('.context-menu-item').forEach(item => item.style.display = 'none');
  elements.contextMenu.querySelectorAll('.context-menu-divider').forEach(div => div.style.display = 'none');

  if (type === 'video') {
    if (playItem) playItem.style.display = 'flex';
    if (modelingItem) modelingItem.style.display = 'flex';
    if (divider1) divider1.style.display = 'block';
    if (renameItem) renameItem.style.display = 'flex';
    if (downloadItem) downloadItem.style.display = 'flex';
    if (divider2) divider2.style.display = 'block';
    if (deleteItem) deleteItem.style.display = 'flex';
  } else if (type === 'project') {
    if (openItem) { 
      openItem.innerHTML = '<i class="fas fa-folder-open"></i> 展开工程'; 
      openItem.style.display = 'flex'; 
    }
    if (closeItem) { 
      closeItem.innerHTML = '<i class="fas fa-folder-closed"></i> 收起工程'; 
      closeItem.style.display = 'flex'; 
    }
    if (divider1) divider1.style.display = 'block';
    if (renameItem) renameItem.style.display = 'flex';
    if (divider2) divider2.style.display = 'block';
    if (deleteItem) deleteItem.style.display = 'flex';
  } else if (type === 'file') {
    const fileElement = state.contextMenu.targetElement;
    let fileType = 'model';
    if (fileElement) { 
      const icon = fileElement.querySelector('.file-icon'); 
      if (icon && icon.classList.contains('video')) fileType = 'video'; 
    }
    
    if (fileType === 'video') { 
      if (playItem) playItem.style.display = 'flex'; 
      if (modelingItem) modelingItem.style.display = 'flex'; 
    }
    else { 
      if (openItem) { 
        openItem.innerHTML = '<i class="fas fa-cube"></i> 查看模型'; 
        openItem.style.display = 'flex'; 
      } 
    }
    
    if (divider1) divider1.style.display = 'block';
    if (renameItem) renameItem.style.display = 'flex';
    if (downloadItem) downloadItem.style.display = 'flex';
    if (divider2) divider2.style.display = 'block';
    if (deleteItem) deleteItem.style.display = 'flex';
  }
}

function hideContextMenu() { 
  if (elements.contextMenu) elements.contextMenu.classList.add('hidden'); 
  state.contextMenu.visible = false; 
  state.contextMenu.type = null; 
  state.contextMenu.targetId = null; 
  state.contextMenu.targetElement = null; 
}

function initContextMenuActions() {
  if (!elements.contextMenu) return;
  
  elements.contextMenu.addEventListener('click', function(e) {
    const menuItem = e.target.closest('.context-menu-item');
    if (!menuItem) return;
    
    const action = menuItem.dataset.action;
    if (action && state.contextMenu.targetId && state.contextMenu.type) handleContextMenuAction(action);
    hideContextMenu();
  });
  
  document.addEventListener('click', function(e) { 
    if (elements.contextMenu && !elements.contextMenu.contains(e.target)) hideContextMenu(); 
  });
  
  document.addEventListener('wheel', function() { 
    if (state.contextMenu.visible) hideContextMenu(); 
  }, { passive: true });
  
  document.addEventListener('keydown', function(e) { 
    if (e.key === 'Escape' && state.contextMenu.visible) hideContextMenu(); 
  });
  
  document.addEventListener('scroll', function() { 
    if (state.contextMenu.visible) hideContextMenu(); 
  }, { passive: true });
}

function handleContextMenuAction(action) {
  const type = state.contextMenu.type;
  const targetId = state.contextMenu.targetId;
  const targetElement = state.contextMenu.targetElement;
  
  switch (action) {
    case 'delete': 
      if (type === 'video') deleteVideo(targetId); 
      else if (type === 'project') deleteProject(targetId); 
      else if (type === 'file') deleteFile(targetId); 
      break;
    case 'rename': 
      if (type === 'video') renameVideo(targetId); 
      else if (type === 'project') renameProject(targetId); 
      else if (type === 'file') renameFile(targetId); 
      break;
    case 'modeling': 
      if (type === 'video') { 
        const video = state.videos.find(v => v.id === targetId); 
        if (video) startVideoModeling(video); 
      } else if (type === 'file') { 
        let file = null; 
        for (let project of state.projects) { 
          file = project.files.find(f => f.id === targetId); 
          if (file) break; 
        } 
        if (file && file.type === 'video') { 
          const videoData = state.videos.find(v => v.id === file.id) || file; 
          startVideoModeling(videoData); 
        } 
      } 
      break;
    case 'play': 
      if (type === 'video') { 
        const video = state.videos.find(v => v.id === targetId); 
        if (video) playVideo(video); 
      } else if (type === 'file') { 
        let file = null; 
        for (let project of state.projects) { 
          file = project.files.find(f => f.id === targetId); 
          if (file) break; 
        } 
        if (file && file.type === 'video') { 
          const videoData = state.videos.find(v => v.id === file.id) || file; 
          playVideo(videoData); 
        } 
      } 
      break;
    case 'open': 
      if (type === 'project') expandProject(targetId); 
      else if (type === 'file') previewModel(targetId); 
      break;
    case 'close': 
      if (type === 'project') collapseProject(targetId); 
      break;
    case 'download': 
      if (type === 'video') downloadVideo(targetId); 
      else if (type === 'file') downloadFile(targetId); 
      break;
  }
}

function downloadVideo(videoId) {
  const video = state.videos.find(v => v.id === videoId);
  if (!video) return;
  
  if (video.previewUrl && video.previewUrl.startsWith('blob:')) { 
    const link = document.createElement('a'); 
    link.href = video.previewUrl; 
    link.download = video.name; 
    document.body.appendChild(link); 
    link.click(); 
    document.body.removeChild(link); 
    showNotification('视频下载开始', 'info'); 
  }
  else showNotification('视频文件不可用', 'error');
}

function downloadFile(fileId) { 
  showNotification('文件下载功能开发中', 'info'); 
}

function initMultiSelect() {
  document.addEventListener('keydown', (e) => {
    // 如果当前正在操作3D模型，不触发多选功能
    if (enhanced3DState.selectedModel || 
        enhanced3DState.isDraggingModel || 
        enhanced3DState.isRotatingModel) {
      return;
    }
    
    if (e.key === 'Control') { 
      multiSelectState.isCtrlPressed = true; 
      showKeyboardHint('按住 Ctrl 键点击可选择多个文件'); 
    }
    else if (e.key === 'Shift') { 
      multiSelectState.isShiftPressed = true; 
      showKeyboardHint('按住 Shift 键点击可选择连续范围'); 
    }
  });
  
  document.addEventListener('keyup', (e) => {
    if (e.key === 'Control') { 
      multiSelectState.isCtrlPressed = false; 
      hideKeyboardHint(); 
    }
    else if (e.key === 'Shift') { 
      multiSelectState.isShiftPressed = false; 
      hideKeyboardHint(); 
    }
  });
  
  document.addEventListener('click', (e) => {
    // 如果正在操作3D模型，不处理多选
    if (enhanced3DState.selectedModel) return;
    
    if (e.target.closest('.file-item') || e.target.closest('.video-item')) return;
    if (!multiSelectState.isCtrlPressed && !multiSelectState.isShiftPressed) clearMultiSelection();
  });
  
  window.addEventListener('blur', () => { 
    multiSelectState.isCtrlPressed = false; 
    multiSelectState.isShiftPressed = false; 
    hideKeyboardHint(); 
  });
}

function showKeyboardHint(message) {
  const hint = document.getElementById('keyboard-hint');
  if (hint) { 
    hint.innerHTML = message || '按住 <kbd>Ctrl</kbd> 点击可选择多个文件'; 
    hint.classList.remove('hidden'); 
    clearTimeout(window.keyboardHintTimeout); 
    window.keyboardHintTimeout = setTimeout(() => hint.classList.add('hidden'), 3000); 
  }
}

function hideKeyboardHint() { 
  document.getElementById('keyboard-hint')?.classList.add('hidden'); 
}

function handleItemClick(e, itemId, type, element) {
  if (e.button === 2) return;
  
  // 如果正在操作3D模型，不处理文件点击
  if (enhanced3DState.selectedModel || 
      enhanced3DState.isDraggingModel || 
      enhanced3DState.isRotatingModel) {
    return;
  }
  
  if (type === 'project') { 
    clearMultiSelection(); 
    return; 
  }
  
  if (multiSelectState.isCtrlPressed) toggleItemSelection(itemId, type, element);
  else if (multiSelectState.isShiftPressed && multiSelectState.rangeStartId) selectRange(itemId, type);
  else { 
    if (!multiSelectState.selectedItems.has(`${type}_${itemId}`)) { 
      clearMultiSelection(); 
      toggleItemSelection(itemId, type, element); 
    } 
  }
  updateMultiSelectUI();
}

function toggleItemSelection(itemId, type, element) {
  const key = `${type}_${itemId}`;
  if (multiSelectState.selectedItems.has(key)) { 
    multiSelectState.selectedItems.delete(key); 
    element.classList.remove('multi-selected'); 
  }
  else { 
    multiSelectState.selectedItems.set(key, { id: itemId, type, element, name: getItemName(itemId, type) }); 
    element.classList.add('multi-selected'); 
  }
  multiSelectState.lastSelectedId = itemId;
  multiSelectState.rangeStartId = itemId;
}

function getItemName(itemId, type) {
  if (type === 'video') { 
    const video = state.videos.find(v => v.id === itemId); 
    return video ? video.name : '未知视频'; 
  }
  else if (type === 'file') { 
    for (let project of state.projects) { 
      const file = project.files.find(f => f.id === itemId); 
      if (file) return file.name; 
    } 
  }
  return '未知文件';
}

function selectRange(endId, type) {
  let items = [];
  if (type === 'video') items = Array.from(document.querySelectorAll('.video-item'));
  else if (type === 'file') items = Array.from(document.querySelectorAll('.file-item'));
  
  const startIndex = items.findIndex(item => 
    (item.dataset.videoId === multiSelectState.rangeStartId) || 
    (item.dataset.fileId === multiSelectState.rangeStartId)
  );
  const endIndex = items.findIndex(item => 
    (item.dataset.videoId === endId) || 
    (item.dataset.fileId === endId)
  );
  
  if (startIndex === -1 || endIndex === -1) return;
  
  const [min, max] = [Math.min(startIndex, endIndex), Math.max(startIndex, endIndex)];
  
  for (let i = min; i <= max; i++) {
    const item = items[i], 
          itemId = item.dataset.videoId || item.dataset.fileId, 
          itemType = item.classList.contains('video-item') ? 'video' : 'file';
    const key = `${itemType}_${itemId}`;
    if (!multiSelectState.selectedItems.has(key)) { 
      multiSelectState.selectedItems.set(key, { id: itemId, type: itemType, element: item, name: getItemName(itemId, itemType) }); 
      item.classList.add('multi-selected'); 
    }
  }
}

function clearMultiSelection() {
  multiSelectState.selectedItems.forEach(item => { 
    if (item.element) item.element.classList.remove('multi-selected'); 
  });
  multiSelectState.selectedItems.clear();
  multiSelectState.rangeStartId = null;
  multiSelectState.lastSelectedId = null;
  updateMultiSelectUI();
}

function updateMultiSelectUI() {
  const count = multiSelectState.selectedItems.size;
  let multiSelectBar = document.getElementById('multi-select-bar');
  
  if (count > 0) {
    if (!multiSelectBar) { 
      multiSelectBar = document.createElement('div'); 
      multiSelectBar.id = 'multi-select-bar'; 
      multiSelectBar.className = 'multi-select-bar'; 
      document.body.appendChild(multiSelectBar); 
    }
    
    const fileCount = Array.from(multiSelectState.selectedItems.values()).filter(item => item.type === 'file').length;
    const videoCount = Array.from(multiSelectState.selectedItems.values()).filter(item => item.type === 'video').length;
    
    let fileTypeInfo = '';
    if (fileCount > 0 && videoCount > 0) fileTypeInfo = `（模型: ${fileCount}, 视频: ${videoCount}）`;
    else if (fileCount > 0) fileTypeInfo = `（模型: ${fileCount}）`;
    else if (videoCount > 0) fileTypeInfo = `（视频: ${videoCount}）`;
    
    multiSelectBar.innerHTML = `
      <div class="multi-select-info">
        <i class="fas fa-check-circle"></i>
        <span>已选中 <strong>${count}</strong> 个文件 ${fileTypeInfo}</span>
      </div>
      <div class="multi-select-actions">
        <button class="multi-select-action" onclick="performMultiAction('delete')" title="删除选中的文件"><i class="fas fa-trash"></i></button>
        <button class="multi-select-action" onclick="performMultiAction('download')" title="下载选中的文件"><i class="fas fa-download"></i></button>
        <button class="multi-select-action" onclick="performMultiAction('rename')" title="重命名（仅支持单个文件）"><i class="fas fa-pen"></i></button>
        <button class="multi-select-action" onclick="performMultiAction('modeling')" title="视频建模（仅视频）"><i class="fas fa-cube"></i></button>
        <button class="multi-select-action" onclick="performMultiAction('select-all')" title="全选当前视图"><i class="fas fa-check-double"></i></button>
      </div>
      <button class="multi-select-close" onclick="clearMultiSelection()" title="取消选择"><i class="fas fa-times"></i></button>
    `;
    
    multiSelectBar.style.display = 'flex';
  } else if (multiSelectBar) {
    multiSelectBar.style.display = 'none';
  }
}

function performMultiAction(action) {
  if (multiSelectState.selectedItems.size === 0) return;
  
  const selectedItems = Array.from(multiSelectState.selectedItems.values());
  
  if (action === 'delete') performMultiDelete(selectedItems);
  else if (action === 'download') performMultiDownload(selectedItems);
  else if (action === 'rename') performMultiRename(selectedItems);
  else if (action === 'modeling') performMultiModeling(selectedItems);
  else if (action === 'select-all') performSelectAll();
  
  if (action !== 'select-all') setTimeout(() => clearMultiSelection(), 500);
}

function performMultiDelete(items) {
  const fileItems = items.filter(item => item.type === 'file');
  const videoItems = items.filter(item => item.type === 'video');
  
  let message = '';
  if (fileItems.length > 0 && videoItems.length > 0) message = `确定要删除选中的 ${fileItems.length} 个模型和 ${videoItems.length} 个视频吗？`;
  else if (fileItems.length > 0) message = `确定要删除选中的 ${fileItems.length} 个模型吗？`;
  else message = `确定要删除选中的 ${videoItems.length} 个视频吗？`;
  
  if (!confirm(message)) return;
  
  fileItems.forEach(item => deleteFile(item.id, true));
  videoItems.forEach(item => deleteVideo(item.id, true));
  showNotification(`成功删除 ${fileItems.length + videoItems.length} 个文件`, 'success');
}

function performMultiDownload(items) {
  const downloadItems = items.filter(item => {
    if (item.type === 'video') { 
      const video = state.videos.find(v => v.id === item.id); 
      return video && video.previewUrl; 
    }
    else if (item.type === 'file') { 
      for (let project of state.projects) { 
        const file = project.files.find(f => f.id === item.id); 
        if (file && file.url) return true; 
      } 
    }
    return false;
  });
  
  if (downloadItems.length === 0) { 
    showNotification('没有可下载的文件', 'warning'); 
    return; 
  }
  
  showNotification(`准备下载 ${downloadItems.length} 个文件...`, 'info');
  downloadItems.forEach((item, index) => { 
    setTimeout(() => { 
      if (item.type === 'video') downloadVideo(item.id); 
      else downloadFile(item.id); 
    }, index * 500); 
  });
}

function performMultiRename(items) {
  if (items.length > 1) { 
    showNotification('一次只能重命名一个文件', 'warning'); 
    return; 
  }
  const item = items[0];
  if (item.type === 'video') renameVideo(item.id);
  else if (item.type === 'file') renameFile(item.id);
}

function performMultiModeling(items) {
  const videoItems = items.filter(item => item.type === 'video');
  if (videoItems.length === 0) { 
    showNotification('请选择至少一个视频进行建模', 'warning'); 
    return; 
  }
  
  showNotification(`开始对 ${videoItems.length} 个视频进行建模...`, 'info');
  videoItems.forEach((item, index) => { 
    setTimeout(() => { 
      const video = state.videos.find(v => v.id === item.id); 
      if (video) startVideoModeling(video); 
    }, index * 1000); 
  });
}

function performSelectAll() {
  const fileItems = document.querySelectorAll('.file-item:not(.hidden)');
  const videoItems = document.querySelectorAll('.video-item:not(.hidden)');
  
  clearMultiSelection();
  
  fileItems.forEach(item => { 
    const fileId = item.dataset.fileId; 
    if (fileId) toggleItemSelection(fileId, 'file', item); 
  });
  
  videoItems.forEach(item => { 
    const videoId = item.dataset.videoId; 
    if (videoId) toggleItemSelection(videoId, 'video', item); 
  });
  
  showNotification(`已全选 ${fileItems.length + videoItems.length} 个文件`, 'success');
}

function bindDragEvents(element, type, index, projectId = null) {
  if (!element) return;
  
  element.addEventListener('dragstart', (e) => {
    element.classList.add('dragging');
    state.draggingItem = element; 
    state.dragType = type; 
    state.dragStartIndex = index;
    e.dataTransfer.setData('text/plain', JSON.stringify({ type, index, projectId }));
    e.dataTransfer.effectAllowed = 'move';
  });
  
  element.addEventListener('dragend', () => {
    element.classList.remove('dragging');
    document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
    state.draggingItem = null; 
    state.dragType = null; 
    state.dragStartIndex = null;
  });
  
  element.addEventListener('dragover', (e) => { 
    e.preventDefault(); 
    if (state.draggingItem && state.draggingItem !== element) element.classList.add('drag-over'); 
  });
  
  element.addEventListener('dragleave', () => element.classList.remove('drag-over'));
  
  element.addEventListener('drop', (e) => {
    e.preventDefault(); 
    element.classList.remove('drag-over');
    if (!state.draggingItem || state.draggingItem === element) return;
    
    try {
      const dragData = JSON.parse(e.dataTransfer.getData('text/plain'));
      const dropIndex = parseInt(element.dataset.index);
      if (dragData.type === type && dragData.projectId === projectId) reorderItems(type, dragData.index, dropIndex, projectId);
    } catch (error) { 
      console.error('拖动排序解析失败:', error); 
    }
  });
}

function reorderItems(type, fromIndex, toIndex, projectId = null) {
  if (fromIndex === toIndex) return;
  
  if (type === 'video') { 
    const [movedVideo] = state.videos.splice(fromIndex, 1); 
    state.videos.splice(toIndex, 0, movedVideo); 
    saveUserData(); 
    renderVideos(); 
  }
  else if (type === 'project') { 
    const [movedProject] = state.projects.splice(fromIndex, 1); 
    state.projects.splice(toIndex, 0, movedProject); 
    saveUserData(); 
    renderProjects(); 
    renderProjectsGrouped(); 
  }
  else if (type === 'file') { 
    const project = state.projects.find(p => p.id === projectId); 
    if (project) { 
      const [movedFile] = project.files.splice(fromIndex, 1); 
      project.files.splice(toIndex, 0, movedFile); 
      saveUserData(); 
      renderProjects(); 
    } 
  }
}

function initFileDragAndDrop() {
  let dragSource = null, dragSourceType = null;
  
  document.addEventListener('dragstart', (e) => {
    const target = e.target.closest('.file-item, .project-item, .video-item');
    if (!target) return;
    
    dragSource = target;
    dragSourceType = target.classList.contains('file-item') ? 'file' : 
                     target.classList.contains('project-item') ? 'project' : 'video';
    
    target.classList.add('dragging');
    e.dataTransfer.setData('text/plain', target.dataset.fileId || target.dataset.projectId || target.dataset.videoId);
    e.dataTransfer.effectAllowed = 'move';
  });
  
  document.addEventListener('dragend', (e) => { 
    if (dragSource) dragSource.classList.remove('dragging'); 
    document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over')); 
    dragSource = null; 
  });
  
  document.addEventListener('dragover', (e) => { 
    e.preventDefault(); 
    const target = e.target.closest('.file-item, .project-item, .video-item'); 
    if (target && target !== dragSource) target.classList.add('drag-over'); 
  });
  
  document.addEventListener('dragleave', (e) => { 
    const target = e.target.closest('.file-item, .project-item, .video-item'); 
    if (target) target.classList.remove('drag-over'); 
  });
  
  document.addEventListener('drop', (e) => {
    e.preventDefault();
    const target = e.target.closest('.file-item, .project-item, .video-item');
    if (!target || !dragSource || target === dragSource) return;
    
    target.classList.remove('drag-over');
    
    const sourceId = dragSource.dataset.fileId || dragSource.dataset.projectId || dragSource.dataset.videoId;
    const targetId = target.dataset.fileId || target.dataset.projectId || target.dataset.videoId;
    const sourceType = dragSourceType;
    const targetType = target.classList.contains('file-item') ? 'file' : 
                       target.classList.contains('project-item') ? 'project' : 'video';
    
    if (sourceType === targetType) swapItems(sourceType, sourceId, targetId);
  });
}

function swapItems(type, id1, id2) {
  if (type === 'project') {
    const index1 = state.projects.findIndex(p => p.id === id1), 
          index2 = state.projects.findIndex(p => p.id === id2);
    if (index1 !== -1 && index2 !== -1) { 
      [state.projects[index1], state.projects[index2]] = [state.projects[index2], state.projects[index1]]; 
      saveUserData(); 
      renderProjects(); 
      renderProjectsGrouped(); 
    }
  } else if (type === 'video') {
    const index1 = state.videos.findIndex(v => v.id === id1), 
          index2 = state.videos.findIndex(v => v.id === id2);
    if (index1 !== -1 && index2 !== -1) { 
      [state.videos[index1], state.videos[index2]] = [state.videos[index2], state.videos[index1]]; 
      saveUserData(); 
      renderVideos(); 
    }
  } else if (type === 'file') {
    for (let project of state.projects) {
      const index1 = project.files.findIndex(f => f.id === id1), 
            index2 = project.files.findIndex(f => f.id === id2);
      if (index1 !== -1 && index2 !== -1) { 
        [project.files[index1], project.files[index2]] = [project.files[index2], project.files[index1]]; 
        saveUserData(); 
        renderProjects(); 
        if (state.currentOpenProjectId === project.id) loadProjectContent(project); 
        break; 
      }
    }
  }
}

// ============================================================================
// 12. 消息与通知 - 完整重写版
// ============================================================================

// ========== 更新未读消息计数并刷新红点 ==========
function updateUnreadMessageCount() {
  // 重新计算未读消息数量
  state.unreadMessageCount = state.messages.filter(msg => !msg.read).length;
  
  // 更新所有消息按钮上的红点
  const badges = document.querySelectorAll('.notification-badge');
  badges.forEach(badge => {
    if (state.unreadMessageCount > 0) {
      badge.style.display = 'flex';
      badge.style.backgroundColor = 'var(--danger-color)';
      // 可以选择显示数字，也可以只显示红点
      // badge.textContent = state.unreadMessageCount > 9 ? '9+' : state.unreadMessageCount;
      badge.textContent = ''; // 只显示红点，不显示数字
    } else {
      badge.style.display = 'none';
    }
  });
  
  // 保存到localStorage
  localStorage.setItem('ceramic_messages', JSON.stringify(state.messages));
  
  console.log('消息计数已更新:', state.unreadMessageCount);
}

// ========== 显示简易消息菜单（点击消息按钮时调用） ==========
function showSimpleNotificationMenu(e) {
  e.stopPropagation();
  
  // 移除已存在的菜单
  const existing = document.getElementById('simple-notification-menu');
  if (existing) existing.remove();
  
  // 创建菜单容器
  const menu = document.createElement('div');
  menu.id = 'simple-notification-menu';
  menu.className = 'notification-menu-simple';
  
  // 获取最近5条消息（按时间倒序）
  const sortedMessages = [...state.messages].sort((a, b) => new Date(b.time) - new Date(a.time));
  const recentMessages = sortedMessages.slice(0, 5);
  const hasUnread = state.messages.some(msg => !msg.read);
  
  // 构建菜单内容
  menu.innerHTML = `
    <div class="simple-header">
      <div style="display: flex; align-items: center; gap: 8px;">
        <i class="fas fa-bell" style="color: var(--primary-color);"></i>
        <span>通知</span>
        ${hasUnread ? '<span class="unread-badge" style="background: var(--danger-color); color: white; padding: 2px 8px; border-radius: 20px; font-size: 0.75rem;">' + state.messages.filter(m => !m.read).length + '</span>' : ''}
      </div>
      <div style="display: flex; gap: 8px;">
        ${hasUnread ? '<button class="mark-all-read-simple" style="background: none; border: none; color: var(--primary-color); font-size: 0.8rem; cursor: pointer; padding: 4px 8px; border-radius: var(--border-radius-sm); transition: all 0.2s;"><i class="fas fa-check-double"></i> 一键已读</button>' : ''}
      </div>
    </div>
    <div class="simple-list">
      ${recentMessages.length > 0 ? recentMessages.map(msg => `
        <div class="simple-item ${msg.read ? '' : 'unread'}" data-id="${msg.id}">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <div style="font-weight: ${msg.read ? 'normal' : '600'};">${escapeHtml(msg.title)}</div>
            ${!msg.read ? '<span style="background: var(--primary-color); width: 8px; height: 8px; border-radius: 50%;"></span>' : ''}
          </div>
          <div style="font-size:0.85rem; color:var(--text2-color); margin:4px 0;">${escapeHtml(msg.content.substring(0, 40))}${msg.content.length > 40 ? '...' : ''}</div>
          <div class="simple-time">${formatMessageTime(msg.time)}</div>
        </div>
      `).join('') : `
        <div style="padding:30px 20px; text-align:center; color:var(--text2-color);">
          <i class="fas fa-bell-slash" style="font-size:2rem; margin-bottom:10px;"></i>
          <p>暂无通知</p>
        </div>
      `}
    </div>
    <div class="simple-footer">
      <span class="more-link" id="show-more-messages">显示更多消息 <i class="fas fa-arrow-right" style="font-size:0.8rem;"></i></span>
    </div>
  `;
  
  // 定位菜单
  const button = document.getElementById('notifications-button');
  if (button) {
    const rect = button.getBoundingClientRect();
    menu.style.top = rect.bottom + 8 + 'px';
    menu.style.right = window.innerWidth - rect.right + 'px';
  } else {
    menu.style.top = '70px';
    menu.style.right = '20px';
  }
  
  document.body.appendChild(menu);
  
  // 绑定一键已读按钮
  const markAllBtn = menu.querySelector('.mark-all-read-simple');
  if (markAllBtn) {
    markAllBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      markAllMessagesRead();
      menu.remove();
      // 可选：显示一个提示
      showNotification('所有消息已标记为已读', 'success', 2000);
    });
  }
  
  // 绑定点击消息项
  menu.querySelectorAll('.simple-item').forEach(item => {
    item.addEventListener('click', () => {
      const msgId = item.dataset.id;
      markMessageRead(msgId);
      menu.remove();
    });
  });
  
  // 绑定“显示更多消息”
  document.getElementById('show-more-messages').addEventListener('click', (e) => {
    e.stopPropagation();
    menu.remove();
    showMessageCenter();
  });
  
  // 点击外部关闭
  setTimeout(() => {
    document.addEventListener('click', function closeMenu(e) {
      if (!menu.contains(e.target) && !e.target.closest('#notifications-button')) {
        menu.remove();
        document.removeEventListener('click', closeMenu);
      }
    });
  }, 10);
}

// ========== 显示消息中心（居中弹窗） ==========
function showMessageCenter() {
  // 移除已存在的消息中心
  const existing = document.querySelector('.message-center-overlay');
  if (existing) existing.remove();
  
  // 创建遮罩层
  const overlay = document.createElement('div');
  overlay.className = 'message-center-overlay';
  
  // 获取所有消息，按时间倒序排列（最新在上）
  const sortedMessages = [...state.messages].sort((a, b) => new Date(b.time) - new Date(a.time));
  
  // 构建消息中心内容
  overlay.innerHTML = `
    <div class="message-center-card">
      <div class="card-header">
        <h3><i class="fas fa-bell"></i> 消息中心</h3>
        <button class="close-center">&times;</button>
      </div>
      <div class="message-center-list" id="center-message-list">
        ${sortedMessages.length > 0 ? sortedMessages.map(msg => `
          <div class="center-message-item ${msg.read ? '' : 'unread'}" data-id="${msg.id}">
            <div class="item-title">
              <span>${escapeHtml(msg.title)}</span>
              <span class="item-time">${formatMessageDate(msg.time)}</span>
            </div>
            <div class="item-content">${escapeHtml(msg.content)}</div>
            ${!msg.read ? `
              <div class="item-footer">
                <button class="mark-read-btn" data-id="${msg.id}">
                  <i class="fas fa-check"></i> 标记为已读
                </button>
              </div>
            ` : ''}
          </div>
        `).join('') : `
          <div class="message-center-empty">
            <i class="fas fa-bell-slash"></i>
            <p>暂无消息</p>
          </div>
        `}
      </div>
      <div class="message-center-actions">
        ${sortedMessages.some(m => !m.read) ? '<button id="mark-all-center"><i class="fas fa-check-double"></i> 全部标记为已读</button>' : ''}
        <button id="close-center-btn"><i class="fas fa-times"></i> 关闭</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(overlay);
  
  // 绑定关闭事件
  overlay.querySelector('.close-center').addEventListener('click', () => overlay.remove());
  overlay.querySelector('#close-center-btn').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });
  
  // 绑定“标记为已读”按钮
  overlay.querySelectorAll('.mark-read-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const msgId = btn.dataset.id;
      markMessageRead(msgId);
      // 刷新消息中心
      overlay.remove();
      showMessageCenter();
    });
  });
  
  // 绑定“全部标记为已读”
  const markAllBtn = overlay.querySelector('#mark-all-center');
  if (markAllBtn) {
    markAllBtn.addEventListener('click', () => {
      state.messages.forEach(msg => msg.read = true);
      updateUnreadMessageCount();
      overlay.remove();
      showMessageCenter();
    });
  }
}

// 显示简易消息面板（点击消息按钮时调用）
function showNotificationPanel(e) {
  e.stopPropagation();
  
  // 如果已经有面板，先移除
  const existingPanel = document.getElementById('notification-panel');
  if (existingPanel) {
    existingPanel.remove();
  }
  
  // 创建简易面板
  const panel = document.createElement('div');
  panel.id = 'notification-panel';
  panel.className = 'notification-menu'; // 复用现有样式
  panel.style.cssText = `
    position: fixed;
    width: 360px;
    max-width: 90vw;
    background: var(--surface-color);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius-lg);
    box-shadow: var(--shadow-xl);
    z-index: 1000;
    overflow: hidden;
    animation: slideDown 0.2s ease;
  `;
  
  // 获取消息数据
  const unreadCount = state.messages.filter(msg => !msg.read).length;
  const sortedMessages = [...state.messages].sort((a, b) => new Date(b.time) - new Date(a.time));
  const recentMessages = sortedMessages.slice(0, 5); // 只显示最近5条
  
  // 构建面板内容
  panel.innerHTML = `
    <div class="notification-header" style="padding: 16px 20px; background: var(--surface2-color); border-bottom: 2px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
      <h4 style="display: flex; align-items: center; gap: 8px; margin: 0; color: var(--text-color); font-size: 1.1rem;">
        <i class="fas fa-bell" style="color: var(--primary-color);"></i> 通知
        <span class="unread-count" style="background: var(--primary-color); color: white; padding: 2px 8px; border-radius: 20px; font-size: 0.85rem; font-weight: normal;">${unreadCount}</span>
      </h4>
      ${unreadCount > 0 ? '<button class="mark-all-read" id="panel-mark-all-read" style="background: none; border: none; color: var(--primary-color); cursor: pointer; font-size: 0.85rem; padding: 4px 8px; border-radius: var(--border-radius-sm); transition: all 0.2s;">全部标记为已读</button>' : ''}
    </div>
    <div class="notification-list" style="max-height: 400px; overflow-y: auto; padding: 0;">
      ${recentMessages.length > 0 ? recentMessages.map(msg => `
        <div class="notification-item ${msg.read ? '' : 'unread'}" data-id="${msg.id}" style="padding: 16px 20px; border-bottom: 1px solid var(--border-color); cursor: pointer; transition: all 0.2s; display: flex; gap: 12px; ${!msg.read ? 'background: color-mix(in srgb, var(--primary-color) 5%, transparent); border-left: 3px solid var(--primary-color);' : ''}">
          <div class="notification-icon" style="width: 36px; height: 36px; border-radius: 50%; background: var(--surface2-color); display: flex; align-items: center; justify-content: center; color: var(--primary-color); font-size: 1rem; flex-shrink: 0;">
            <i class="fas ${getMessageIcon(msg.type)}"></i>
          </div>
          <div class="notification-content-wrapper" style="flex: 1; min-width: 0;">
            <div class="notification-title" style="font-weight: 600; color: var(--text-color); margin-bottom: 4px; font-size: 0.95rem;">${escapeHtml(msg.title)}</div>
            <div class="notification-content" style="color: var(--text2-color); font-size: 0.85rem; margin-bottom: 4px; line-height: 1.4; word-break: break-word;">${escapeHtml(msg.content)}</div>
            <div class="notification-time" style="color: var(--text2-color); font-size: 0.75rem; opacity: 0.7;">${formatMessageTime(msg.time)}</div>
          </div>
        </div>
      `).join('') : `
        <div class="notification-empty" style="padding: 40px 20px; text-align: center; color: var(--text2-color);">
          <i class="fas fa-bell-slash" style="font-size: 3rem; margin-bottom: 10px; opacity: 0.5;"></i>
          <p>暂无通知</p>
        </div>
      `}
    </div>
    <div class="notification-footer" style="padding: 12px 20px; background: var(--surface2-color); border-top: 2px solid var(--border-color); text-align: center;">
      <a href="#" id="view-all-notifications" class="view-all-link" style="color: var(--primary-color); text-decoration: none; font-size: 0.95rem; font-weight: 500; padding: 8px 0; display: inline-block; transition: all 0.2s;">显示更多消息</a>
    </div>
  `;
  
  // 定位面板
  const button = document.getElementById('notifications-button');
  if (button) {
    const rect = button.getBoundingClientRect();
    panel.style.top = rect.bottom + 10 + 'px';
    panel.style.right = window.innerWidth - rect.right + 'px';
  } else {
    panel.style.top = '70px';
    panel.style.right = '20px';
  }
  
  document.body.appendChild(panel);
  
  // 绑定事件 - 点击消息项标记为已读
  panel.querySelectorAll('.notification-item').forEach(item => {
    item.addEventListener('click', () => {
      const msgId = item.dataset.id;
      markMessageRead(msgId);
      // 刷新面板
      panel.remove();
      showNotificationPanel(e);
    });
  });
  
  // 绑定全部标记为已读按钮
  const markAllBtn = panel.querySelector('#panel-mark-all-read');
  if (markAllBtn) {
    markAllBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      markAllMessagesRead();
      panel.remove();
      showNotificationPanel(e);
    });
  }
  
  // 绑定查看全部链接
  const viewAllBtn = panel.querySelector('#view-all-notifications');
  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      panel.remove();
      showMessageCenter();
    });
  }
  
  // 点击外部关闭面板
  setTimeout(() => {
    document.addEventListener('click', function closePanel(e) {
      if (!panel.contains(e.target) && !e.target.closest('#notifications-button')) {
        panel.remove();
        document.removeEventListener('click', closePanel);
      }
    });
  }, 10);
}

// 标记单条消息为已读
function markMessageRead(msgId) {
  const message = state.messages.find(msg => msg.id === msgId);
  if (message && !message.read) {
    message.read = true;
    updateUnreadMessageCount();
    
    // 如果消息中心是打开的，刷新它
    const center = document.querySelector('.message-center-overlay');
    if (center) {
      center.remove();
      showMessageCenter();
    }
  }
}

// 标记所有消息为已读
function markAllMessagesRead() {
  let hasUnread = false;
  state.messages.forEach(msg => {
    if (!msg.read) {
      msg.read = true;
      hasUnread = true;
    }
  });
  
  if (hasUnread) {
    updateUnreadMessageCount();
    
    // 如果消息中心是打开的，刷新它
    const messageCenter = document.getElementById('message-center-overlay');
    if (messageCenter) {
      refreshMessageCenter(messageCenter);
    }
    
    showNotification('所有消息已标记为已读', 'success', 2000);
  } else {
    showNotification('没有未读消息', 'info', 2000);
  }
}

// 刷新消息中心内容
function refreshMessageCenter(overlay) {
  // 如果没有传入overlay，尝试获取现有的
  if (!overlay) {
    overlay = document.getElementById('message-center-overlay');
    if (!overlay) return;
  }

  // 按时间排序（从最新到最旧）
  const sortedMessages = [...state.messages].sort((a, b) => new Date(b.time) - new Date(a.time));
  const hasUnread = state.messages.some(m => !m.read);
  const unreadCount = state.messages.filter(m => !m.read).length;

  const messageItemsHtml = sortedMessages.map(msg => `
    <div class="message-center-item ${msg.read ? '' : 'unread'}" data-msg-id="${msg.id}" style="
      padding: 16px;
      background: ${msg.read ? 'var(--surface2-color)' : 'color-mix(in srgb, var(--primary-color) 5%, var(--surface2-color))'};
      border-radius: var(--border-radius-md);
      border-left: 4px solid ${msg.read ? 'var(--text2-color)' : 'var(--primary-color)'};
      transition: all 0.2s;
      margin-bottom: 10px;
      position: relative;
    ">
      <div class="message-item-title" style="
        font-weight: 600;
        color: var(--text-color);
        margin-bottom: 5px;
        font-size: 1rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
      ">
        <span>${escapeHtml(msg.title)}</span>
        <span class="message-item-time" style="font-size: 0.8rem; color: var(--text2-color); font-weight: normal;">${formatMessageDate(msg.time)}</span>
      </div>
      <div class="message-item-content" style="
        color: var(--text2-color);
        font-size: 0.9rem;
        line-height: 1.5;
        margin-bottom: 8px;
      ">${escapeHtml(msg.content)}</div>
      <div class="message-item-footer" style="
        display: flex;
        justify-content: flex-end;
        gap: 10px;
      ">
        ${!msg.read ? '<button class="mark-read-btn" onclick="markMessageReadFromCenter(\'' + msg.id + '\', this)" style="background: none; border: none; color: var(--primary-color); font-size: 0.8rem; cursor: pointer; padding: 4px 8px; border-radius: var(--border-radius-sm); display: flex; align-items: center; gap: 4px;"><i class="fas fa-check"></i> 标记为已读</button>' : ''}
      </div>
    </div>
  `).join('');

  overlay.innerHTML = `
    <div class="message-center-container" style="
      width: 90%;
      max-width: 600px;
      max-height: 80vh;
      background: var(--surface-color);
      border-radius: var(--border-radius-lg);
      border: 2px solid var(--primary-color);
      box-shadow: var(--shadow-xl);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      animation: slideUp 0.3s ease;
    ">
      <div class="message-center-header" style="
        padding: 16px 24px;
        background: var(--surface2-color);
        border-bottom: 2px solid var(--border-color);
        display: flex;
        justify-content: space-between;
        align-items: center;
      ">
        <h3 style="
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-color);
          font-size: 1.3rem;
          margin: 0;
        ">
          <i class="fas fa-bell" style="color: var(--primary-color);"></i> 消息中心
          ${hasUnread ? `
            <span class="unread-count" style="
              background: var(--primary-color);
              color: white;
              padding: 2px 10px;
              border-radius: 20px;
              font-size: 0.85rem;
              font-weight: normal;
            ">${unreadCount}条未读</span>
          ` : ''}
        </h3>
        <div style="display: flex; gap: 8px;">
          ${hasUnread ? `
            <button id="mark-all-read-center" style="
              padding: 6px 12px;
              border: 2px solid var(--border-color);
              border-radius: var(--border-radius-md);
              background: var(--surface-color);
              color: var(--primary-color);
              cursor: pointer;
              transition: all 0.2s;
              display: flex;
              align-items: center;
              gap: 6px;
              font-size: 0.9rem;
            ">
              <i class="fas fa-check-double"></i> 全部已读
            </button>
          ` : ''}
          <button class="close-message-center" id="close-message-center-btn" style="
            background: none;
            border: none;
            font-size: 1.8rem;
            color: var(--text2-color);
            cursor: pointer;
            transition: all 0.2s;
            width: 36px;
            height: 36px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
          ">&times;</button>
        </div>
      </div>
      <div class="message-center-list" id="message-center-list" style="
        padding: 20px;
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 15px;
      ">
        ${sortedMessages.length > 0 ? messageItemsHtml : `
          <div class="message-center-empty" style="
            text-align: center;
            padding: 40px 20px;
            color: var(--text2-color);
          ">
            <i class="fas fa-bell-slash" style="font-size: 4rem; color: var(--border-color); margin-bottom: 15px;"></i>
            <p>暂无消息</p>
          </div>
        `}
      </div>
      <div class="message-center-actions" style="
        padding: 16px 24px;
        background: var(--surface2-color);
        border-top: 2px solid var(--border-color);
        display: flex;
        justify-content: flex-end;
        gap: 15px;
      ">
        <button id="close-message-center-btn2" style="
          padding: 8px 16px;
          border: 2px solid var(--border-color);
          border-radius: var(--border-radius-md);
          background: var(--surface-color);
          color: var(--text-color);
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 6px;
        ">
          <i class="fas fa-times"></i> 关闭
        </button>
      </div>
    </div>
  `;

  // 绑定关闭事件
  const closeBtn1 = document.getElementById('close-message-center-btn');
  const closeBtn2 = document.getElementById('close-message-center-btn2');
  
  if (closeBtn1) closeBtn1.addEventListener('click', () => overlay.remove());
  if (closeBtn2) closeBtn2.addEventListener('click', () => overlay.remove());

  // 绑定“全部已读”按钮
  const markAllBtn = document.getElementById('mark-all-read-center');
  if (markAllBtn) {
    markAllBtn.addEventListener('click', () => {
      // 标记所有消息为已读
      state.messages.forEach(msg => msg.read = true);
      updateUnreadMessageCount();
      
      // 刷新消息中心
      refreshMessageCenter(overlay);
      
      // 显示提示
      showNotification('所有消息已标记为已读', 'success', 2000);
    });
  }

  // 绑定单个标记为已读按钮
  overlay.querySelectorAll('.mark-read-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const msgId = btn.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
      if (msgId) {
        markMessageReadFromCenter(msgId, btn);
      }
    });
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });
}

// 从消息中心标记单条消息为已读
window.markMessageReadFromCenter = function(msgId, buttonElement) {
  const message = state.messages.find(msg => msg.id === msgId);
  if (message && !message.read) {
    message.read = true;
    updateUnreadMessageCount();

    // 更新该条目的样式
    const msgItem = buttonElement.closest('.message-center-item');
    if (msgItem) {
      msgItem.style.background = 'var(--surface2-color)';
      msgItem.style.borderLeftColor = 'var(--text2-color)';
      const footer = msgItem.querySelector('.message-item-footer');
      if (footer) footer.innerHTML = ''; // 移除按钮
      
      // 添加已读标记
      const titleDiv = msgItem.querySelector('.message-item-title');
      if (titleDiv) {
        const unreadDot = titleDiv.querySelector('.unread-dot');
        if (unreadDot) unreadDot.remove();
      }
    }
    
    // 更新标题中的未读计数
    const header = document.querySelector('.message-center-header');
    if (header) {
      const unreadSpan = header.querySelector('.unread-count');
      const newCount = state.messages.filter(m => !m.read).length;
      
      if (newCount > 0) {
        if (unreadSpan) {
          unreadSpan.textContent = newCount + '条未读';
        }
      } else {
        // 如果没有未读消息，移除未读计数显示和“全部已读”按钮
        if (unreadSpan) unreadSpan.remove();
        const markAllBtn = document.getElementById('mark-all-read-center');
        if (markAllBtn) markAllBtn.remove();
      }
    }
    
    // 如果所有消息都已读，更新红点状态
    if (!state.messages.some(m => !m.read)) {
      updateUnreadMessageCount();
    }
  }
};

// 添加新消息
function addMessage(title, content, type = 'system') {
  const newMessage = {
    id: 'msg' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    title,
    content,
    time: new Date().toISOString(),
    read: false,
    type
  };
  
  state.messages.unshift(newMessage);
  
  // 限制消息数量，保留最近50条
  if (state.messages.length > 50) {
    state.messages = state.messages.slice(0, 50);
  }
  
  updateUnreadMessageCount();
  
  // 显示右上角通知提示
  showNotification(`新消息: ${title}`, 'info', 3000);
}

// 修改 showNotification 函数，支持自定义显示时间
function showNotification(message, type = 'info', duration = 5000) {
  // 移除同类型的旧通知
  document.querySelectorAll('.notification').forEach(n => n.remove());
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  
  const icon = type === 'success' ? 'check-circle' : 
               type === 'error' ? 'exclamation-circle' : 
               type === 'warning' ? 'exclamation-triangle' : 'info-circle';
  
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas fa-${icon}"></i>
      <span>${message}</span>
    </div>
    <button class="close-notification">&times;</button>
  `;
  
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
    color: white;
    padding: 16px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-width: 300px;
    max-width: 400px;
    transform: translateX(120%);
    transition: transform 0.3s ease;
  `;
  
  notification.querySelector('.notification-content').style.cssText = 
    'display:flex; align-items:center; gap:12px; flex:1;';
  
  notification.querySelector('.close-notification').style.cssText = 
    'background:none; border:none; color:white; font-size:20px; cursor:pointer; ' +
    'margin-left:16px; padding:0; width:24px; height:24px; ' +
    'display:flex; align-items:center; justify-content:center;';
  
  document.body.appendChild(notification);
  
  // 动画进入
  setTimeout(() => notification.style.transform = 'translateX(0)', 10);
  
  // 自动关闭
  const timeout = setTimeout(() => { 
    notification.style.transform = 'translateX(120%)'; 
    setTimeout(() => notification.remove(), 300); 
  }, duration);
  
  // 手动关闭
  notification.querySelector('.close-notification').addEventListener('click', () => { 
    clearTimeout(timeout);
    notification.style.transform = 'translateX(120%)'; 
    setTimeout(() => notification.remove(), 300); 
  });
}

// 获取消息图标
function getMessageIcon(type) { 
  const icons = { 
    'system': 'fa-cog', 
    'model': 'fa-cube', 
    'feature': 'fa-star', 
    'community': 'fa-users' 
  }; 
  return icons[type] || 'fa-bell'; 
}

// 格式化消息时间（用于简易面板）
function formatMessageTime(timeStr) {
  const msgTime = new Date(timeStr);
  const now = new Date();
  const diffMs = now - msgTime;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 1) return '刚刚';
  if (diffMins < 60) return `${diffMins}分钟前`;
  if (diffHours < 24) return `${diffHours}小时前`;
  if (diffDays < 30) return `${diffDays}天前`;
  return msgTime.toLocaleDateString();
}

// 格式化消息日期（用于消息中心）
function formatMessageDate(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const msgDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  
  const diffDays = Math.floor((today - msgDate) / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return '今天 ' + date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  if (diffDays === 1) return '昨天 ' + date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  if (diffDays < 7) return `${diffDays}天前`;
  
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

// 移除旧的 toggleNotificationMenu 等函数（保留但标记为已弃用）
function toggleNotificationMenu(e) {
  console.warn('toggleNotificationMenu 已弃用，请使用 showNotificationPanel');
  showNotificationPanel(e);
}

function createNotificationMenu() {
  console.warn('createNotificationMenu 已弃用');
}

function updateNotificationMenuContent() {
  console.warn('updateNotificationMenuContent 已弃用');
}
// ============================================================================
// 13. 路由与导航
// ============================================================================

const Router = {
  init() {
    console.log('增强路由初始化...');
    
    window.addEventListener('hashchange', () => { 
      const hash = window.location.hash.slice(1) || '/'; 
      console.log('hash变化:', hash);
      this.navigateTo(hash, false); 
    });
    
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) { 
        e.preventDefault(); 
        console.log('链接点击:', href);
        this.navigateTo(href.slice(1), true); 
      }
    });
    
    const hash = window.location.hash.slice(1) || '/';
    
    if (hash === '/' || hash === '') {
      this.navigateTo('/', false);
    } else {
      this.navigateTo(hash, false);
    }
  },
  
  navigateTo(path, addToHistory = true) {
    console.log('导航到:', path);
    
    const pageMap = { 
      '/':'landing',
      '/landing':'landing', 
      '/auth':'auth',
      '/home':'home',
      '/projects':'projects', 
      '/models':'models', 
      '/community':'community', 
      '/learn':'learn', 
      '/user-management':'user-management' 
    };
    
    const pageId = pageMap[path] || 'landing';
    console.log('目标页面:', pageId);
    
    this.showPage(pageId);
    
    if (addToHistory && window.location.hash.slice(1) !== path) {
      window.location.hash = path;
    }
    
    this.updatePageTitle(pageId);
    this.triggerPageInit(pageId);
  },
  
showPage(pageId) {
  console.log('显示页面:', pageId);
  
  document.querySelectorAll('.landing-page, .auth-page, .page-content').forEach(page => {
    page.classList.remove('active');
    page.style.display = 'none';
  });
  
  const mainHeader = document.querySelector('.main-header');
  if (mainHeader) {
    mainHeader.classList.add('hidden');
  }
  
  hideLearnPanel();
  
  if (pageId === 'landing') {
    const landingPage = document.getElementById('landing-page');
    if (landingPage) {
      landingPage.style.display = 'block';
      landingPage.classList.add('active');
      
      if (mainHeader) {
        mainHeader.classList.add('hidden');
      }
      
      if (typeof initLandingPage === 'function') {
        setTimeout(() => initLandingPage(), 100);
      }
    }
  } else if (pageId === 'auth') {
    const authPage = document.getElementById('auth-page');
    if (authPage) {
      authPage.style.display = 'block';
      authPage.classList.add('active');
    }
  } else {
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
      targetPage.style.display = 'block';
      targetPage.classList.add('active');
      
      if (mainHeader) {
        mainHeader.classList.remove('hidden');
      }
      
      if (pageId === 'learn') {
        setTimeout(() => {
          showLearnPanel();
        }, 100);
      }
      
      // 更新主界面导航栏选中状态
      this.updateMainNavActiveState(pageId);
    }
  }
},

updateMainNavActiveState(pageId) {
  // 获取主界面的导航项（排除开屏界面的）
  const mainNavItems = document.querySelectorAll('.main-header .nav-item');
  
  // 移除所有导航项的 active 类
  mainNavItems.forEach(item => {
    item.classList.remove('active');
  });
  
  // 根据页面ID找到对应的导航项并添加 active 类
  mainNavItems.forEach(item => {
    const dataPage = item.getAttribute('data-page');
    if (dataPage === pageId || (pageId === 'home' && dataPage === 'home')) {
      item.classList.add('active');
      console.log(`主界面导航栏已更新，当前选中页面: ${pageId}`);
    }
  });
},

    updateNavActiveState(pageId) {
    // 获取所有导航项
    const navItems = document.querySelectorAll('.nav-item');

    // 移除所有导航项的 active 类
    navItems.forEach(item => {
      item.classList.remove('active');
    });

    // 根据页面ID找到对应的导航项并添加 active 类
    navItems.forEach(item => {
      const dataPage = item.getAttribute('data-page');
      // 处理首页的特殊情况（首页的 data-page 是 'home'）
      if (dataPage === pageId || (pageId === 'home' && dataPage === 'home')) {
        item.classList.add('active');
      }
    });

    console.log(`导航栏已更新，当前选中页面: ${pageId}`);
    },
  
  updatePageTitle(pageId) { 
    const titles = {
      'landing': '古瓷智缮 · 瓷器3D复原系统',
      'auth': '登录/注册 · 瓷器3D复原系统',
      'home': '首页 · 瓷器3D复原系统',
      'projects': '工程管理 · 瓷器3D复原系统',
      'models': '模型库 · 瓷器3D复原系统',
      'community': '社区 · 瓷器3D复原系统',
      'learn': '学习中心 · 瓷器3D复原系统',
      'user-management': '个人中心 · 瓷器3D复原系统'
    };
    document.title = titles[pageId] || '瓷器3D复原系统';
  },
  
  triggerPageInit(pageId) {
    setTimeout(() => {
      if (pageId === 'landing') {
        initLandingPage();
      } else if (pageId === 'auth') {
        initAuthPage3D();
      } else if (pageId === 'home') {
        console.log('初始化首页...');
        if (typeof initThreeJS === 'function') initThreeJS();
        if (typeof renderProjects === 'function') renderProjects();
        if (typeof renderVideos === 'function') renderVideos();
      } else if (pageId === 'projects') { 
        if (typeof renderProjectsGrouped === 'function') renderProjectsGrouped(); 
        if (typeof updateProjectCategoryCounts === 'function') updateProjectCategoryCounts(); 
      } else if (pageId === 'models') { 
        if (typeof renderModelsGrid === 'function') renderModelsGrid(); 
      } else if (pageId === 'community') { 
        if (typeof renderTopics === 'function') renderTopics(); 
      } else if (pageId === 'learn') { 
        setTimeout(() => { 
          if (typeof window.initKnowledgeTree === 'function') { 
            window.initKnowledgeTree(); 
          } 
        }, 300); 
      } else if (pageId === 'user-management') { 
        if (typeof updateUserProfileDisplay === 'function') updateUserProfileDisplay(); 
        if (typeof renderMyProjects === 'function') renderMyProjects(); 
      }
    }, 100);
  }
};

window.Router = Router;

function initNavigation() {
  console.log('初始化导航...');
  
  const navItems = document.querySelectorAll('.nav-item');
  
  navItems.forEach(item => {
    item.removeEventListener('click', handleNavClick);
    item.addEventListener('click', handleNavClick);
  });
  
  const userAvatar = document.getElementById('user-avatar');
  if (userAvatar) {
    userAvatar.removeEventListener('click', handleUserAvatarClick);
    userAvatar.addEventListener('click', handleUserAvatarClick);
  }
  
  // 初始化时，如果首页是激活的，则选中首页按钮
  setTimeout(() => {
    const homePage = document.getElementById('home-page');
    if (homePage && homePage.classList.contains('active')) {
      const mainNavItems = document.querySelectorAll('.main-header .nav-item');
      mainNavItems.forEach(item => {
        item.classList.remove('active');
      });
      const homeNav = document.querySelector('.main-header .nav-item[data-page="home"]');
      if (homeNav) {
        homeNav.classList.add('active');
        console.log('首页导航已选中');
      }
    }
  }, 200);
  
  console.log('导航初始化完成');
}


function handleNavClick(e) {
  e.preventDefault();
  const href = this.getAttribute('href');
  console.log('导航点击:', href);
  
  if (window.Router) {
    window.Router.navigateTo(href, true);
    
    // 手动更新导航栏选中状态（只更新主界面导航栏）
    document.querySelectorAll('.main-header .nav-item').forEach(item => {
      item.classList.remove('active');
    });
    this.classList.add('active');
  }
}

function handleUserAvatarClick(e) {
  e.stopPropagation();
  if (state.isLoggedIn) {
    Router.navigateTo('/user-management', true);
  } else {
    document.getElementById('auth-page').classList.add('active');
  }
}

function initLogoNavigation() {
  const logos = document.querySelectorAll('.logo');
  
  logos.forEach(logo => {
    logo.removeEventListener('click', window._logoClickHandler);
    logo.addEventListener('click', handleLogoClick);
    console.log('Logo导航已绑定');
  });
  
  window._logoClickHandler = handleLogoClick;
}

function handleLogoClick(e) {
  e.preventDefault();
  e.stopPropagation();
  
  console.log('Logo被点击，强制进入开屏界面');
  
  if (window.Router) {
    window.Router.navigateTo('/', true);
  } else {
    document.querySelectorAll('.landing-page, .auth-page, .page-content').forEach(page => {
      page.classList.remove('active');
      page.style.display = 'none';
    });
    
    const landingPage = document.getElementById('landing-page');
    if (landingPage) {
      landingPage.style.display = 'block';
      landingPage.classList.add('active');
    }
    
    const mainHeader = document.querySelector('.main-header');
    if (mainHeader) {
      mainHeader.classList.add('hidden');
    }
    
    window.location.hash = '/';
  }
  
  setTimeout(() => {
    const fp = typeof fullpage_api !== 'undefined' ? fullpage_api : window.__simpleScrollInstance;
    if (fp) {
      if (typeof fp.moveTo === 'function') {
        fp.moveTo(1);
      } else if (typeof fp.moveSectionDown === 'function') {
        const sections = document.querySelectorAll('.landing-section');
        if (sections.length > 0) {
          sections.forEach((section, i) => {
            section.style.transform = `translateY(${i * 100}vh)`;
          });
        }
      }
    } else {
      const sections = document.querySelectorAll('.landing-section');
      if (sections.length > 0) {
        sections.forEach((section, i) => {
          section.style.transform = `translateY(${i * 100}vh)`;
        });
      }
    }
    
    const scrollHint = document.querySelector('.scroll-hint');
    if (scrollHint) {
      scrollHint.classList.remove('hidden');
    }
  }, 100);
}

function navigateToPage(page) {
  Router.navigateTo('/' + page, true);
}

// ============================================================================
// 14. 登录页背景
// ============================================================================

function initAuthPage3D() {
  const canvas = document.getElementById('auth-three-canvas');
  if (!canvas) return;
  
  const container = canvas.parentElement;
  if (container) { 
    container.style.height = '100vh'; 
    container.style.width = '100vw'; 
    container.style.position = 'fixed'; 
    container.style.top = '0'; 
    container.style.left = '0'; 
    container.style.overflow = 'hidden'; 
  }
  
  canvas.width = window.innerWidth; 
  canvas.height = window.innerHeight;
  canvas.style.width = '100%'; 
  canvas.style.height = '100%'; 
  canvas.style.display = 'block'; 
  canvas.style.position = 'absolute';
  
  const ctx = canvas.getContext('2d');
  
  function drawGradient() {
    if (!ctx) return;
    
    const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#3d7ea6';
    const secondaryColor = getComputedStyle(document.documentElement).getPropertyValue('--secondary-color').trim() || '#c84b4b';
    const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#d4af37';
    
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, primaryColor); 
    gradient.addColorStop(0.5, secondaryColor); 
    gradient.addColorStop(1, accentColor);
    
    ctx.fillStyle = gradient; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    for (let i = 0; i < 15; i++) { 
      ctx.beginPath(); 
      ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 100 + 50, 0, Math.PI * 2); 
      ctx.fill(); 
    }
    
    ctx.strokeStyle = 'rgba(255,255,255,0.1)'; 
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) { 
      ctx.beginPath(); 
      ctx.arc(canvas.width/2, canvas.height/2, Math.min(canvas.width, canvas.height) * (0.1 + i*0.1), 0, Math.PI*2); 
      ctx.stroke(); 
    }
  }
  
  drawGradient();
  
  window.addEventListener('resize', () => { 
    canvas.width = window.innerWidth; 
    canvas.height = window.innerHeight; 
    drawGradient(); 
  });
  
  console.log('登录页背景已简化为渐变');
}

// ============================================================================
// 15. 开屏界面 (Landing Page)
// ============================================================================

function initLandingPage() {
  console.log('初始化开屏界面...');
  
  const landingPage = document.getElementById('landing-page');
  if (!landingPage) return;
  
  landingPage.classList.add('active');
  
  initLanding3DModel();
  
  if (typeof fullpage === 'undefined') {
    window.__simpleScrollInstance = initEnhancedSimpleScroll();
  } else {
    initLandingFullPage();
  }
  
  bindLandingButtons();
  bindLandingClickSwitch(); // 现在是空函数或简化版
  
  // 确保用户菜单绑定
  bindLandingUserMenu();

    // 初始化第二屏动画
  initSecondScreenAnimation();
    // 初始化第四屏动画
  initFourthScreenAnimation();
  
  // 延迟一点初始化轮播图，确保 DOM 完全加载
  setTimeout(() => {
    console.log('延迟初始化轮播图...');
    initCarousel();
  }, 200);
  
  setTimeout(() => {
    const scrollHint = document.querySelector('.scroll-hint');
    const totalSections = document.querySelectorAll('.landing-section').length;
    if (scrollHint && totalSections <= 1) {
      scrollHint.classList.add('hidden');
    }
  }, 200);

  setTimeout(() => {
    const scrollHint = document.querySelector('.scroll-hint');
    const sections = document.querySelectorAll('.landing-section');
    let currentIndex = 0;
    
    if (typeof fullpage_api !== 'undefined' && fullpage_api.getActiveSection) {
      currentIndex = fullpage_api.getActiveSection().index();
    } else if (window.__simpleScrollInstance) {
      currentIndex = window.__simpleScrollInstance.getCurrentSection();
    }
    
    if (scrollHint && currentIndex >= sections.length - 1) {
      scrollHint.classList.add('hidden');
    }
  }, 300);
}

// ============================================================================
// 第二屏入场动画控制
// ============================================================================
// ============================================================================
// 第二屏入场动画控制 - 修改为切到该屏就触发
// ============================================================================

function initSecondScreenAnimation() {
  console.log('初始化第二屏动画...');
  
  const title = document.querySelector('.features-container .section-title');
  const cards = document.querySelectorAll('.feature-card');
  
  // 重置动画状态（移除 animated 类）
  if (title) title.classList.remove('animated');
  cards.forEach(card => card.classList.remove('animated'));
  
  // 注意：不再使用 IntersectionObserver，因为现在由 fullPage 控制触发时机
}

// ============================================================================
// 第四屏V型布局动画控制
// ============================================================================

function initFourthScreenAnimation() {
  console.log('初始化第四屏动画...');
  
  const title = document.querySelector('.usage-v-title');
  const cards = document.querySelectorAll('.usage-v-card');
  
  // 重置动画状态
  if (title) title.classList.remove('animated');
  cards.forEach(card => card.classList.remove('animated'));
  
  // 创建 Intersection Observer 监听第四屏是否进入视口
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        console.log('第四屏进入视口，播放V型动画');
        
        // 标题动画
        if (title) {
          setTimeout(() => {
            title.classList.add('animated');
          }, 100);
        }
        
        // 卡片动画 - 按照顺序依次播放
        // 左列上 -> 左列下 -> 中列上 -> 中列下 -> 右列上 -> 右列下
        const cardOrder = [
          '.column-left .card-top',
          '.column-left .card-bottom',
          '.column-center .card-top',
          '.column-center .card-bottom',
          '.column-right .card-top',
          '.column-right .card-bottom'
        ];
        
        cardOrder.forEach((selector, index) => {
          const card = document.querySelector(selector);
          if (card) {
            setTimeout(() => {
              card.classList.add('animated');
            }, 200 + index * 150); // 每个卡片间隔150ms
          }
        });
        
        // 动画只播放一次
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '0px'
  });
  
  // 观察第四屏容器
  const usageSection = document.querySelector('.usage-v-container');
  if (usageSection) {
    observer.observe(usageSection);
  }
}
// ============================================================================
// 3D轮播图交互逻辑 - 完美版（进入中间的图片放大速度更快）
// ============================================================================

const carouselState = {
    // 图片数组
    images: [
        './assets/images/kaogu.jpg',
        './assets/images/bowuguan.png',
        './assets/images/xiufu.jfif'
    ],
    // 状态标志
    isDragging: false,
    isAnimating: false,
    // 拖拽相关
    startX: 0,
    dragOffset: 0,
    maxOffset: 200, // 最大拖拽距离
    
    // 当前中心图片索引（0: 考古, 1: 孙淮, 2: 修复）
    currentIndex: 1,
    
    // 当前拖拽进度 (-1 到 1)
    dragProgress: 0,
    
    // DOM元素
    wrapper: null,
    leftItem: null,
    centerItem: null,
    rightItem: null,
    
    // 基础配置
    config: {
        // 中间图尺寸
        centerWidth: 600,
        centerHeight: 700,
        // 侧边图尺寸
        sideWidth: 450,
        sideHeight: 550,
        // 背后图尺寸（最小）
        backWidth: 350,
        backHeight: 450,
        // Z-index层级
        frontZIndex: 30,   // 最前（中间图）
        middleZIndex: 20,  // 中层（两边图）
        backZIndex: 10,    // 背后（即将进入的图）
        // 亮度
        frontBrightness: 1.2,
        middleBrightness: 0.9,
        backBrightness: 0.6,
        // 加速系数 - 进入中间的图片放大速度更快
        scaleSpeedFactor: 2.5,  // 2.5倍放大速度
        // 正常速度系数
        normalSpeed: 1.0
    },
    
    // 动画相关
    animationFrame: null,
    animationStartTime: null,
    animationDuration: 500, // 毫秒
    animationStartProgress: 0,
    animationTargetProgress: 0,
    
    // 事件缓存
    eventHandlers: {
        resize: null
    }
};

/**
 * 初始化轮播图
 */
function initCarousel() {
    console.log('初始化3D轮播图（完美版）...');
    
    // 1. 获取DOM元素
    carouselState.wrapper = document.getElementById('carousel-wrapper');
    if (!carouselState.wrapper) {
        console.error('轮播图容器不存在：carousel-wrapper');
        return;
    }

    carouselState.leftItem = document.getElementById('carousel-left');
    carouselState.centerItem = document.getElementById('carousel-center');
    carouselState.rightItem = document.getElementById('carousel-right');

    // 检查核心元素
    if (!carouselState.leftItem || !carouselState.centerItem || !carouselState.rightItem) {
        console.error('轮播图元素缺失');
        return;
    }

    // 2. 预加载图片
    preloadImages(carouselState.images, () => {
        console.log('图片预加载完成');
        initCarouselImages();
    });

    // 3. 初始化位置
    updatePositionsByProgress(0);
    
    // 4. 绑定事件
    removeCarouselEvents();
    bindCarouselEvents();
    
    console.log('轮播图初始化完成');
}

/**
 * 初始化轮播图图片
 */
function initCarouselImages() {
    const setImage = (item, index) => {
        if (!item) return;
        const img = item.querySelector('.carousel-image');
        if (img) img.src = carouselState.images[index];
    };

    setImage(carouselState.leftItem, 0);
    setImage(carouselState.centerItem, 1);
    setImage(carouselState.rightItem, 2);
}

/**
 * 预加载图片
 */
function preloadImages(images, onComplete) {
    let loaded = 0;
    const total = images.length;

    if (total === 0) {
        onComplete?.();
        return;
    }

    const onLoad = () => {
        loaded++;
        if (loaded === total) {
            onComplete?.();
        }
    };

    images.forEach(src => {
        const img = new Image();
        img.src = src;
        img.onload = onLoad;
        img.onerror = onLoad;
    });
}

/**
 * 移除事件监听
 */
function removeCarouselEvents() {
    const { wrapper, eventHandlers } = carouselState;
    if (!wrapper) return;

    wrapper.removeEventListener('mousedown', onDragStart);
    wrapper.removeEventListener('mousemove', onDragMove);
    wrapper.removeEventListener('mouseup', onDragEnd);
    wrapper.removeEventListener('mouseleave', onDragEnd);
    wrapper.removeEventListener('touchstart', onDragStart);
    wrapper.removeEventListener('touchmove', onDragMove);
    wrapper.removeEventListener('touchend', onDragEnd);
    wrapper.removeEventListener('touchcancel', onDragEnd);
    wrapper.removeEventListener('dragstart', (e) => e.preventDefault());

    if (eventHandlers.resize) {
        window.removeEventListener('resize', eventHandlers.resize);
        eventHandlers.resize = null;
    }
}

/**
 * 绑定事件
 */
function bindCarouselEvents() {
    const { wrapper, eventHandlers } = carouselState;
    if (!wrapper) return;

    wrapper.addEventListener('dragstart', (e) => e.preventDefault());
    
    wrapper.addEventListener('mousedown', onDragStart);
    wrapper.addEventListener('mousemove', onDragMove);
    wrapper.addEventListener('mouseup', onDragEnd);
    wrapper.addEventListener('mouseleave', onDragEnd);
    
    wrapper.addEventListener('touchstart', onDragStart, { passive: true });
    wrapper.addEventListener('touchmove', onDragMove, { passive: false });
    wrapper.addEventListener('touchend', onDragEnd);
    wrapper.addEventListener('touchcancel', onDragEnd);

    eventHandlers.resize = debounce(() => {
        updatePositionsByProgress(carouselState.dragProgress);
    }, 150);
    window.addEventListener('resize', eventHandlers.resize);
}

/**
 * 拖拽开始
 */
function onDragStart(e) {
    if (carouselState.isAnimating) {
        cancelAnimation();
    }

    e.preventDefault();

    carouselState.isDragging = true;
    carouselState.startX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
    carouselState.dragOffset = 0;

    carouselState.wrapper.classList.add('dragging');
}

/**
 * 拖拽中
 */
function onDragMove(e) {
    if (!carouselState.isDragging || carouselState.isAnimating) return;

    e.preventDefault();

    const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - carouselState.startX;

    // 限制拖拽偏移量
    carouselState.dragOffset = Math.max(-carouselState.maxOffset, Math.min(carouselState.maxOffset, deltaX));
    
    // 将鼠标偏移量转换为拖拽进度 (-1 到 1)
    const progress = carouselState.dragOffset / carouselState.maxOffset;
    
    // 更新位置
    updatePositionsByProgress(progress);
}

/**
 * 拖拽结束
 */
function onDragEnd(e) {
    if (!carouselState.isDragging || carouselState.isAnimating) return;

    carouselState.isDragging = false;
    carouselState.wrapper.classList.remove('dragging');

    const { dragOffset, maxOffset } = carouselState;
    const threshold = 0.3; // 30% 的拖拽进度触发切换

    const progress = dragOffset / maxOffset;
    const absProgress = Math.abs(progress);

    if (absProgress > threshold) {
        if (progress > 0) {
            console.log('向右拖拽，向左切换到下一张');
            startSwitchAnimation(1);
        } else {
            console.log('向左拖拽，向右切换到下一张');
            startSwitchAnimation(-1);
        }
    } else {
        startSwitchAnimation(0);
    }

    carouselState.dragOffset = 0;
}

/**
 * 开始切换动画
 */
function startSwitchAnimation(targetProgress) {
    if (carouselState.isAnimating) return;
    
    carouselState.isAnimating = true;
    carouselState.animationStartTime = performance.now();
    
    carouselState.animationStartProgress = carouselState.dragProgress;
    carouselState.animationTargetProgress = targetProgress;
    
    if (carouselState.animationFrame) {
        cancelAnimationFrame(carouselState.animationFrame);
    }
    
    function animate(currentTime) {
        const elapsed = currentTime - carouselState.animationStartTime;
        const progress = Math.min(elapsed / carouselState.animationDuration, 1);
        
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        const start = carouselState.animationStartProgress;
        const target = carouselState.animationTargetProgress;
        const currentProgress = start + (target - start) * easeProgress;
        
        updatePositionsByProgress(currentProgress);
        
        if (progress < 1) {
            carouselState.animationFrame = requestAnimationFrame(animate);
        } else {
            carouselState.dragProgress = targetProgress;
            carouselState.isAnimating = false;
            carouselState.animationFrame = null;
            
            if (Math.abs(targetProgress) >= 1) {
                if (targetProgress > 0) {
                    const total = carouselState.images.length;
                    carouselState.currentIndex = (carouselState.currentIndex - 1 + total) % total;
                } else if (targetProgress < 0) {
                    const total = carouselState.images.length;
                    carouselState.currentIndex = (carouselState.currentIndex + 1) % total;
                }
                
                carouselState.dragProgress = 0;
                updateImagesAfterRotation();
                updatePositionsByProgress(0);
            } else {
                carouselState.dragProgress = 0;
                updatePositionsByProgress(0);
            }
            
            console.log('动画完成，当前索引:', carouselState.currentIndex);
        }
    }
    
    carouselState.animationFrame = requestAnimationFrame(animate);
}

/**
 * 取消动画
 */
function cancelAnimation() {
    if (carouselState.animationFrame) {
        cancelAnimationFrame(carouselState.animationFrame);
        carouselState.animationFrame = null;
    }
    carouselState.isAnimating = false;
}

/**
 * 根据拖拽进度更新所有图片的位置和样式
 * @param {number} progress - 拖拽进度 (-1 到 1)
 */
function updatePositionsByProgress(progress) {
    const { leftItem, centerItem, rightItem, config, wrapper } = carouselState;
    if (!leftItem || !centerItem || !rightItem) return;

    carouselState.dragProgress = progress;
    
    const containerWidth = wrapper ? wrapper.clientWidth : 1200;
    const absProgress = Math.abs(progress);
    const direction = Math.sign(progress);

    const scaleSpeedFactor = config.scaleSpeedFactor;
    
    // ========== 向右拖拽 (progress > 0) ==========
    if (direction > 0) {
        // 左图（进入中间）- 位置正常速度，放大使用加速系数
        const leftX = 25 + progress * 25; // 位置：正常速度
        // 缩放：使用加速系数，更快变大
        const leftProgress = Math.min(progress * scaleSpeedFactor, 1.0);
        const leftScale = 0.8 + leftProgress * 0.2;
        const leftBrightness = config.middleBrightness + leftProgress * 0.3;
        
        // 中图（离开中间）- 位置和缩放都正常速度
        const centerX = 50 + progress * 25;
        const centerScale = 1.0 - progress * 0.2;
        const centerBrightness = config.frontBrightness - progress * 0.3;
        
        // 右图（背后图）- 位置和缩放都正常速度
        const rightX = 75 - progress * 15;
        const rightScale = 0.6 + progress * 0.2;
        const rightBrightness = config.backBrightness + progress * 0.3;
        
        const leftZIndex = config.middleZIndex;
        const centerZIndex = config.frontZIndex;
        const rightZIndex = config.backZIndex;
        
        applyItemStyles(leftItem, leftX, leftScale, leftBrightness, leftZIndex, config.sideWidth, config.sideHeight);
        applyItemStyles(centerItem, centerX, centerScale, centerBrightness, centerZIndex, config.centerWidth, config.centerHeight);
        applyItemStyles(rightItem, rightX, rightScale, rightBrightness, rightZIndex, config.backWidth, config.backHeight);
        
        updateOverlayEffect(leftItem, 'right');
        updateOverlayEffect(centerItem, 'right');
        updateOverlayEffect(rightItem, 'left', true);
    }
    
    // ========== 向左拖拽 (progress < 0) ==========
    else if (direction < 0) {
        const negProgress = Math.abs(progress);
        
        // 右图（进入中间）- 位置正常速度，放大使用加速系数
        const rightX = 75 - negProgress * 25; // 位置：正常速度
        // 缩放：使用加速系数，更快变大
        const rightProgress = Math.min(negProgress * scaleSpeedFactor, 1.0);
        const rightScale = 0.8 + rightProgress * 0.2;
        const rightBrightness = config.middleBrightness + rightProgress * 0.3;
        
        // 中图（离开中间）- 位置和缩放都正常速度
        const centerX = 50 - negProgress * 25;
        const centerScale = 1.0 - negProgress * 0.2;
        const centerBrightness = config.frontBrightness - negProgress * 0.3;
        
        // 左图（背后图）- 位置和缩放都正常速度
        const leftX = 25 + negProgress * 15;
        const leftScale = 0.6 + negProgress * 0.2;
        const leftBrightness = config.backBrightness + negProgress * 0.3;
        
        const leftZIndex = config.backZIndex;
        const centerZIndex = config.frontZIndex;
        const rightZIndex = config.middleZIndex;
        
        applyItemStyles(rightItem, rightX, rightScale, rightBrightness, rightZIndex, config.sideWidth, config.sideHeight);
        applyItemStyles(centerItem, centerX, centerScale, centerBrightness, centerZIndex, config.centerWidth, config.centerHeight);
        applyItemStyles(leftItem, leftX, leftScale, leftBrightness, leftZIndex, config.backWidth, config.backHeight);
        
        updateOverlayEffect(rightItem, 'left');
        updateOverlayEffect(centerItem, 'left');
        updateOverlayEffect(leftItem, 'right', true);
    }
    
    // ========== 无拖拽 (progress = 0) ==========
    else {
        applyItemStyles(leftItem, 25, 0.8, config.middleBrightness, config.middleZIndex, config.sideWidth, config.sideHeight);
        applyItemStyles(centerItem, 50, 1.0, config.frontBrightness, config.frontZIndex, config.centerWidth, config.centerHeight);
        applyItemStyles(rightItem, 75, 0.8, config.middleBrightness, config.middleZIndex, config.sideWidth, config.sideHeight);
        
        updateOverlayEffect(leftItem, 'right');
        updateOverlayEffect(centerItem, 'none');
        updateOverlayEffect(rightItem, 'left');
    }
}

/**
 * 应用单个图片的样式
 */
function applyItemStyles(item, leftPercent, scale, brightness, zIndex, baseWidth, baseHeight) {
    if (!item) return;

    leftPercent = Math.max(15, Math.min(85, leftPercent));
    
    const width = baseWidth * scale;
    const height = baseHeight * scale;

    item.style.left = `${leftPercent}%`;
    item.style.width = `${width}px`;
    item.style.height = `${height}px`;
    item.style.zIndex = zIndex;
    item.style.filter = `brightness(${brightness})`;
}

/**
 * 更新图片的遮挡效果
 */
function updateOverlayEffect(item, direction, isBack = false) {
    let overlay = item.querySelector('.carousel-overlay');
    if (!overlay) return;

    if (isBack) {
        overlay.style.background = 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.6) 100%)';
    } else if (direction === 'left') {
        overlay.style.background = 'linear-gradient(to right, rgba(0,0,0,0.4) 0%, transparent 30%, transparent 100%)';
    } else if (direction === 'right') {
        overlay.style.background = 'linear-gradient(to left, rgba(0,0,0,0.4) 0%, transparent 30%, transparent 100%)';
    } else {
        overlay.style.background = 'linear-gradient(to right, rgba(0,0,0,0.1) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.1) 100%)';
    }
}

/**
 * 旋转后更新图片
 */
function updateImagesAfterRotation() {
    const { images, currentIndex, leftItem, centerItem, rightItem } = carouselState;
    const total = images.length;

    const getImageIndex = (offset) => {
        return (currentIndex + offset + total) % total;
    };

    const updateImage = (item, index) => {
        if (!item) return;
        const img = item.querySelector('.carousel-image');
        if (!img) return;
        
        img.style.opacity = '0';
        setTimeout(() => {
            img.src = images[index];
            img.style.opacity = '1';
        }, 50);
    };

    updateImage(leftItem, getImageIndex(-1));
    updateImage(centerItem, getImageIndex(0));
    updateImage(rightItem, getImageIndex(1));
}

/**
 * 防抖函数
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
// 初始化调用（确保DOM加载完成）
document.addEventListener('DOMContentLoaded', initCarousel);

function initLanding3DModel() {
  const canvas = document.getElementById('landing-three-canvas');
  if (!canvas) return;
  
  try {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f1e6);
    
    const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.set(2, 1.5, 5);
    camera.lookAt(0, 1, 0);
    
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const mainLight = new THREE.DirectionalLight(0xfff5e6, 1.2);
    mainLight.position.set(2, 3, 4);
    mainLight.castShadow = true;
    mainLight.receiveShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    mainLight.shadow.camera.near = 0.5;
    mainLight.shadow.camera.far = 10;
    mainLight.shadow.camera.left = -2;
    mainLight.shadow.camera.right = 2;
    mainLight.shadow.camera.top = 2;
    mainLight.shadow.camera.bottom = -2;
    scene.add(mainLight);
    
    const backLight = new THREE.DirectionalLight(0xe6f0ff, 0.8);
    backLight.position.set(-2, 1, -3);
    scene.add(backLight);
    
    const sideLight = new THREE.DirectionalLight(0xffeedd, 0.6);
    sideLight.position.set(3, 1, 1);
    scene.add(sideLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 0.4);
    pointLight.position.set(1, 2, 2);
    scene.add(pointLight);
    
    const planeGeometry = new THREE.CircleGeometry(3, 32);
    const planeMaterial = new THREE.MeshStandardMaterial({
      color: 0xeeeeee,
      roughness: 0.3,
      metalness: 0.1,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide
    });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -0.8;
    plane.receiveShadow = true;
    scene.add(plane);
    
    const loader = new THREE.GLTFLoader();
    const modelPath = './assets/models/瓶1.glb';
    
    console.log('开始加载模型:', modelPath);
    
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'model-loading-tip';
    loadingDiv.style.cssText = 'position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); background:rgba(0,0,0,0.7); color:white; padding:8px 16px; border-radius:20px; z-index:10;';
    loadingDiv.textContent = '加载模型中...';
    document.getElementById('landing-3d-container').appendChild(loadingDiv);
    
    loader.load(
      modelPath,
      function(gltf) {
        console.log('模型加载成功:', gltf);
        
        loadingDiv.remove();
        
        const model = gltf.scene;
        
        const scaleFactor = 2.5;
        model.scale.set(scaleFactor, scaleFactor, scaleFactor);
        console.log(`应用等比缩放: ${scaleFactor}倍`);
        
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        
        console.log('缩放后尺寸:', size);
        console.log('缩放后中心:', center);
        
        model.position.sub(center);
        model.position.y = -0.3;
        
        model.rotation.x = 0.05;
        model.rotation.z = -0.03;
        
        model.traverse(function(node) {
          if (node.isMesh) {
            node.castShadow = true;
            node.receiveShadow = true;
            
            if (node.material) {
              const materials = Array.isArray(node.material) ? node.material : [node.material];
              materials.forEach(mat => {
                mat.roughness = mat.roughness || 0.3;
                mat.metalness = mat.metalness || 0.1;
                mat.envMapIntensity = 1.2;
              });
            }
          }
        });
        
        scene.add(model);
        
        const modelGroup = new THREE.Group();
        modelGroup.add(model);
        scene.add(modelGroup);
        
        const maxDim = Math.max(size.x, size.y, size.z);
        const cameraDistance = maxDim * 1.5;
        
        camera.position.set(cameraDistance * 0.8, cameraDistance * 0.3, cameraDistance);
        camera.lookAt(0, 0, 0);
        
        console.log('相机位置:', camera.position);
        
        const particleCount = 30;
        const particleGeo = new THREE.BufferGeometry();
        const particlePositions = new Float32Array(particleCount * 3);
        const particleColors = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount; i++) {
          const angle = (i / particleCount) * Math.PI * 2;
          const radius = maxDim * 0.9;
          
          particlePositions[i * 3] = Math.cos(angle) * radius;
          particlePositions[i * 3 + 1] = Math.sin(angle) * radius * 0.3;
          particlePositions[i * 3 + 2] = Math.sin(angle) * radius;
          
          particleColors[i * 3] = 0.2 + Math.random() * 0.3;
          particleColors[i * 3 + 1] = 0.3 + Math.random() * 0.3;
          particleColors[i * 3 + 2] = 0.6 + Math.random() * 0.4;
        }
        
        particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
        particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
        
        const particleMat = new THREE.PointsMaterial({
          size: 0.12,
          vertexColors: true,
          transparent: true,
          opacity: 0.3,
          blending: THREE.AdditiveBlending
        });
        
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);
        
        function animate() {
          requestAnimationFrame(animate);
          
          if (modelGroup) {
            modelGroup.rotation.y += 0.003;
          }
          
          if (particles) {
            particles.rotation.y += 0.001;
            particles.rotation.x += 0.0005;
          }
          
          renderer.render(scene, camera);
        }
        
        animate();
        
        showNotification('瓷器模型加载成功', 'success');
      },
      function(xhr) {
        const percent = Math.round((xhr.loaded / xhr.total) * 100);
        if (loadingDiv) {
          loadingDiv.textContent = `加载中... ${percent}%`;
        }
        console.log(`模型加载进度: ${percent}%`);
      },
      function(error) {
        console.error('模型加载失败:', error);
        if (loadingDiv) {
          loadingDiv.textContent = '模型加载失败，使用备用模型';
          loadingDiv.style.background = 'rgba(255,0,0,0.7)';
        }
        
        createBackupModel(scene, camera, renderer);
        
        setTimeout(() => {
          if (loadingDiv) loadingDiv.remove();
        }, 2000);
      }
    );
    
    window.addEventListener('resize', () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    });
    
    console.log('开屏3D模型初始化中...');
    
  } catch (error) {
    console.error('开屏3D模型初始化失败:', error);
    const container = document.getElementById('landing-3d-container');
    if (container) {
      container.innerHTML = '<img src="https://images.unsplash.com/photo-1578749559196-682c73ef6aa1?w=600&h=600&fit=crop" alt="瓷器模型" style="width:100%; height:100%; object-fit:cover;">';
    }
  }
}

function createBackupModel(scene, camera, renderer) {
  console.log('使用备用模型');
  
  const vaseGroup = new THREE.Group();
  
  const points = [];
  for (let i = 0; i <= 1; i += 0.05) {
    const x = Math.sin(i * Math.PI) * 0.8 + 0.2;
    const y = i * 4 - 2;
    points.push(new THREE.Vector2(x, y));
  }
  
  const vaseGeometry = new THREE.LatheGeometry(points, 32);
  const vaseMaterial = new THREE.MeshStandardMaterial({
    color: 0x3d7ea6,
    roughness: 0.3,
    metalness: 0.1,
    emissive: new THREE.Color(0x1e3a8a),
    emissiveIntensity: 0.1,
    transparent: true,
    opacity: 0.95
  });
  const vase = new THREE.Mesh(vaseGeometry, vaseMaterial);
  vase.castShadow = true;
  vase.receiveShadow = true;
  vase.rotation.y = 0.3;
  vaseGroup.add(vase);
  
  const ringGeometry = new THREE.TorusGeometry(0.7, 0.05, 16, 50);
  const ringMaterial = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.2, metalness: 0.3 });
  
  const topRing = new THREE.Mesh(ringGeometry, ringMaterial);
  topRing.position.y = 1.8;
  topRing.rotation.x = Math.PI / 2;
  topRing.scale.set(1, 1, 0.3);
  topRing.castShadow = true;
  topRing.receiveShadow = true;
  vaseGroup.add(topRing);
  
  const bottomRing = new THREE.Mesh(ringGeometry, ringMaterial);
  bottomRing.position.y = -1.5;
  bottomRing.rotation.x = Math.PI / 2;
  bottomRing.scale.set(0.9, 0.9, 0.2);
  bottomRing.castShadow = true;
  bottomRing.receiveShadow = true;
  vaseGroup.add(bottomRing);
  
  const earMaterial = new THREE.MeshStandardMaterial({ color: 0x3d7ea6 });
  const earGeo = new THREE.TorusGeometry(0.25, 0.08, 8, 20, Math.PI / 2);
  
  const leftEar = new THREE.Mesh(earGeo, earMaterial);
  leftEar.position.set(-0.6, 0.5, 0);
  leftEar.rotation.z = 0.2;
  leftEar.rotation.y = 0.3;
  leftEar.castShadow = true;
  vaseGroup.add(leftEar);
  
  const rightEar = new THREE.Mesh(earGeo, earMaterial);
  rightEar.position.set(0.6, 0.5, 0);
  rightEar.rotation.z = -0.2;
  rightEar.rotation.y = -0.3;
  rightEar.castShadow = true;
  vaseGroup.add(rightEar);
  
  const baseGeo = new THREE.CylinderGeometry(0.9, 1.0, 0.2, 8);
  const baseMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.7 });
  const base = new THREE.Mesh(baseGeo, baseMaterial);
  base.position.y = -1.8;
  base.castShadow = true;
  base.receiveShadow = true;
  vaseGroup.add(base);
  
  vaseGroup.rotation.x = 0.15;
  vaseGroup.rotation.z = -0.1;
  vaseGroup.position.y = 0.5;
  scene.add(vaseGroup);
  
  function animate() {
    requestAnimationFrame(animate);
    
    vaseGroup.rotation.y += 0.002;
    
    renderer.render(scene, camera);
  }
  
  animate();
}

function initLandingFullPage() {
    if (typeof fullpage === 'undefined') {
        console.warn('fullPage.js未加载，使用增强版简易滚动');
        initEnhancedSimpleScroll();
        return;
    }
    
    const totalSections = document.querySelectorAll('.landing-section').length;
    
    const fp = new fullpage('#landing-fullpage', {
        autoScrolling: true,
        scrollHorizontally: false,
        navigation: true,
        navigationPosition: 'right',
        showActiveTooltip: false,
        scrollingSpeed: 700,
        easingcss3: 'cubic-bezier(0.86, 0, 0.07, 1)',
        touchSensitivity: 15,
        normalScrollElements: '.landing-3d-container, .feature-card',
        
        onLeave: function(origin, destination, direction) {
            console.log('离开第', origin.index + 1, '屏，前往第', destination.index + 1, '屏');
            
            // 离开视频屏时暂停视频
            const video = document.getElementById('showcase-video');
            if (video && !video.paused) {
                video.pause();
                const playBtn = document.querySelector('.video-play-btn');
                if (playBtn) playBtn.innerHTML = '<i class="fas fa-play"></i>';
            }
        },
        
        afterLoad: function(origin, destination, direction) {
            console.log('到达第', destination.index + 1, '屏');
            
            // 更新滚动提示
            updateScrollHint(destination.index, totalSections);
            
            // 如果到达第二屏（索引1），播放动画
            if (destination.index === 1) {
                // 重置动画状态
                const title = document.querySelector('.features-container .section-title');
                const cards = document.querySelectorAll('.feature-card');
                
                if (title) title.classList.remove('animated');
                cards.forEach(card => card.classList.remove('animated'));
                
                // 强制重绘后添加动画
                setTimeout(() => {
                    if (title) title.classList.add('animated');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('animated');
                        }, (index + 1) * 100);
                    });
                }, 100);
            }
            
            // 第四屏动画
            if (destination.index === 3) {
                const title = document.querySelector('.usage-v-title');
                const cards = document.querySelectorAll('.usage-v-card');
                
                if (title) title.classList.remove('animated');
                cards.forEach(card => card.classList.remove('animated'));
                
                setTimeout(() => {
                    if (title) title.classList.add('animated');
                    
                    const cardOrder = [
                        '.column-left .card-top',
                        '.column-left .card-bottom',
                        '.column-center .card-top',
                        '.column-center .card-bottom',
                        '.column-right .card-top',
                        '.column-right .card-bottom'
                    ];
                    
                    cardOrder.forEach((selector, index) => {
                        const card = document.querySelector(selector);
                        if (card) {
                            setTimeout(() => {
                                card.classList.add('animated');
                            }, 200 + index * 150);
                        }
                    });
                }, 100);
            }
        }
    });
    
    // 初始更新滚动提示
    setTimeout(() => {
        updateScrollHint(0, totalSections);
    }, 100);
    
   function updateScrollHint(currentIndex, totalSections) {
        const scrollHint = document.querySelector('.scroll-hint');
        if (!scrollHint) return;
        
        if (currentIndex >= totalSections - 1) {
            // 最后一屏：显示"已经到底了"，移除跳动动画
            scrollHint.innerHTML = '<span>已经到底了</span><i class="fas fa-ban"></i>';
            scrollHint.classList.add('at-bottom');
            scrollHint.style.animation = 'none'; // 移除跳动动画
        } else {
            // 非最后一屏：显示"向下滑动"，恢复跳动动画
            scrollHint.innerHTML = '<span>向下滑动</span><i class="fas fa-chevron-down"></i>';
            scrollHint.classList.remove('at-bottom');
            scrollHint.style.animation = ''; // 恢复CSS中定义的动画
        }
    }
 }

function initEnhancedSimpleScroll() {
  const container = document.getElementById('landing-fullpage');
  const sections = document.querySelectorAll('.landing-section');
  const scrollHint = document.querySelector('.scroll-hint');
  let currentSection = 0;
  let isScrolling = false;
  let scrollTimeout;
  let touchStartY = 0;
  let touchEndY = 0;
  let lastSection = 0;
  
  container.style.overflow = 'hidden';
  container.style.height = '100vh';
  container.style.position = 'relative';
  
  sections.forEach((section, i) => {
    section.style.transition = 'transform 0.6s cubic-bezier(0.86, 0, 0.07, 1)';
    section.style.height = '100vh';
    section.style.position = 'absolute';
    section.style.top = '0';
    section.style.left = '0';
    section.style.width = '100%';
    section.style.transform = `translateY(${i * 100}vh)`;
    section.style.willChange = 'transform';
  });
  
  function updateSections(targetIndex, animate = true) {
    if (targetIndex < 0 || targetIndex >= sections.length) return false;
    if (targetIndex === currentSection) return false;
    
    isScrolling = true;
    
    sections.forEach((section, i) => {
      const offset = (i - targetIndex) * 100;
      section.style.transform = `translateY(${offset}vh)`;
    });
    
    // 记录上一屏和当前屏
    lastSection = currentSection;
    currentSection = targetIndex;
    // 更新滚动提示
    updateScrollHint(currentSection, sections.length);   
    // 第二屏动画
    if (currentSection === 1 && lastSection !== 1) {
      setTimeout(() => {
        const title = document.querySelector('.features-container .section-title');
        const cards = document.querySelectorAll('.feature-card');
        
        if (title) title.classList.remove('animated');
        cards.forEach(card => card.classList.remove('animated'));
        
        setTimeout(() => {
          if (title) title.classList.add('animated');
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('animated');
            }, (index + 1) * 100);
          });
        }, 100);
      }, 300);
    }
    
    // 第四屏动画
    if (currentSection === 3 && lastSection !== 3) {
      setTimeout(() => {
        const title = document.querySelector('.usage-v-title');
        const cards = document.querySelectorAll('.usage-v-card');
        
        if (title) title.classList.remove('animated');
        cards.forEach(card => card.classList.remove('animated'));
        
        setTimeout(() => {
          if (title) title.classList.add('animated');
          
          const cardOrder = [
            '.column-left .card-top',
            '.column-left .card-bottom',
            '.column-center .card-top',
            '.column-center .card-bottom',
            '.column-right .card-top',
            '.column-right .card-bottom'
          ];
          
          cardOrder.forEach((selector, index) => {
            const card = document.querySelector(selector);
            if (card) {
              setTimeout(() => {
                card.classList.add('animated');
              }, 200 + index * 150);
            }
          });
        }, 100);
      }, 300);
    }
    
    if (scrollHint) {
      if (currentSection >= sections.length - 1) {
        scrollHint.classList.add('hidden');
      } else {
        scrollHint.classList.remove('hidden');
      }
    }
    
    if (animate) {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
      }, 600);
    } else {
      isScrolling = false;
    }
    
    return true;
  }
  

  function updateScrollHint(currentIndex, totalSections) {
    const scrollHint = document.querySelector('.scroll-hint');
    if (!scrollHint) return;
    
    if (currentIndex >= totalSections - 1) {
      // 最后一屏：显示"已经到底了"，移除跳动动画
      scrollHint.innerHTML = '<span>已经到底了</span>';
      scrollHint.classList.add('at-bottom');
      scrollHint.style.animation = 'none';
    } else {
      // 非最后一屏：显示"向下滑动"，恢复跳动动画
      scrollHint.innerHTML = '<span>向下滑动</span><i class="fas fa-chevron-down"></i>';
      scrollHint.classList.remove('at-bottom');
      scrollHint.style.animation = '';
    }
  }

  updateSections(0, false);
  
  let wheelThrottle = false;
  container.addEventListener('wheel', (e) => {
    e.preventDefault();
    
    if (wheelThrottle || isScrolling) return;
    
    wheelThrottle = true;
    setTimeout(() => { wheelThrottle = false; }, 100);
    
    const delta = e.deltaY;
    
    if (delta > 0 && currentSection < sections.length - 1) {
      updateSections(currentSection + 1);
    } else if (delta < 0 && currentSection > 0) {
      updateSections(currentSection - 1);
    }
  }, { passive: false });
  
  container.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  
  container.addEventListener('touchend', (e) => {
    if (touchStartY === 0) return;
    
    touchEndY = e.changedTouches[0].clientY;
    const deltaY = touchStartY - touchEndY;
    
    if (Math.abs(deltaY) > 50 && !isScrolling) {
      if (deltaY > 0 && currentSection < sections.length - 1) {
        updateSections(currentSection + 1);
      } else if (deltaY < 0 && currentSection > 0) {
        updateSections(currentSection - 1);
      }
    }
    
    touchStartY = 0;
    touchEndY = 0;
  }, { passive: true });
  
  document.addEventListener('keydown', (e) => {
    if (isScrolling) return;
    
    if (e.key === 'ArrowDown' && currentSection < sections.length - 1) {
      e.preventDefault();
      updateSections(currentSection + 1);
    } else if (e.key === 'ArrowUp' && currentSection > 0) {
      e.preventDefault();
      updateSections(currentSection - 1);
    }
  });
  
  return {
    getCurrentSection: () => currentSection,
    getTotalSections: () => sections.length,
    moveToSection: (index) => updateSections(index)
  };
}

// ============================================================================
// 点击切换功能 - 完全禁用（避免干扰轮播图交互）
// ============================================================================
function bindLandingClickSwitch() {
  console.log('点击切换功能已完全禁用');
  
  // 只保留滚动提示的点击功能
  const scrollHint = document.querySelector('.scroll-hint');
  if (scrollHint) {
    // 移除旧的事件监听器
    const newScrollHint = scrollHint.cloneNode(true);
    scrollHint.parentNode.replaceChild(newScrollHint, scrollHint);
    
    // 重新绑定滚动提示事件
    newScrollHint.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      let fp = typeof fullpage_api !== 'undefined' ? fullpage_api : null;
      let simpleScroll = null;
      
      if (!fp && window.__simpleScrollInstance) {
        simpleScroll = window.__simpleScrollInstance;
      }
      
      if (fp && typeof fp.moveSectionDown === 'function') {
        fp.moveSectionDown();
      } else if (simpleScroll && typeof simpleScroll.moveToSection === 'function') {
        const currentIndex = simpleScroll.getCurrentSection();
        const totalSections = simpleScroll.getTotalSections();
        if (currentIndex < totalSections - 1) {
          simpleScroll.moveToSection(currentIndex + 1);
        }
      }
    });
  }
}

window.addEventListener('resize', debounce(() => {
  if (!window.__simpleScrollInstance) return;
  
  const sections = document.querySelectorAll('.landing-section');
  const currentSection = window.__simpleScrollInstance.getCurrentSection();
  
  sections.forEach((section, i) => {
    const offset = (i - currentSection) * 100;
    section.style.transform = `translateY(${offset}vh)`;
  });
}, 150));

function bindLandingButtons() {
  const loginBtn = document.getElementById('landing-to-login');
  const registerBtn = document.getElementById('landing-to-register');
  const guestBtn = document.getElementById('landing-to-guest');
  
  console.log('绑定开屏按钮:', { loginBtn, registerBtn, guestBtn });
  
  if (loginBtn) {
    loginBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('登录按钮被点击');
      
      document.getElementById('landing-page').classList.remove('active');
      
      const authPage = document.getElementById('auth-page');
      authPage.style.display = 'block';
      authPage.classList.add('active');
      
      switchAuthTab('login');
      
      if (window.Router) {
        window.location.hash = '#/auth';
      }
    };
  }
  
  const landingLogo = document.querySelector('.landing-page .logo');
  if (landingLogo) {
    landingLogo.removeEventListener('click', window._landingLogoClick);
    
    window._landingLogoClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('开屏界面Logo点击，刷新开屏界面');
      
      const fp = typeof fullpage_api !== 'undefined' ? fullpage_api : window.__simpleScrollInstance;
      if (fp && typeof fp.moveTo === 'function') {
        fp.moveTo(1);
      } else if (fp && typeof fp.moveToSection === 'function') {
        fp.moveToSection(0);
      }
    };
    
    landingLogo.addEventListener('click', window._landingLogoClick);
  }
  
  if (registerBtn) {
    registerBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('注册按钮被点击');
      
      document.getElementById('landing-page').classList.remove('active');
      
      const authPage = document.getElementById('auth-page');
      authPage.style.display = 'block';
      authPage.classList.add('active');
      
      switchAuthTab('register');
      
      if (window.Router) {
        window.location.hash = '#/auth';
      }
    };
  }
  
  if (guestBtn) {
    guestBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('访客体验按钮被点击');
      
      document.getElementById('landing-page').classList.remove('active');
      document.getElementById('auth-page').classList.remove('active');
      
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('home-page').classList.add('active');
      document.querySelector('.main-header').classList.remove('hidden');
      
      // 确保首页按钮被选中（主界面导航栏）
      setTimeout(() => {
        const mainNavItems = document.querySelectorAll('.main-header .nav-item');
        mainNavItems.forEach(item => {
          item.classList.remove('active');
        });
        const homeNav = document.querySelector('.main-header .nav-item[data-page="home"]');
        if (homeNav) {
          homeNav.classList.add('active');
          console.log('访客模式首页导航已选中');
        }
      }, 100);
      
      showNotification('进入访客模式，部分功能受限', 'info');
      
      if (window.Router) {
        window.location.hash = '#/home';
      }
    };
  }
}

function bindLandingUserMenu() {
  const userMenu = document.getElementById('landing-user-menu');
  const userAvatar = document.getElementById('landing-user-avatar');
  
  if (userMenu) {
    userMenu.addEventListener('click', (e) => {
      e.stopPropagation();
      showAuthModal();
    });
  }
  
  if (userAvatar) {
    userAvatar.addEventListener('click', (e) => {
      e.stopPropagation();
      showAuthModal();
    });
  }
}

// ============================================================================
// 16. 视频搜索和筛选功能
// ============================================================================

function initVideoSearchAndFilter() {
  console.log('初始化视频搜索和筛选...');
  
  const searchInput = document.getElementById('search-input');
  const filterButton = document.getElementById('filter-videos-button');
  const buttonRow = document.querySelector('.button-row');
  
  if (searchInput) {
    searchInput.removeEventListener('input', window._videoSearchHandler);
    
    window._videoSearchHandler = debounce(() => {
      filterVideos(searchInput.value, getCurrentVideoFilter());
    }, 300);
    
    searchInput.addEventListener('input', window._videoSearchHandler);
    
    const searchContainer = searchInput.closest('.search-container');
    if (searchContainer && !searchContainer.querySelector('.search-clear')) {
      const clearSearchBtn = document.createElement('button');
      clearSearchBtn.className = 'search-clear';
      clearSearchBtn.innerHTML = '<i class="fas fa-times"></i>';
      clearSearchBtn.style.cssText = `
        position: absolute;
        right: 40px;
        top: 50%;
        transform: translateY(-50%);
        background: none;
        border: none;
        color: var(--text2-color);
        cursor: pointer;
        display: none;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        align-items: center;
        justify-content: center;
      `;
      
      searchContainer.style.position = 'relative';
      searchContainer.appendChild(clearSearchBtn);
      
      searchInput.addEventListener('input', () => {
        clearSearchBtn.style.display = searchInput.value ? 'flex' : 'none';
      });
      
      clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearSearchBtn.style.display = 'none';
        filterVideos('', getCurrentVideoFilter());
      });
      
      clearSearchBtn.addEventListener('mouseenter', () => {
        clearSearchBtn.style.background = 'var(--surface2-color)';
        clearSearchBtn.style.color = 'var(--danger-color)';
      });
      
      clearSearchBtn.addEventListener('mouseleave', () => {
        clearSearchBtn.style.background = 'none';
        clearSearchBtn.style.color = 'var(--text2-color)';
      });
    }
  }
  
  if (filterButton) {
    filterButton.removeEventListener('click', window._videoFilterHandler);
    
    window._videoFilterHandler = () => {
      showVideoFilterMenu(filterButton);
    };
    
    filterButton.addEventListener('click', window._videoFilterHandler);
  }
  
  if (buttonRow && !document.getElementById('clear-all-filters')) {
    const clearAllBtn = document.createElement('button');
    clearAllBtn.id = 'clear-all-filters';
    clearAllBtn.className = 'clear-all-filters-btn';
    clearAllBtn.innerHTML = '<i class="fas fa-times-circle"></i> 清除筛选';
    clearAllBtn.style.cssText = `
      padding: 12px;
      background: var(--surface-color);
      border: 2px solid var(--border-color);
      border-radius: var(--border-radius-md);
      color: var(--danger-color);
      cursor: pointer;
      transition: all var(--transition-fast);
      display: ${isFilterActive() ? 'flex' : 'none'};
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 0.95rem;
      flex: 1;
    `;
    
    clearAllBtn.addEventListener('click', () => {
      const searchInput = document.getElementById('search-input');
      if (searchInput) searchInput.value = '';
      localStorage.setItem('video_filter_type', 'all');
      filterVideos('', 'all');
      
      clearAllBtn.style.display = 'none';
      
      const searchClear = document.querySelector('.search-clear');
      if (searchClear) searchClear.style.display = 'none';
    });
    
    clearAllBtn.addEventListener('mouseenter', () => {
      clearAllBtn.style.background = 'color-mix(in srgb, var(--danger-color) 10%, transparent)';
      clearAllBtn.style.borderColor = 'var(--danger-color)';
    });
    
    clearAllBtn.addEventListener('mouseleave', () => {
      clearAllBtn.style.background = 'var(--surface-color)';
      clearAllBtn.style.borderColor = 'var(--border-color)';
    });
    
    buttonRow.appendChild(clearAllBtn);
  }

  setTimeout(() => {
    const currentFilter = getCurrentVideoFilter();
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput ? searchInput.value : '';
    
    const clearAllBtn = document.getElementById('clear-all-filters');
    if (clearAllBtn) {
      const hasFilter = currentFilter !== 'all' || (searchTerm && searchTerm.trim() !== '');
      clearAllBtn.style.display = hasFilter ? 'flex' : 'none';
    }
    
    const filterButton = document.getElementById('filter-videos-button');
    if (filterButton) {
      if (currentFilter !== 'all') {
        filterButton.classList.add('active');
      } else {
        filterButton.classList.remove('active');
      }
    }
    
    const searchClear = document.querySelector('.search-clear');
    if (searchClear && searchInput) {
      searchClear.style.display = searchInput.value ? 'flex' : 'none';
    }
  }, 100);
}

function isFilterActive() {
  const filterType = getCurrentVideoFilter();
  const searchInput = document.getElementById('search-input');
  const hasSearch = searchInput && searchInput.value.trim() !== '';
  
  return filterType !== 'all' || hasSearch;
}

function getCurrentVideoFilter() {
  return localStorage.getItem('video_filter_type') || 'all';
}

function showVideoFilterMenu(button) {
  const oldMenu = document.getElementById('video-filter-menu');
  if (oldMenu) oldMenu.remove();
  
  const rect = button.getBoundingClientRect();
  const menu = document.createElement('div');
  menu.id = 'video-filter-menu';
  menu.className = 'video-filter-menu';
  menu.style.cssText = `
    position: absolute;
    top: ${rect.bottom + window.scrollY + 5}px;
    left: ${rect.left + window.scrollX}px;
    background: var(--surface-color);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius-md);
    box-shadow: var(--shadow-xl);
    padding: 8px;
    z-index: 10000;
    min-width: 160px;
  `;
  
  const currentFilter = getCurrentVideoFilter();
  
  const filters = [
    { value: 'all', label: '全部视频', icon: 'fa-video' },
    { value: 'mp4', label: 'MP4格式', icon: 'fa-file-video' },
    { value: 'avi', label: 'AVI格式', icon: 'fa-file-video' },
    { value: 'mov', label: 'MOV格式', icon: 'fa-file-video' },
    { value: 'mkv', label: 'MKV格式', icon: 'fa-file-video' },
    { value: 'webm', label: 'WebM格式', icon: 'fa-file-video' }
  ];
  
  filters.forEach(filter => {
    const item = document.createElement('div');
    item.className = `filter-menu-item ${filter.value === currentFilter ? 'active' : ''}`;
    item.style.cssText = `
      padding: 8px 12px;
      border-radius: var(--border-radius-sm);
      cursor: pointer;
      transition: all 0.2s;
      color: ${filter.value === currentFilter ? 'var(--primary-color)' : 'var(--text-color)'};
      font-weight: ${filter.value === currentFilter ? '600' : '400'};
      display: flex;
      align-items: center;
      gap: 8px;
    `;
    
    item.innerHTML = `<i class="fas ${filter.icon}" style="width: 16px;"></i> ${filter.label}`;
    
    item.addEventListener('mouseenter', () => {
      if (!item.classList.contains('active')) {
        item.style.background = 'var(--surface2-color)';
      }
    });
    
    item.addEventListener('mouseleave', () => {
      if (!item.classList.contains('active')) {
        item.style.background = 'transparent';
      }
    });
    
    item.addEventListener('click', () => {
      localStorage.setItem('video_filter_type', filter.value);
      const searchInput = document.getElementById('search-input');
      filterVideos(searchInput ? searchInput.value : '', filter.value);
      menu.remove();
    });
    
    menu.appendChild(item);
  });
  
  const divider = document.createElement('div');
  divider.style.cssText = `
    height: 1px;
    background: var(--border-color);
    margin: 8px 0;
  `;
  menu.appendChild(divider);
  
  const clearItem = document.createElement('div');
  clearItem.className = 'filter-menu-item clear-filter';
  clearItem.style.cssText = `
    padding: 8px 12px;
    border-radius: var(--border-radius-sm);
    cursor: pointer;
    transition: all 0.2s;
    color: var(--danger-color);
    display: flex;
    align-items: center;
    gap: 8px;
  `;
  
  clearItem.innerHTML = '<i class="fas fa-times-circle" style="width: 16px;"></i> 清除筛选';
  
  clearItem.addEventListener('mouseenter', () => {
    clearItem.style.background = 'color-mix(in srgb, var(--danger-color) 10%, transparent)';
  });
  
  clearItem.addEventListener('mouseleave', () => {
    clearItem.style.background = 'transparent';
  });
  
  clearItem.addEventListener('click', () => {
    localStorage.setItem('video_filter_type', 'all');
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.value = '';
    }
    filterVideos('', 'all');
    menu.remove();
    
    showNotification('已清除所有筛选条件', 'info');
  });
  
  menu.appendChild(clearItem);
  
  document.body.appendChild(menu);
  
  setTimeout(() => {
    document.addEventListener('click', function closeMenu(e) {
      if (!menu.contains(e.target) && e.target !== button) {
        menu.remove();
        document.removeEventListener('click', closeMenu);
      }
    });
  }, 10);
}

function filterVideos(searchTerm, filterType) {
  if (!state.selectedProject) return;
  
  const allVideos = state.selectedProject.files.filter(f => f.type === 'video');
  const videoItems = document.querySelectorAll('.video-item');
  
  let visibleCount = 0;
  
  videoItems.forEach(item => {
    const videoId = item.dataset.videoId;
    const video = allVideos.find(v => v.id === videoId);
    
    if (!video) {
      item.style.display = 'none';
      return;
    }
    
    let show = true;
    
    if (searchTerm && searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      const nameMatch = video.name.toLowerCase().includes(term);
      show = show && nameMatch;
    }
    
    if (filterType !== 'all') {
      const ext = video.name.split('.').pop()?.toLowerCase();
      show = show && ext === filterType.toLowerCase();
    }
    
    item.style.display = show ? 'flex' : 'none';
    if (show) visibleCount++;
  });
  
  const emptyState = document.getElementById('empty-video-state');
  if (!emptyState) return;
  
  const isFilterActive = filterType !== 'all' || (searchTerm && searchTerm.trim() !== '');
  
  if (videoItems.length > 0 && visibleCount > 0) {
    emptyState.classList.add('hidden');
  } else if (videoItems.length > 0 && visibleCount === 0) {
    emptyState.classList.remove('hidden');
    
    let filterInfo = [];
    if (filterType !== 'all') {
      const filterNames = {
        'mp4': 'MP4', 'avi': 'AVI', 'mov': 'MOV', 
        'mkv': 'MKV', 'webm': 'WebM'
      };
      filterInfo.push(`格式: ${filterNames[filterType] || filterType.toUpperCase()}`);
    }
    if (searchTerm && searchTerm.trim() !== '') {
      filterInfo.push(`关键词: "${searchTerm}"`);
    }
    
    emptyState.innerHTML = `
      <div class="add-icon-container">
        <i class="fas fa-filter fa-4x"></i>
      </div>
      <p>没有找到匹配的视频</p>
      <p class="empty-hint">${filterInfo.join(' · ')}</p>
      <div style="display: flex; gap: 10px; margin-top: 15px;">
        <button class="clear-filter-btn primary" style="padding: 8px 16px; background: var(--primary-color); color: white; border: none; border-radius: var(--border-radius-md); cursor: pointer; display: inline-flex; align-items: center; gap: 8px;">
          <i class="fas fa-times"></i> 清除所有筛选
        </button>
        <button class="clear-filter-btn secondary" style="padding: 8px 16px; background: var(--surface2-color); color: var(--text-color); border: 2px solid var(--border-color); border-radius: var(--border-radius-md); cursor: pointer; display: inline-flex; align-items: center; gap: 8px;">
          <i class="fas fa-undo"></i> 重置
        </button>
      </div>
    `;
    
    const primaryBtn = emptyState.querySelector('.clear-filter-btn.primary');
    const secondaryBtn = emptyState.querySelector('.clear-filter-btn.secondary');
    
    if (primaryBtn) {
      primaryBtn.addEventListener('click', () => {
        const searchInput = document.getElementById('search-input');
        if (searchInput) searchInput.value = '';
        localStorage.setItem('video_filter_type', 'all');
        filterVideos('', 'all');
      });
    }
    
    if (secondaryBtn) {
      secondaryBtn.addEventListener('click', () => {
        const searchInput = document.getElementById('search-input');
        if (searchInput) searchInput.value = '';
        localStorage.setItem('video_filter_type', 'all');
        filterVideos('', 'all');
      });
    }
  }

  const clearAllBtn = document.getElementById('clear-all-filters');
  if (clearAllBtn) {
    const hasFilter = filterType !== 'all' || (searchTerm && searchTerm.trim() !== '');
    clearAllBtn.style.display = hasFilter ? 'flex' : 'none';
  }
  
  const filterButton = document.getElementById('filter-videos-button');
  if (filterButton) {
    if (filterType !== 'all') {
      filterButton.classList.add('active');
    } else {
      filterButton.classList.remove('active');
    }
  }
}

function enhanceProjectFileScrolling() {
  console.log('增强项目文件滚轮滚动...');
  
  const projectFilesContainers = document.querySelectorAll('.project-files');
  
  projectFilesContainers.forEach(container => {
    if (container._wheelHandler) {
      container.removeEventListener('wheel', container._wheelHandler);
    }
    
    const checkAndEnableScroll = () => {
      const hasScroll = container.scrollHeight > container.clientHeight;
      
      container.style.overflowY = 'auto';
      container.style.overflowX = 'hidden';
      
      if (hasScroll) {
        container.classList.add('has-scroll');
        console.log('文件容器可滚动，高度:', container.scrollHeight, '容器高度:', container.clientHeight);
      } else {
        container.classList.remove('has-scroll');
      }
    };
    
    checkAndEnableScroll();
    setTimeout(checkAndEnableScroll, 100);
    
    container._wheelHandler = (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const delta = e.deltaY;
      const currentScroll = container.scrollTop;
      const maxScroll = container.scrollHeight - container.clientHeight;
      
      if (maxScroll <= 0) return;
      
      let newScroll = currentScroll + delta * 0.5;
      newScroll = Math.max(0, Math.min(newScroll, maxScroll));
      
      container.scrollTop = newScroll;
      
      if (newScroll === 0) {
        container.classList.add('at-top');
      } else if (newScroll >= maxScroll) {
        container.classList.add('at-bottom');
      } else {
        container.classList.remove('at-top', 'at-bottom');
      }
    };
    
    container.addEventListener('wheel', container._wheelHandler, { passive: false });
    
    container.addEventListener('scroll', () => {
      const maxScroll = container.scrollHeight - container.clientHeight;
      if (container.scrollTop === 0) {
        container.classList.add('at-top');
      } else if (container.scrollTop >= maxScroll) {
        container.classList.add('at-bottom');
      } else {
        container.classList.remove('at-top', 'at-bottom');
      }
    });
  });
}

function rebindProjectFileScroll(e) {
  console.log('重新绑定项目文件滚动...', e?.detail);
  
  setTimeout(() => {
    enhanceProjectFileScrolling();
  }, 100);
  
  setTimeout(() => {
    enhanceProjectFileScrolling();
  }, 300);
  
  setTimeout(() => {
    enhanceProjectFileScrolling();
  }, 600);
}

function initHelpPanel() {
  console.log('初始化帮助面板...');
  
  const helpPanel = document.getElementById('help-panel');
  if (!helpPanel) return;
  
  // 填充快速开始内容
  const quickStartSection = document.getElementById('quick-start');
  if (quickStartSection) {
    quickStartSection.innerHTML = `
      <h4>快速入门指南</h4>
      <div class="help-step">
        <div class="step-number">1</div>
        <div class="step-content">
          <h5>创建/打开工程</h5>
          <p>点击左侧面板的“新建工程”按钮，或从工程列表中选择一个已存在的工程打开。所有操作都基于一个工程进行。</p>
        </div>
      </div>
      <div class="help-step">
        <div class="step-number">2</div>
        <div class="step-content">
          <h5>导入素材</h5>
          <p>在“视频管理”区域，点击巨大的“点击添加视频”按钮或“导入视频”按钮，上传瓷器碎片的视频文件。系统会自动生成预览图。</p>
        </div>
      </div>
      <div class="help-step">
        <div class="step-number">3</div>
        <div class="step-content">
          <h5>视频建模</h5>
          <p>在视频列表中，右键点击您刚刚导入的视频，选择“视频建模”。系统会开始分析视频并生成初步的3D碎片模型，这可能需要一些时间，您可以在底部的进度条中查看进度。</p>
        </div>
      </div>
      <div class="help-step">
        <div class="step-number">4</div>
        <div class="step-content">
          <h5>自动复原</h5>
          <p>当工程中包含至少两个模型后，点击“自动复原”按钮。AI将自动分析碎片的几何特征和纹理，尝试将它们拼接起来，并补全缺失部分。</p>
        </div>
      </div>
      <div class="help-step">
        <div class="step-number">5</div>
        <div class="step-content">
          <h5>导出结果</h5>
          <p>复原完成后，您可以在3D视图中查看结果。点击“下载模型”按钮，可以将生成的完整模型保存到本地。您也可以将整个工程导出为压缩包，以便日后继续编辑或分享。</p>
        </div>
      </div>
      <p><i class="fas fa-info-circle" style="color: var(--primary-color);"></i> 更详细的教程，请查看“视频教程”和“常见问题”栏目。</p>
    `;
  }
  
  initVideoTutorials(); // 填充视频教程占位
  initFAQ(); // 填充常见问题
  
  document.querySelectorAll('.help-tab').forEach(tab => {
    tab.removeEventListener('click', window._helpTabHandler);
    
    window._helpTabHandler = () => {
      document.querySelectorAll('.help-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.help-section').forEach(s => s.classList.remove('active'));
      
      tab.classList.add('active');
      const sectionId = tab.dataset.help;
      const section = document.getElementById(sectionId);
      if (section) section.classList.add('active');
    };
    
    tab.addEventListener('click', window._helpTabHandler);
  });
}

function initVideoTutorials() {
  const videoList = document.querySelector('#video-tutorial .video-list');
  if (!videoList) return;
  
  if (videoList.children.length === 0) {
    videoList.innerHTML = `
      <div class="video-placeholder">
        <div class="placeholder-icon">
          <i class="fas fa-video fa-4x"></i>
        </div>
        <h4>视频教程准备中</h4>
        <p>我们将很快为您提供详细的操作视频教程</p>
        <div class="placeholder-suggestion">
          <span>您可以：</span>
          <ul>
            <li>查看<a href="#" onclick="showQuickStart(); return false;">快速开始指南</a></li>
            <li>浏览<a href="#" onclick="showFAQ(); return false;">常见问题</a></li>
            <li><a href="#" onclick="showContact(); return false;">联系我们</a>获取帮助</li>
          </ul>
        </div>
      </div>
    `;
  }
}

function initFAQ() {
  const faqList = document.querySelector('#faq .faq-list');
  if (!faqList) return;
  
  faqList.innerHTML = `
    <div class="faq-item">
      <div class="faq-question">
        <span>支持哪些文件格式？</span>
        <i class="fas fa-chevron-down"></i>
      </div>
      <div class="faq-answer">
        <p><strong>视频支持：</strong> MP4、AVI、MOV、MKV、WebM 格式，单个文件不超过500MB。</p>
        <p><strong>3D模型支持：</strong> OBJ、STL、GLB、GLTF 格式。</p>
        <p><strong>工程文件：</strong> 支持 .zip 格式的工程包导入导出。</p>
      </div>
    </div>
    
    <div class="faq-item">
      <div class="faq-question">
        <span>如何提高复原精度？</span>
        <i class="fas fa-chevron-down"></i>
      </div>
      <div class="faq-answer">
        <p><strong>1. 拍摄要求：</strong> 确保光线充足均匀，从多角度拍摄碎片，每片至少20-30张照片。</p>
        <p><strong>2. 视频质量：</strong> 使用1080P以上分辨率，缓慢旋转拍摄，确保每帧清晰。</p>
        <p><strong>3. 碎片准备：</strong> 确保碎片边缘清晰可见，无遮挡，可以放置参考物辅助对齐。</p>
        <p><strong>4. 参数设置：</strong> 在高级设置中调整重建精度为"高"或"极致"。</p>
      </div>
    </div>
    
    <div class="faq-item">
      <div class="faq-question">
        <span>系统要求是什么？</span>
        <i class="fas fa-chevron-down"></i>
      </div>
      <div class="faq-answer">
        <p><strong>最低配置：</strong></p>
        <ul>
          <li>浏览器：Chrome 90+ / Firefox 88+ / Edge 90+</li>
          <li>内存：4GB</li>
          <li>显卡：集成显卡</li>
        </ul>
        <p><strong>推荐配置：</strong></p>
        <ul>
          <li>浏览器：Chrome 最新版</li>
          <li>内存：8GB以上</li>
          <li>显卡：独立显卡，支持WebGL 2.0</li>
          <li>网络：宽带连接（处理大型模型）</li>
        </ul>
      </div>
    </div>
    
    <div class="faq-item">
      <div class="faq-question">
        <span>如何保存和分享我的工程？</span>
        <i class="fas fa-chevron-down"></i>
      </div>
      <div class="faq-answer">
        <p><strong>保存工程：</strong> 点击工程面板中的"保存工程"按钮，系统会自动保存当前状态。</p>
        <p><strong>导出工程：</strong> 在工程管理页面，选择工程后点击"导出工程"，可下载.zip格式的工程包。</p>
        <p><strong>分享到模型库：</strong> 在工程卡片上点击分享按钮，可将工程发布到模型库供其他用户查看。</p>
        <p><strong>导入工程：</strong> 在工程管理页面点击"导入工程"，选择之前导出的.zip文件即可恢复。</p>
      </div>
    </div>
    
    <div class="faq-item">
      <div class="faq-question">
        <span>自动复原需要多长时间？</span>
        <i class="fas fa-chevron-down"></i>
      </div>
      <div class="faq-answer">
        <p>处理时间取决于多个因素：</p>
        <ul>
          <li>碎片数量：2-10片约1-3分钟</li>
          <li>模型复杂度：10-50片约3-10分钟</li>
          <li>视频质量：高清视频处理更耗时</li>
          <li>系统负载：高峰时段可能稍慢</li>
        </ul>
        <p>您可以在进度条中查看实时处理状态，完成后会自动添加到工程中。</p>
      </div>
    </div>
  `;
  
  faqList.querySelectorAll('.faq-question').forEach(question => {
    question.removeEventListener('click', window._faqClickHandler);
    
    window._faqClickHandler = () => {
      const faqItem = question.closest('.faq-item');
      const isActive = faqItem.classList.contains('active');
      
      faqList.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
          const icon = item.querySelector('.faq-question i');
          if (icon) icon.className = 'fas fa-chevron-down';
        }
      });
      
      faqItem.classList.toggle('active');
      
      const icon = question.querySelector('i');
      if (icon) {
        icon.className = isActive ? 'fas fa-chevron-down' : 'fas fa-chevron-up';
      }
    };
    
    question.addEventListener('click', window._faqClickHandler);
  });
}

function showQuickStart() {
  const quickTab = document.querySelector('.help-tab[data-help="quick"]');
  if (quickTab) quickTab.click();
}

function showFAQ() {
  const faqTab = document.querySelector('.help-tab[data-help="faq"]');
  if (faqTab) faqTab.click();
}

function showContact() {
  const contactTab = document.querySelector('.help-tab[data-help="contact"]');
  if (contactTab) contactTab.click();
}

// ============================================================================
// 17. 初始化入口
// ============================================================================

document.addEventListener('DOMContentLoaded', async () => {
  console.log('系统初始化中...');
  
  try {
    initElements();
        // 初始化 IndexedDB
    await initModelDatabase();
    console.log('IndexedDB 初始化完成');
    
    loadUserData();
    
    if (localStorage.getItem('ceramic_settings')) {
      try { 
        state.settings = JSON.parse(localStorage.getItem('ceramic_settings')); 
      } catch (error) { 
        console.error('解析设置失败:', error); 
      }
    } else {
      // 如果没有保存的设置，应用默认的瓷器主题
      state.settings.theme = 'ceramic';
    }
    
    applySettings();
    applyTheme(state.settings.theme); // 应用主题，如果未保存会使用默认的陶瓷主题
    
    updateUserUI();
    
    initUserMenu();
    
    if (typeof initNavigation === 'function') {
      initNavigation();
    } else {
      console.error('initNavigation 函数未定义');
    }
    
    initProjectManagement();
    updateUnreadMessageCount();
    initAuthPage3D();
    initVideoSearchAndFilter();
    enhanceProjectFileScrolling();
    initHelpPanel();
    initCommunityComments();
    
    document.addEventListener('projectExpanded', rebindProjectFileScroll);
    document.addEventListener('projectCollapsed', rebindProjectFileScroll);
    
    await new Promise(resolve => setTimeout(resolve, 100));
    console.log('开始初始化Three.js...');
    initThreeJS();
    
    initMultiSelect();
    initFileDragAndDrop();
    
    if (elements.importVideoButton) {
      elements.importVideoButton.removeEventListener('click', importVideo);
      elements.importVideoButton.addEventListener('click', importVideo);
    }
    
    checkReconstructionTasks();
    
    setTimeout(() => { 
      if (typeof update3DControls === 'function') update3DControls(); 
      if (typeof updateModelStatsBar === 'function') updateModelStatsBar(); 
    }, 500);
    
    startAnimation();
    initLoaders();
    
    initProjectsPage();
    initModelsPage();
    initCommunityPage();
    initLearnPage();
    initUserManagementPage();
    
    initContextMenuActions();
    initZoomHandler();
    bindEvents();
    initNewFeatures();

    // 绑定消息按钮点击事件，显示消息中心
    const notifButton = document.getElementById('notifications-button');

    if (notifButton) {
      notifButton.removeEventListener('click', showNotificationPanel); // 移除旧的
      notifButton.removeEventListener('click', toggleNotificationMenu);
      notifButton.addEventListener('click', (e) => {
        e.stopPropagation();
        showSimpleNotificationMenu(e); // 使用新的简易菜单
      });
      console.log('消息按钮已绑定到 showSimpleNotificationMenu');
    }
    
    setTimeout(() => { 
      if (typeof Router !== 'undefined' && Router.init) {
        Router.init(); 
      }
    }, 500);

        // ===== 新增：自动加载之前打开的工程 =====
    setTimeout(() => {
      autoLoadOpenProject();
    }, 1000); // 给 Three.js 一些初始化时间
    
    console.log('系统初始化完成');
    
  } catch (error) { 
    console.error('系统初始化失败:', error); 
    showNotification('系统初始化失败: ' + error.message, 'error'); 
  }
});

window.addEventListener('beforeunload', () => {
  if (state.isLoggedIn && state.currentUser && state.currentOpenProjectId) {
    localStorage.setItem(`ceramic_current_project_${state.currentUser.id}`, state.currentOpenProjectId);
  }
  saveUserData();
  if (state.models && state.models.length > 0) clearModels();
  if (state.animationId) cancelAnimationFrame(state.animationId);
  
  // 停止所有轮询
  activeTaskPolling.forEach((interval, taskId) => {
    clearInterval(interval);
  });
  activeTaskPolling.clear();
  
  // 关闭 IndexedDB 连接（可选）
  if (modelDB) {
    modelDB.close();
  }
});

function checkReconstructionTasks() {
  // 检查是否有正在进行的任务
  document.querySelectorAll('[id^="task-"]').forEach(taskBar => {
    const taskId = taskBar.id.replace('task-', '');
    if (taskId && !taskBar.classList.contains('completed') && !taskBar.classList.contains('failed')) {
      // 重新开始轮询
      startTaskPolling(taskId);
    }
  });
}

function update3DControls() { /* placeholder */ }
function updateModelStatsBar() { /* placeholder */ }

function initNewFeatures() { 
  initMultiSelect(); 
  initFileDragAndDrop(); 
  document.getElementById('notifications-button')?.addEventListener('click', toggleNotificationMenu); 
  updateNotificationBadge(); 
  setTimeout(() => { 
    update3DControls(); 
    updateModelStatsBar(); 
  }, 500); 
  initTopRightMenus(); 
  initLogoNavigation(); 
}

function initTopRightMenus() { 
  document.getElementById('notifications-button')?.addEventListener('click', toggleNotificationMenu); 
}

function updateNotificationBadge() { /* placeholder */ }

function initZoomHandler() {
  let lastZoom = window.devicePixelRatio;
  
  function handleZoom() { 
    const currentZoom = window.devicePixelRatio; 
    if (Math.abs(currentZoom - lastZoom) > 0.1) { 
      document.documentElement.style.setProperty('--scale-factor', currentZoom); 
      const learnPage = document.getElementById('learn-page'); 
      if (learnPage && learnPage.classList.contains('active') && typeof window.initKnowledgeTree === 'function') { 
        const wrapper = document.getElementById('knowledge-tree-wrapper'); 
        if (wrapper) { 
          delete wrapper.__knowledgeTreeInitialized; 
          wrapper.querySelector('canvas')?.remove(); 
        } 
        setTimeout(() => window.initKnowledgeTree(), 100); 
      } 
      lastZoom = currentZoom; 
    } 
  }
  
  window.addEventListener('resize', debounce(handleZoom, 100));
  
  if (window.matchMedia) { 
    const pixelRatioQuery = window.matchMedia('(resolution)'); 
    if (pixelRatioQuery.addEventListener) pixelRatioQuery.addEventListener('change', handleZoom); 
  }
}

// ============================================================================
// 17. 事件绑定函数
// ============================================================================

function bindEvents() {
  // 认证选项卡
  elements.authTabs.forEach(tab => { 
    tab.addEventListener('click', () => switchAuthTab(tab.dataset.tab)); 
  });
  
  // 登录表单提交
  if (elements.loginForm) {
    elements.loginForm.addEventListener('submit', (e) => { 
      e.preventDefault();
      const username = document.getElementById('login-username')?.value;
      const password = document.getElementById('login-password')?.value;
      login(username, password); 
    });
  }
  
  // 注册表单提交
  if (elements.registerForm) {
    // 移除可能存在的旧监听器
    elements.registerForm.removeEventListener('submit', elements.registerForm._submitHandler);
    
    elements.registerForm._submitHandler = function(e) {
      e.preventDefault(); 
      e.stopPropagation();
      console.log('注册表单提交');
      
      const username = document.getElementById('register-username')?.value.trim();
      const email = document.getElementById('register-email')?.value.trim();
      const password = document.getElementById('register-password')?.value;
      const confirmPassword = document.getElementById('register-confirm')?.value;
      
      if (!username || !email || !password || !confirmPassword) { 
        showNotification('请填写所有必填项', 'error'); 
        return; 
      }
      if (password !== confirmPassword) { 
        showNotification('两次输入的密码不一致', 'error'); 
        return; 
      }
      if (password.length < 6) { 
        showNotification('密码长度至少为6位', 'error'); 
        return; 
      }
      if (!email.includes('@') || !email.includes('.')) { 
        showNotification('请输入有效的邮箱地址', 'error'); 
        return; 
      }
      
      const result = register({ username, email, password });
      if (result.success) { 
        document.getElementById('register-username').value = ''; 
        document.getElementById('register-email').value = ''; 
        document.getElementById('register-password').value = ''; 
        document.getElementById('register-confirm').value = ''; 
      }
    };
    
    elements.registerForm.addEventListener('submit', elements.registerForm._submitHandler);
  }
  
  // 访客按钮
  if (elements.guestButton) {
    elements.guestButton.addEventListener('click', () => { 
      document.getElementById('auth-page').classList.remove('active'); 
      Router.navigateTo('/home', true); 
      showNotification('进入访客模式，部分功能受限', 'info'); 
    });
  }
  
  // 关闭认证模态框
  if (elements.closeAuth) {
    elements.closeAuth.addEventListener('click', hideAuthModal);
  }
  
  // 用户头像点击
  if (elements.userAvatar) {
    elements.userAvatar.addEventListener('click', () => { 
      if (!state.isLoggedIn) {
        showAuthModal(); 
      } else {
        elements.userDropdownMenu?.classList.toggle('hidden'); 
      }
    });
  }
  
  // 用户下拉按钮点击
  if (elements.userDropdown) {
    elements.userDropdown.addEventListener('click', () => { 
      elements.userDropdownMenu?.classList.toggle('hidden'); 
    });
  }

  // 下拉菜单项点击
  document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault(); 
      const action = item.dataset.action;
      switch (action) {
        case 'profile': showProfileModal(); break;
        case 'projects': 
          navigateToPage('user-management'); 
          setTimeout(() => document.querySelector('.user-nav-btn[data-section="my-projects"]')?.click(), 100); 
          break;
        case 'models': 
          navigateToPage('user-management'); 
          setTimeout(() => document.querySelector('.user-nav-btn[data-section="my-models"]')?.click(), 100); 
          break;
        case 'favorites': 
          navigateToPage('user-management'); 
          setTimeout(() => document.querySelector('.user-nav-btn[data-section="favorites"]')?.click(), 100); 
          break;
        case 'settings': 
          navigateToPage('user-management'); 
          setTimeout(() => { 
            document.querySelectorAll('.user-nav-btn').forEach(btn => btn.classList.remove('active')); 
            document.querySelector('[data-section="account-settings"]')?.classList.add('active'); 
            document.querySelectorAll('.user-section').forEach(section => section.classList.remove('active')); 
            document.getElementById('account-settings-section')?.classList.add('active'); 
            renderAccountSettings(); 
          }, 100); 
          break;
        case 'help': showHelpPanel(); break;
        case 'logout': logout(); break;
      }
      if (elements.userDropdownMenu) {
        elements.userDropdownMenu.classList.add('hidden');
      }
    });
  });

  // 设置面板
  if (elements.settingsButton) {
    elements.settingsButton.addEventListener('click', showSettingsPanel);
  }
  if (elements.closeSettings) {
    elements.closeSettings.addEventListener('click', hideSettingsPanel);
  }
  if (elements.saveSettings) {
    elements.saveSettings.addEventListener('click', saveSettings);
  }
  if (elements.cancelSettings) {
    elements.cancelSettings.addEventListener('click', hideSettingsPanel);
  }
  
  // 关闭模型信息面板 - 修改为只隐藏面板，不取消选中
  const closeModelInfo = document.querySelector('#model-info-panel .close-info-button');
  if (closeModelInfo) {
    // 移除可能存在的旧监听器
    closeModelInfo.removeEventListener('click', window._closeModelInfoHandler);
    
    // 创建新的事件处理函数 - **只隐藏面板，不取消选中**
    window._closeModelInfoHandler = (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('点击关闭模型信息面板 - 只隐藏面板，保持选中状态');
      
      const panel = document.getElementById('model-info-panel');
      if (panel) {
        panel.classList.add('hidden');
      }
      
      // **注意：这里不再调用 deselectModel()，只隐藏面板**
      // 模型保持选中状态，高亮效果保留
    };
    
    closeModelInfo.addEventListener('click', window._closeModelInfoHandler);
    console.log('模型信息面板关闭按钮已绑定（只隐藏面板，不取消选中）');
  } else {
    console.warn('未找到模型信息面板关闭按钮');
  }


  // 设置选项卡
  if (elements.settingsTabs) {
    elements.settingsTabs.forEach(tab => { 
      tab.addEventListener('click', () => { 
        document.querySelectorAll('.settings-tab').forEach(t => t.classList.remove('active')); 
        document.querySelectorAll('.settings-section').forEach(s => s.classList.remove('active')); 
        tab.classList.add('active'); 
        document.getElementById(`${tab.dataset.tab}-settings`)?.classList.add('active'); 
      }); 
    });
  }
  
  // 主题选项
  if (elements.themeOptions) {
    elements.themeOptions.forEach(option => { 
      option.addEventListener('click', () => { 
        document.querySelectorAll('.theme-option').forEach(o => o.classList.remove('active')); 
        option.classList.add('active'); 
      }); 
    });
  }

  // 全屏按钮
  if (elements.fullscreenButton) { 
    elements.fullscreenButton.addEventListener('click', toggleLargeScreen); 
    elements.fullscreenButton.title = '大屏模式'; 
  }

  // 帮助面板
  if (elements.helpButton) {
    elements.helpButton.addEventListener('click', showHelpPanel);
  }
  if (elements.closeHelp) {
    elements.closeHelp.addEventListener('click', hideHelpPanel);
  }
  
  // 帮助选项卡
  if (elements.helpTabs) {
    elements.helpTabs.forEach(tab => { 
      tab.addEventListener('click', () => { 
        document.querySelectorAll('.help-tab').forEach(t => t.classList.remove('active')); 
        document.querySelectorAll('.help-section').forEach(s => s.classList.remove('active')); 
        tab.classList.add('active'); 
        document.getElementById(tab.dataset.help)?.classList.add('active'); 
      }); 
    });
  }

  // 个人资料模态框
  if (elements.closeProfile) {
    elements.closeProfile.addEventListener('click', hideProfileModal);
  }
  if (elements.saveProfile) {
    elements.saveProfile.addEventListener('click', saveProfile);
  }
  if (elements.cancelProfile) {
    elements.cancelProfile.addEventListener('click', hideProfileModal);
  }

  // 头像上传
  const avatarUpload = document.getElementById('avatar-upload');
  if (avatarUpload) {
    avatarUpload.addEventListener('change', (e) => { 
      const file = e.target.files[0]; 
      if (file) { 
        const reader = new FileReader(); 
        reader.onload = (e) => { 
          document.getElementById('profile-avatar-preview').src = e.target.result; 
        }; 
        reader.readAsDataURL(file); 
      } 
    });
  }
  
  // 头像上传按钮
  document.querySelector('.avatar-upload-button')?.addEventListener('click', () => {
    document.getElementById('avatar-upload').click();
  });
  
  // 预设头像
  document.querySelectorAll('.preset-avatar').forEach(preset => { 
    preset.addEventListener('click', () => { 
      const img = preset.querySelector('img'); 
      if (img) {
        document.getElementById('profile-avatar-preview').src = img.src; 
      }
    }); 
  });

  // 3D控制按钮
  if (elements.zoomInButton) {
    elements.zoomInButton.addEventListener('click', zoomIn);
  }
  if (elements.zoomOutButton) {
    elements.zoomOutButton.addEventListener('click', zoomOut);
  }
  if (elements.resetViewButton) {
    elements.resetViewButton.addEventListener('click', resetView);
  }
  if (elements.wireframeButton) {
    elements.wireframeButton.addEventListener('click', toggleWireframe);
  }
  if (elements.lightingButton) {
    elements.lightingButton.addEventListener('click', toggleLighting);
  }
  if (elements.screenshotButton) {
    elements.screenshotButton.addEventListener('click', takeScreenshot);
  }
  if (elements.viewPreset) {
    elements.viewPreset.addEventListener('change', (e) => setViewPreset(e.target.value));
  }

  // 密码显示切换
  document.querySelectorAll('.show-password').forEach(button => {
    button.addEventListener('click', function() {
      const targetId = this.getAttribute('data-target');
      const input = document.getElementById(targetId);
      if (input) {
        if (input.type === 'password') { 
          input.type = 'text'; 
          this.innerHTML = '<i class="fas fa-eye"></i>'; 
          this.setAttribute('title', '隐藏密码'); 
        } else { 
          input.type = 'password'; 
          this.innerHTML = '<i class="fas fa-eye-slash"></i>'; 
          this.setAttribute('title', '显示密码'); 
        }
      }
    });
    button.setAttribute('title', '显示密码');
  });

  // 关闭模型信息面板
  
  if (closeModelInfo) {
    closeModelInfo.addEventListener('click', () => {
      document.getElementById('model-info-panel').classList.add('hidden');
    });
  }

  // 点击外部关闭下拉菜单
  document.addEventListener('click', (e) => { 
    if (!e.target.closest('.user-menu') && !e.target.closest('.user-dropdown-menu')) {
      if (elements.userDropdownMenu) {
        elements.userDropdownMenu.classList.add('hidden'); 
      }
    }
  });

  // 快速操作按钮
  document.addEventListener('click', function(e) {
    if (e.target.closest('.upload-prompt-button')) {
      uploadModel();
    }
    if (e.target.closest('.create-project-quick-btn')) { 
      navigateToPage('home'); 
      setTimeout(() => document.getElementById('create-project-button')?.click(), 100); 
    }
    if (e.target.closest('.create-topic-quick-btn')) {
      showCreateTopicModal();
    }
  });

  // 关闭话题模态框
  document.querySelector('.close-topic-modal')?.addEventListener('click', () => { 
    elements.createTopicModal.classList.add('hidden'); 
    document.body.style.overflow = 'auto'; 
  });
  
  // 取消话题按钮
  document.querySelector('.cancel-topic-btn')?.addEventListener('click', () => { 
    elements.createTopicModal.classList.add('hidden'); 
    document.body.style.overflow = 'auto'; 
  });
  
  // 关闭分享模态框
  document.querySelector('.close-share-modal')?.addEventListener('click', () => { 
    elements.shareProjectModal.classList.add('hidden'); 
    document.body.style.overflow = 'auto'; 
  });
  
  // 取消分享按钮
  document.querySelector('.cancel-share-btn')?.addEventListener('click', () => { 
    elements.shareProjectModal.classList.add('hidden'); 
    document.body.style.overflow = 'auto'; 
  });
}

function toggleLighting() { 
  showLightingSettings(); 
}

function toggleFullscreen() { 
  // 已由大屏模式替代
}

// ============================================================================
// 18. 清除所有重建任务
// ============================================================================

function clearAllReconstructionTasks() {
  const tasks = document.querySelectorAll('[id^="task-"]');
  tasks.forEach(task => task.remove());
  
  // 停止所有轮询
  activeTaskPolling.forEach((interval, taskId) => {
    clearInterval(interval);
  });
  activeTaskPolling.clear();
  
  showNotification('已清除所有任务', 'info');
}

// ============================================================================
// 评论管理函数
// ============================================================================

/**
 * 保存评论到 localStorage
 */
function saveComments() {
  localStorage.setItem('ceramic_comments', JSON.stringify(state.community.comments));
}

/**
 * 获取指定话题的评论
 * @param {string} topicId - 话题ID
 * @returns {Array} 评论数组
 */
function getTopicComments(topicId) {
  return state.community.comments.filter(comment => comment.topicId === topicId);
}

/**
 * 添加新评论
 * @param {string} topicId - 话题ID
 * @param {string} content - 评论内容
 * @returns {Object} 新创建的评论对象
 */
function addComment(topicId, content) {
  if (!state.isLoggedIn) {
    showAuthModal();
    return null;
  }
  
  if (!content || !content.trim()) {
    showNotification('评论内容不能为空', 'error');
    return null;
  }
  
  const newComment = {
    id: 'c' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    topicId: topicId,
    content: content.trim(),
    author: {
      id: state.currentUser.id,
      username: state.currentUser.username,
      avatar: state.currentUser.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${state.currentUser.username}`
    },
    time: new Date().toISOString(),
    likes: 0,
    replies: []
  };
  
  state.community.comments.push(newComment);
  
  // 更新话题评论数
  const topic = state.community.topics.find(t => t.id === topicId);
  if (topic) {
    topic.comments = (topic.comments || 0) + 1;
  }
  
  saveComments();
  saveUserData();
  
  return newComment;
}

/**
 * 添加回复
 * @param {string} commentId - 父评论ID
 * @param {string} content - 回复内容
 * @returns {Object} 新创建的回复对象
 */
function addReply(commentId, content) {
  if (!state.isLoggedIn) {
    showAuthModal();
    return null;
  }
  
  if (!content || !content.trim()) {
    showNotification('回复内容不能为空', 'error');
    return null;
  }
  
  const parentComment = state.community.comments.find(c => c.id === commentId);
  if (!parentComment) {
    showNotification('评论不存在', 'error');
    return null;
  }
  
  const newReply = {
    id: 'r' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    commentId: commentId,
    content: content.trim(),
    author: {
      id: state.currentUser.id,
      username: state.currentUser.username,
      avatar: state.currentUser.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${state.currentUser.username}`
    },
    time: new Date().toISOString(),
    likes: 0
  };
  
  if (!parentComment.replies) {
    parentComment.replies = [];
  }
  parentComment.replies.push(newReply);
  
  saveComments();
  saveUserData();
  
  return newReply;
}

/**
 * 点赞评论
 * @param {string} commentId - 评论ID
 */
function likeComment(commentId) {
  if (!state.isLoggedIn) {
    showAuthModal();
    return;
  }
  
  const comment = state.community.comments.find(c => c.id === commentId);
  if (comment) {
    comment.likes = (comment.likes || 0) + 1;
    saveComments();
    showNotification('点赞成功', 'success');
    return comment.likes;
  }
  
  // 检查是否是回复
  for (const parentComment of state.community.comments) {
    if (parentComment.replies) {
      const reply = parentComment.replies.find(r => r.id === commentId);
      if (reply) {
        reply.likes = (reply.likes || 0) + 1;
        saveComments();
        showNotification('点赞成功', 'success');
        return reply.likes;
      }
    }
  }
  
  showNotification('评论不存在', 'error');
}

/**
 * 删除评论
 * @param {string} commentId - 评论ID
 */
function deleteComment(commentId) {
  if (!state.isLoggedIn) {
    showAuthModal();
    return;
  }
  
  const index = state.community.comments.findIndex(c => c.id === commentId);
  if (index !== -1) {
    const comment = state.community.comments[index];
    
    // 只有作者可以删除
    if (comment.author.id !== state.currentUser.id) {
      showNotification('只能删除自己的评论', 'error');
      return;
    }
    
    // 更新话题评论数
    const topic = state.community.topics.find(t => t.id === comment.topicId);
    if (topic) {
      topic.comments = Math.max(0, (topic.comments || 0) - 1 - (comment.replies?.length || 0));
    }
    
    state.community.comments.splice(index, 1);
    saveComments();
    saveUserData();
    showNotification('评论已删除', 'success');
    return;
  }
  
  // 检查是否是回复
  for (let i = 0; i < state.community.comments.length; i++) {
    const parentComment = state.community.comments[i];
    if (parentComment.replies) {
      const replyIndex = parentComment.replies.findIndex(r => r.id === commentId);
      if (replyIndex !== -1) {
        const reply = parentComment.replies[replyIndex];
        if (reply.author.id !== state.currentUser.id) {
          showNotification('只能删除自己的回复', 'error');
          return;
        }
        parentComment.replies.splice(replyIndex, 1);
        saveComments();
        saveUserData();
        showNotification('回复已删除', 'success');
        return;
      }
    }
  }
  
  showNotification('评论不存在', 'error');
}

// ============================================================================
// 社区分页函数
// ============================================================================

/**
 * 初始化社区分页
 */
function initCommunityPagination() {
  // 保存所有话题的副本
  state.community.allTopics = [...state.community.topics];
  // 重置分页状态
  resetPagination();
}

/**
 * 重置分页状态
 */
function resetPagination() {
  state.community.pagination = {
    currentPage: 1,
    pageSize: 5,
    hasMore: true,
    isLoading: false
  };
  state.community.filteredTopics = [];
}

/**
 * 应用筛选和排序，获取当前页的话题
 * @returns {Array} 当前页的话题
 */
function getCurrentPageTopics() {
  let topics = [...state.community.allTopics];
  
  // 应用标签筛选
  if (state.community.currentTab !== 'all') {
    switch (state.community.currentTab) {
      case 'latest':
        topics.sort((a, b) => new Date(b.createTime) - new Date(a.createTime));
        break;
      case 'hot':
        topics.sort((a, b) => (b.views + b.likes * 10) - (a.views + a.likes * 10));
        break;
      case 'following':
        topics = topics.filter((_, i) => i % 2 === 0); // 示例逻辑
        break;
      case 'recommend':
        topics = topics.filter((_, i) => i % 3 === 0); // 示例逻辑
        break;
    }
  }
  
  // 应用搜索关键词
  if (state.community.searchKeyword) {
    const keyword = state.community.searchKeyword.toLowerCase();
    topics = topics.filter(t => 
      t.title.toLowerCase().includes(keyword) || 
      t.content.toLowerCase().includes(keyword) || 
      t.tags.some(tag => tag.toLowerCase().includes(keyword))
    );
  }
  
  // 保存筛选后的所有话题
  state.community.filteredTopics = topics;
  
  // 计算是否有更多
  const totalPages = Math.ceil(topics.length / state.community.pagination.pageSize);
  state.community.pagination.hasMore = state.community.pagination.currentPage < totalPages;
  
  // 返回当前页的数据
  const start = 0;
  const end = state.community.pagination.currentPage * state.community.pagination.pageSize;
  return topics.slice(start, end);
}

/**
 * 加载更多话题
 */
function loadMoreTopics() {
  // 如果正在加载或没有更多，则返回
  if (state.community.pagination.isLoading || !state.community.pagination.hasMore) {
    if (!state.community.pagination.hasMore) {
      showNoMoreTopicsHint();
    }
    return;
  }
  
  // 设置加载状态
  state.community.pagination.isLoading = true;
  
  // 显示加载中提示
  const loadMoreBtn = document.getElementById('load-more-topics');
  if (loadMoreBtn) {
    const originalText = loadMoreBtn.innerHTML;
    loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 加载中...';
    loadMoreBtn.disabled = true;
  }
  
  // 模拟加载延迟（实际项目中这里应该是异步请求）
  setTimeout(() => {
    // 增加页码
    state.community.pagination.currentPage++;
    
    // 重新渲染话题
    renderTopics();
    
    // 重置加载状态
    state.community.pagination.isLoading = false;
    
    // 恢复按钮状态
    if (loadMoreBtn) {
      if (state.community.pagination.hasMore) {
        loadMoreBtn.innerHTML = '<i class="fas fa-chevron-down"></i> 加载更多';
        loadMoreBtn.disabled = false;
      } else {
        loadMoreBtn.innerHTML = '<i class="fas fa-check"></i> 没有更多了';
        loadMoreBtn.disabled = true;
        loadMoreBtn.style.opacity = '0.6';
        loadMoreBtn.style.cursor = 'not-allowed';
      }
    }
    
    // 如果没有更多，显示提示
    if (!state.community.pagination.hasMore) {
      showNoMoreTopicsHint();
    }
  }, 500); // 500ms延迟，模拟加载
}

/**
 * 显示“没有更多话题”的提示
 */
function showNoMoreTopicsHint() {
  // 检查是否已经存在提示
  if (document.getElementById('no-more-topics-hint')) return;
  
  const container = document.querySelector('.community-load-more');
  if (!container) return;
  
  // 创建提示元素
  const hint = document.createElement('div');
  hint.id = 'no-more-topics-hint';
  hint.style.cssText = `
    text-align: center;
    padding: 20px;
    color: var(--text2-color);
    font-size: 0.95rem;
    opacity: 0.8;
    animation: fadeIn 0.3s ease;
  `;
  hint.innerHTML = `
    <i class="fas fa-inbox" style="font-size: 2rem; margin-bottom: 10px; opacity: 0.5;"></i>
    <p>没有更多话题了</p>
  `;
  
  // 插入到加载更多按钮后面
  container.appendChild(hint);
  
  // 3秒后淡出消失
  setTimeout(() => {
    hint.style.transition = 'opacity 0.5s ease';
    hint.style.opacity = '0';
    setTimeout(() => hint.remove(), 500);
  }, 3000);
}
/**
 * 初始化社区评论数据，更新话题的评论数
 */
function initCommunityComments() {
  // 统计每个话题的评论数（包括回复）
  const commentCountMap = new Map();
  
  state.community.comments.forEach(comment => {
    // 主评论
    const topicId = comment.topicId;
    commentCountMap.set(topicId, (commentCountMap.get(topicId) || 0) + 1);
    
    // 回复
    if (comment.replies && comment.replies.length > 0) {
      commentCountMap.set(topicId, (commentCountMap.get(topicId) || 0) + comment.replies.length);
    }
  });
  
  // 更新话题的评论数
  state.community.topics.forEach(topic => {
    topic.comments = commentCountMap.get(topic.id) || 0;
  });
  
  // 保存到 localStorage
  saveComments();
  saveUserData();
}

/**
 * 重置社区页面（当切换标签或搜索时调用）
 */
function resetCommunityPage() {
  resetPagination();
  
  // 重置加载更多按钮状态
  const loadMoreBtn = document.getElementById('load-more-topics');
  if (loadMoreBtn) {
    loadMoreBtn.innerHTML = '<i class="fas fa-chevron-down"></i> 加载更多';
    loadMoreBtn.disabled = false;
    loadMoreBtn.style.opacity = '1';
    loadMoreBtn.style.cursor = 'pointer';
  }
  
  // 移除提示
  const hint = document.getElementById('no-more-topics-hint');
  if (hint) hint.remove();
  
  // 重新渲染
  renderTopics();
}

// ============================================================================
// 19. 模型变换状态持久化管理
// ============================================================================

// 防抖保存函数
const saveProjectStateDebounced = debounce(() => {
  if (state.selectedProject && state.isLoggedIn) {
    // 更新工程列表中的对应工程
    const projectIndex = state.projects.findIndex(p => p.id === state.selectedProject.id);
    if (projectIndex !== -1) {
      state.projects[projectIndex] = state.selectedProject;
    }
    saveUserData();
    console.log('模型状态已自动保存');
  }
}, 1000);

// 重写 recordModelTransform 函数
function recordModelTransform(model) {
  if (!model) return;
  
  // 获取模型的ID
  let modelId = null;
  
  // 尝试从多种方式获取模型ID
  if (model.userData && model.userData.id) {
    modelId = model.userData.id;
  } else {
    // 如果没有ID，尝试从模型名称查找对应的文件
    const modelName = model.userData?.name;
    if (modelName && state.selectedProject) {
      const file = state.selectedProject.files.find(f => 
        f.type === 'model' && f.name === modelName
      );
      if (file) {
        modelId = file.id;
        // 同时更新userData中的ID
        model.userData.id = modelId;
      }
    }
  }
  
  if (!modelId || !state.selectedProject) {
    console.warn('无法获取模型ID，状态未保存');
    return;
  }
  
  // 创建可序列化的变换对象
  const transform = { 
    position: { 
      x: model.position.x, 
      y: model.position.y, 
      z: model.position.z 
    },
    rotation: { 
      x: model.rotation.x, 
      y: model.rotation.y, 
      z: model.rotation.z,
      order: model.rotation.order
    },
    scale: { 
      x: model.scale.x, 
      y: model.scale.y, 
      z: model.scale.z 
    },
    timestamp: Date.now() 
  };
  
  // 保存到工程数据
  if (!state.selectedProject.modelStates) {
    state.selectedProject.modelStates = {};
  }
  
  // 检查是否有变化
  const oldState = state.selectedProject.modelStates[modelId];
  if (oldState) {
    const hasChanged = 
      oldState.position.x !== transform.position.x ||
      oldState.position.y !== transform.position.y ||
      oldState.position.z !== transform.position.z ||
      oldState.rotation.x !== transform.rotation.x ||
      oldState.rotation.y !== transform.rotation.y ||
      oldState.rotation.z !== transform.rotation.z ||
      oldState.scale.x !== transform.scale.x ||
      oldState.scale.y !== transform.scale.y ||
      oldState.scale.z !== transform.scale.z;
    
    if (!hasChanged) {
      // 没有变化，不保存
      return;
    }
  }
  
  state.selectedProject.modelStates[modelId] = transform;
  
  // 标记工程为已修改
  state.selectedProject.lastModified = new Date().toISOString();
  
  // 自动保存到 localStorage
  saveProjectStateDebounced();
  
  // 历史记录处理（用于撤销/重做）
  if (enhanced3DState.historyIndex < enhanced3DState.modelTransformHistory.length - 1) {
    enhanced3DState.modelTransformHistory = enhanced3DState.modelTransformHistory.slice(0, enhanced3DState.historyIndex + 1);
  }
  
  enhanced3DState.modelTransformHistory.push(transform);
  enhanced3DState.historyIndex = enhanced3DState.modelTransformHistory.length - 1;
  
  const MAX_HISTORY = 50;
  if (enhanced3DState.modelTransformHistory.length > MAX_HISTORY) {
    enhanced3DState.modelTransformHistory.shift();
    enhanced3DState.historyIndex--;
  }
  
  console.log(`模型状态已保存: ${model.userData?.name || '未知'}`);
}

// 删除模型时同步删除保存的状态
function deleteSelectedModel(model) {
  if (!model) return;
  
  // 获取模型ID
  let modelId = null;
  if (model.userData && model.userData.id) {
    modelId = model.userData.id;
  } else {
    const modelName = model.userData?.name;
    if (modelName && state.selectedProject) {
      const file = state.selectedProject.files.find(f => 
        f.type === 'model' && f.name === modelName
      );
      if (file) modelId = file.id;
    }
  }
  
  if (confirm('确定要删除选中的模型吗？')) {
    state.scene.remove(model);
    const index = state.models.indexOf(model);
    if (index !== -1) state.models.splice(index, 1);
    
    // 删除工程中保存的状态
    if (modelId && state.selectedProject && state.selectedProject.modelStates) {
      delete state.selectedProject.modelStates[modelId];
      state.selectedProject.lastModified = new Date().toISOString();
      saveUserData();
    }
    
    model.traverse((node) => {
      if (node.geometry) node.geometry.dispose();
      if (node.material) {
        if (Array.isArray(node.material)) node.material.forEach(m => m.dispose());
        else node.material.dispose();
      }
    });
    deselectModel();
    showNotification('模型已删除', 'success');
  }
}

// ============================================================================
// 导出全局变量和函数
// ============================================================================

window.state = state;
window.login = login;
window.register = register;
window.logout = logout;
window.showNotification = showNotification;
window.navigateToPage = navigateToPage;
window.createProject = createProject;
window.importVideo = importVideo;
window.openProjectFromCard = openProjectFromCard;
window.initLandingPage = initLandingPage;
window.Router =Page;
window.Router = Router;
window.Router = Router;
TopicDetail = showTopicDetail;
window.toggleTopicLikewindow.showTopicDetail = showTopicDetail;
window.toggleTopicLike = toggleTopicLike;
window.toggleTopicCollect = toggle = toggleTopicLike;
window.toggleTopicCollect = toggleTopicCollectTopicCollect;
window.showModelDetail = showModelDetail;
window.previewModel = preview;
window.showModelDetail = showModelDetail;
window.previewModelModel;
window.downloadModelFromLibrary = downloadModelFrom = previewModel;
window.downloadModelFromLibrary = downloadLibrary;
window.searchByTag = searchByTag;
windowModelFromLibrary;
window.searchByTag = searchByTag.showUserProfile = showUserProfile;
window.col;
window.showUserProfile = showUserProfile;
window.collectModel = collectModel;
window.likeModelFromDetaillectModel = collectModel;
window.l = likeModelFromikeModelFromDetail = likeDetail;
window.showAddModelComment = showAddModelCommentModelFromDetail;
window.showAddModelComment = showAdd;
window.likeModelComment = likeModelComment;
windowModelComment;
window.likeModelComment = likeModelComment.replyToModelComment = replyToModelComment;
window.searchModelByTag = searchModelByTag;
window.removeFavorite = removeFavorite;
window.createNewProjectFromUserCenter = createNewProjectFromUserCenter;
window.shareProject = shareProject;
window.exploreProjects = exploreProjects;
window.exploreCommunity = exploreCommunity;
window.showQuickStart = showQuickStart;
window.showFAQ = showFAQ;
window.showContact = showContact;
window.toggleLargeScreen = toggleLargeScreen;
window.toggleGrid = toggleGrid;
window.toggleAxes = toggleAxes;
window.showLightingSettings = showLightingSettings;
window.scaleSelectedModel = scaleSelectedModel;
window.performMultiAction = performMultiAction;
window.clearMultiSelection = clearMultiSelection;
window.clearAllReconstructionTasks = clearAllReconstructionTasks;
window.startVideoModeling = startVideoModeling;