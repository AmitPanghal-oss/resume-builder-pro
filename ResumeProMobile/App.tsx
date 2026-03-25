import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './src/screens/HomeScreen';
import ChatScreen from './src/screens/ChatScreen';
import TemplatesScreen from './src/screens/TemplatesScreen';
import ResumePreviewScreen from './src/screens/ResumePreviewScreen';
import JobAnalyzerScreen from './src/screens/JobAnalyzerScreen';
import CoverLetterScreen from './src/screens/CoverLetterScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#2563eb',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'ResumePro AI' }}
          />
          <Stack.Screen 
            name="Chat" 
            component={ChatScreen} 
            options={{ title: 'AI Assistant' }}
          />
          <Stack.Screen 
            name="Templates" 
            component={TemplatesScreen} 
            options={{ title: 'Choose Template' }}
          />
          <Stack.Screen 
            name="ResumePreview" 
            component={ResumePreviewScreen} 
            options={{ title: 'Your Resume' }}
          />
          <Stack.Screen 
            name="JobAnalyzer" 
            component={JobAnalyzerScreen} 
            options={{ title: 'Job Analyzer' }}
          />
          <Stack.Screen 
            name="CoverLetter" 
            component={CoverLetterScreen} 
            options={{ title: 'Cover Letter' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
