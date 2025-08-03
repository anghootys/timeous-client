"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Clock, Timer, Wifi, WifiOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function ESP8266TimerApp() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMobile, setIsMobile] = useState(true)
  const [isConnected, setIsConnected] = useState(false)
  const [currentTime, setCurrentTime] = useState("--:--:--")
  const [currentDate, setCurrentDate] = useState("----/--/--")
  const [timerHours, setTimerHours] = useState("00")
  const [timerMinutes, setTimerMinutes] = useState("00")
  const [timerSeconds, setTimerSeconds] = useState("00")
  const [isTimerActive, setIsTimerActive] = useState(false)
  const { toast } = useToast()

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Simulate fetching time from DS3231
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString("en-US", { hour12: false }))
      setCurrentDate(now.toLocaleDateString("en-CA"))
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  // Simulate connection status
  useEffect(() => {
    const timer = setTimeout(() => setIsConnected(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleTimerSubmit = async () => {
    try {
      // Simulate API call to ESP8266
      const timerValue = `${timerHours}:${timerMinutes}:${timerSeconds}`

      // Here you would make actual API call to your ESP8266
      // await fetch('/api/schedule_timer', { method: 'POST', body: JSON.stringify({ timer: timerValue }) })

      toast({
        title: "Timer Updated",
        description: `Timer set to ${timerValue}`,
      })
      setIsTimerActive(true)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update timer",
        variant: "destructive",
      })
    }
  }

  const handleGetTime = async () => {
    try {
      // Simulate API call to ESP8266
      // const response = await fetch('/api/get_time')
      // const data = await response.json()

      toast({
        title: "Time Synced",
        description: "Time updated from DS3231",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get time from module",
        variant: "destructive",
      })
    }
  }

  if (!isMobile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                <Timer className="w-8 h-8 text-orange-600 dark:text-orange-400" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Mobile Only</h2>
              <p className="text-gray-600 dark:text-gray-400">
                This application is designed for mobile devices only. Please access it from your phone.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? "dark bg-gray-900" : "bg-gray-50"}`}>
      <div className="container mx-auto px-4 py-6 max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Timer className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">ESP Timer</h1>
          </div>

          <div className="flex items-center space-x-3">
            {/* Connection Status */}
            <div className="flex items-center space-x-1">
              {isConnected ? <Wifi className="w-4 h-4 text-green-500" /> : <WifiOff className="w-4 h-4 text-red-500" />}
            </div>

            {/* Dark Mode Toggle */}
            <Button variant="ghost" size="sm" onClick={() => setIsDarkMode(!isDarkMode)} className="p-2">
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Timer Scheduler Section */}
        <Card className="mb-6 border-2 border-blue-200 dark:border-blue-800">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Timer className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Timer Scheduler</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Timer Input */}
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2">
                <Label htmlFor="hours" className="text-xs font-medium text-gray-600 dark:text-gray-400">
                  Hours
                </Label>
                <Input
                  id="hours"
                  type="number"
                  min="0"
                  max="23"
                  value={timerHours}
                  onChange={(e) => setTimerHours(e.target.value.padStart(2, "0"))}
                  className="text-center text-lg font-mono"
                  placeholder="00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="minutes" className="text-xs font-medium text-gray-600 dark:text-gray-400">
                  Minutes
                </Label>
                <Input
                  id="minutes"
                  type="number"
                  min="0"
                  max="59"
                  value={timerMinutes}
                  onChange={(e) => setTimerMinutes(e.target.value.padStart(2, "0"))}
                  className="text-center text-lg font-mono"
                  placeholder="00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seconds" className="text-xs font-medium text-gray-600 dark:text-gray-400">
                  Seconds
                </Label>
                <Input
                  id="seconds"
                  type="number"
                  min="0"
                  max="59"
                  value={timerSeconds}
                  onChange={(e) => setTimerSeconds(e.target.value.padStart(2, "0"))}
                  className="text-center text-lg font-mono"
                  placeholder="00"
                />
              </div>
            </div>

            {/* Timer Status */}
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Timer Status</span>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${isTimerActive ? "bg-green-500" : "bg-gray-400"}`} />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {isTimerActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleTimerSubmit}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              disabled={!isConnected}
            >
              Update Timer
            </Button>
          </CardContent>
        </Card>

        {/* DS3231 Time Display Section */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span>DS3231 Time</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleGetTime}
                disabled={!isConnected}
                className="text-xs bg-transparent"
              >
                Sync
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-3xl font-mono font-bold text-gray-900 dark:text-white">{currentTime}</div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400">{currentDate}</div>
              <div className="flex items-center justify-center space-x-2 mt-3">
                <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`} />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {isConnected ? "Connected to DS3231" : "Disconnected"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">ESP8266 NodeMCU Timer Controller</p>
        </div>
      </div>

      <Toaster />
    </div>
  )
}
