import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Smartphone, Palette, Shield, Code, Zap } from 'lucide-react';

export default function Documentation() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Beagle Pup 150 Flight Planner
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          A mobile-first, iOS-style flight planning application
        </p>
      </div>

      {/* Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-slate-700 dark:text-slate-300">
          <p>
            This app provides pilots with a comprehensive tool for planning flights in the Beagle Pup 150 aircraft, 
            featuring performance calculations, weight & balance, and fuel planning.
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            <strong>Version:</strong> 1.0.0 | <strong>Last Updated:</strong> February 2026
          </p>
        </CardContent>
      </Card>

      {/* Core Features */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Core Features
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Interactive Flight Planner</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 dark:text-slate-300">
              <li>Performance calculations</li>
              <li>Weight & balance computations</li>
              <li>Fuel planning</li>
              <li>Takeoff and landing distance calculations</li>
              <li>Real-time updates and validations</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Mobile Features */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            Mobile-First Design
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <div>
              <strong className="text-slate-900 dark:text-white">Native iOS Animations</strong>
              <p>Smooth page transitions using Framer Motion (250ms slide-in/out)</p>
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white">Pull-to-Refresh</strong>
              <p>Native-style pull gesture with spinning indicator (80px threshold)</p>
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white">Bottom Tab Navigation</strong>
              <p>Fixed navigation with independent history stacks per tab</p>
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white">Safe Area Support</strong>
              <p>Respects iOS notches and safe areas on all devices</p>
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white">44px Tap Targets</strong>
              <p>All interactive elements meet iOS accessibility guidelines</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Theme Support */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Theme Support
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <div>
            <strong className="text-slate-900 dark:text-white">Dark Mode</strong>
            <p>Full dark mode support synchronized with system preferences</p>
          </div>
          <div>
            <strong className="text-slate-900 dark:text-white">Theme Switcher</strong>
            <p>Manual theme control (Light/Dark/System) in Settings</p>
          </div>
          <div>
            <strong className="text-slate-900 dark:text-white">Optimistic UI</strong>
            <p>Instant visual feedback when changing themes</p>
          </div>
        </CardContent>
      </Card>

      {/* Technologies */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="w-5 h-5" />
            Technologies Used
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Frontend</h4>
              <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                <li>• React 18</li>
                <li>• Framer Motion</li>
                <li>• Tailwind CSS</li>
                <li>• shadcn/ui</li>
                <li>• Lucide React</li>
                <li>• React Router</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Platform</h4>
              <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                <li>• Base44 SDK</li>
                <li>• Authentication</li>
                <li>• Data Management</li>
                <li>• Theme Provider</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Guide */}
      <Card>
        <CardHeader>
          <CardTitle>Usage Guide</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Accessing the Flight Planner</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Launch the app (Flight Planner opens by default)</li>
              <li>Interact with the embedded calculator</li>
              <li>Pull down to refresh content</li>
            </ol>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Changing Theme</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Tap the Settings tab</li>
              <li>Select your preferred theme (Light/Dark/System)</li>
            </ol>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Account Management</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Navigate to Settings</li>
              <li>View your account information</li>
              <li>Delete account if needed (requires confirmation)</li>
            </ol>
          </div>
        </CardContent>
      </Card>

      {/* Project Structure */}
      <Card>
        <CardHeader>
          <CardTitle>Project Structure</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg text-xs overflow-x-auto text-slate-800 dark:text-slate-200">
{`├── pages/
│   ├── FlightPlanner.js      # Main flight planner with iframe
│   ├── Settings.js            # Settings & account management
│   └── Documentation.js       # This page
├── components/
│   ├── MobileBottomNav.js     # Fixed bottom tab navigation
│   ├── NavigationHeader.js    # Back button for child routes
│   └── ui/                    # Shadcn/ui components
└── Layout.js                  # Main layout with animations`}
          </pre>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Security & Browser Support
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <div>
            <strong className="text-slate-900 dark:text-white">Security</strong>
            <ul className="list-disc list-inside mt-1">
              <li>User authentication via Base44</li>
              <li>Secure account deletion</li>
              <li>No sensitive data stored client-side</li>
            </ul>
          </div>
          <div>
            <strong className="text-slate-900 dark:text-white">Browser Support</strong>
            <ul className="list-disc list-inside mt-1">
              <li>iOS Safari (primary target)</li>
              <li>Chrome Mobile</li>
              <li>Desktop browsers (responsive design)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Future Enhancements */}
      <Card className="border-blue-200 dark:border-blue-900">
        <CardHeader>
          <CardTitle className="text-blue-600 dark:text-blue-400">Future Enhancements</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 dark:text-slate-300">
            <li>Offline support with service workers</li>
            <li>Flight history tracking</li>
            <li>Weather integration</li>
            <li>Airport database</li>
            <li>Flight logging</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}