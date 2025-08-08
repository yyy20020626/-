import { useWeatherData } from '@/hooks/useWeatherData';
import { WeatherAlert } from '@/components/WeatherAlert';
import { motion } from 'framer-motion';

export default function Home() {
  const { weatherData, loading, error, refreshData } = useWeatherData();
  
  // 加载状态
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 p-4">
        <div className="max-w-md mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">普洱市天气预警</h1>
            <button 
              onClick={refreshData}
              className="p-2 rounded-full bg-white dark:bg-gray-700 shadow-sm hover:shadow-md transition-shadow"
            >
              <i className="fa-solid fa-sync-alt"></i>
            </button>
          </div>
          
          <div className="flex flex-col items-center justify-center h-64">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">正在获取天气预警信息...</p>
          </div>
        </div>
      </div>
    );
  }
  
  // 错误状态
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 p-4">
        <div className="max-w-md mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">普洱市天气预警</h1>
            <button 
              onClick={refreshData}
              className="p-2 rounded-full bg-white dark:bg-gray-700 shadow-sm hover:shadow-md transition-shadow"
            >
              <i className="fa-solid fa-sync-alt"></i>
            </button>
          </div>
          
           <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
             <div className="flex items-center">
               <i className="fa-solid fa-exclamation-circle text-red-500 mr-2"></i>
               <p className="text-red-700 dark:text-red-300">{error}</p>
             </div>
             
             {error?.includes('跨域') && (
               <div className="mt-3 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30 p-3 rounded-md">
                 <p className="font-medium mb-1">可能原因：跨域资源共享(CORS)限制</p>
                 <p>浏览器安全策略阻止了天气数据获取。如果您是开发者，可以配置代理服务器解决此问题。</p>
               </div>
             )}
             
             <button 
               onClick={refreshData}
               className="mt-3 text-sm text-red-600 dark:text-red-400 hover:underline flex items-center"
             >
               <i className="fa-solid fa-sync-alt mr-1"></i> 点击重试
             </button>
           </div>
        </div>
      </div>
    );
  }
  
  // 没有预警信息
  // 更安全的预警检查逻辑
  const hasAlerts = Boolean(
    weatherData?.alert?.status === 'active' && 
    weatherData.alert.alerts && 
    Array.isArray(weatherData.alert.alerts) &&
    weatherData.alert.alerts.length > 0
  );
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-md mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">普洱市天气预警</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">实时更新天气预警信息</p>
          </div>
          <button 
            onClick={refreshData}
            className="p-2 rounded-full bg-white dark:bg-gray-700 shadow-sm hover:shadow-md transition-all"
          >
            <i className="fa-solid fa-sync-alt"></i>
          </button>
        </div>
        
        {hasAlerts ? (
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 mb-4">
              <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 flex items-center">
                <i className="fa-solid fa-bell mr-2 text-amber-500"></i>
                当前预警 ({weatherData.alert?.alerts.length})
              </h2>
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {weatherData.alert?.alerts.map((alert, index) => (
                <WeatherAlert key={index} alert={alert} />
              ))}
            </motion.div>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-check text-2xl text-blue-500 dark:text-blue-400"></i>
            </div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">暂无天气预警</h2>
            <p className="text-gray-500 dark:text-gray-400">当前普洱市地区无任何气象预警信息</p>
          </div>
        )}
        
        <div className="mt-8 text-center text-xs text-gray-400">
          <p>数据来源: 普洱市气象局</p>
          <p className="mt-1">最后更新: {new Date().toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}