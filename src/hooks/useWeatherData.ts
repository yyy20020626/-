import { useState, useEffect } from 'react';
import { WeatherData, RawWeatherData } from '@/types/weather';

export function useWeatherData() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
    const fetchWeatherData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // 调用真实API获取天气预警数据
        const response = await fetch('https://api.caiyunapp.com/v2.6/A3XpJN8h6qsGimRP/100.97,22.78/realtime?alert=true', {
          method: 'GET',
          mode: 'cors',
          headers: {
            'Accept': 'application/json',
          },
        });
        
        // 检查HTTP响应状态
        if (!response.ok) {
          const errorDetails = await response.text().catch(() => '无法获取错误详情');
          throw new Error(`API请求失败: ${response.status} - ${errorDetails}`);
        }
        
        // 解析JSON响应并指定类型
        const data: RawWeatherData = await response.json();
        
        // 检查API响应状态
        if (data.status !== 'ok') {
          throw new Error(`天气数据获取失败: ${data.status || '未知错误'}`);
        }
        
        // 打印API原始响应以便调试
        console.log('API响应数据:', data);
        
        // 确保预警数据结构正确
        const alerts = data.alert?.alerts || [];
        const formattedAlerts = alerts.map(alert => ({
          code: alert.code || 'unknown',
          title: alert.title || '未知预警',
          level: (alert.level || 'blue') as 'blue' | 'yellow' | 'orange' | 'red',
          text: alert.text || '无预警详情',
          '发布时间': alert.pub_time || new Date().toLocaleString(),
          source: alert.source || '未知来源'
        }));
        
        // 将API响应数据映射到我们的WeatherData类型
        const weatherData: WeatherData = {
          status: data.status,
          alert: data.alert ? {
            status: data.alert.status || 'unknown',
            alerts: formattedAlerts
          } : undefined
        };
        
        setWeatherData(weatherData);
      } catch (err) {
        // 更详细的错误处理
        let errorMessage = '获取天气数据失败，请稍后重试';
        
        if (err instanceof Error) {
          errorMessage = err.message;
          
          // 特定错误类型处理
          if (err.message.includes('Failed to fetch')) {
            errorMessage = '网络连接错误，请检查您的网络设置';
          } else if (err.message.includes('CORS')) {
            errorMessage = '跨域访问错误，无法获取天气数据';
          }
        }
        
        setError(errorMessage);
        console.error("天气数据获取错误:", err);
      } finally {
        setLoading(false);
      }
    };
  
  // 初始加载数据
  useEffect(() => {
    fetchWeatherData();
    
    // 设置定时器，每5分钟刷新一次数据
    const intervalId = setInterval(fetchWeatherData, 5 * 60 * 1000);
    
    return () => clearInterval(intervalId);
  }, []);
  
  return { weatherData, loading, error, refreshData: fetchWeatherData };
}