// API响应的原始预警数据结构
export interface RawWeatherAlert {
  code: string;
  title: string;
  level: 'blue' | 'yellow' | 'orange' | 'red';
  text: string;
  pub_time: string;
  source: string;
  [key: string]: any; // 允许其他未知字段
}

// API响应的原始数据结构
export interface RawWeatherData {
  status: string;
  alert?: {
    status: string;
    alerts: RawWeatherAlert[];
  };
  [key: string]: any; // 允许其他未知字段
}

// 应用内部使用的预警数据结构
export interface WeatherAlert {
  code: string;
  title: string;
  level: 'blue' | 'yellow' | 'orange' | 'red';
  text: string;
  发布时间: string;
  source: string;
}

// 应用内部使用的天气数据结构
export interface WeatherData {
  status: string;
  alert?: {
    status: string;
    alerts: WeatherAlert[];
  };
}