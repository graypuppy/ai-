import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, AlertCircle, QrCode, PackageOpen, Clock, ShieldAlert, X, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

type LinkStatus = 'checking' | 'valid' | 'claimed' | 'expired';
type AuthStatus = 'checking' | 'loggedIn' | 'notLoggedIn';
type ClaimStatus = 'idle' | 'claiming' | 'success';
type PermissionStatus = 'idle' | 'checking' | 'authorized' | 'unauthorized';

const mockShareInfo = {
  sender: '138****5678',
  wordCount: 50000,
  validUntil: '2026-12-31 23:59:59',
  instructions: [
    '1. 领取的字数将直接充值到您的账户中。',
    '2. 获赠字数不可转赠、不可提现。',
    '3. 请在有效期内领取，逾期失效。'
  ]
};

const BackgroundShapes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-gradient-to-br from-[#e6efff] via-[#f0f5ff] to-[#e0ebff]">
    <motion.div
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="absolute top-1/4 -left-20 w-[500px] h-[500px] text-white/60"
    >
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="currentColor" d="M45.7,-76.1C58.9,-69.3,69.1,-55.3,77.5,-40.5C85.9,-25.7,92.5,-10.1,90.3,4.3C88.1,18.7,77.1,31.9,66.1,43.1C55.1,54.3,44.1,63.5,31.1,70.1C18.1,76.7,3.1,80.7,-11.1,79.5C-25.3,78.3,-38.7,71.9,-50.1,62.1C-61.5,52.3,-70.9,39.1,-77.1,24.1C-83.3,9.1,-86.3,-7.7,-81.1,-21.9C-75.9,-36.1,-62.5,-47.7,-48.9,-54.5C-35.3,-61.3,-21.5,-63.3,-6.1,-64.1C9.3,-64.9,28.7,-64.5,45.7,-76.1Z" transform="translate(100 100)" />
      </svg>
    </motion.div>
    
    <motion.div
      animate={{
        y: [0, 30, 0],
        rotate: [0, -5, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 2
      }}
      className="absolute bottom-0 right-0 w-[800px] h-[800px] text-white/50 translate-x-1/4 translate-y-1/4"
    >
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="currentColor" d="M51.8,-73.4C66.8,-63.9,78.4,-48.6,84.9,-31.6C91.4,-14.6,92.8,4.1,87.1,20.6C81.4,37.1,68.6,51.4,53.4,61.8C38.2,72.2,20.6,78.7,2.1,75.8C-16.4,72.9,-34.1,60.6,-48.7,48.7C-63.3,36.8,-74.8,25.3,-80.7,10.6C-86.6,-4.1,-86.9,-22,-79.3,-36.2C-71.7,-50.4,-56.2,-60.9,-41.1,-70.2C-26,-79.5,-11.3,-87.6,3.6,-92.5C18.5,-97.4,36.8,-82.9,51.8,-73.4Z" transform="translate(100 100)" />
      </svg>
    </motion.div>

    <motion.div
      animate={{
        x: [0, -40, 0],
        y: [0, 20, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 5
      }}
      className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-blue-200/20 -translate-x-1/2 -translate-y-1/2 blur-[100px] rounded-full"
    />
  </div>
);

const LoginView = ({ onLogin }: { onLogin: () => void }) => {
  const [tab, setTab] = useState('免密登录');
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <BackgroundShapes />
      
      <div className="absolute top-12 left-0 w-full flex justify-center z-10">
        <div className="text-3xl font-bold flex items-center gap-3">
          <span className="italic font-black text-[#0052d9] tracking-tighter">Epoint</span>
          <span className="text-black tracking-widest">标桥</span>
        </div>
      </div>

      <div className="bg-white rounded-sm shadow-2xl flex w-[800px] h-[460px] z-10 relative">
        <div className="w-1/2 border-r border-gray-100 flex flex-col items-center justify-center p-8">
          <h3 className="text-lg font-bold mb-8 text-gray-800 tracking-wider">标证通扫码登录</h3>
          <div className="w-48 h-48 bg-white border border-gray-200 p-2 mb-6 flex items-center justify-center relative">
            <div className="absolute inset-2 bg-black" style={{ maskImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M10 10h20v20H10zm40 0h40v20H50zM10 50h20v40H10zm40 0h20v20H50zm40 0h10v10H90zm-20 20h30v20H70z\' fill=\'black\'/%3E%3C/svg%3E")', maskSize: 'cover' }}></div>
            <QrCode size={160} className="text-black" />
          </div>
          <p className="text-sm text-gray-500">打开标证通点击扫一扫</p>
        </div>

        <div className="w-1/2 p-10 flex flex-col">
          <div className="flex gap-8 mb-8 border-b border-gray-100">
            {['免密登录', '密码登录', 'CA登录'].map(t => (
              <button 
                key={t}
                className={`pb-3 text-base font-medium relative ${tab === t ? 'text-[#2d68ff]' : 'text-gray-500 hover:text-gray-900'}`}
                onClick={() => setTab(t)}
              >
                {t}
                {tab === t && (
                  <motion.div layoutId="underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-[#2d68ff]"></motion.div>
                )}
              </button>
            ))}
          </div>

          <div className="flex-1">
            {tab === '免密登录' && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <input 
                  type="text" 
                  placeholder="手机号" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#2d68ff] focus:ring-1 focus:ring-[#2d68ff] transition-colors text-sm"
                />
                <div className="flex gap-3">
                  <input 
                    type="text" 
                    placeholder="短信验证码" 
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#2d68ff] focus:ring-1 focus:ring-[#2d68ff] transition-colors text-sm"
                  />
                  <button className="px-4 py-3 text-[#2d68ff] text-sm hover:bg-blue-50 rounded-sm transition-colors whitespace-nowrap">
                    | 发送验证码
                  </button>
                </div>
              </motion.div>
            )}
            {tab === '密码登录' && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <input type="text" placeholder="账号/手机号" className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#2d68ff] text-sm" />
                <input type="password" placeholder="密码" className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#2d68ff] text-sm" />
              </motion.div>
            )}
            {tab === 'CA登录' && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center justify-center h-full text-gray-400 text-sm">
                请插入CA锁进行登录
              </motion.div>
            )}
          </div>

          <div className="mt-8">
            <button 
              onClick={onLogin}
              className="w-full bg-[#2d68ff] hover:bg-blue-700 text-white font-medium py-3 rounded-sm transition-colors tracking-widest"
            >
              注 册 / 登 录
            </button>
            <p className="text-xs text-gray-400 mt-4 text-center">
              未注册手机验证后自动登录，注册即代表同意《用户协议》
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ClaimView = ({ onClaim, status }: { onClaim: () => void, status: ClaimStatus }) => {
  return (
    <div className="min-h-screen bg-[#f0f5ff] flex items-center justify-center p-4 relative overflow-hidden">
      <BackgroundShapes />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-md w-full z-10"
      >
        <div className="bg-gradient-to-r from-[#2d68ff] to-[#5b8cff] p-8 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-10 -mb-10"></div>
          <h2 className="text-2xl font-bold mb-2 relative z-10">AI编标字数领取</h2>
          <p className="text-blue-100 opacity-90 text-sm relative z-10">您的好友给您发送了一份专属福利</p>
        </div>
        
        <div className="p-8">
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-gray-100 pb-4">
              <span className="text-gray-500 text-sm">赠送者账号</span>
              <span className="font-medium text-gray-900">{mockShareInfo.sender}</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-4">
              <span className="text-gray-500 text-sm">赠送字数</span>
              <span className="font-bold text-3xl text-[#2d68ff]">{mockShareInfo.wordCount.toLocaleString()} <span className="text-base font-normal text-gray-600">字</span></span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-4">
              <span className="text-gray-500 text-sm">有效期至</span>
              <span className="font-medium text-gray-900 text-sm">{mockShareInfo.validUntil}</span>
            </div>
            
            <div className="bg-blue-50/50 rounded-xl p-5 mt-6 border border-blue-100">
              <h4 className="text-sm font-bold text-blue-900 mb-3 flex items-center gap-2">
                <AlertCircle size={16} className="text-[#2d68ff]" />
                领取须知
              </h4>
              <div className="space-y-2 text-sm text-gray-600">
                {mockShareInfo.instructions.map((inst, idx) => (
                  <p key={idx} className="leading-relaxed">{inst}</p>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={onClaim}
            disabled={status === 'claiming'}
            className="w-full mt-8 bg-[#2d68ff] hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-4 rounded-xl transition-all active:scale-[0.98] flex justify-center items-center gap-2 shadow-lg shadow-blue-500/30"
          >
            {status === 'claiming' ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                领取中...
              </>
            ) : '立即领取'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const ClaimedView = () => (
  <div className="min-h-screen bg-[#f0f5ff] flex items-center justify-center p-4 relative overflow-hidden">
    <BackgroundShapes />
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl p-10 max-w-sm w-full text-center z-10 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-gray-300 to-gray-400"></div>
      <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-sm">
        <PackageOpen size={40} className="text-gray-400" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-3">已被领取</h2>
      <p className="text-gray-500 mb-8 text-sm leading-relaxed">来晚了一步<br/>这份专属福利已经被领完了</p>
      <div className="w-full bg-gray-50 text-gray-500 text-sm py-3.5 rounded-xl border border-gray-100">
        如有疑问可咨询商务经理
      </div>
    </motion.div>
  </div>
);

const ExpiredView = () => (
  <div className="min-h-screen bg-[#f0f5ff] flex items-center justify-center p-4 relative overflow-hidden">
    <BackgroundShapes />
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl p-10 max-w-sm w-full text-center z-10 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-orange-300 to-red-400"></div>
      <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-sm">
        <Clock size={40} className="text-orange-400" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-3">链接已过期</h2>
      <p className="text-gray-500 mb-8 text-sm leading-relaxed">很抱歉<br/>该分享链接已超过有效期</p>
      <div className="w-full bg-orange-50 text-orange-600/80 text-sm py-3.5 rounded-xl border border-orange-100">
        如有疑问可咨询商务经理
      </div>
    </motion.div>
  </div>
);

const SuccessView = ({ onOpenPersonalCenter }: { onOpenPersonalCenter: () => void }) => (
  <div className="min-h-screen bg-[#f0f5ff] flex items-center justify-center p-4 relative overflow-hidden">
    <BackgroundShapes />
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl shadow-xl p-10 max-w-sm w-full text-center z-10"
    >
      <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={48} className="text-green-500" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-3">领取成功</h2>
      <p className="text-gray-600 mb-2">已将 <span className="font-bold text-[#2d68ff] text-lg">{mockShareInfo.wordCount.toLocaleString()}</span> 字充值到您的账户</p>
      <p className="text-sm text-gray-400 mb-10">您现在可以在AI编标中使用这些字数了</p>
      <button 
        onClick={onOpenPersonalCenter}
        className="w-full bg-[#2d68ff] hover:bg-blue-700 text-white font-medium py-3.5 rounded-xl transition-colors shadow-lg shadow-blue-500/30"
      >
        前往个人中心查看
      </button>
    </motion.div>
  </div>
);

const PersonalCenterModal = ({ onClose, newlyClaimed }: { onClose: () => void, newlyClaimed: boolean }) => {
  const [activeTab, setActiveTab] = useState('充值记录');

  // Base records
  const baseRecords = [
    { id: 1, package: '100w字数包', method: '内部使用', time: '2026-01-31 20:58:50', amount: 0 },
    { id: 2, package: '5w字数包', method: '试用', time: '2025-10-14 08:47:38', amount: 0 },
  ];

  // Add the new record if claimed
  const records = newlyClaimed ? [
    {
      id: 1,
      package: `${mockShareInfo.wordCount / 10000}w字数包`,
      method: '好友赠送',
      time: new Date().toISOString().replace('T', ' ').substring(0, 19),
      amount: 0
    },
    ...baseRecords.map(r => ({ ...r, id: r.id + 1 }))
  ] : baseRecords;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-lg shadow-2xl w-[900px] max-h-[90vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-100">
          <h3 className="text-base font-medium text-gray-800">个人中心</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Top Stats */}
        <div className="flex items-center p-6 border-b border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-4 w-1/3 border-r border-gray-100 pr-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 overflow-hidden">
              <svg className="w-8 h-8 mt-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
            </div>
            <div>
              <div className="font-medium text-gray-900">18906181561</div>
            </div>
            <button className="ml-auto px-3 py-1.5 text-xs border border-[#2d68ff] text-[#2d68ff] rounded hover:bg-blue-50 transition-colors">
              信息管理
            </button>
          </div>

          <div className="flex items-center justify-between w-1/3 border-r border-gray-100 px-8">
            <div>
              <div className="text-2xl font-bold text-[#d9534f] tracking-tight">
                {newlyClaimed ? 335552 + mockShareInfo.wordCount : 335552}
              </div>
              <div className="text-xs text-gray-500 mt-1">剩余数字</div>
            </div>
            <button className="px-5 py-1.5 text-xs bg-[#2d68ff] text-white rounded hover:bg-blue-700 transition-colors">
              充值
            </button>
          </div>

          <div className="flex items-center justify-between w-1/3 pl-8">
            <div>
              <div className="text-2xl font-bold text-[#d9534f]">0</div>
              <div className="text-xs text-gray-500 mt-1">优惠券</div>
            </div>
            <button className="px-5 py-1.5 text-xs border border-[#2d68ff] text-[#2d68ff] rounded hover:bg-blue-50 transition-colors">
              兑换
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden min-h-[400px]">
          {/* Sidebar */}
          <div className="w-40 border-r border-gray-100 py-4">
            {['字数使用记录', '充值记录', '优惠券', '方案格式管理'].map(item => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`w-full text-left px-6 py-3 text-sm transition-colors ${
                  activeTab === item 
                    ? 'text-[#2d68ff] bg-blue-50/50 font-medium border-r-2 border-[#2d68ff]' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 p-6 flex flex-col bg-white">
            {activeTab === '充值记录' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <div className="font-medium text-gray-800 text-sm">充值记录</div>
                  <div className="flex gap-3">
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="请选择日期" 
                        className="pl-3 pr-8 py-1.5 text-xs border border-gray-200 rounded w-48 focus:outline-none focus:border-[#2d68ff] text-gray-600"
                        readOnly
                      />
                      <Calendar size={14} className="absolute right-2.5 top-2 text-gray-400" />
                    </div>
                    <button className="px-4 py-1.5 text-xs border border-[#2d68ff] text-[#2d68ff] rounded hover:bg-blue-50 transition-colors">
                      去开票
                    </button>
                  </div>
                </div>

                <div className="flex-1">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50/80 text-gray-500 text-xs">
                      <tr>
                        <th className="px-4 py-3 font-medium rounded-tl-sm w-16">序号</th>
                        <th className="px-4 py-3 font-medium">套餐</th>
                        <th className="px-4 py-3 font-medium">购买方式</th>
                        <th className="px-4 py-3 font-medium">下单时间</th>
                        <th className="px-4 py-3 font-medium rounded-tr-sm">支付金额（元）</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs">
                      {records.map((record, idx) => (
                        <tr key={idx} className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${idx === 0 && newlyClaimed ? 'bg-blue-50/30' : ''}`}>
                          <td className="px-4 py-4 text-gray-500">{record.id}</td>
                          <td className="px-4 py-4 text-gray-800">{record.package}</td>
                          <td className="px-4 py-4 text-gray-600">{record.method}</td>
                          <td className="px-4 py-4 text-gray-600">{record.time}</td>
                          <td className="px-4 py-4 text-gray-600">{record.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-center items-center gap-4 mt-6 text-xs text-gray-500">
                  <span>共{records.length}条</span>
                  <select className="border border-gray-200 rounded px-2 py-1 outline-none focus:border-[#2d68ff]">
                    <option>10条/页</option>
                  </select>
                  <div className="flex items-center gap-1">
                    <button className="p-1 border border-gray-200 rounded text-gray-400 hover:bg-gray-50 disabled:opacity-50"><ChevronLeft size={14} /></button>
                    <button className="w-7 h-7 border border-[#2d68ff] text-[#2d68ff] rounded flex items-center justify-center bg-blue-50">1</button>
                    <button className="p-1 border border-gray-200 rounded text-gray-400 hover:bg-gray-50 disabled:opacity-50"><ChevronRight size={14} /></button>
                  </div>
                  <div className="flex items-center gap-2">
                    前往 <input type="text" defaultValue="1" className="w-10 border border-gray-200 rounded px-2 py-1 text-center outline-none focus:border-[#2d68ff]" /> 页
                  </div>
                </div>
              </motion.div>
            )}
            {activeTab !== '充值记录' && (
              <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
                暂无数据
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const UnauthorizedView = () => (
  <div className="min-h-screen bg-[#f0f5ff] flex items-center justify-center p-4 relative overflow-hidden">
    <BackgroundShapes />
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl p-10 max-w-sm w-full text-center z-10 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-400 to-pink-500"></div>
      <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-sm">
        <ShieldAlert size={40} className="text-red-500" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-3">无领取权限</h2>
      <p className="text-gray-500 mb-8 text-sm leading-relaxed">您的账号不可领取该字数<br/>请咨询发送人</p>
      <div className="w-full bg-red-50 text-red-600/80 text-sm py-3.5 rounded-xl border border-red-100">
        如有疑问可咨询商务经理
      </div>
    </motion.div>
  </div>
);

export default function App() {
  const [linkStatus, setLinkStatus] = useState<LinkStatus>('checking');
  const [authStatus, setAuthStatus] = useState<AuthStatus>('checking');
  const [permissionStatus, setPermissionStatus] = useState<PermissionStatus>('idle');
  const [claimStatus, setClaimStatus] = useState<ClaimStatus>('idle');
  const [showPersonalCenter, setShowPersonalCenter] = useState(false);

  // Debug controls
  const [mockLinkStatus, setMockLinkStatus] = useState<LinkStatus>('valid');
  const [mockLoggedIn, setMockLoggedIn] = useState(false);
  const [mockAuthorized, setMockAuthorized] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLinkStatus(mockLinkStatus);
      if (mockLinkStatus === 'valid') {
        setAuthStatus(mockLoggedIn ? 'loggedIn' : 'notLoggedIn');
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, [mockLinkStatus, mockLoggedIn]);

  useEffect(() => {
    if (authStatus === 'loggedIn' && linkStatus === 'valid') {
      setPermissionStatus('checking');
      const timer = setTimeout(() => {
        setPermissionStatus(mockAuthorized ? 'authorized' : 'unauthorized');
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setPermissionStatus('idle');
    }
  }, [authStatus, linkStatus, mockAuthorized]);

  const handleLogin = () => {
    setAuthStatus('loggedIn');
  };

  const handleClaim = () => {
    setClaimStatus('claiming');
    setTimeout(() => {
      setClaimStatus('success');
    }, 1500);
  };

  const resetFlow = () => {
    setLinkStatus('checking');
    setAuthStatus('checking');
    setPermissionStatus('idle');
    setClaimStatus('idle');
    setShowPersonalCenter(false);
    setTimeout(() => {
      setLinkStatus(mockLinkStatus);
      if (mockLinkStatus === 'valid') {
        setAuthStatus(mockLoggedIn ? 'loggedIn' : 'notLoggedIn');
      }
    }, 1200);
  };

  return (
    <div className="relative min-h-screen font-sans text-gray-900">
      {/* Debug Panel */}
      <div className="fixed top-4 right-4 bg-white/90 backdrop-blur p-5 rounded-xl shadow-2xl z-50 text-sm border border-gray-100 w-64">
        <h3 className="font-bold mb-4 text-gray-800 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          流程控制面板
        </h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <span className="text-xs text-gray-500 font-medium">链接状态模拟</span>
            <select 
              value={mockLinkStatus}
              onChange={e => setMockLinkStatus(e.target.value as LinkStatus)}
              className="w-full bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-[#2d68ff] focus:border-[#2d68ff] block p-2.5 outline-none"
            >
              <option value="valid">有效 (Valid)</option>
              <option value="claimed">已被领取 (Claimed)</option>
              <option value="expired">已过期 (Expired)</option>
            </select>
          </div>
          <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <input 
              type="checkbox" 
              checked={mockLoggedIn} 
              onChange={e => setMockLoggedIn(e.target.checked)}
              className="w-4 h-4 rounded text-[#2d68ff] focus:ring-[#2d68ff]"
            />
            <span className="font-medium text-gray-700">模拟：已登录</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <input 
              type="checkbox" 
              checked={mockAuthorized} 
              onChange={e => setMockAuthorized(e.target.checked)}
              className="w-4 h-4 rounded text-[#2d68ff] focus:ring-[#2d68ff]"
            />
            <span className="font-medium text-gray-700">模拟：账号已授权</span>
          </label>
          <div className="pt-2">
            <button 
              onClick={resetFlow}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white py-2.5 rounded-lg font-medium transition-colors"
            >
              重新开始流程
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {linkStatus === 'checking' && (
          <motion.div 
            key="checking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-[#f0f5ff] flex flex-col items-center justify-center relative overflow-hidden"
          >
            <BackgroundShapes />
            <div className="z-10 flex flex-col items-center bg-white/50 backdrop-blur-sm p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 border-4 border-[#2d68ff]/20 border-t-[#2d68ff] rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600 font-medium tracking-wide">正在验证链接状态...</p>
            </div>
          </motion.div>
        )}

        {linkStatus === 'claimed' && (
          <motion.div key="claimed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ClaimedView />
          </motion.div>
        )}

        {linkStatus === 'expired' && (
          <motion.div key="expired" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ExpiredView />
          </motion.div>
        )}

        {linkStatus === 'valid' && authStatus === 'notLoggedIn' && (
          <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LoginView onLogin={handleLogin} />
          </motion.div>
        )}

        {linkStatus === 'valid' && authStatus === 'loggedIn' && permissionStatus === 'checking' && (
          <motion.div 
            key="checking-permission"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-[#f0f5ff] flex flex-col items-center justify-center relative overflow-hidden"
          >
            <BackgroundShapes />
            <div className="z-10 flex flex-col items-center bg-white/50 backdrop-blur-sm p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 border-4 border-[#2d68ff]/20 border-t-[#2d68ff] rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600 font-medium tracking-wide">正在验证领取权限...</p>
            </div>
          </motion.div>
        )}

        {linkStatus === 'valid' && authStatus === 'loggedIn' && permissionStatus === 'unauthorized' && (
          <motion.div key="unauthorized" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <UnauthorizedView />
          </motion.div>
        )}

        {linkStatus === 'valid' && authStatus === 'loggedIn' && permissionStatus === 'authorized' && claimStatus !== 'success' && (
          <motion.div key="claim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ClaimView onClaim={handleClaim} status={claimStatus} />
          </motion.div>
        )}

        {claimStatus === 'success' && (
          <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SuccessView onOpenPersonalCenter={() => setShowPersonalCenter(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPersonalCenter && (
          <PersonalCenterModal 
            onClose={() => setShowPersonalCenter(false)} 
            newlyClaimed={claimStatus === 'success'} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
