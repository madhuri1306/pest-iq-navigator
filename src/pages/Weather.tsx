
import React, { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Slider } from "@/components/ui/slider";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Cloud, Droplets, Sun, Wind } from "lucide-react";

interface WeatherData {
  day: string;
  temperature: number;
  humidity: number;
  precipitation: number;
  windSpeed: number;
}

interface ActivitySuggestion {
  activity: string;
  icon: JSX.Element;
  description: string;
  conditions: string[];
}

const Weather = () => {
  const { toast } = useToast();
  const [location, setLocation] = useState("");
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [suggestions, setSuggestions] = useState<ActivitySuggestion[]>([]);
  const [predictionParameters, setPredictionParameters] = useState({
    temperature: [25],
    humidity: [60],
    precipitation: [20],
    windSpeed: [10],
  });

  // Mock weather data generation
  const generateMockWeatherData = () => {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const data: WeatherData[] = days.map((day, index) => {
      const baseTemp = predictionParameters.temperature[0];
      const baseHumidity = predictionParameters.humidity[0];
      const basePrecipitation = predictionParameters.precipitation[0];
      const baseWindSpeed = predictionParameters.windSpeed[0];
      
      // Add some randomness
      const random = (base: number, variance: number) => 
        Math.max(0, base + (Math.random() * variance * 2 - variance));
      
      return {
        day,
        temperature: Math.round(random(baseTemp, 5)),
        humidity: Math.round(random(baseHumidity, 15)),
        precipitation: Math.round(random(basePrecipitation, 10)),
        windSpeed: Math.round(random(baseWindSpeed, 5)),
      };
    });
    
    return data;
  };

  // Generate activity suggestions based on weather
  const generateSuggestions = (data: WeatherData[]) => {
    // Calculate averages
    const avgTemp = data.reduce((sum, item) => sum + item.temperature, 0) / data.length;
    const avgHumidity = data.reduce((sum, item) => sum + item.humidity, 0) / data.length;
    const avgPrecipitation = data.reduce((sum, item) => sum + item.precipitation, 0) / data.length;
    const avgWindSpeed = data.reduce((sum, item) => sum + item.windSpeed, 0) / data.length;

    const suggestions: ActivitySuggestion[] = [];

    // Farming activities
    if (avgTemp > 20 && avgPrecipitation < 30) {
      suggestions.push({
        activity: "Irrigation",
        icon: <Droplets className="h-6 w-6 text-blue-500" />,
        description: "Consider irrigating crops due to warm temperatures and low precipitation.",
        conditions: ["Warm temperatures", "Low precipitation"]
      });
    }

    if (avgPrecipitation > 40) {
      suggestions.push({
        activity: "Drainage Check",
        icon: <Droplets className="h-6 w-6 text-blue-700" />,
        description: "Check field drainage systems as high precipitation is expected.",
        conditions: ["High precipitation"]
      });
    }

    if (avgTemp > 25 && avgHumidity > 70) {
      suggestions.push({
        activity: "Pest Monitoring",
        icon: <Cloud className="h-6 w-6 text-green-500" />,
        description: "Hot and humid conditions are favorable for pest development. Increase monitoring.",
        conditions: ["Hot temperatures", "High humidity"]
      });
    }

    if (avgWindSpeed > 15) {
      suggestions.push({
        activity: "Delay Spraying",
        icon: <Wind className="h-6 w-6 text-gray-500" />,
        description: "High winds forecast. Consider delaying pesticide application.",
        conditions: ["High winds"]
      });
    }

    if (avgTemp < 15) {
      suggestions.push({
        activity: "Frost Protection",
        icon: <Sun className="h-6 w-6 text-orange-500" />,
        description: "Low temperatures expected. Consider frost protection measures for sensitive crops.",
        conditions: ["Low temperatures"]
      });
    }

    return suggestions;
  };

  const handleLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!location.trim()) {
      toast({
        title: "Location Required",
        description: "Please enter a location for weather prediction",
        variant: "destructive",
      });
      return;
    }

    // Generate mock data
    const newWeatherData = generateMockWeatherData();
    setWeatherData(newWeatherData);
    
    // Generate suggestions based on the data
    const newSuggestions = generateSuggestions(newWeatherData);
    setSuggestions(newSuggestions);
    
    toast({
      title: "Weather Prediction Generated",
      description: `Weather prediction for ${location} has been updated.`,
    });
  };

  const updateParameter = (type: keyof typeof predictionParameters, value: number[]) => {
    setPredictionParameters(prev => ({
      ...prev,
      [type]: value
    }));
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Weather Prediction System</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Prediction Parameters</CardTitle>
            <CardDescription>
              Adjust parameters to see different weather predictions and recommendations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleLocationSubmit}>
              <div className="space-y-2 mb-6">
                <Label htmlFor="location">Location</Label>
                <Input 
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter city or region"
                />
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Temperature (°C)</Label>
                    <span>{predictionParameters.temperature[0]}°C</span>
                  </div>
                  <Slider 
                    value={predictionParameters.temperature}
                    onValueChange={(value) => updateParameter("temperature", value)}
                    min={0}
                    max={40}
                    step={1}
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Humidity (%)</Label>
                    <span>{predictionParameters.humidity[0]}%</span>
                  </div>
                  <Slider 
                    value={predictionParameters.humidity}
                    onValueChange={(value) => updateParameter("humidity", value)}
                    min={0}
                    max={100}
                    step={1}
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Precipitation (%)</Label>
                    <span>{predictionParameters.precipitation[0]}%</span>
                  </div>
                  <Slider 
                    value={predictionParameters.precipitation}
                    onValueChange={(value) => updateParameter("precipitation", value)}
                    min={0}
                    max={100}
                    step={1}
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Wind Speed (km/h)</Label>
                    <span>{predictionParameters.windSpeed[0]} km/h</span>
                  </div>
                  <Slider 
                    value={predictionParameters.windSpeed}
                    onValueChange={(value) => updateParameter("windSpeed", value)}
                    min={0}
                    max={50}
                    step={1}
                  />
                </div>
              </div>
              
              <Button type="submit" className="w-full mt-6">
                Generate Prediction
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>7-Day Weather Forecast</CardTitle>
            <CardDescription>
              {location ? `Weather prediction for ${location}` : "Enter a location to see the forecast"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {weatherData.length > 0 ? (
              <div className="h-80">
                <ChartContainer
                  config={{
                    temperature: {
                      label: "Temperature",
                      theme: {
                        light: "#ff7c43",
                        dark: "#ff7c43"
                      }
                    },
                    humidity: {
                      label: "Humidity",
                      theme: {
                        light: "#4287f5",
                        dark: "#4287f5"
                      }
                    },
                    precipitation: {
                      label: "Precipitation",
                      theme: {
                        light: "#41d0f5",
                        dark: "#41d0f5"
                      }
                    },
                    windSpeed: {
                      label: "Wind Speed",
                      theme: {
                        light: "#7a7a7a",
                        dark: "#a0a0a0"
                      }
                    }
                  }}
                >
                  <AreaChart
                    data={weatherData}
                    margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <ChartTooltip
                      content={
                        <ChartTooltipContent
                          labelFormatter={(label) => `Day: ${label}`}
                        />
                      }
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="temperature"
                      stroke="#ff7c43"
                      fill="#ff7c43"
                      fillOpacity={0.3}
                    />
                    <Area
                      type="monotone"
                      dataKey="humidity"
                      stroke="#4287f5"
                      fill="#4287f5"
                      fillOpacity={0.3}
                    />
                    <Area
                      type="monotone"
                      dataKey="precipitation"
                      stroke="#41d0f5"
                      fill="#41d0f5"
                      fillOpacity={0.3}
                    />
                    <Area
                      type="monotone"
                      dataKey="windSpeed"
                      stroke="#7a7a7a"
                      fill="#7a7a7a"
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ChartContainer>
              </div>
            ) : (
              <div className="flex items-center justify-center h-80 bg-gray-100 dark:bg-gray-800 rounded-md">
                <p className="text-muted-foreground">Enter a location and generate a prediction to see the forecast</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {suggestions.length > 0 && (
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-6">Agricultural Recommendations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestions.map((suggestion, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center gap-4">
                  {suggestion.icon}
                  <div>
                    <CardTitle className="text-xl">{suggestion.activity}</CardTitle>
                    <CardDescription className="text-sm">
                      Based on {suggestion.conditions.join(", ")}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p>{suggestion.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;
