import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/Card";
import { Input } from "../components/Input";
import { Label } from "../components/Label";
import Modal from "../components/Modal";
import { Upload, Leaf, ShieldCheck, ShieldAlert, ScanLine, Bot, Thermometer, Wind, Droplets, CloudSun, MessageSquare } from "lucide-react";

const StatCard = ({ icon, label, value, colorClass }) => (
  <Card className="flex items-center p-4">
    <div className={`p-3 rounded-lg mr-4 ${colorClass}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </Card>
);

import { OPEN_WEATHER_API_KEY } from "../config/weather";

const WeatherCard = () => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = (lat, lon) => {
      const apiKey = OPEN_WEATHER_API_KEY;
      if (!apiKey) {
        setError("Weather API key is not configured.");
        return;
      }
      
      const API_URL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

      fetch(API_URL)
        .then(res => res.json())
        .then(data => {
          if (data.cod !== 200) {
            throw new Error(data.message);
          }
          setWeather({
            location: data.name,
            temp: Math.round(data.main.temp),
            humidity: data.main.humidity,
            wind: Math.round(data.wind.speed * 3.6), // convert m/s to km/h
            forecast: data.weather[0].main,
          });
        })
        .catch(err => setError(err.message));
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeather(position.coords.latitude, position.coords.longitude);
      },
      () => {
        // Fallback to a default location if geolocation fails
        fetchWeather(11.6643, 78.1460); // Salem, Tamil Nadu
      }
    );
  }, []);

  const getRiskMessage = () => {
    if (!weather) return null;

    const { temp, humidity } = weather;
    if (temp > 24 && humidity > 70) {
      return {
        title: "Warning: High Risk for Fungal Diseases",
        reason: `High humidity (${humidity}%) and warm temperatures (${temp}°C) create ideal conditions for fungal growth.`,
        recommendations: [
          "Apply preventive fungicide sprays today.",
          "Improve air circulation around plants.",
          "Avoid overhead watering if possible.",
        ]
      };
    }
    if (temp < 10) {
        return {
          title: "Notice: Low Temperature Stress",
          reason: `Low temperatures (${temp}°C) can stress plants and make them vulnerable to frost damage.`,
          recommendations: [
            "Consider using frost cloths or covers overnight.",
            "Ensure soil is moist to retain heat.",
          ]
        };
    }
    return {
        title: "Info: Favorable Weather Conditions",
        reason: `Current weather conditions (${temp}°C, ${humidity}% humidity) are generally favorable for plant growth.`,
        recommendations: [
            "Continue regular monitoring of your crops.",
            "Ensure proper irrigation based on soil moisture.",
        ]
    };
  };

  const riskInfo = getRiskMessage();

  if (error) {
    return <Card className="p-6 text-center text-red-500">{error}</Card>;
  }
  if (!weather) {
    return <Card className="p-6 text-center">Loading weather data...</Card>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CloudSun className="w-6 h-6" />
          Weather-Based Disease Risk
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center p-4 bg-secondary rounded-lg">
          <p className="text-5xl font-bold text-primary">{weather.temp}°C</p>
          <p className="text-muted-foreground">{weather.location}</p>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1"><Droplets className="w-6 h-6 mx-auto text-blue-500" /><p className="font-bold">{weather.humidity}%</p><p className="text-xs text-muted-foreground">Humidity</p></div>
          <div className="space-y-1"><Wind className="w-6 h-6 mx-auto text-gray-500" /><p className="font-bold">{weather.wind} km/h</p><p className="text-xs text-muted-foreground">Wind</p></div>
          <div className="space-y-1"><Thermometer className="w-6 h-6 mx-auto text-red-500" /><p className="font-bold">{weather.forecast}</p><p className="text-xs text-muted-foreground">Forecast</p></div>
        </div>
        {riskInfo && (
           <div className={`p-4 rounded-lg ${riskInfo.title.includes('Warning') ? 'bg-destructive/10 text-destructive border-destructive/20' : 'bg-secondary'}`}>
             <h4 className="font-bold mb-2">{riskInfo.title}</h4>
             <p className="text-sm opacity-90 mb-2">{riskInfo.reason}</p>
             <ul className="text-sm list-disc pl-5 space-y-1 opacity-90">
                {riskInfo.recommendations.map(rec => <li key={rec}>{rec}</li>)}
             </ul>
           </div>
        )}
      </CardContent>
    </Card>
  );
};

const DashboardPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isChatbotOpen, setChatbotOpen] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPrediction(null);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (!selectedFile) return;
    setIsLoading(true);
    setTimeout(() => {
      const isHealthy = Math.random() > 0.5;
      const cropType = Math.random() > 0.5 ? 'Wheat' : 'Pumpkin';
      setPrediction({
        crop: cropType,
        disease: isHealthy ? 'Healthy' : `${cropType} disease ${Math.ceil(Math.random() * 3)}`,
        isHealthy: isHealthy,
        confidence: Math.random() * (1 - 0.95) + 0.95,
      });
      setIsLoading(false);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <Modal isOpen={isChatbotOpen} onClose={() => setChatbotOpen(false)} title="AgriBot Assistant">
        <iframe src="https://kuttu-2003-agriai.hf.space" className="w-full h-[60vh] md:h-[70vh]" frameBorder="0"></iframe>
      </Modal>

      <div className="p-6 rounded-lg bg-primary text-primary-foreground">
        <h1 className="text-2xl font-bold">Farmer Dashboard</h1>
        <p className="opacity-90">Welcome back, Farmer! Track your crop health and disease predictions.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<ScanLine className="h-6 w-6" />} label="Total Scans" value="45" colorClass="bg-blue-200 text-blue-800" />
        <StatCard icon={<ShieldCheck className="h-6 w-6" />} label="Healthy Plants" value="32" colorClass="bg-green-200 text-green-800" />
        <StatCard icon={<Bot className="h-6 w-6" />} label="Diseases Detected" value="13" colorClass="bg-red-200 text-red-800" />
        <Card className="flex flex-col items-center justify-center p-4 text-center">
            <MessageSquare className="h-8 w-8 mb-2 text-primary" />
            <h3 className="font-semibold mb-2">Need Help?</h3>
            <Button onClick={() => setChatbotOpen(true)}>Ask AgriBot</Button>
        </Card>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Upload Leaf Image</CardTitle>
                <CardDescription>Select an image for analysis.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="picture">Picture</Label>
                  <div className="flex items-center space-x-2">
                    <Input id="picture" type="file" accept="image/*" onChange={handleFileChange} />
                    <Button size="icon" variant="outline" onClick={() => document.getElementById('picture').click()}><Upload className="h-4 w-4" /></Button>
                  </div>
                </div>
                {preview && <img src={preview} alt="Selected leaf" className="rounded-md max-h-64 w-full object-contain" />}
                <Button onClick={handleAnalyze} disabled={!selectedFile || isLoading} className="w-full">{isLoading ? 'Analyzing...' : 'Analyze'}</Button>
              </CardContent>
            </Card>
        </div>
        
        <WeatherCard />

        <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>Analysis Result</CardTitle>
                <CardDescription>The AI-powered diagnosis for your crop.</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-center min-h-[300px]">
                {!prediction && !isLoading && (
                  <div className="text-center text-muted-foreground">
                    <Leaf className="mx-auto h-12 w-12" />
                    <p>Your analysis result will appear here.</p>
                  </div>
                )}
                {isLoading && (
                  <div className="text-center animate-pulse">
                      <Leaf className="mx-auto h-12 w-12 text-primary" />
                      <p>Running analysis...</p>
                  </div>
                )}
                {prediction && (
                  <motion.div 
                    initial={{scale: 0.9, opacity: 0}} 
                    animate={{scale: 1, opacity: 1}}
                    className="text-center w-full"
                  >
                    {prediction.isHealthy ? <ShieldCheck className="mx-auto h-16 w-16 text-green-500" /> : <ShieldAlert className="mx-auto h-16 w-16 text-red-500" />}
                    <h3 className="text-2xl font-bold mt-4">{prediction.disease}</h3>
                    <p className="text-muted-foreground">Crop: {prediction.crop}</p>
                    <p className="font-mono text-sm text-green-500 mt-2">Confidence: {(prediction.confidence * 100).toFixed(2)}%</p>
                  </motion.div>
                )}
              </CardContent>
            </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;
