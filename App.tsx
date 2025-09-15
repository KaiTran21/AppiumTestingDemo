import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  Image,
} from 'react-native';

const App = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');

  const handleLogin = () => {
    if (email && password) {
      // Simulate API call delay
      setTimeout(() => {
        setIsLoggedIn(true);
        setUsername(email.split('@')[0]);
        Alert.alert('Success', 'Login successful!');
      }, 1000);
    } else {
      Alert.alert('Error', 'Please fill in all fields');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
    setUsername('');
  };

  if (isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
        <ScrollView contentInsetAdjustmentBehavior="automatic">
          <View style={styles.dashboardContainer}>
            <Image
              source={{
                uri: 'https://via.placeholder.com/100x100/4CAF50/white?text=✓',
              }}
              style={styles.successIcon}
              testID="success-icon"
            />
            <Text style={styles.welcomeTitle} testID="welcome-title">
              Welcome, {username}!
            </Text>
            <Text style={styles.dashboardSubtitle} testID="dashboard-subtitle">
              You have successfully logged into the app.
            </Text>

            <View style={styles.actionsContainer}>
              <TouchableOpacity
                style={styles.actionButton}
                testID="profile-button"
                onPress={() => Alert.alert('Profile', 'Profile screen would open here')}>
                <Text style={styles.actionButtonText}>View Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                testID="settings-button"
                onPress={() => Alert.alert('Settings', 'Settings screen would open here')}>
                <Text style={styles.actionButtonText}>Settings</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, styles.logoutButton]}
                testID="logout-button"
                onPress={handleLogout}>
                <Text style={[styles.actionButtonText, styles.logoutButtonText]}>
                  Logout
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <View style={styles.loginContainer}>
          <Image
            source={{
              uri: 'https://via.placeholder.com/120x120/2196F3/white?text=APP',
            }}
            style={styles.appLogo}
            testID="app-logo"
          />

          <Text style={styles.loginTitle} testID="login-title">
            Welcome Back
          </Text>

          <Text style={styles.loginSubtitle} testID="login-subtitle">
            Sign in to your account
          </Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              testID="email-input"
              accessibilityLabel="Email input field"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              testID="password-input"
              accessibilityLabel="Password input field"
            />
          </View>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            testID="login-button"
            accessibilityLabel="Login button">
            <Text style={styles.loginButtonText}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.forgotPasswordButton}
            testID="forgot-password-button"
            onPress={() => Alert.alert('Forgot Password', 'Password reset functionality would be here')}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Don't have an account? </Text>
            <TouchableOpacity
              testID="signup-button"
              onPress={() => Alert.alert('Sign Up', 'Registration screen would open here')}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loginContainer: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 600,
  },
  dashboardContainer: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 600,
  },
  appLogo: {
    width: 120,
    height: 120,
    marginBottom: 30,
    borderRadius: 60,
  },
  successIcon: {
    width: 100,
    height: 100,
    marginBottom: 30,
    borderRadius: 50,
  },
  loginTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 8,
    textAlign: 'center',
  },
  loginSubtitle: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 40,
    textAlign: 'center',
  },
  dashboardSubtitle: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 40,
    textAlign: 'center',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
  },
  textInput: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  loginButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#007bff',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  forgotPasswordButton: {
    marginTop: 20,
    padding: 10,
  },
  forgotPasswordText: {
    color: '#007bff',
    fontSize: 16,
  },
  signupContainer: {
    flexDirection: 'row',
    marginTop: 30,
    alignItems: 'center',
  },
  signupText: {
    fontSize: 16,
    color: '#6c757d',
  },
  signupLink: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: '600',
  },
  actionsContainer: {
    width: '100%',
    marginTop: 20,
  },
  actionButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#007bff',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#dc3545',
    marginTop: 20,
  },
  logoutButtonText: {
    color: '#ffffff',
  },
});

export default App;