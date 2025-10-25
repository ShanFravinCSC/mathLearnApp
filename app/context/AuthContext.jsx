import React, { createContext, useState, useEffect, useContext } from 'react';
import * as Google from 'expo-auth-session/providers/google';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Linking from 'expo-linking';
import config from '../../config';
import { Platform } from 'react-native';

WebBrowser.maybeCompleteAuthSession();

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { expoClientId, webClientId } = config;
  
  // Create a proper redirect URI
  /*const redirectUri = AuthSession.makeRedirectUri({
    scheme: 'mathsir',
    path: 'redirect',
    useProxy: true,
  });*/

  // Manually set redirect URI based on platform
  const redirectUri = Platform.select({
    web: 'http://localhost:8081',
    default: 'https://auth.expo.io/@shan2821/mathsir', // REPLACE WITH YOUR USERNAME
  });

  console.log("Using Redirect URI:", redirectUri);


  //console.log("Using Redirect URI:", redirectUri);

  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState({});
  const [isLanguageSet, setIsLanguageSet] = useState(false);
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: "1063625072895-0vldmdehd0bsj1d4k2q4gq8r0q3d8g4k.apps.googleusercontent.com",
    webClientId: "126738458634-r9rv68cb8ulv7tihg38j6nshjuq9v6f8.apps.googleusercontent.com",
    androidClientId: '603386649315-vp4revvrcgrcjme51ebuhb603386649315-vp4revvrcgrcjme51ebuhbkbspl048l9.apps.googleusercontent.comkbspl048l9.apps.googleusercontent.com',
    scopes: ['profile', 'email'],
    redirectUri,
  });

  // Handle Google login response
  useEffect(() => {
    const handleGoogleResponse = async () => {
      if (response?.type === 'success') {
        const { authentication } = response;
        try {
          setIsAuthenticating(true);
          const userInfo = await fetchUserInfo(authentication.accessToken);
          const userData = {
            ...userInfo,
            token: authentication.accessToken
          };
          setUser(userData);
          await AsyncStorage.setItem('@user', JSON.stringify(userData));
        } catch (error) {
          console.error('Failed to fetch user info', error);
        } finally {
          setIsAuthenticating(false);
        }
      }
    };

    handleGoogleResponse();
  }, [response]);

  // Fetch user info from Google
  const fetchUserInfo = async (token) => {
    const response = await fetch('https://www.googleapis.com/userinfo/v2/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await response.json();
  };

  // Load saved data on app start
  useEffect(() => {
    const loadPersistedData = async () => {
      try {
        setLoading(true);
        const [userData, lang, progressData] = await Promise.all([
          AsyncStorage.getItem('@user'),
          AsyncStorage.getItem('@language'),
          AsyncStorage.getItem('@progress')
        ]);

        if (userData) setUser(JSON.parse(userData));
        if (lang) {
          setLanguage(lang);
          setIsLanguageSet(true);
        }
        if (progressData) setProgress(JSON.parse(progressData));
      } catch (error) {
        console.error('Failed to load persisted data', error);
      } finally {
        setLoading(false);
      }
    };

    loadPersistedData();
  }, []);

  // Save progress whenever it changes
  useEffect(() => {
    const saveProgress = async () => {
      try {
        await AsyncStorage.setItem('@progress', JSON.stringify(progress));
      } catch (error) {
        console.error('Failed to save progress', error);
      }
    };

    saveProgress();
  }, [progress]);

  // Regular login method
  const login = (email, password) => {
    const userData = {
      email,
      name: 'Math Learner',
      isEmailUser: true,
    };
    setUser(userData);
    AsyncStorage.setItem('@user', JSON.stringify(userData));
    return Promise.resolve(userData);
  };

  // Google login method
  const signIn = async () => {
    try {
      setIsAuthenticating(true);
      await promptAsync();
    } catch (error) {
      console.error('Google sign-in failed:', error);
      setIsAuthenticating(false);
    }
  };

  // Logout method
  const logout = async () => {
    setUser(null);
    setProgress({});
    setIsLanguageSet(false);
    setLanguage('en');
    await Promise.all([
      AsyncStorage.removeItem('@user'),
      AsyncStorage.removeItem('@language'),
      AsyncStorage.removeItem('@progress')
    ]);
  };

  // Update progress method
  const updateProgress = (courseId, lessonId, completed) => {
    setProgress(prev => ({
      ...prev,
      [courseId]: {
        ...prev[courseId],
        [lessonId]: completed,
      }
    }));
  };

  // Set language method
  const setUserLanguage = async (lang) => {
    setLanguage(lang);
    setIsLanguageSet(true);
    await AsyncStorage.setItem('@language', lang);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      progress, 
      login, 
      logout, 
      updateProgress,
      signIn, 
      isAuthenticating,
      language,
      setUserLanguage,
      isLanguageSet,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};