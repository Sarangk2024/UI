import { motion } from "framer-motion";
import { Button } from "../components/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/Card";
import { Label } from "../components/Label";
import { Switch } from "../components/Switch";

const SettingsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-2xl mx-auto"
    >
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>
            Manage your account and notification settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Notifications</h3>
            <div className="flex items-center justify-between">
              <Label htmlFor="weather-alerts" className="flex flex-col space-y-1">
                <span>Weather Alerts</span>
                <span className="font-normal text-sm text-muted-foreground">
                  Receive notifications about weather conditions affecting crop health.
                </span>
              </Label>
              <Switch id="weather-alerts" />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="disease-warnings" className="flex flex-col space-y-1">
                <span>Disease Risk Warnings</span>
                <span className="font-normal text-sm text-muted-foreground">
                  Get alerts when conditions favor disease development.
                </span>
              </Label>
              <Switch id="disease-warnings" defaultChecked />
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Account</h3>
            <Button variant="outline">Change Password</Button>
            <Button variant="destructive">Delete Account</Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SettingsPage;