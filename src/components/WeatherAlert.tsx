import { WeatherAlert as WeatherAlertType } from '@/types/weather';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface WeatherAlertProps {
  alert: WeatherAlertType;
}

// 根据预警级别获取对应的颜色和图标
const getAlertConfig = (level: string) => {
  switch (level) {
    case 'blue':
      return { 
        bgColor: 'bg-blue-100 text-blue-800 border-blue-300',
        icon: 'fa-solid fa-cloud-rain',
        title: '蓝色预警'
      };
    case 'yellow':
      return { 
        bgColor: 'bg-yellow-100 text-yellow-800 border-yellow-300',
        icon: 'fa-solid fa-exclamation-triangle',
        title: '黄色预警'
      };
    case 'orange':
      return { 
        bgColor: 'bg-orange-100 text-orange-800 border-orange-300',
        icon: 'fa-solid fa-exclamation-circle',
        title: '橙色预警'
      };
    case 'red':
      return { 
        bgColor: 'bg-red-100 text-red-800 border-red-300',
        icon: 'fa-solid fa-exclamation-circle',
        title: '红色预警'
      };
    default:
      return { 
        bgColor: 'bg-gray-100 text-gray-800 border-gray-300',
        icon: 'fa-solid fa-question-circle',
        title: '未知预警'
      };
  }
};

export function WeatherAlert({ alert }: WeatherAlertProps) {
  const { bgColor, icon, title } = getAlertConfig(alert.level);
  
  return (
    <motion.div 
      className={cn(
        'p-4 rounded-lg border mb-4 shadow-sm transition-all duration-300',
        bgColor
      )}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-start">
        <div className="mr-4 text-2xl mt-1">
          <i className={icon}></i>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold">{alert.title}</h3>
            <span className="text-sm font-medium px-2 py-0.5 rounded-full bg-opacity-30">{title}</span>
          </div>
          <p className="text-sm mt-2">{alert.text}</p>
          <div className="flex justify-between items-center mt-3 text-xs text-opacity-75">
            <span>发布时间: {alert.发布时间}</span>
            <span>来源: {alert.source}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}